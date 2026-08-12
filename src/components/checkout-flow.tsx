import { useEffect, useState } from "react";
import { RobuxIcon } from "@/components/robux-icon";

export type Pack = {
  amount: number;
  old: number;
  bonus: number;
  price: string;
};

type Stage = "method" | "paypal" | "loading" | "authorizing" | "done";

function Coin({ className = "size-6" }: { className?: string }) {
  return <RobuxIcon className={className} />;
}

function Steps({ active }: { active: number }) {
  return (
    <div className="flex items-center justify-center gap-2">
      {[1, 2, 3].map((n) => (
        <div key={n} className="flex items-center gap-2">
          <span
            className={`flex size-6 items-center justify-center rounded-full text-xs font-semibold ${
              n === active ? "bg-success text-background" : "bg-muted text-muted-foreground"
            }`}
          >
            {n}
          </span>
          {n < 3 && <span className="h-px w-16 bg-border" />}
        </div>
      ))}
    </div>
  );
}

function VisaMark() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="44" height="32" viewBox="0 0 44 32" fill="none">
      <path
        fill="#fff"
        stroke="#d9d9d9"
        d="M39 2.5H5A2.5 2.5 0 0 0 2.5 5v22A2.5 2.5 0 0 0 5 29.5h34a2.5 2.5 0 0 0 2.5-2.5V5A2.5 2.5 0 0 0 39 2.5Z"
      />
      <path
        fill="#172b85"
        fillRule="evenodd"
        d="M14.143 20.968H11.72L9.903 13.89c-.086-.325-.27-.613-.539-.749a7.8 7.8 0 0 0-2.221-.749v-.272h3.903c.54 0 .943.409 1.01.884L13 18.11l2.422-5.99h2.356zm4.981 0h-2.288l1.884-8.847h2.289zm4.846-6.396c.067-.477.47-.75.942-.75a4.2 4.2 0 0 1 2.222.409l.404-1.905a5.7 5.7 0 0 0-2.087-.41c-2.221 0-3.837 1.226-3.837 2.927 0 1.294 1.145 1.973 1.953 2.383.874.408 1.21.68 1.143 1.088 0 .612-.673.885-1.345.885-.809 0-1.617-.204-2.356-.545l-.404 1.906c.808.34 1.682.476 2.49.476 2.49.068 4.039-1.157 4.039-2.994 0-2.315-3.165-2.45-3.165-3.47m11.173 6.396-1.817-8.847h-1.952c-.404 0-.808.272-.943.68l-3.365 8.167h2.356l.47-1.293h2.895l.27 1.293zm-3.432-6.465.672 3.335h-1.885z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function MasterCardMark() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="44" height="32" viewBox="0 32 44 32" fill="none">
      <path
        fill="#fff"
        stroke="#d9d9d9"
        d="M39 34.5H5A2.5 2.5 0 0 0 2.5 37v22A2.5 2.5 0 0 0 5 61.5h34a2.5 2.5 0 0 0 2.5-2.5V37a2.5 2.5 0 0 0-2.5-2.5Z"
      />
      <path
        fill="#ed0006"
        fillRule="evenodd"
        d="M27.345 55.94c4.307 0 7.798-3.605 7.798-8.053s-3.491-8.054-7.798-8.054c-1.93 0-3.697.725-5.06 1.924a7.62 7.62 0 0 0-5.058-1.924c-4.307 0-7.798 3.606-7.798 8.054s3.491 8.053 7.798 8.053c1.93 0 3.697-.724 5.059-1.924a7.62 7.62 0 0 0 5.059 1.924"
        clipRule="evenodd"
      />
      <path
        fill="#f9a000"
        fillRule="evenodd"
        d="M22.286 54.016a8.15 8.15 0 0 0 2.74-6.13 8.15 8.15 0 0 0-2.74-6.129 7.62 7.62 0 0 1 5.058-1.924c4.308 0 7.8 3.606 7.8 8.054s-3.492 8.053-7.8 8.053a7.62 7.62 0 0 1-5.058-1.924"
        clipRule="evenodd"
      />
      <path
        fill="#ff5e00"
        fillRule="evenodd"
        d="M22.286 54.016a8.15 8.15 0 0 0 2.74-6.13 8.15 8.15 0 0 0-2.74-6.129 8.15 8.15 0 0 0-2.74 6.13 8.15 8.15 0 0 0 2.74 6.13"
        clipRule="evenodd"
      />
    </svg>
  );
}

