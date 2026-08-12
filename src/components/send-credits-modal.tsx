import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Info, Loader2, Users, X } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { getRobloxUserDetails, searchRobloxUsers } from "@/lib/roblox.functions";
import { RobloxPlusIcon } from "@/components/nav-icons";
import { RobuxIcon } from "@/components/robux-icon";

export type MockUser = {
  id: string;
  displayName: string;
  username: string;
  joinedYear: number;
  mutualFriends: number;
  userId?: number;
  avatarUrl?: string | null;
};

function Coin({ className = "size-5" }: { className?: string }) {
  return <RobuxIcon className={className} />;
}

const withCommas = (n: number) => n.toLocaleString("en-US");

function Avatar({ user, size = 48 }: { user: MockUser; size?: number }) {
  if (user.avatarUrl) {
    return (
      <img
        src={user.avatarUrl}
        alt={user.displayName}
        width={size}
        height={size}
        className="shrink-0 rounded-full bg-muted object-cover"
        style={{ width: size, height: size }}
      />
    );
  }
  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-full bg-muted font-semibold text-muted-foreground"
      style={{ width: size, height: size, fontSize: size / 2.6 }}
    >
      {user.displayName.charAt(0).toUpperCase()}
    </div>
  );
}

function UserRow({
  user,
  onSelect,
  compact = false,
}: {
  user: MockUser;
  onSelect: (u: MockUser) => void;
  compact?: boolean;
}) {
  if (compact) {
    return (
      <button
        type="button"
        onClick={() => onSelect(user)}
        className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-left transition-colors duration-150 hover:bg-muted"
      >
        <Avatar user={user} size={36} />
        <span className="min-w-0 leading-tight">
          <span className="block truncate text-sm font-medium text-foreground">
            {user.displayName}
          </span>
          <span className="block truncate text-xs text-muted-foreground">@{user.username}</span>
        </span>
      </button>
    );
  }
  return (
    <button
      type="button"
      onClick={() => onSelect(user)}
      className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 text-left transition-colors duration-150 hover:bg-muted"
    >
      <Avatar user={user} />
      <span className="min-w-0">
        <span className="block truncate font-medium text-foreground">{user.displayName}</span>
        <span className="block truncate text-sm text-muted-foreground">@{user.username}</span>
      </span>
    </button>
  );
}

