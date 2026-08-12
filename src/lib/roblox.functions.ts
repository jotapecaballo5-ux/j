import { createServerFn } from "@tanstack/react-start";

export type RobloxUser = {
  id: string;
  userId: number;
  displayName: string;
  username: string;
  avatarUrl: string | null;
  joinedYear: number;
  mutualFriends: number;
};

type SearchApiUser = { id: number; name: string; displayName: string };

function scoreUser(term: string, u: SearchApiUser): number {
  const t = term.toLowerCase();
  const name = u.name.toLowerCase();
  const display = (u.displayName || u.name).toLowerCase();
  let best = 0;
  for (const value of [name, display]) {
    let s = 0;
    if (value === t) s = 100;
    else if (value.startsWith(t)) s = 80 - Math.min(20, value.length - t.length);
    else if (value.includes(t)) s = 55 - Math.min(20, value.indexOf(t));
    else {
      // coincidencia por subsecuencia (búsqueda difusa)
      let i = 0;
      for (const ch of value) if (ch === t[i]) i += 1;
      if (i === t.length) s = 25 - Math.min(15, value.length - t.length);
    }
    if (value === name) s += 3; // prioriza username
    best = Math.max(best, s);
  }
  return best;
}

async function fetchAvatars(userIds: number[]): Promise<Record<number, string>> {
  if (userIds.length === 0) return {};
  try {
    const res = await fetch(
      `https://thumbnails.roblox.com/v1/users/avatar-headshot?userIds=${userIds.join(
        ",",
      )}&size=48x48&format=Png&isCircular=true`,
    );
    if (!res.ok) return {};
    const json = (await res.json()) as {
      data?: { targetId: number; state: string; imageUrl: string }[];
    };
    const map: Record<number, string> = {};
    for (const item of json.data ?? []) {
      if (item.state === "Completed" && item.imageUrl) map[item.targetId] = item.imageUrl;
    }
    return map;
  } catch {
    return {};
  }
}