function DiscoverMark() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="44" height="32" viewBox="0 64 44 32" fill="none">
      <path
        fill="#fff"
        stroke="#d9d9d9"
        d="M39 66.5H5A2.5 2.5 0 0 0 2.5 69v22A2.5 2.5 0 0 0 5 93.5h34a2.5 2.5 0 0 0 2.5-2.5V69a2.5 2.5 0 0 0-2.5-2.5Z"
      />
      <path
        fill="#000"
        fillRule="evenodd"
        d="M37.126 77.213c1.242 0 1.925.564 1.925 1.63.062.814-.497 1.504-1.242 1.63l1.677 2.318h-1.304l-1.428-2.256h-.124v2.256h-1.056v-5.578zm-.496 2.57h.31c.683 0 .994-.314.994-.878 0-.501-.31-.815-.994-.815h-.31zM31.91 82.79h2.98v-.94h-1.924v-1.504h1.862v-.94h-1.862v-1.254h1.924v-.94h-2.98zm-3.105-1.817-1.428-3.761h-1.117l2.297 5.704h.559l2.297-5.704h-1.117zm-12.603-.94c0 1.566 1.241 2.883 2.794 2.883.496 0 .93-.126 1.365-.314V81.35c-.31.376-.745.626-1.241.626-.994 0-1.8-.752-1.8-1.755v-.125c-.063-1.003.744-1.88 1.738-1.943.496 0 .993.25 1.303.627v-1.254c-.372-.25-.869-.313-1.303-.313-1.615-.126-2.857 1.19-2.857 2.82m-1.925-.69c-.621-.25-.808-.376-.808-.69.063-.376.373-.69.746-.626.31 0 .62.188.869.438l.559-.752c-.435-.376-.994-.627-1.553-.627-.869-.062-1.614.627-1.676 1.505v.062c0 .752.31 1.191 1.304 1.505.248.062.497.188.745.313a.66.66 0 0 1 .31.564c0 .439-.372.815-.745.815h-.062c-.497 0-.931-.313-1.117-.752l-.683.69c.372.689 1.117 1.065 1.862 1.065.994.063 1.8-.69 1.863-1.692v-.189c-.062-.752-.372-1.128-1.614-1.63m-3.601 3.447h1.055v-5.578h-1.055zM5.77 77.213h1.863a2.72 2.72 0 0 1 2.608 2.82c0 .815-.373 1.567-.994 2.132-.558.438-1.241.689-1.924.626H5.77zm1.366 4.638c.497.063 1.056-.125 1.428-.439.373-.376.56-.877.56-1.441 0-.502-.187-1.003-.56-1.38-.372-.313-.93-.5-1.428-.438h-.31v3.698z"
        clipRule="evenodd"
      />
      <path
        fill="#fd6020"
        fillRule="evenodd"
        d="M23.529 77.083a2.86 2.86 0 0 0-2.856 2.884 2.957 2.957 0 0 0 2.856 2.946c1.614.062 2.856-1.254 2.918-2.884-.062-1.63-1.304-2.946-2.918-2.946"
        clipRule="evenodd"
      />
      <path fill="#fd6020" d="M19 93h20a2 2 0 0 0 2-2v-5z" />
    </svg>
  );
}