export function SendCreditsModal({
  open,
  onClose,
  balance,
  onSend,
}: {
  open: boolean;
  onClose: () => void;
  balance: number;
  onSend: (amount: number) => void;
}) {
  const [step, setStep] = useState(1);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<MockUser | null>(null);
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const amountRef = useRef<HTMLInputElement>(null);
  const [sent, setSent] = useState(0);
  const [results, setResults] = useState<MockUser[]>([]);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const cacheRef = useRef<Map<string, MockUser[]>>(new Map());
  const requestIdRef = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const search = useServerFn(searchRobloxUsers);
  const loadDetails = useServerFn(getRobloxUserDetails);

  useEffect(() => {
    if (open) {
      setStep(1);
      setQuery("");
      setSelected(null);
      setAmount("");
      setLoading(false);
      setResults([]);
      setSearching(false);
      setSearchError(null);

      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [open]);

  useEffect(() => {
    if (open && step === 2) amountRef.current?.focus();
  }, [open, step]);

  useEffect(() => {
    const term = query.trim();
    if (term.length < 2) {
      requestIdRef.current += 1;
      setResults([]);
      setSearching(false);
      setSearchError(null);
      return;
    }

    const cached = cacheRef.current.get(term.toLowerCase());
    if (cached) {
      requestIdRef.current += 1;
      setResults(cached);
      setSearching(false);
      setSearchError(null);
      return;
    }

    setSearching(true);
    setSearchError(null);
    const timer = setTimeout(() => {
      // cancela cualquier búsqueda anterior ignorando su resultado
      requestIdRef.current += 1;
      const requestId = requestIdRef.current;
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;
      search({ data: { keyword: term }, signal: controller.signal })
        .then((users) => {
          if (requestId !== requestIdRef.current) return;
          const mapped = users as MockUser[];
          if (mapped.length > 0) cacheRef.current.set(term.toLowerCase(), mapped);
          setResults(mapped);
          setSearching(false);
        })
        .catch(() => {
          if (requestId !== requestIdRef.current || controller.signal.aborted) return;
          setResults([]);
          setSearchError("Usuario no encontrado");
          setSearching(false);
        });
    }, 300);

    return () => clearTimeout(timer);
  }, [query, search]);

  if (!open) return null;

  const numeric = Number(amount) || 0;
  const insufficient = numeric > balance;

  const pick = (u: MockUser) => {
    setSelected(u);
    setQuery(u.username);
    setResults([]);
    setStep(2);
    if (u.userId) {
      loadDetails({ data: { userId: u.userId } })
        .then((d) =>
          setSelected((prev) =>
            prev && prev.id === u.id
              ? { ...prev, joinedYear: d.joinedYear, mutualFriends: d.friends }
              : prev,
          ),
        )
        .catch(() => undefined);
    }
  };

  const confirm = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(numeric);
      onSend(numeric);
      setStep(4);
    }, 1500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/60 p-4 pt-[200px]"
      onClick={onClose}
    >
      <div
        className={`flex w-[480px] max-w-full flex-col overflow-hidden rounded-[20px] bg-white p-6 shadow-2xl ${
          step === 1 ? "h-[458.41px]" : ""
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between">
          <div className="flex flex-row items-center gap-1">
            <span
              aria-hidden="true"
              data-testid="foundation-web-icon"
              className="grow-0 shrink-0 basis-auto icon icon-regular-roblox-plus size-[var(--icon-size-large,24px)] inline-flex items-center justify-center text-[rgb(32,34,39)]"
            >
              <RobloxPlusIcon className="size-[24px] text-[rgb(32,34,39)]" />
            </span>
            <h2 className="font-['Builder_Sans',sans-serif] text-[20px] font-bold leading-[24px] tracking-[-0.2px] text-[rgb(32,34,39)]">
              Enviar Robux
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 font-semibold leading-none text-[#1f1f1f]">
              <Coin className="size-5" />
              <span className="leading-none">{withCommas(balance)}</span>
            </span>

            <button
              type="button"
              aria-label="Cerrar"
              onClick={onClose}
              className="rounded-lg p-1 text-muted-foreground transition-colors hover:bg-muted"
            >
              <X className="size-5" />
            </button>
          </div>
        </div>

        {step === 1 && (
          <div className="relative">
            <input
              type="text"
              maxLength={30}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por nombre de usuario"
              className="h-[48px] w-full rounded-[10px] border border-[rgba(27,37,75,0.5)] bg-transparent px-4 font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,sans-serif] text-[16px] font-normal text-[rgb(32,34,39)] shadow-none outline-none transition placeholder:text-[rgba(27,37,75,0.5)] focus:border-[rgba(27,37,75,0.5)] focus:ring-1 focus:ring-[rgba(27,37,75,0.5)]"
            />
            {searching && (
              <Loader2 className="pointer-events-none absolute right-3 top-3.5 size-5 animate-spin text-muted-foreground" />
            )}
            {!searching && query.length > 0 && (
              <button
                type="button"
                aria-label="Limpiar búsqueda"
                onClick={() => setQuery("")}
                className="absolute right-3 top-3.5 cursor-pointer rounded-full p-0.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            )}
            {query.trim().length >= 2 && !searching && (
              <div className="absolute left-0 top-[56px] z-10 max-h-[300px] w-full overflow-y-auto rounded-xl border border-border bg-popover p-1.5 shadow-lg">
                {results.length > 0 ? (
                  results.map((u) => <UserRow key={u.id} user={u} onSelect={pick} compact />)
                ) : (
                  <p className="px-3 py-2.5 text-sm text-muted-foreground">
                    {searchError ?? "Usuario no encontrado"}
                  </p>
                )}
              </div>
            )}
          </div>
        )}

        {step === 2 && selected && (
          <div className="text-center">
            <div className="mx-auto mb-3 w-fit">
              <Avatar user={selected} size={80} />
            </div>
            <p className="text-lg font-semibold text-foreground">{selected.displayName}</p>
            <div className="mt-6 flex items-center justify-center gap-2">
              <Coin className="size-14" />
              <input
                ref={amountRef}
                inputMode="numeric"
                aria-label="Cantidad de Robux"
                value={amount}
                onChange={(e) => setAmount(e.target.value.replace(/\D/g, "").slice(0, 6))}
                placeholder="0"
                className="w-32 border-none bg-transparent text-center text-5xl font-bold text-foreground outline-none placeholder:text-muted-foreground/50"
              />
            </div>

            {insufficient && (
              <p className="mt-2 text-sm font-medium text-destructive">Saldo insuficiente</p>
            )}
            <div className="mt-6 flex justify-center gap-2">
              {[25, 50, 100, 200].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setAmount(String(v))}
                  className="flex items-center gap-1.5 rounded-lg bg-[#c9c9ce] px-4 py-2 font-medium text-foreground transition-colors hover:bg-[#bcbcc2]"
                >
                  <Coin className="size-4" />
                  {v}
                </button>
              ))}
            </div>
            <button
              type="button"
              disabled={numeric <= 0 || insufficient}
              onClick={() => setStep(3)}
              className="mt-6 h-12 w-full rounded-lg bg-brand font-semibold text-brand-foreground transition-colors hover:bg-brand/90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Siguiente
            </button>
            <p className="mt-4 text-sm text-muted-foreground">
              Los Robux se envían al instante sin comisiones
            </p>
          </div>
        )}

        {step === 3 && selected && (
          <div>
            <div className="rounded-xl bg-muted p-4 text-center">
              <div className="mx-auto mb-2 w-fit">
                <Avatar user={selected} size={64} />
              </div>
              <p className="font-semibold text-foreground">{selected.displayName}</p>
              <p className="text-sm text-muted-foreground">@{selected.username}</p>
              <div className="mt-3 flex justify-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Users className="size-4" /> 0 amistades en común
                </span>
                <span className="flex items-center gap-1.5">
                  <Info className="size-4" /> Se unió en {selected.joinedYear}
                </span>
              </div>
            </div>
            <div className="mt-4 rounded-xl bg-muted p-5 text-center">
              <div className="flex items-center justify-center gap-2">
                <Coin className="size-10" />
                <span className="text-5xl font-bold leading-none text-foreground">
                  {withCommas(numeric)}
                </span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                El destinatario recibirá {withCommas(numeric)} Robux.
              </p>
            </div>
            <div className="mt-4 flex gap-3">
              <button
                type="button"
                disabled={loading}
                onClick={confirm}
                className="flex h-11 flex-1 items-center justify-center rounded-lg bg-brand font-semibold text-brand-foreground transition-colors hover:bg-brand/90 disabled:opacity-70"
              >
                {loading ? <Loader2 className="size-5 animate-spin" /> : "Confirmar"}
              </button>
              <button
                type="button"
                disabled={loading}
                onClick={() => setStep(2)}
                className="h-11 flex-1 rounded-lg bg-muted font-semibold text-foreground transition-colors hover:bg-border"
              >
                Editar
              </button>
            </div>
            <p className="mt-4 text-[11px] leading-snug text-muted-foreground">
              Necesitas una comprobación de edad o el consentimiento de tus padres para enviar
              Robux. Una vez que envíes Robux, no podrás cancelar la acción.
            </p>
          </div>
        )}

        {step === 4 && (
          <div className="flex flex-col items-center pt-3 pb-1 text-center">
            <CheckCircle2 className="size-[52px] text-[#393b44]" strokeWidth={1.5} />
            <p className="mt-4 font-['Builder_Sans',sans-serif] text-[16px] font-normal text-[#202227]">
              Enviaste {withCommas(sent)} Robux
            </p>

            <button
              type="button"
              onClick={onClose}
              className="mt-7 h-[48px] w-full rounded-[12px] bg-[#3860fb] font-medium text-white transition-colors hover:bg-[#2f52eb]"
            >
              Aceptar
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