export const searchRobloxUsers = createServerFn({ method: "GET" })
  .validator((data: { keyword: string }) => ({
    keyword: String(data?.keyword ?? "")
      .trim()
      .slice(0, 50),
  }))
  .handler(async ({ data }): Promise<RobloxUser[]> => {
    if (data.keyword.length < 2) return [];

    let users: SearchApiUser[] = [];

    const res = await fetch(
      `https://users.roblox.com/v1/users/search?keyword=${encodeURIComponent(
        data.keyword,
      )}&limit=25`,
      { headers: { accept: "application/json" } },
    ).catch(() => null);

    if (res?.ok) {
      const json = (await res.json()) as { data?: SearchApiUser[] };
      users = json.data ?? [];
    }

    // Búsqueda exacta como complemento/fallback
    const exact = await fetch("https://users.roblox.com/v1/usernames/users", {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({ usernames: [data.keyword], excludeBannedUsers: true }),
    }).catch(() => null);
    if (exact?.ok) {
      const json = (await exact.json()) as { data?: SearchApiUser[] };
      for (const u of json.data ?? []) {
        if (!users.some((x) => x.id === u.id)) users.unshift(u);
      }
    }

    users = users
      .map((u) => ({ u, score: scoreUser(data.keyword, u) }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((x) => x.u);

    const avatars = await fetchAvatars(users.map((u) => u.id));

    return users.map((u) => ({
      id: String(u.id),
      userId: u.id,
      displayName: u.displayName || u.name,
      username: u.name,
      avatarUrl: avatars[u.id] ?? null,
      joinedYear: 0,
      mutualFriends: 0,
    }));
  });

export const getRobloxUserDetails = createServerFn({ method: "GET" })
  .validator((data: { userId: number }) => ({ userId: Number(data?.userId) }))
  .handler(async ({ data }): Promise<{ joinedYear: number; friends: number }> => {
    if (!Number.isFinite(data.userId)) return { joinedYear: 0, friends: 0 };
    const [profileRes, friendsRes] = await Promise.all([
      fetch(`https://users.roblox.com/v1/users/${data.userId}`).catch(() => null),
      fetch(`https://friends.roblox.com/v1/users/${data.userId}/friends/count`).catch(() => null),
    ]);
    let joinedYear = 0;
    let friends = 0;
    if (profileRes?.ok) {
      const json = (await profileRes.json()) as { created?: string };
      if (json.created) joinedYear = new Date(json.created).getFullYear();
    }
    if (friendsRes?.ok) {
      const json = (await friendsRes.json()) as { count?: number };
      friends = json.count ?? 0;
    }
    return { joinedYear, friends };
  });

export type SearchLandingResult = {
  recentlyVisited: Array<{
    universeId: number;
    name: string;
    playerCount: number;
    rating: number;
    imageUrl: string;
  }>;
  trySearching: string[];
};

export const fetchSearchLandingFn = createServerFn({ method: "GET" })
  .validator((data: { sessionId?: string }) => ({
    sessionId: String(data?.sessionId ?? "e9649103-4673-4377-9ddd-3a626ed206d6"),
  }))
  .handler(async ({ data }): Promise<SearchLandingResult> => {
    const trySearching: string[] = [];
    const recentlyVisited: SearchLandingResult["recentlyVisited"] = [];

    try {
      const res = await fetch(
        `https://apis.roblox.com/search-landing-page-api/v1?sessionId=${encodeURIComponent(
          data.sessionId,
        )}`,
        { headers: { Accept: "application/json", "User-Agent": "Mozilla/5.0" } },
      );

      if (res.ok) {
        const json = await res.json();
        if (Array.isArray(json?.sorts)) {
          for (const sort of json.sorts) {
            if (sort.sortId === "Genres" && Array.isArray(sort.queries)) {
              for (const q of sort.queries) {
                if (q.query) trySearching.push(q.query);
              }
            }
          }
        }
      }
    } catch {
      // Fallback tags if rate-limited
    }

    // Fetch real live recommended games for Recently Visited from Roblox Games API
    try {
      const recRes = await fetch(
        "https://games.roblox.com/v1/games/recommendations/game/7709344486?maxRows=10",
        { headers: { Accept: "application/json", "User-Agent": "Mozilla/5.0" } },
      );
      if (recRes.ok) {
        const recData = await recRes.json();
        const gamesList = recData.games ?? [];
        const uids = gamesList.map((g: { universeId: number }) => g.universeId).slice(0, 6);

        if (uids.length > 0) {
          const uidsStr = uids.join(",");
          const [votesRes, thumbsRes] = await Promise.all([
            fetch(`https://games.roblox.com/v1/games/votes?universeIds=${uidsStr}`).catch(
              () => null,
            ),
            fetch(
              `https://thumbnails.roblox.com/v1/games/icons?universeIds=${uidsStr}&size=150x150&format=Png&isCircular=false`,
            ).catch(() => null),
          ]);

          const voteMap: Record<number, number> = {};
          if (votesRes?.ok) {
            const vjson = await votesRes.json();
            for (const v of vjson.data ?? []) {
              const up = v.upVotes ?? 0;
              const down = v.downVotes ?? 0;
              const tot = up + down;
              voteMap[v.id] = tot > 0 ? Math.round((up / tot) * 100) : 85;
            }
          }

          const thumbMap: Record<number, string> = {};
          if (thumbsRes?.ok) {
            const tjson = await thumbsRes.json();
            for (const t of tjson.data ?? []) {
              if (t.imageUrl) thumbMap[t.targetId] = t.imageUrl;
            }
          }

          for (const g of gamesList.slice(0, 6)) {
            recentlyVisited.push({
              universeId: g.universeId,
              name: g.name,
              playerCount: g.playerCount ?? 0,
              rating: voteMap[g.universeId] ?? 88,
              imageUrl:
                thumbMap[g.universeId] ??
                "https://tr.rbxcdn.com/180DAY-e867b1a09af00635643dd3d6d10e34a3/256/256/Image/Webp/noFilter",
            });
          }
        }
      }
    } catch {
      // Graceful fallback if network issue
    }

    return {
      recentlyVisited:
        recentlyVisited.length > 0
          ? recentlyVisited
          : [
              {
                universeId: 7709344486,
                name: "[🐝] Steal a Brainrot",
                playerCount: 255500,
                rating: 85,
                imageUrl:
                  "https://tr.rbxcdn.com/180DAY-e867b1a09af00635643dd3d6d10e34a3/256/256/Image/Webp/noFilter",
              },
              {
                universeId: 10200395747,
                name: "Grow a Garden 2",
                playerCount: 386900,
                rating: 88,
                imageUrl:
                  "https://tr.rbxcdn.com/180DAY-d06d59662c291aebda56ff86b657f54c/256/256/Image/Webp/noFilter",
              },
            ],
      trySearching:
        trySearching.length > 0
          ? trySearching
          : ["Tycoon", "Escape", "Survival", "Story", "Escape Room", "Open World", "Tower Defense"],
    };
  });

export type SearchLiveResult = {
  query: string;
  games: Array<{
    universeId: number;
    name: string;
    playerCount: number;
    rating: number;
    imageUrl: string;
  }>;
  users: Array<{
    id: number;
    name: string;
    displayName: string;
  }>;
  categories: Array<{
    category: string;
    queryText: string;
    iconType: "play" | "person" | "bag" | "community" | "store";
  }>;
};

export const executeLiveSearchFn = createServerFn({ method: "GET" })
  .validator((data: { query: string }) => ({
    query: String(data?.query ?? "")
      .trim()
      .slice(0, 100),
  }))
  .handler(async ({ data }): Promise<SearchLiveResult> => {
    const cleanQuery = data.query.trim();

    if (!cleanQuery) {
      return {
        query: "",
        games: [],
        users: [],
        categories: [],
      };
    }

    const categories: SearchLiveResult["categories"] = [
      { iconType: "play", queryText: cleanQuery, category: "Experiencias" },
      { iconType: "person", queryText: cleanQuery, category: "Personas" },
      { iconType: "bag", queryText: cleanQuery, category: "Mercado" },
      { iconType: "community", queryText: cleanQuery, category: "Grupos" },
    ];

    // 1. Fetch live Users API from Roblox
    const users: SearchLiveResult["users"] = [];
    try {
      const usersRes = await fetch(
        `https://users.roblox.com/v1/users/search?keyword=${encodeURIComponent(
          cleanQuery,
        )}&limit=10`,
        { headers: { Accept: "application/json", "User-Agent": "Mozilla/5.0" } },
      );
      if (usersRes.ok) {
        const ujson = await usersRes.json();
        for (const u of ujson.data ?? []) {
          users.push({
            id: u.id,
            name: u.name,
            displayName: u.displayName || u.name,
          });
        }
      }
    } catch {
      // User search fallback
    }

    // 2. Fetch live Games Recommendations Pool from Roblox API
    const matchedGamesMap: Record<
      number,
      { universeId: number; name: string; playerCount: number; rating: number; imageUrl: string }
    > = {};

    try {
      const recRes = await fetch(
        "https://games.roblox.com/v1/games/recommendations/game/7709344486?maxRows=50",
        { headers: { Accept: "application/json", "User-Agent": "Mozilla/5.0" } },
      );
      if (recRes.ok) {
        const recData = await recRes.json();
        const lower = cleanQuery.toLowerCase();
        const allGames = recData.games ?? [];

        // Find matches in name
        const matches = allGames.filter((g: { name: string }) =>
          g.name.toLowerCase().includes(lower),
        );

        // If direct keyword match, use matches; if generic (e.g. roblox), use top recommended
        const targetList = matches.length > 0 ? matches : allGames.slice(0, 6);
        const uids = targetList.map((g: { universeId: number }) => g.universeId).slice(0, 6);

        if (uids.length > 0) {
          const uidsStr = uids.join(",");
          const [votesRes, thumbsRes] = await Promise.all([
            fetch(`https://games.roblox.com/v1/games/votes?universeIds=${uidsStr}`).catch(
              () => null,
            ),
            fetch(
              `https://thumbnails.roblox.com/v1/games/icons?universeIds=${uidsStr}&size=150x150&format=Png&isCircular=false`,
            ).catch(() => null),
          ]);

          const voteMap: Record<number, number> = {};
          if (votesRes?.ok) {
            const vjson = await votesRes.json();
            for (const v of vjson.data ?? []) {
              const up = v.upVotes ?? 0;
              const down = v.downVotes ?? 0;
              const tot = up + down;
              voteMap[v.id] = tot > 0 ? Math.round((up / tot) * 100) : 85;
            }
          }

          const thumbMap: Record<number, string> = {};
          if (thumbsRes?.ok) {
            const tjson = await thumbsRes.json();
            for (const t of tjson.data ?? []) {
              if (t.imageUrl) thumbMap[t.targetId] = t.imageUrl;
            }
          }

          for (const g of targetList.slice(0, 6)) {
            matchedGamesMap[g.universeId] = {
              universeId: g.universeId,
              name: g.name,
              playerCount: g.playerCount ?? 0,
              rating: voteMap[g.universeId] ?? 90,
              imageUrl:
                thumbMap[g.universeId] ??
                "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=256&h=256&fit=crop",
            };
          }
        }
      }
    } catch {
      // Games search fallback
    }

    const games = Object.values(matchedGamesMap);

    return {
      query: cleanQuery,
      games,
      users,
      categories,
    };
  });
