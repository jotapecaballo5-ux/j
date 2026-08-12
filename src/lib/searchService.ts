import { fetchSearchLandingFn, executeLiveSearchFn } from "./roblox.functions";

export interface SearchGameResult {
  universeId: number;
  rootPlaceId?: number;
  name: string;
  playerCount: number;
  rating: number;
  imageUrl: string;
}

export interface SearchLandingData {
  recentlyVisited: SearchGameResult[];
  trySearching: string[];
}

export interface SearchResponse {
  query: string;
  games: SearchGameResult[];
  users?: Array<{ id: number; name: string; displayName: string }>;
  categories: Array<{
    category: string;
    queryText: string;
    iconType: "play" | "person" | "bag" | "community" | "store";
  }>;
}

let searchAbortController: AbortController | null = null;

/**
 * Fetch Search Landing / Recommendations Data directly from Roblox API
 */
export async function fetchSearchLanding(
  sessionId = "e9649103-4673-4377-9ddd-3a626ed206d6",
): Promise<SearchLandingData> {
  try {
    const res = await fetchSearchLandingFn({ data: { sessionId } });
    if (res && res.recentlyVisited) {
      return {
        recentlyVisited: res.recentlyVisited,
        trySearching: res.trySearching,
      };
    }
  } catch {
    // Fallback if server call fails
  }

  return {
    recentlyVisited: [
      {
        universeId: 7709344486,
        rootPlaceId: 109983668079237,
        name: "[🐝] Steal a Brainrot",
        playerCount: 255500,
        rating: 85,
        imageUrl:
          "https://tr.rbxcdn.com/180DAY-e867b1a09af00635643dd3d6d10e34a3/256/256/Image/Webp/noFilter",
      },
      {
        universeId: 10200395747,
        rootPlaceId: 97598239454123,
        name: "Grow a Garden 2",
        playerCount: 386900,
        rating: 88,
        imageUrl:
          "https://tr.rbxcdn.com/180DAY-d06d59662c291aebda56ff86b657f54c/256/256/Image/Webp/noFilter",
      },
    ],
    trySearching: [
      "Tycoon",
      "Escape",
      "Survival",
      "Story",
      "Escape Room",
      "Open World",
      "Tower Defense",
    ],
  };
}

/**
 * Execute dynamic live search query directly from Roblox API
 */
export async function executeSearchQuery(
  query: string,
  _signal?: AbortSignal,
): Promise<SearchResponse> {
  const cleanQuery = query.trim();

  if (!cleanQuery) {
    return {
      query: "",
      games: [],
      categories: [],
    };
  }

  try {
    const res = await executeLiveSearchFn({ data: { query: cleanQuery } });
    if (res) {
      return {
        query: res.query,
        games: res.games ?? [],
        users: res.users ?? [],
        categories: res.categories ?? [],
      };
    }
  } catch {
    // Graceful error fallback
  }

  return {
    query: cleanQuery,
    games: [],
    categories: [
      { iconType: "play", queryText: cleanQuery, category: "Experiencias" },
      { iconType: "person", queryText: cleanQuery, category: "Personas" },
      { iconType: "bag", queryText: cleanQuery, category: "Mercado" },
      { iconType: "community", queryText: cleanQuery, category: "Grupos" },
    ],
  };
}

/**
 * Debounced search handler with AbortController
 */
export function debouncedSearch(
  query: string,
  callback: (res: SearchResponse) => void,
  delayMs = 250,
) {
  if (searchAbortController) {
    searchAbortController.abort();
  }

  searchAbortController = new AbortController();
  const signal = searchAbortController.signal;

  const timer = setTimeout(async () => {
    if (signal.aborted) return;
    const res = await executeSearchQuery(query, signal);
    if (!signal.aborted) {
      callback(res);
    }
  }, delayMs);

  return () => {
    clearTimeout(timer);
    if (searchAbortController) {
      searchAbortController.abort();
    }
  };
}