function AmexMark() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="44" height="32" viewBox="0 96 44 32" fill="none">
      <path
        fill="#1f72cd"
        stroke="#d9d9d9"
        d="M39 98.5H5a2.5 2.5 0 0 0-2.5 2.5v22a2.5 2.5 0 0 0 2.5 2.5h34a2.5 2.5 0 0 0 2.5-2.5v-22a2.5 2.5 0 0 0-2.5-2.5Z"
      />
      <path
        fill="#fff"
        fillRule="evenodd"
        d="m9.171 107.917-3.742 8.454h4.48l.555-1.348h1.27l.555 1.348h4.932v-1.029l.44 1.029h2.55l.44-1.05v1.05h10.256l1.247-1.313 1.168 1.313 5.268.011-3.755-4.214 3.755-4.251h-5.187l-1.213 1.288-1.131-1.288H19.9l-.958 2.182-.98-2.182h-4.471v.994l-.498-.994zm15.316 1.2h5.89l1.8 1.987 1.86-1.987h1.802l-2.737 3.049 2.737 3.014h-1.883l-1.802-2.009-1.869 2.009h-5.798zm1.454 2.364v-1.108l3.675-.001 1.604 1.771-1.675 1.781h-3.604v-1.209h3.213v-1.234zm-15.903-2.364h2.184l2.482 5.733v-5.733h2.393l1.917 4.111 1.767-4.111h2.38v6.067h-1.448l-.012-4.754-2.111 4.754h-1.296l-2.123-4.754v4.754h-2.98l-.565-1.36H9.574l-.564 1.359H7.414zm.057 3.45 1.005-2.423 1.005 2.423z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function PaypalMark() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="44"
      height="32"
      viewBox="0 160 44 32"
      fill="none"
    >
      <path
        fill="#fff"
        stroke="#d9d9d9"
        d="M39 162.5H5a2.5 2.5 0 0 0-2.5 2.5v22a2.5 2.5 0 0 0 2.5 2.5h34a2.5 2.5 0 0 0 2.5-2.5v-22a2.5 2.5 0 0 0-2.5-2.5Z"
      />
      <path
        fill="#253b80"
        fillRule="evenodd"
        d="M13.314 179.781h-1.777a.25.25 0 0 0-.245.213l-.719 4.654a.15.15 0 0 0 .147.174h.849c.121 0 .225-.09.244-.213l.194-1.255a.25.25 0 0 1 .244-.213h.562c1.172 0 1.847-.578 2.024-1.725.08-.501.003-.895-.227-1.172-.252-.303-.7-.463-1.296-.463m.206 1.7c-.098.651-.585.651-1.056.651h-.269l.188-1.216a.15.15 0 0 1 .147-.128h.123c.32 0 .624 0 .78.187.094.112.122.277.087.506m5.109-.021h-.852a.15.15 0 0 0-.146.128l-.038.243-.06-.088c-.184-.273-.594-.365-1.005-.365-.94 0-1.744.728-1.9 1.748-.082.509.034.996.317 1.335.26.312.63.442 1.072.442.758 0 1.178-.497 1.178-.497l-.038.241a.15.15 0 0 0 .146.175h.767c.122 0 .225-.09.244-.213l.46-2.974a.15.15 0 0 0-.145-.175m-1.187 1.692c-.082.496-.468.829-.96.829-.248 0-.445-.081-.572-.234-.126-.152-.174-.369-.134-.611.077-.492.47-.836.954-.836.242 0 .439.082.568.237.13.156.181.374.144.615m4.866-1.692h.855c.12 0 .19.137.122.237l-2.846 4.193a.25.25 0 0 1-.203.109h-.854c-.12 0-.19-.139-.121-.239l.886-1.277-.943-2.823a.15.15 0 0 1 .141-.2h.84c.11 0 .206.073.238.18l.5 1.705 1.18-1.774a.25.25 0 0 1 .204-.111"
        clipRule="evenodd"
      />
      <path
        fill="#179bd7"
        fillRule="evenodd"
        d="m31.583 184.648.73-4.739a.15.15 0 0 1 .146-.128h.822c.09 0 .16.083.145.175l-.719 4.653a.25.25 0 0 1-.244.213h-.734a.15.15 0 0 1-.146-.174m-5.588-4.867h-1.778a.25.25 0 0 0-.244.213l-.719 4.654a.15.15 0 0 0 .146.174h.913a.174.174 0 0 0 .17-.149l.204-1.319a.25.25 0 0 1 .244-.213h.563c1.171 0 1.847-.578 2.024-1.725.08-.501.003-.896-.227-1.172-.253-.303-.7-.463-1.296-.463m.206 1.7c-.098.651-.585.651-1.056.651h-.268l.188-1.216a.15.15 0 0 1 .146-.128h.123c.32 0 .624 0 .78.187.094.112.122.277.087.506m5.108-.021h-.85a.15.15 0 0 0-.147.128l-.037.243-.06-.088c-.184-.273-.595-.365-1.005-.365-.941 0-1.744.728-1.9 1.748-.082.509.033.996.316 1.335.26.312.63.442 1.072.442.758 0 1.179-.497 1.179-.497l-.038.241a.15.15 0 0 0 .146.175h.767c.121 0 .225-.09.244-.213l.46-2.974a.15.15 0 0 0-.147-.175m-1.186 1.692c-.082.496-.469.829-.96.829-.248 0-.446-.081-.573-.234-.125-.152-.173-.369-.133-.611.077-.492.469-.836.954-.836.242 0 .438.082.568.237.13.156.181.374.144.615"
        clipRule="evenodd"
      />
      <path
        fill="#253b80"
        d="m19.894 178.116.218-1.417-.487-.012H17.3l1.616-10.457a.14.14 0 0 1 .045-.082.13.13 0 0 1 .086-.033h3.92c1.302 0 2.2.277 2.669.822.22.256.36.524.427.818.071.309.073.678.003 1.128l-.005.033v.288l.22.128q.276.15.445.346.283.33.361.827c.053.339.036.743-.051 1.199-.1.526-.263.984-.482 1.358a2.8 2.8 0 0 1-.762.854c-.291.21-.637.37-1.027.473q-.571.15-1.284.151h-.306c-.218 0-.43.08-.596.224a.95.95 0 0 0-.31.567l-.024.127-.386 2.498-.018.092c-.004.029-.012.043-.024.053a.06.06 0 0 1-.04.015z"
      />
      <path
        fill="#179bd7"
        d="M26.49 168.949a7 7 0 0 1-.04.235c-.518 2.71-2.286 3.646-4.545 3.646h-1.15a.56.56 0 0 0-.552.483l-.59 3.812-.166 1.08a.3.3 0 0 0 .29.348h2.04a.494.494 0 0 0 .485-.423l.02-.105.384-2.488.025-.137a.49.49 0 0 1 .485-.423h.305c1.976 0 3.523-.819 3.975-3.19.19-.99.091-1.817-.408-2.398a2 2 0 0 0-.559-.44"
      />
      <path
        fill="#222d65"
        d="M25.948 168.73a3.5 3.5 0 0 0-.502-.114 6 6 0 0 0-1.014-.076h-3.073a.5.5 0 0 0-.212.049.5.5 0 0 0-.272.374l-.654 4.226-.019.124a.56.56 0 0 1 .552-.483h1.15c2.26 0 4.028-.937 4.545-3.646q.022-.12.04-.234a2.7 2.7 0 0 0-.54-.22"
      />
      <path
        fill="#253b80"
        d="M20.875 168.963a.5.5 0 0 1 .484-.423h3.073q.548 0 1.014.076a4 4 0 0 1 .619.151q.228.076.425.183c.154-1.002-.002-1.683-.532-2.301-.584-.679-1.64-.97-2.99-.97h-3.92a.56.56 0 0 0-.554.483l-1.633 10.565a.342.342 0 0 0 .333.398h2.42l.607-3.936z"
      />
    </svg>
  );
}

