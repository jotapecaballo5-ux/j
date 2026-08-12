import { createFileRoute } from "@tanstack/react-router";
import * as React from "react";
import { useState, useEffect, useRef, useCallback } from "react";
import {
  debouncedSearch,
  fetchSearchLanding,
  SearchGameResult,
  SearchLandingData,
  SearchResponse,
} from "@/lib/searchService";
import {
  Menu,
  ChevronDown,
  Search,
  Bell,
  Settings,
  ShoppingBag,
  User,
  Users,
  X,
  PlayCircle,
  Store,
} from "lucide-react";
import {
  HouseIcon,
  PersonIcon,
  RobloxPlusIcon,
  SpeechBubbleIcon,
  TwoPeopleIcon,
  PersonStandingIcon,
  BackpackIcon,
  HandArrowsIcon,
  ThreePeopleIcon,
  PenNibIcon,
  StoreIcon,
  GiftCardIcon,
  VerifiedBadgeIcon,
  NavRobuxIcon,
  NotificationBellIcon,
  SettingsGearIcon,
} from "@/components/nav-icons";
import { MisTransacciones } from "@/components/mis-transacciones";

const formatRobux = (n: number) => {
  if (n < 1000) return `${n}`;
  const k = n / 1000;
  return k < 500 ? `${k.toFixed(1)}K` : `${Math.round(k)}K`;
};

// Formato oficial estilo Roblox para el contador junto a "Enviar"

const formatRobuxCounter = (n: number): string => {
  const sign = n < 0 ? "-" : "";
  return sign + Math.abs(n).toLocaleString("en-US");
};

const bonusBanner = "/bonus-banner.png";

const ROBLOX_LOGO_URL =
  "https://attractionsmagazine.com/wp-content/uploads/2025/04/Roblox-wordmark-logo-black_courtesy-of-Roblox-1200x222.png";