function RobloxMark() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="44"
      height="32"
      viewBox="0 192 44 32"
      fill="none"
    >
      <path
        fill="#232527"
        stroke="#d9d9d9"
        d="M39 194.5H5a2.5 2.5 0 0 0-2.5 2.5v22a2.5 2.5 0 0 0 2.5 2.5h34a2.5 2.5 0 0 0 2.5-2.5v-22a2.5 2.5 0 0 0-2.5-2.5Z"
      />
      <path
        fill="#fff"
        d="m16.767 198.936-3.83 14.297 14.296 3.831 3.83-14.297zm6.696 11.598-3.995-1.071 1.07-3.995 3.997 1.071z"
      />
    </svg>
  );
}

function OtherCardMark() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="44"
      height="32"
      viewBox="0 224 44 32"
      fill="none"
    >
      <path
        fill="#a4a4a4"
        stroke="#d9d9d9"
        d="M39 226.5H5a2.5 2.5 0 0 0-2.5 2.5v22A2.5 2.5 0 0 0 5 231.5h34a2.5 2.5 0 0 0 2.5-2.5v-22a2.5 2.5 0 0 0-2.5-2.5Z"
      />
      <path fill="#343434" stroke="#343434" strokeWidth="0.5" d="M40.75 231.75H3.25v5.5h37.5z" />
      <path fill="#d9d9d9" d="M18.076 247.539H5.014v2.051h13.062z" />
    </svg>
  );
}

const METHODS = [
  {
    id: "card",
    label: "Tarjeta de crédito o débito",
    logos: (
      <>
        <VisaMark />
        <MasterCardMark />
        <DiscoverMark />
        <AmexMark />
      </>
    ),
  },
  {
    id: "paypal",
    label: "Paypal",
    logos: <PaypalMark />,
  },
  {
    id: "gift",
    label: "Canjear tarjetas de Roblox",
    logos: <RobloxMark />,
  },
  {
    id: "other",
    label: "Otro",
    logos: <OtherCardMark />,
  },
] as const;

export function CheckoutFlow({
  pack,
  onCancel,
  onComplete,
}: {
  pack: Pack;
  onCancel: () => void;
  onComplete: (amount: number) => void;
}) {
  const [stage, setStage] = useState<Stage>("method");

  useEffect(() => {
    if (stage === "loading") {
      const t = setTimeout(() => setStage("authorizing"), 1200);
      return () => clearTimeout(t);
    }
    if (stage === "authorizing") {
      const t = setTimeout(() => {
        setStage("done");
        onComplete(pack.amount);
      }, 1800);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [stage, onComplete, pack.amount]);

  if (stage === "loading" || stage === "authorizing") {
    return (
      <div className="py-16">
        <Steps active={2} />
        <p className="mt-16 text-center font-semibold text-foreground">
          {stage === "loading" ? "Procesando…" : "Autorizando pago"}
        </p>
        <div className="mt-6 flex justify-center gap-2">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="size-2.5 animate-pulse rounded-sm bg-border"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (stage === "done") {
    return (
      <div className="py-8">
        <Steps active={3} />
        <h1 className="mt-8 text-3xl font-bold text-foreground">Hecho</h1>
        <div className="mt-8 grid gap-8 md:grid-cols-[220px_1fr]">
          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              {new Date().toLocaleDateString("es-ES")}
            </p>
            <p className="font-bold text-foreground">{pack.amount.toLocaleString("es-ES")} Robux</p>
            <div className="mx-auto mt-3 w-fit rounded-full bg-muted p-4">
              <Coin className="size-10" />
            </div>
            <p className="mt-3 text-sm text-muted-foreground">US$ {pack.price}</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">¡Gracias por tu compra!</h2>
            <p className="mt-4 text-sm text-muted-foreground">
              Tu cuenta se actualizará en breve. Echa un vistazo a los conjuntos de avatar más
              recomendados para ti.
            </p>
            <p className="mt-4 text-sm text-muted-foreground">
              Visita la página de Asistencia técnica si tienes algún problema o pregunta.
            </p>
            <p className="mt-4 text-sm text-muted-foreground">
              Una vez más, gracias.
              <br />
              El equipo de Roblox
            </p>
            <button
              type="button"
              onClick={onCancel}
              className="mt-6 rounded-lg bg-brand px-6 py-2.5 text-sm font-semibold text-brand-foreground transition-colors hover:bg-brand/90"
            >
              Volver a la tienda
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-2">
      <h1 className="mb-5 flex items-center gap-2 text-3xl font-bold text-foreground">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          width="32"
          height="32"
          className="shrink-0"
        >
          <path
            d="M16 3C19.3137 3 22 5.68629 22 9V11H24C25.6569 11 27 12.3431 27 14V25.7637C27 26.5212 26.5688 27.2098 25.8555 27.4648C24.2027 28.0557 20.8094 29 16 29C11.1906 29 7.79732 28.0557 6.14453 27.4648C5.43124 27.2098 5 26.5212 5 25.7637V14C5 12.3431 6.34315 11 8 11H10V9C10 5.68629 12.6863 3 16 3ZM16 17C15.4477 17 15 17.4477 15 18V22C15 22.5523 15.4477 23 16 23C16.5523 23 17 22.5523 17 22V18C17 17.4477 16.5523 17 16 17ZM16 5C13.7909 5 12 6.79086 12 9V11H20V9C20 6.79086 18.2091 5 16 5Z"
            fill="black"
          />
        </svg>
        Pago seguro
      </h1>

      <div className="grid items-start gap-5 lg:grid-cols-[480px_1fr]">
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-2xl font-bold text-foreground">
              <Coin />
              {pack.amount.toLocaleString("es-ES")}
              <span className="flex items-center gap-1 text-lg text-muted-foreground line-through">
                <Coin className="size-4" />
                {pack.old.toLocaleString("es-ES")}
              </span>
            </div>
            <span className="text-xl font-bold text-foreground">US$ {pack.price}</span>
          </div>
          <span className="mt-2 inline-block rounded-full bg-muted px-3 py-1 text-xs font-bold text-foreground">
            +{pack.bonus.toLocaleString("es-ES")} bonificación
          </span>
          <div className="mt-3 flex items-center gap-3 rounded-lg bg-muted p-3">
            <div className="size-12 shrink-0 overflow-hidden rounded-full">
              <img
                src="https://tr.rbxcdn.com/180DAY-9388259c9fb7a3a161fe3bed89b0b895/150/150/Image/Png/noFilter"
                alt="Pase de juego de bonificación"
                className="size-full object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-foreground">Objeto de bonificación gratis</span>
              <span className="text-xs text-muted-foreground">
                Pase de juego de bonificación Robar un Brainrot
              </span>
            </div>
          </div>
        </div>

        <div>
          {stage === "method" && (
            <>
              <h2 className="text-lg font-bold text-foreground">Seleccionar el tipo de pago:</h2>
              <div className="mt-3 space-y-2">
                {METHODS.map(({ id, label, logos }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => (id === "paypal" ? setStage("paypal") : setStage("loading"))}
                    className="flex w-full items-center justify-between gap-3 rounded-xl border border-border bg-muted px-4 py-2 text-left transition-colors hover:bg-border"
                  >
                    <span className="flex flex-1 items-center gap-1.5">{logos}</span>
                    <span className="font-medium text-foreground">{label}</span>
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                Al comprar Robux, aceptas nuestros{" "}
                <a
                  href="https://www.roblox.com/es/info/terms"
                  className="text-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Términos de uso
                </a>
                , incluida la cláusula de arbitraje y la política de revocación.
              </p>
            </>
          )}

          {stage === "paypal" && (
            <div className="rounded-xl border border-border bg-card shadow-lg">
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <span className="text-xl font-bold italic text-foreground">PayPal</span>
                <span className="font-semibold text-brand">US$ {pack.price}</span>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-bold text-foreground">Pagar con</h3>
                <ul className="mt-4 space-y-2">
                  {[
                    {
                      id: "balance",
                      name: "Saldo de PayPal",
                      sub: "$2.914,00 Disponible",
                      icon: (
                        <span className="inline-flex size-10 items-center justify-center rounded-lg bg-white p-1.5">
                          <img
                            src="https://www.paypalobjects.com/paypal-ui/logos/svg/paypal-mark-color.svg"
                            alt="PayPal"
                            className="h-full w-full object-contain"
                          />
                        </span>
                      ),
                    },
                    {
                      id: "bank",
                      name: "Banco de la Nacion Argentina",
                      sub: "Débito ••4005",
                      icon: (
                        <span className="inline-flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-muted">
                          <img
                            src="https://pics.paypal.com/00/s/OTY5WDE1MzZYSlBH/p/MjZlMjllNTUtMTQ4OC00YjA1LWI4ODYtOWZhODQ2ZDJjMWVm/image__141.jpg"
                            alt=""
                            className="h-full w-full object-cover"
                          />
                        </span>
                      ),
                    },
                    {
                      id: "prepaid",
                      name: "Tarjeta Prepaga Mercado Pago",
                      sub: "Prepagada ••6931",
                      icon: (
                        <span className="inline-flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-muted">
                          <img
                            src="https://pics.paypal.com/00/s/OTY5WDE1MzZYSlBH/p/ZmNkM2JkYzUtNDhkYi00YTBiLWI3OWQtMDRmYWI5YTAzZjUy/image__141.jpg"
                            alt=""
                            className="h-full w-full object-cover"
                          />
                        </span>
                      ),
                    },
                  ].map((m, i) => (
                    <li
                      key={m.id}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 transition-colors ${
                        i === 0 ? "border-brand bg-brand/5" : "border-border bg-card hover:bg-muted"
                      }`}
                      onClick={() => setStage("loading")}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setStage("loading");
                        }
                      }}
                    >
                      <span className="shrink-0">{m.icon}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-semibold text-foreground">
                          {m.name}
                        </span>
                        <span className="block text-sm text-muted-foreground">{m.sub}</span>
                      </span>
                      {i === 0 && (
                        <span className="size-4 shrink-0 rounded-full border-4 border-brand bg-brand-foreground" />
                      )}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => setStage("loading")}
                  className="mt-6 h-12 w-full rounded-full bg-brand font-semibold text-brand-foreground transition-colors hover:bg-brand/90"
                >
                  Completar compra
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