import { RobuxIcon } from "@/components/robux-icon";
import { SendCreditsModal } from "@/components/send-credits-modal";
import { CheckoutFlow, type Pack } from "@/components/checkout-flow";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Robux Arcade — Demo de transferencias" },
      {
        name: "description",
        content:
          "Plataforma gaming: paquetes de Robux virtuales y flujo de transferencia entre usuarios en 4 pasos.",
      },
      { property: "og:title", content: "Robux Arcade — Demo de transferencias" },
      {
        property: "og:description",
        content: "Plataforma gaming con moneda virtual y flujo de envío de Robux.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const TOP_NAV: string[] = ["Destacadas", "Mercado", "Crear", "Robux"];

const NAV_WIDTHS: Record<string, number> = {
  Destacadas: 184,
  Mercado: 163.9,
  Crear: 139.6,
  Robux: 144.8,
};

const AVATAR_URL =
  "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-00C07A804AC1EC843AFC8FE691DB0B7B-Png/150/150/AvatarHeadshot/Webp/noFilter";

const DEFAULT_ROBLOX_LOGO_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 28' fill='%23202227'%3E%3Cpath d='M0 0h22.4v22.4H0z' transform='rotate(-8 11.2 11.2)'/%3E%3Ctext x='30' y='22' font-family='Builder Sans, sans-serif' font-weight='900' font-size='22' fill='%23202227'%3EROBLOX%3C/text%3E%3C/svg%3E";

const DEFAULT_AVATAR_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%23DFE0E3'/%3E%3Ccircle cx='50' cy='38' r='20' fill='%23202227'/%3E%3Cpath d='M20 85c0-16.5 13.5-30 30-30s30 13.5 30 30' fill='%23202227'/%3E%3C/svg%3E";

const DARK_COMMON_SMALL_SVG =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSI2NCIgcHJlc2VydmVBc3BlY3RSYXRpbz0ibm9uZSIgdmlld0JveD0iMCAwIDMyIDY0Ij48dGl0bGU+ZGFya19jb21tb25fc21hbGw8L3RpdGxlPjxnIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+PHBhdGggZmlsbD0iIzM5M2IzZCIgZD0iTTEyLjcxMyA0LjI4N0E2LjAwMiA2LjAwMiAwIDAgMCAyLjM0MSA2SC4yNTJhOC4wMDMgOC4wMDMgMCAwIDEgMTMuODgzLTMuMTM1bDEuMDExLTEuMDExYS41LjUgMCAwIDEgLjg1NC4zNTNWNmgtMy43OTNhLjUuNSAwIDAgMS0uMzUzLS44NTR6bS05LjQyNiA3LjQyNkE2LjAwMiA2LjAwMiAwIDAgMCAxMy42NTkgMTBoMi4wODlhOC4wMDMgOC4wMDMgMCAwIDEtMTMuODgzIDMuMTM1TC44NTQgMTQuMTQ2QS41LjUgMCAwIDEgMCAxMy43OTNWMTBoMy43OTNhLjUuNSAwIDAgMSAuMzUzLjg1NHpNMTEuMzcyIDI0Ljg3OSA2LjQ5IDI5Ljc2YS44ODkuODg5IDAgMSAwIDEuMjU3IDEuMjU3bDYuMzk4LTYuMzk4YS44OS44OSAwIDAgMCAwLTEuMjU3bC02LjM5OC02LjM5OGEuODg5Ljg4OSAwIDAgMC0xLjI1NyAxLjI1N2w0Ljg3OSA0Ljg3OUguODg5YS44ODkuODg5IDAgMSAwIDAgMS43Nzh6Ii8+PHBhdGggZmlsbD0iIzAwMCIgZmlsbC1vcGFjaXR5PSIuNSIgZD0ibTE3LjA3OSAzOC44MTItMS45ODguMDA4YTEuMjkgMS4yOSAwIDAgMC0xLjExNS45NzVMOC41NjggNDYuMTRhMS4zMDUgMS4zMDUgMCAwIDAgMS4xODUgMS42MDlsMS45MzItLjAwM2MuODUzIDAgMS41ODgtLjYwMyAxLjc1Ni0xLjQ0bDEuMDg0LTUuNDA2YTEuNzkgMS43OSAwIDAgMC0xLjMyMi0yLjA4OG0tNS44OTcgNy4wOTQgMS41MzItNi4zNDVjLjA2NS0uMjcxLjE3OS0uNTIuMzI3LS43NDNsLTEuMDk4LS4wMDUuODE4LTQuNDQ0QTIgMiAwIDAgMCA2LjkxOCAzMmEuNzc1Ljc3NSAwIDAgMC0uNzUyLjU4OWwtMS4yMjUgNS4wOTNjLS4xNzkuNzA0LS41MTYgMS4xNTEtMS4xNTIgMS4xNTFBMS43OSAxLjc5IDAgMCAwIDIgNDAuNjIzdjUuMzQzYzAgLjk4OS44MDEgMS43OSAxLjc4OSAxLjc5bDMuODctLjAwNmEyLjI4IDIuMjggMCAwIDEtLjM1My0xLjg0NE0xNC44NSA2MmMwLTItMS43MS0zLjg0LTMuMTYtNWE1LjkgNS45IDAgMCAwLTEuNzQtMSAzLjA1IDMuMDUgMCAwIDAgMi4xOC0yLjkydi0yYTMgMyAwIDAgMC0zLjA1LTNIN2EzLjA1IDMuMDUgMCAwIDAtMyAzLjAzdjJhMyAzIDAgMCAwIDIuMiAyLjkyIDYuNCA2LjQgMCAwIDAtMS43MS45N0MzIDU4LjEzAxLjI4IDYwIDEuMjcgNjJ2LjE0YzAgLjQ4IDMuNDEgMS44MSA2Ljc5IDEuODFzNi43OS0xLjMzIDYuNzktMS44MXptLTcgLjQyYS42NC42NCAwIDAgMS0xLS41lhYTMuNjNhLjY0LjY0IDAgMCAxIDEtLjUxTDExIDYwLjF6Ii8+PC9nPjwvc3ZnPg==";

function IconVotesGray({ className = "" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 32 16 16"
      className={`inline-block size-[16px] shrink-0 ${className}`}
    >
      <path
        fill="#000"
        fillOpacity=".5"
        fillRule="evenodd"
        d="m13.203 38.812-1.988.008a1.29 1.29 0 0 0-1.115.975L8.568 46.14a1.305 1.305 0 0 0 1.185 1.609l1.932-.003c.853 0 1.588-.603 1.756-1.44l1.084-5.406a1.79 1.79 0 0 0-1.322-2.088m-5.897 7.094 1.532-6.345c.065-.271.179-.52.327-.743l-1.098-.005.818-4.444A2 2 0 0 0 6.918 32a.775.775 0 0 0-.752.589l-1.225 5.093c-.179.704-.516 1.151-1.152 1.151A1.79 1.79 0 0 0 2 40.623v5.343c0 .989.801 1.79 1.789 1.79l3.87-.006a2.28 2.28 0 0 1-.353-1.844"
      />
    </svg>
  );
}

function IconPlayingCountsGray({ className = "" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 48 16 16"
      className={`inline-block size-[16px] shrink-0 ${className}`}
    >
      <path
        fill="#000"
        fillOpacity=".5"
        fillRule="evenodd"
        d="M14.85 62c0-2-1.71-3.84-3.16-5a5.9 5.9 0 0 0-1.74-1 3.05 3.05 0 0 0 2.18-2.92v-2a3 3 0 0 0-3.05-3H7a3.05 3.05 0 0 0-3 3.03v2a3 3 0 0 0 2.2 2.92 6.4 6.4 0 0 0-1.71.97C3 58.13 1.28 60 1.27 62v.14c0 .48 3.41 1.81 6.79 1.81s6.79-1.33 6.79-1.81zm-7 .42a.64.64 0 0 1-1-.51v-3.63a.64.64 0 0 1 1-.51L11 60.1z"
      />
    </svg>
  );
}

function TrySearchingCarousel({
  tags,
  onSelectTag,
}: {
  tags: string[];
  onSelectTag: (tag: string) => void;
}) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = React.useState(false);
  const [canScrollRight, setCanScrollRight] = React.useState(false);

  const checkScroll = React.useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 2);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 2);
  }, []);

  React.useEffect(() => {
    checkScroll();
    const el = containerRef.current;
    if (!el) return;
    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [checkScroll, tags]);

  const scrollBy = (offset: number) => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  return (
    <div className="relative w-full">
      {/* Left scroll arrow */}
      {canScrollLeft && (
        <div className="absolute left-0 top-1/2 z-10 -translate-y-1/2">
          <button
            type="button"
            onClick={() => scrollBy(-180)}
            aria-label="Flecha anterior del carrusel"
            className="flex h-[35px] w-[30px] items-center justify-center bg-white/85 transition-colors hover:bg-white/95 active:bg-black/10"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 32 32"
              width="28"
              height="28"
              role="img"
              aria-label="Flecha anterior del carrusel"
            >
              <path
                id="XMLID_190_"
                fill="rgb(32,34,39)"
                d="M46 443c-.3 0-.5-.1-.7-.3l-8-8c-.4-.4-.4-1 0-1.4l8-8c.4-.4 1-.4 1.4 0s.4 1 0 1.4l-7.3 7.3 7.3 7.3c.4.4.4 1 0 1.4-.2.2-.4.3-.7.3"
                transform="translate(-31.5, -419)"
              />
            </svg>
          </button>
        </div>
      )}

      {/* Scrollable tags container */}
      <div
        ref={containerRef}
        className="flex w-full items-center gap-2 overflow-x-auto whitespace-nowrap scroll-smooth py-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => onSelectTag(tag)}
            className="shrink-0 rounded-full bg-[rgba(27,37,75,0.12)] px-3.5 py-1.5 font-['Builder_Sans',sans-serif] text-[14px] font-semibold leading-[14px] text-[#202227] transition-colors hover:bg-[rgba(27,37,75,0.18)]"
          >
            <span>{tag}</span>
          </button>
        ))}
      </div>

      {/* Right scroll arrow */}
      {canScrollRight && (
        <div className="absolute right-0 top-1/2 z-10 -translate-y-1/2">
          <button
            type="button"
            onClick={() => scrollBy(180)}
            aria-label="Flecha siguiente del carrusel"
            className="flex h-[35px] w-[30px] items-center justify-center bg-white/85 transition-colors hover:bg-white/95 active:bg-black/10"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 32 32"
              width="28"
              height="28"
              role="img"
              aria-label="Flecha siguiente del carrusel"
            >
              <path
                id="XMLID_188_"
                fill="rgb(32,34,39)"
                d="M39 415c-.3 0-.5-.1-.7-.3-.4-.4-.4-1 0-1.4l7.3-7.3-7.3-7.3c-.4-.4-.4-1 0-1.4s1-.4 1.4 0l8 8c.4.4.4 1 0 1.4l-8 8c-.2.2-.4.3-.7.3"
                transform="translate(-31.5, -391.5)"
              />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}

type NavItem =
  | { type: "profile"; label: string; username: string; avatar: string; verified?: boolean }
  | { type: "link"; icon: typeof HouseIcon; label: string; badge?: number };

const NAV: NavItem[] = [
  {
    type: "profile",
    label: "Perfil",
    username: "LauBenix",
    avatar: AVATAR_URL,
    verified: true,
  },
  { type: "link", icon: HouseIcon, label: "Inicio" },
  { type: "link", icon: PersonIcon, label: "Perfil" },
  { type: "link", icon: RobloxPlusIcon, label: "Roblox Plus" },
  { type: "link", icon: SpeechBubbleIcon, label: "Mensajes", badge: 1 },
  { type: "link", icon: TwoPeopleIcon, label: "Amigos" },
  { type: "link", icon: PersonStandingIcon, label: "Avatar" },
  { type: "link", icon: BackpackIcon, label: "Inventario" },
  { type: "link", icon: HandArrowsIcon, label: "Intercambiar" },
  { type: "link", icon: ThreePeopleIcon, label: "Comunidades" },
  { type: "link", icon: PenNibIcon, label: "Blog" },
  { type: "link", icon: StoreIcon, label: "Tienda oficial" },
  { type: "link", icon: GiftCardIcon, label: "Comprar tarjetas regalo" },
];

const PACKS = [
  { amount: 24000, old: 22500, bonus: 1500, price: "199,99" },
  { amount: 11000, old: 10000, bonus: 1000, price: "99,99" },
  { amount: 5250, old: 4500, bonus: 750, price: "49,99" },
  { amount: 3625, old: 3150, bonus: 475, price: "34,99" },
  { amount: 2000, old: 1700, bonus: 300, price: "19,99" },
  { amount: 1500, old: 1200, bonus: 300, price: "14,99" },
  { amount: 1000, old: 800, bonus: 200, price: "9,99" },
  { amount: 500, old: 400, bonus: 100, price: "4,99" },
];

const HEADING_STYLE: React.CSSProperties = {
  fontFamily: '"Builder Sans", sans-serif',
  fontSize: "28px",
  fontWeight: 700,
  lineHeight: "33.6px",
  letterSpacing: "-0.28px",
  color: "#272930",
};

const ROW_HEIGHT = "60px";

function formatNumber(n: number) {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

const FAQ: { q: string; a: React.ReactNode }[] = [
  {
    q: "¿Qué son los Robux?",
    a: "Robux es la moneda virtual que puedes comprar con tu moneda local o con los créditos de la tarjeta de regalo de Roblox. Permite a los usuarios personalizar su avatar y comprar habilidades y objetos especiales dentro de las experiencias.",
  },
  {
    q: "¿Dónde están mis Robux?",
    a: (
      <>
        Puedes encontrar tu saldo de Robux y el historial de transacciones en{" "}
        <strong>Mis transacciones</strong>.<br />
        <br />
        Para ver tu saldo de Robux en la aplicación móvil y de escritorio, inicia sesión en la
        cuenta donde se compraron o ganaron, toca el ícono de Robux en la parte superior derecha de
        la aplicación y consulta tu saldo en la parte superior.
        <br />
        <br />
        En el navegador web, inicia sesión en la cuenta donde se compraron o ganaron los Robux y tu
        saldo se muestra en la esquina superior derecha.
      </>
    ),
  },
  {
    q: "¿Los Robux caducan?",
    a: "Los Robux no caducan. Una vez comprados, permanecerán en la cuenta del usuario hasta que se gasten. Los usuarios pueden conservar y utilizar sus Robux en cualquier momento.",
  },
  {
    q: "¿Cómo canjear tu tarjeta de regalo?",
    a: (
      <>
        Las tarjetas de regalo de Roblox se pueden canjear en un navegador en{" "}
        <strong>roblox.com/redeem</strong>.
      </>
    ),
  },
];

function Index() {
  const [activeView, setActiveView] = useState<"home" | "transactions">("home");
  const [balance, setBalance] = useState(135);
  const [modalOpen, setModalOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [openFaqs, setOpenFaqs] = useState<number[]>([0]);
  const [checkoutPack, setCheckoutPack] = useState<Pack | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [robuxMenuOpen, setRobuxMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [landingData, setLandingData] = useState<SearchLandingData>({
    recentlyVisited: [],
    trySearching: [],
  });
  const [searchResults, setSearchResults] = useState<SearchResponse & { loading: boolean }>({
    query: "",
    games: [],
    categories: [],
    loading: false,
  });

  // Fetch search landing data on component mount
  useEffect(() => {
    fetchSearchLanding().then((data) => setLandingData(data));
  }, []);

  // Execute debounced search when searchQuery changes
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults({ query: "", games: [], categories: [], loading: false });
      return;
    }

    setSearchResults((prev) => ({ ...prev, loading: true }));
    const cancel = debouncedSearch(searchQuery, (res) => {
      setSearchResults({
        ...res,
        loading: false,
      });
    });

    return () => cancel();
  }, [searchQuery]);

  const toggleFaq = (index: number) => {
    setOpenFaqs((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
    );
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      <header
        className="sticky top-0 z-30 flex h-10 items-center px-3 text-header-foreground"
        style={{ backgroundColor: "rgb(247, 247, 248)" }}
      >
        <button
          type="button"
          aria-label="Abrir menú"
          onClick={() => setSidebarOpen((v) => !v)}
          className="-ml-1 mr-1 cursor-pointer rounded-md p-1 transition-colors duration-150 hover:bg-header-hover md:hidden"
        >
          <Menu className="size-[18px]" />
        </button>

        <div
          className="flex h-10 w-[175px] shrink-0 cursor-pointer items-center justify-start"
          onClick={() => setActiveView("home")}
        >
          <img
            src={ROBLOX_LOGO_URL}
            alt="Roblox"
            width={122}
            height={40}
            onError={(e) => {
              (e.target as HTMLImageElement).src = DEFAULT_ROBLOX_LOGO_SVG;
            }}
            className="h-10 w-[122px] object-contain"
          />
        </div>

        <nav className="hidden h-8 shrink-0 items-center lg:flex">
          <ul
            className="m-0 flex h-8 items-center list-none p-0"
            style={{ width: "623.3px", height: "32px", marginLeft: "-24px" }}
          >
            {TOP_NAV.map((label) => (
              <li
                key={label}
                className="flex h-8 shrink-0 items-center justify-center"
                style={{ width: `${NAV_WIDTHS[label]}px`, height: "32px" }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setActiveView("home");
                  }}
                  style={{
                    fontFamily:
                      '"Builder Sans", "Helvetica Neue", Helvetica, Arial, "Lucida Grande", sans-serif',
                    fontWeight: 500,
                    fontSize: "16px",
                    color: "#202227",
                  }}
                  className="flex h-full w-full cursor-pointer items-center justify-center border-b-2 border-transparent transition-colors duration-150 hover:border-[#202227]"
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="relative hidden h-[28px] min-w-0 w-full max-w-[474.25px] shrink md:block">
          <Search
            className="pointer-events-none absolute left-[10px] top-1/2 z-10 size-[18px] -translate-y-1/2 text-[rgb(118,121,133)]"
            strokeWidth={2}
          />
          <input
            id="navbar-search-input"
            type="search"
            name="search-bar"
            data-testid="navigation-search-input-field"
            placeholder="Buscar"
            aria-label="Buscar"
            maxLength={120}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onClick={() => setSearchFocused(true)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === "Escape") {
                setSearchFocused(false);
              }
            }}
            className="form-control input-field new-input-field flex h-[28px] w-full items-center rounded-[8px] border border-[rgba(27,37,75,0.12)] bg-[rgba(27,37,75,0.08)] py-[5px] pl-[33px] pr-[30px] font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[16px] font-normal leading-[22.4px] text-[rgb(32,34,39)] outline-none transition-all duration-150 placeholder:font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] placeholder:text-[rgb(118,121,133)] focus:border-[rgba(27,37,75,0.24)] focus:bg-white focus:shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSearchQuery("");
              }}
              className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full p-0.5 text-[rgb(118,121,133)] hover:bg-neutral-200 hover:text-black"
            >
              <X className="size-3.5" />
            </button>
          )}

          {searchFocused && (
            <>
              <div
                className="fixed inset-0 z-40 bg-black/10"
                onClick={() => setSearchFocused(false)}
              />
              <div
                className={`absolute -left-[220px] top-[calc(100%+8px)] z-50 w-[800px] max-w-[90vw] overflow-hidden rounded-[8px] border border-[#d8d8dc] bg-white shadow-[0_1px_4px_rgba(25,25,25,0.3)] text-[#202227] ${
                  searchQuery.trim() === "" ? "p-[15px_15px_18px]" : "py-0"
                }`}
              >
                {searchQuery.trim() === "" ? (
                  <section className="search-landing-container">
                    {/* Visitadas recientemente */}
                    <div className="mb-4">
                      <div className="mb-2.5">
                        <h2 className="font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,sans-serif] text-[20px] font-bold leading-[28px] text-[#202227]">
                          <span>Visitadas recientemente</span>
                        </h2>
                      </div>
                      <div className="flex gap-3.5 overflow-x-auto pb-1 scrollbar-none">
                        {landingData.recentlyVisited.map((game) => (
                          <div
                            key={game.universeId}
                            onClick={() => {
                              setSearchQuery(game.name);
                              setSearchFocused(false);
                            }}
                            className="w-[140px] shrink-0 cursor-pointer group"
                          >
                            <div className="relative mb-1.5 aspect-square overflow-hidden rounded-[8px] bg-[rgba(27,37,75,0.12)]">
                              <img
                                src={game.imageUrl}
                                alt={game.name}
                                className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                                onError={(e) => {
                                  (e.target as HTMLImageElement).src =
                                    "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=150&h=150&fit=crop";
                                }}
                              />
                            </div>
                            <div className="font-['Builder_Sans',sans-serif] text-[15px] font-bold leading-[22.4px] text-[#202227] line-clamp-2 h-[45px]">
                              {game.name}
                            </div>
                            <div className="mt-1 flex items-center gap-2 font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[12px] font-medium leading-[18px] text-[#494D5A] antialiased">
                              <span className="flex items-center gap-1">
                                <IconVotesGray />
                                <span className="font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[12px] font-medium leading-[18px] text-[#494D5A] border-0 rounded-none outline-none">
                                  {game.rating}%
                                </span>
                              </span>
                              <span className="flex items-center gap-1">
                                <IconPlayingCountsGray />
                                <span className="font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[12px] font-medium leading-[18px] text-[#494D5A] border-0 rounded-none outline-none">
                                  {game.playerCount >= 1000
                                    ? `${(game.playerCount / 1000).toFixed(1)}K`
                                    : game.playerCount}
                                </span>
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Intenta buscar */}
                    <div>
                      <div className="mb-2">
                        <h2 className="font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,sans-serif] text-[20px] font-bold leading-[28px] text-[#202227]">
                          <span>Intenta buscar</span>
                        </h2>
                      </div>
                      <TrySearchingCarousel
                        tags={landingData.trySearching}
                        onSelectTag={(tag) => {
                          setSearchQuery(tag);
                          setSearchFocused(false);
                        }}
                      />
                    </div>
                  </section>
                ) : (
                  <div className="flex flex-col py-1">
                    {/* Live Game Match Cards inside Search Dropdown */}
                    {searchResults.games.length > 0 && (
                      <div className="border-b border-[#e8e8ec] p-3">
                        <div className="mb-2 text-[13px] font-bold uppercase tracking-wider text-[#656874]">
                          Experiencias encontradas ({searchResults.games.length})
                        </div>
                        <div className="grid grid-cols-2 gap-2.5">
                          {searchResults.games.map((g) => (
                            <div
                              key={g.universeId}
                              onClick={() => {
                                setSearchQuery(g.name);
                                setSearchFocused(false);
                              }}
                              className="flex cursor-pointer items-center gap-2.5 rounded-lg p-1.5 hover:bg-[#f2f2f4]"
                            >
                              <img
                                src={g.imageUrl}
                                alt={g.name}
                                className="size-11 rounded-md object-cover"
                              />
                              <div className="min-w-0 flex-1">
                                <div className="truncate text-[14px] font-bold text-[#19191c]">
                                  {g.name}
                                </div>
                                <div className="flex items-center gap-2 text-[11px] text-[#656874]">
                                  <span>👍 {g.rating}%</span>
                                  <span>👤 {g.playerCount.toLocaleString()}</span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {searchResults.categories.map((item, idx) => {
                      return (
                        <div
                          key={idx}
                          onClick={() => {
                            setSearchQuery(item.queryText);
                            setSearchFocused(false);
                          }}
                          className="group flex w-full cursor-pointer items-center gap-3.5 px-4 py-2.5 transition-colors hover:bg-[#e8e8ec] active:bg-[#dddde2]"
                        >
                          {item.iconType === "play" && (
                            <svg
                              className="size-[20px] shrink-0 text-[#202227]"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <circle cx="12" cy="12" r="9" />
                              <polygon points="10 8 16 12 10 16 10 8" fill="currentColor" />
                            </svg>
                          )}
                          {item.iconType === "person" && (
                            <User
                              className="size-[20px] shrink-0 text-[#202227]"
                              strokeWidth={1.8}
                            />
                          )}
                          {item.iconType === "bag" && (
                            <ShoppingBag
                              className="size-[20px] shrink-0 text-[#202227]"
                              strokeWidth={1.8}
                            />
                          )}
                          {item.iconType === "community" && (
                            <Users
                              className="size-[20px] shrink-0 text-[#202227]"
                              strokeWidth={1.8}
                            />
                          )}
                          {item.iconType === "store" && (
                            <svg
                              className="size-[20px] shrink-0 text-[#202227]"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M3 3v18h18" />
                              <path d="M18 17V9" />
                              <path d="M13 17V5" />
                              <path d="M8 17v-3" />
                            </svg>
                          )}
                          <div className="font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,sans-serif] text-[15px] font-normal leading-tight text-[#19191c]">
                            <span className="font-bold">{item.queryText}</span>{" "}
                            <span className="text-[#656874]">en {item.category}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        <div className="hidden min-w-0 shrink grow basis-[275px] md:block" />

        <div className="ml-auto flex h-10 w-[292.109px] min-w-[292.109px] shrink-0 items-center justify-end gap-2.5">
          <span className="ml-[8px] mr-[20px] hidden items-center gap-2 sm:flex">
            <img
              src={AVATAR_URL}
              alt=""
              onError={(e) => {
                (e.target as HTMLImageElement).src = DEFAULT_AVATAR_SVG;
              }}
              className="size-[26px] rounded-full border border-border object-cover"
            />
            <span className="text-[13px] font-medium leading-none text-header-foreground">
              LauBenix
            </span>
            <VerifiedBadgeIcon className="-ml-1 size-[16px] shrink-0 text-[rgb(32,34,39)]" />
          </span>
          <button
            type="button"
            aria-label="Notificaciones"
            className="relative mr-[10px] flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-[10px] transition-colors duration-150 hover:bg-header-hover"
          >
            <NotificationBellIcon className="size-[26px] text-header-foreground" />
            <span className="absolute right-0.5 top-0.5 flex size-3.5 items-center justify-center rounded-full bg-destructive text-[9px] font-bold text-destructive-foreground">
              2
            </span>
          </button>
          <div className="relative">
            <li
              id="navbar-robux"
              className="navbar-icon-item relative block list-none h-[40px] w-[62px] p-[2px]"
            >
              <button
                type="button"
                className="btn-navigation-nav-robux-md inline-flex h-[36px] w-[58px] cursor-pointer items-center justify-center rounded-[8px] p-[4px] text-[rgb(106,111,129)] transition-colors duration-150 hover:bg-[#e3e3e5]"
                aria-label={`Robux: ${balance}`}
                aria-haspopup="true"
                onClick={() => setRobuxMenuOpen((prev) => !prev)}
              >
                <span
                  id="nav-robux-icon"
                  className="nav-robux-icon rbx-menu-item relative flex items-center justify-center"
                  suppressHydrationWarning
                >
                  <span
                    id="nav-robux"
                    className="icon-robux-28x28 roblox-popover-close block h-[30px] w-[30px]"
                  >
                    <NavRobuxIcon className="mb-0 h-[30px] w-[30px] pb-[5px] shrink-0 text-[rgb(32,34,39)]" />
                  </span>
                  <span
                    id="nav-robux-amount"
                    className="rbx-text-navbar-right mx-[3px] my-0 block p-0 font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[16px] font-medium leading-[16px] antialiased"
                    style={{
                      color: "#202227",
                      fontStretch: "100%",
                      wordSpacing: "0px",
                    }}
                  >
                    {formatRobux(balance)}
                  </span>
                  <span className="notification-red robux-badge hidden" />
                </span>
              </button>
            </li>

            {robuxMenuOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setRobuxMenuOpen(false)} />
                <div className="absolute -right-[38px] top-full z-50 mt-[8px] w-[243px]">
                  <div className="absolute -top-[6px] right-[63px] size-0 border-x-[6px] border-x-transparent border-b-[6px] border-b-[#f7f7f8]" />
                  <ul
                    id="robux-popover-menu"
                    className="border border-black/5 flex h-[129px] w-[243px] flex-col overflow-hidden rounded-[8px] bg-[#f7f7f8] py-0 shadow-[0_4px_16px_rgba(0,0,0,0.12)]"
                  >
                    {[
                      {
                        label: "Comprar Robux",
                        onClick: () => {
                          setModalOpen(true);
                          setRobuxMenuOpen(false);
                        },
                      },
                      {
                        label: "Mis transacciones",
                        onClick: () => {
                          setActiveView("transactions");
                          setRobuxMenuOpen(false);
                        },
                      },
                      {
                        label: "Canjear códigos de Roblox",
                        onClick: () => setRobuxMenuOpen(false),
                      },
                    ].map((item) => (
                      <li key={item.label} className="flex-1 w-full">
                        <button
                          type="button"
                          onClick={item.onClick}
                          className="rbx-menu-item flex h-full w-full items-center px-[18px] text-left font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[16px] font-normal leading-[28px] text-[#4f5466] transition-colors hover:bg-[rgb(220,221,225)] hover:text-[#19191c]"
                        >
                          {item.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              aria-label="Configuración"
              onClick={() => setSettingsOpen((prev) => !prev)}
              className="mr-[5px] flex size-[32px] cursor-pointer items-center justify-center rounded-[10px] transition-colors duration-150 hover:bg-header-hover"
            >
              <SettingsGearIcon className="size-[26px] text-header-foreground" />
            </button>

            {settingsOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setSettingsOpen(false)} />
                <ul
                  id="settings-popover-menu"
                  className="absolute -right-[2px] top-full z-50 mt-[18px] w-[185px] overflow-hidden rounded-[4px] bg-[#f7f7f8] shadow-[0_4px_16px_rgba(0,0,0,0.12)]"
                >
                  {[
                    "Configuración",
                    "Inicio de sesión rápido",
                    "Ayuda y seguridad",
                    "Cambiar cuentas",
                    "Cerrar sesión",
                  ].map((item) => (
                    <li key={item} className="h-[43px] w-full">
                      <a
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          setSettingsOpen(false);
                        }}
                        className="rbx-menu-item flex h-[43px] w-full items-center px-[12px] text-left font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,sans-serif] text-[16px] font-normal leading-[22.8571px] text-[rgb(73,77,90)] transition-colors hover:bg-[rgb(220,221,225)]"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </header>

      <div className="flex items-start">
        <aside
          className={`${sidebarOpen ? "block" : "hidden"} shrink-0 border-b border-[#DFE0E3] bg-white md:sticky md:top-10 md:block md:w-[288px] overflow-hidden md:border-b-0 md:border-r`}
        >
          <div
            className="flex h-full flex-col px-4 py-3"
            style={{ width: "288px", height: "908px" }}
          >
            <nav className="flex flex-col gap-1" style={{ height: "618px" }}>
              {NAV.map((item) =>
                item.type === "profile" ? (
                  <button
                    key={item.username}
                    type="button"
                    className="flex h-[44px] w-full items-center gap-4 rounded-lg px-2 text-left transition-colors hover:bg-[#F2F3F5]"
                  >
                    <span className="flex size-[28px] shrink-0 items-center justify-center">
                      <img
                        src={item.avatar}
                        alt={item.username}
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = DEFAULT_AVATAR_SVG;
                        }}
                        className="size-[28px] rounded-full object-cover"
                        loading="lazy"
                      />
                    </span>
                    <span className="flex min-w-0 items-center gap-1.5">
                      <span
                        style={{
                          fontFamily:
                            '"Builder Sans", "Helvetica Neue", Helvetica, Arial, sans-serif',
                          fontSize: "16px",
                          fontWeight: 700,
                          color: "#202227",
                          lineHeight: "22.4px",
                        }}
                        className="truncate"
                      >
                        {item.username}
                      </span>
                      {item.verified ? (
                        <RobloxPlusIcon className="size-[18px] shrink-0 text-[#202227]" />
                      ) : null}
                    </span>
                  </button>
                ) : (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      setActiveView("home");
                    }}
                    className="flex h-[44px] w-full items-center gap-4 rounded-lg px-2 text-left transition-colors hover:bg-[#F2F3F5]"
                  >
                    <span className="flex size-[28px] shrink-0 items-center justify-center">
                      <item.icon
                        style={{ color: "#202227" }}
                        className={`shrink-0 ${
                          item.label === "Roblox Plus" ? "size-[26px]" : "size-[24px]"
                        }`}
                      />
                    </span>
                    <span
                      style={{
                        fontFamily:
                          '"Builder Sans", "Helvetica Neue", Helvetica, Arial, sans-serif',
                        fontSize: "16px",
                        fontWeight: 700,
                        color: "#202227",
                        lineHeight: "22.4px",
                      }}
                      className="min-w-0 truncate"
                    >
                      {item.label}
                    </span>
                    {item.badge ? (
                      <span className="ml-auto flex size-[22px] shrink-0 items-center justify-center rounded-full bg-[#1F1F1F] font-['Builder_Sans',sans-serif] text-[12px] font-semibold text-white">
                        {item.badge}
                      </span>
                    ) : null}
                  </button>
                ),
              )}
            </nav>
          </div>
        </aside>

        {activeView === "transactions" ? (
          <div className="relative min-w-0 flex-1 overflow-x-clip">
            <MisTransacciones
              username="fadiaan_saip"
              balance={balance}
              onBack={() => setActiveView("home")}
              onBuyRobux={() => setActiveView("home")}
            />
          </div>
        ) : (
          <div className="relative min-w-0 flex-1 overflow-x-clip">
            {!checkoutPack && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-0 flex justify-center"
              >
                <div
                  className="h-[350px] w-full max-w-[1050px] overflow-hidden"
                  style={{
                    backgroundImage: `url(/fondo-buy-robux-light.png)`,
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "top center",
                    backgroundSize: "contain",
                    WebkitMaskImage:
                      "linear-gradient(to right, transparent 0%, #000 12%, #000 88%, transparent 100%)",
                    maskImage:
                      "linear-gradient(to right, transparent 0%, #000 12%, #000 88%, transparent 100%)",
                  }}
                />
              </div>
            )}
            <main
              className="relative mx-auto w-full max-w-[1200px] px-4 py-8"
              suppressHydrationWarning
            >
              {!checkoutPack && (
                <div className="relative mb-2 flex justify-end">
                  <div
                    className="flex w-fit items-center gap-4 rounded-full"
                    style={{
                      backgroundColor: "rgb(247, 247, 248)",
                      padding: "12px 20px",
                      paddingLeft: "20px",
                      transform: "translateX(70px)",
                    }}
                  >
                    <span className="flex items-center gap-1">
                      <RobuxIcon className="size-6" style={{ color: "rgb(32, 34, 39)" }} />
                      <span
                        style={{
                          fontFamily: '"Builder Extended", "Builder Sans", sans-serif',
                          fontSize: "24px",
                          fontWeight: 700,
                          fontStyle: "normal",
                          lineHeight: "33.6px",
                          letterSpacing: "normal",
                          textTransform: "none",
                          whiteSpace: "nowrap",
                          fontKerning: "auto",
                          WebkitFontSmoothing: "antialiased",
                          MozOsxFontSmoothing: "grayscale",
                          textRendering: "geometricPrecision",
                          color: "#1f1f1f",
                        }}
                      >
                        {formatRobuxCounter(balance)}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setModalOpen(true)}
                      className="flex items-center justify-center gap-1 transition-colors"
                      style={{
                        height: "32px",
                        padding: "0 12px 0 8px",
                        backgroundColor: "rgba(27, 37, 75, 0.12)",
                        borderRadius: "8px",
                        fontFamily: '"Builder Sans", "Inter", sans-serif',
                        fontSize: "12px",
                        fontWeight: 600,
                        lineHeight: "12px",
                        color: "rgb(32, 34, 39)",
                      }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 32 32"
                        width="16"
                        height="16"
                        className="shrink-0"
                      >
                        <path
                          d="M27 25.9999C27.5523 25.9999 28 26.4476 28 26.9999C28 27.5522 27.5523 28 27 28H5C4.44772 28 4 27.5522 4 26.9999C4 26.4476 4.44772 25.9999 5 25.9999H27Z"
                          fill="currentColor"
                        />
                        <path
                          d="M15.293 4.29289C15.6835 3.90237 16.3165 3.90237 16.707 4.29289L22.707 10.2929C23.0975 10.6834 23.0975 11.3165 22.707 11.707C22.3165 12.0974 21.6835 12.0974 21.293 11.707L17 7.41399V20.9999C17 21.5522 16.5523 22 16 22C15.4477 22 15 21.5522 15 20.9999V7.41399L10.707 11.707C10.3165 12.0974 9.68347 12.0974 9.29297 11.707C8.90247 11.3165 8.90252 10.6834 9.29297 10.2929L15.293 4.29289Z"
                          fill="currentColor"
                        />
                      </svg>
                      Enviar
                    </button>
                  </div>
                </div>
              )}

              {checkoutPack ? (
                <CheckoutFlow
                  pack={checkoutPack}
                  onCancel={() => setCheckoutPack(null)}
                  onComplete={(amount) => setBalance((b) => b + amount)}
                />
              ) : (
                <>
                  <h1
                    className="relative mx-auto mt-20 max-w-[600px] px-4 text-center text-foreground"
                    style={{
                      fontFamily: '"Builder Extended", sans-serif',
                      fontSize: "56px",
                      fontWeight: 700,
                      fontStyle: "normal",
                      lineHeight: "110%",
                      letterSpacing: "-0.56px",
                    }}
                  >
                    Disfruta de hasta un 25% más de Robux
                  </h1>

                  <section className="mx-auto mt-12 w-full max-w-[752px]">
                    <h2 style={HEADING_STYLE} className="text-foreground">
                      Objeto de bonificación que elegimos para ti
                    </h2>
                    <div className="mt-4 overflow-hidden rounded-2xl bg-card shadow-sm">
                      <div className="relative w-full overflow-hidden rounded-t-2xl">
                        <img src="/bonus-banner.png" alt="" className="block h-auto w-full" />
                        <div
                          className="absolute inset-0"
                          style={{
                            backgroundColor: "rgba(0, 0, 0, 0.35)",
                            backgroundImage:
                              "linear-gradient(90deg, rgb(18, 18, 21) 0%, rgba(18, 18, 21, 0.6) 60%, rgba(18, 18, 21, 0.25) 100%)",
                            backgroundSize: "auto",
                            backgroundPosition: "0% 0%",
                            backgroundRepeat: "repeat",
                          }}
                        />

                        <div className="absolute inset-0 z-10 flex items-center gap-4 px-6 py-4">
                          <img
                            src="/bonus-thumb.png"
                            alt="Dinero x2"
                            width={80}
                            height={80}
                            className="size-[80px] shrink-0 object-contain"
                          />

                          <div className="flex flex-col justify-center">
                            <div className="flex items-center gap-1.5">
                              <span
                                style={{
                                  fontFamily: '"Builder Sans", sans-serif',
                                  fontSize: "16px",
                                  fontWeight: 700,
                                  lineHeight: "22.4px",
                                  wordSpacing: "0px",
                                  fontStretch: "100%",
                                  textRendering: "auto",
                                  WebkitFontSmoothing: "antialiased",
                                  fontKerning: "auto",
                                  color: "#ffffff",
                                }}
                              >
                                [ 🐝 ] Roba un Brainrot
                              </span>
                              <span
                                style={{
                                  width: "16px",
                                  height: "16px",
                                  backgroundImage:
                                    'url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwIDE2IDE2Ij48ZyBmaWxsPSIjZmZmIiBvcGFjaXR5PSIuNSI+PHBhdGggZD0iTTguOTcgNS40NEg3VjRoMS45N3pNOC45NDMgMTJoLTEuODlWNi4zOGgxLjg5eiIvPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTggMTZBOCA4IDAgMSAwIDggMGE4IDggMCAwIDAgMCAxNm0wLTEuNWE2LjUgNi41IDAgMSAwIDAtMTMgNi41IDYuNSAwIDAgMCAw IDEzIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiLz48L2c+PC9zdmc+")',
                                  backgroundSize: "100% 100%",
                                  backgroundPosition: "0% 0%",
                                  backgroundRepeat: "no-repeat",
                                  display: "inline-block",
                                  flexShrink: 0,
                                }}
                              />
                            </div>

                            <span
                              style={{
                                fontFamily: '"Builder Sans", sans-serif',
                                fontSize: "16px",
                                fontWeight: 400,
                                lineHeight: "22.4px",
                                wordSpacing: "0px",
                                fontStretch: "100%",
                                textRendering: "auto",
                                WebkitFontSmoothing: "antialiased",
                                fontKerning: "auto",
                                color: "#ffffff",
                              }}
                            >
                              Dinero x2
                            </span>
                          </div>
                        </div>
                      </div>

                      <div
                        style={{
                          backgroundColor: "rgb(247, 247, 248)",
                          paddingTop: "10px",
                          paddingBottom: "10px",
                        }}
                      >
                        {PACKS.slice(0, 5).map((p) => (
                          <div
                            key={p.amount}
                            style={{ height: ROW_HEIGHT }}
                            className="relative flex items-center gap-x-4 px-6"
                          >
                            <span className="flex items-center gap-[6px] font-['Builder_Sans',sans-serif] text-[28px] font-bold leading-[28px] tracking-[-0.28px] text-[rgb(32,34,39)]">
                              <RobuxIcon className="size-[28px]" />
                              <span>{formatNumber(p.amount)}</span>
                            </span>
                            <span className="relative -ml-2 inline-flex items-center gap-1 font-['Builder_Sans',sans-serif] text-[20px] font-bold leading-[24px] tracking-[-0.2px] text-[rgb(106,111,129)]">
                              <span className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 bg-current" />
                              <RobuxIcon className="size-[24px]" />
                              <span>{formatNumber(p.old)}</span>
                            </span>
                            <span className="absolute left-[280px] inline-flex h-[24px] w-[73px] items-center justify-center rounded-full bg-[rgba(27,37,75,0.08)] font-['Builder_Sans',sans-serif] text-[12px] font-semibold leading-[12px] text-[rgb(32,34,39)] whitespace-nowrap">
                              {p.bonus} más
                            </span>
                            <button
                              type="button"
                              onClick={() => setCheckoutPack(p)}
                              className="ml-auto w-full max-w-[220px] rounded-lg bg-[rgba(27,37,75,0.12)] py-2.5 text-sm font-semibold text-secondary-foreground shadow-sm transition-colors hover:bg-[rgba(27,37,75,0.2)]"
                            >
                              US$ {p.price}
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>

                  <section className="mx-auto mt-12 w-full max-w-[752px]">
                    <h2 style={HEADING_STYLE} className="text-foreground">
                      Paquetes de Robux
                    </h2>
                    <div
                      className="mt-4 overflow-hidden rounded-2xl bg-card shadow-sm"
                      style={{ paddingTop: "10px", paddingBottom: "10px" }}
                    >
                      {PACKS.slice(5).map((p) => (
                        <div
                          key={p.amount}
                          style={{ height: ROW_HEIGHT }}
                          className="relative flex items-center gap-x-4 px-6"
                        >
                          <span className="flex items-center gap-[6px] font-['Builder_Sans',sans-serif] text-[28px] font-bold leading-[28px] tracking-[-0.28px] text-[rgb(32,34,39)]">
                            <RobuxIcon className="size-[28px]" />
                            <span>{formatNumber(p.amount)}</span>
                          </span>
                          <span className="relative -ml-2 inline-flex items-center gap-1 font-['Builder_Sans',sans-serif] text-[20px] font-bold leading-[24px] tracking-[-0.2px] text-[rgb(106,111,129)]">
                            <span className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 bg-current" />
                            <RobuxIcon className="size-[24px]" />
                            <span>{formatNumber(p.old)}</span>
                          </span>
                          <span className="absolute left-[280px] inline-flex h-[24px] w-[73px] items-center justify-center rounded-full bg-[rgba(27,37,75,0.08)] font-['Builder_Sans',sans-serif] text-[12px] font-semibold leading-[12px] text-[rgb(32,34,39)] whitespace-nowrap">
                            {p.bonus} más
                          </span>
                          <button
                            type="button"
                            onClick={() => setCheckoutPack(p)}
                            className="ml-auto w-full max-w-[220px] rounded-lg bg-[rgba(27,37,75,0.12)] py-2.5 text-sm font-semibold text-secondary-foreground shadow-sm transition-colors hover:bg-[rgba(27,37,75,0.2)]"
                          >
                            US$ {p.price}
                          </button>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="mx-auto mt-12 w-full max-w-[752px]">
                    <h2 style={HEADING_STYLE} className="text-foreground">
                      Preguntas frecuentes
                    </h2>
                    <div className="mt-4 flex flex-col gap-4">
                      {FAQ.map((item, i) => (
                        <div
                          key={item.q}
                          className="overflow-hidden rounded-lg border border-[#DFE0E3] bg-card"
                        >
                          <button
                            type="button"
                            onClick={() => toggleFaq(i)}
                            className="flex w-full items-center justify-between px-[24px] py-[24px] text-left"
                          >
                            <span
                              style={{
                                fontFamily: '"Builder Sans", sans-serif',
                                fontSize: "14px",
                                fontWeight: 700,
                                color: "#494D5A",
                                lineHeight: "19.6px",
                              }}
                            >
                              {item.q}
                            </span>
                            <ChevronDown
                              className={`size-5 text-[#202227] transition-transform ${openFaqs.includes(i) ? "rotate-180" : ""}`}
                            />
                          </button>
                          {openFaqs.includes(i) && (
                            <div
                              className="px-[24px] pb-[24px]"
                              style={{
                                fontFamily: '"Builder Sans", sans-serif',
                                fontSize: "14px",
                                fontWeight: 400,
                                color: "#494D5A",
                                lineHeight: "19.6px",
                                whiteSpace: "pre-wrap",
                              }}
                            >
                              {item.a}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>

                  <footer className="mt-8 mx-auto w-full max-w-[1045px] px-5 sm:px-0">
                    <nav className="flex flex-wrap justify-between gap-y-3">
                      {[
                        "Quiénes somos",
                        "Empleo",
                        "Sala de prensa",
                        "Padres",
                        "Comprar tarjetas regalo",
                        "Ayuda",
                        "Términos",
                        "Accesibilidad",
                        "Privacidad",
                      ].map((l) => (
                        <button
                          key={l}
                          type="button"
                          className="transition-colors hover:text-black/80 inline font-['Builder_Sans',sans-serif] text-[16px] font-medium text-[#202227]"
                        >
                          {l}
                        </button>
                      ))}
                    </nav>

                    <div className="mt-4 flex items-center gap-x-8">
                      <button
                        type="button"
                        className="transition-colors hover:text-black/80 inline-flex items-center gap-1 font-['Builder_Sans',sans-serif] text-[16px] font-medium text-[#202227]"
                      >
                        Tus opciones de privacidad
                        <img
                          src="data:image/webp;base64,UklGRrADAABXRUJQVlA4WAoAAAAQAAAAOwAAHAAAQUxQSOsAAAABgGNt2zHnHdaetLadLtmNsQDbdlLbtsqkHpSxbX/zj/U9G4iICSCX4uiiGdPdq8/vTNOFUWLyNGXwlFk4ZSf9ye6pKm4tXN+UK90IXLBwPxfgImDPArjr70Q5b4GcUTiUWjCFYiJKvAaxXMaTqMcC2yUKP8I5DM39x/nPmrAAjxqQ9LdIdy9Ir3dI9yYk4zTSZBHDYfnRpzgnkZIhnAExpd+j3KYSiepQqkVEpF3HWNWQY/gBwn4YOY/Y5m8znFz7tT7z9dTsR+5KMkdvBF6Em+EMMXkoTyvfPv/6Z+6aBc/N/1/n22WpcnIJAFZQOCCeAgAAsA4AnQEqPAAdAD6ROJhIJaMiITAb+ACwEglsAJ0yhHXno/mCVb+y7BwXfr7x7eqjbAeYD9bPVz9BvlAdYb6AHlp/uB8G3+A/4Pphu/TXQhi//S809EB69BEZldQNIV/eNVlDmUDW33lPn0iGBlkHEoP7xzvxv4W7IPVKwg+gAO9wOYzsI8BSlu/ljXZqxJsDV2tD+qayuJoxUFkUptaQf93n7fV4hUgJ+Uf/kpj4AqJAtsX5hJKtHHJlA0l7tylf+1SOJ1un0rrDm2Up4a6mCFRb/+W/vzfxAH3D9myHP/NfjX7ifoc/H7vgudmvtLqz+hb9lyHGakbAh+at5OqNY8Lo7/c/Rd1YFFWBSYBdcwPiQzjecF1Xv8R2dj9vKtM9tG+6SEBuPEV31LvRnBpXZ2XjpXFA9v38V7MMCzD2xxa06JeC+cVPiHvpVzfH8c63KCGOBFLltx9UIWiwO/c0fNzieqYIEsY2OIkx/wrhbV4GMtEp1U/7N3a7/Qq9r/h+LEI8sYOrGm1MU2P/BL4fYeBDZFMdJZ519a6U9S4K0wTMro82cnTukNfm7VyZ5hONbhEmAOc3OOYiFKgqzFC716CnyAatzIyDr0CosyN1Uh1epW+K2w7UmZ36T6i2+3vzCUz+pCLHl5zfc3yHC5sTR9yT368/W2zLQGXLxDmulSMj6HAO2VABHUwOJFjwIZT/+SB3RcruT4FqGiItnt6evy0vY4eSL9ALvRwkehZMB6Xj/2dzV507O+xEyOf7DL0zpSV3B/Oxz2jju+fUOFvOLM2J+VLuONA8wTfqy78vrhQfIVlpkdzQ+ZzJ3vL/FVZIgcqzYBBbKgUTEjq/+jSvW3vcOy7IA539GoeB3ydM4gyDy0h9FTsf9CO0fQAAAA=="
                          alt=""
                          className="h-[18px]"
                        />
                      </button>
                      <button
                        type="button"
                        className="transition-colors hover:text-black/80 inline font-['Builder_Sans',sans-serif] text-[16px] font-medium text-[#202227] ml-[235px]"
                      >
                        Mapa del sitio
                      </button>
                    </div>

                    <div className="mt-8 flex flex-col border-t border-[#DFE0E3] pt-6 sm:flex-row sm:items-start justify-between w-full">
                      <select
                        aria-label="Idioma"
                        className="shrink-0 rounded-md border border-[#B8B9BD] bg-white px-3 outline-none"
                        style={{
                          fontFamily:
                            '"Builder Sans", "Helvetica Neue", Helvetica, Arial, "Lucida Grande", sans-serif',
                          fontSize: "16px",
                          fontWeight: 500,
                          color: "#202227",
                          width: "260px",
                          height: "38px",
                          appearance: "none",
                          backgroundImage:
                            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23202227' stroke-width='1.5'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19.5 8.25l-7.5 7.5-7.5-7.5'/%3E%3C/svg%3E\")",
                          backgroundRepeat: "no-repeat",
                          backgroundPosition: "right 12px center",
                          backgroundSize: "16px",
                        }}
                      >
                        <option>Español (España)</option>
                        <option>English (US)</option>
                        <option>Português (Brasil)</option>
                      </select>
                      <p
                        className="text-footer footer-note mt-4 sm:mt-0"
                        style={{
                          fontFamily:
                            '"Builder Sans", "Helvetica Neue", Helvetica, Arial, "Lucida Grande", sans-serif',
                          fontSize: "10px",
                          fontWeight: 500,
                          color: "#494D5A",
                          lineHeight: "15px",
                          margin: "0px 0px 0px 24px",
                          maxWidth: "760.5px",
                        }}
                      >
                        ©2026 Roblox Corporation. Roblox, el logotipo de Roblox y Powering
                        Imagination son algunas de nuestras marcas registradas y no registradas en
                        los Estados Unidos y otros países.
                      </p>
                    </div>
                  </footer>
                </>
              )}
            </main>
          </div>
        )}
      </div>

      <SendCreditsModal
        open={modalOpen && activeView === "home"}
        onClose={() => setModalOpen(false)}
        balance={balance}
        onSend={(amount) => setBalance((b) => b - amount)}
      />
    </div>
  );
}
