import type { Interest } from "@/lib/types";
import { Reveal } from "./Motion";

/** Hand-drawn line icons for common interests; anything else gets its first letter. */
function Icon({ name, color }: { name: string; color: string }) {
  const n = name.toLowerCase();
  const p = { fill: "none", stroke: color, strokeWidth: 1.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (n.includes("basket"))
    return (
      <svg viewBox="0 0 64 64" className="size-full" {...p}>
        <circle cx="32" cy="32" r="26" />
        <path d="M6 32h52M32 6v52M13 13c9 8 9 30 0 38M51 13c-9 8-9 30 0 38" />
      </svg>
    );
  if (n.includes("foot") || n.includes("soccer"))
    return (
      <svg viewBox="0 0 64 64" className="size-full" {...p}>
        <circle cx="32" cy="32" r="26" />
        <path d="M32 21l10 7-4 12H26l-4-12z" />
        <path d="M32 21V8M42 28l12-4M38 40l7 11M26 40l-7 11M22 28l-12-4" />
      </svg>
    );
  if (n.includes("cricket"))
    return (
      <svg viewBox="0 0 64 64" className="size-full" {...p}>
        <path d="M14 50l24-24 6 6-24 24c-2 2-4 2-6 0s-2-4 0-6z" />
        <path d="M38 26l12-12 4 4-12 12M50 14l4-4" />
        <circle cx="48" cy="46" r="6" />
        <path d="M44 42c2 3 5 6 8 8" />
      </svg>
    );
  if (n.includes("chess"))
    return (
      <svg viewBox="0 0 64 64" className="size-full" {...p}>
        <path d="M20 54h26M22 48h22l-2-6H24zM25 42c0-8 2-12-3-17 2-7 8-12 15-12 7 2 9 10 9 18 0 4-1 7-2 11" />
        <path d="M30 20l-3 5M36 24c-2 3-6 5-10 4" />
        <circle cx="34" cy="19" r="1" fill={color} />
      </svg>
    );
  if (n.includes("danc"))
    return (
      <svg viewBox="0 0 64 64" className="size-full" {...p}>
        <circle cx="36" cy="11" r="5" />
        <path d="M34 17l-4 15 8 8 4 16M30 32l-10 8-4 10M33 22l12-6 7 4M33 22l-13 2-6-6" />
      </svg>
    );
  if (n.includes("photo") || n.includes("camera"))
    return (
      <svg viewBox="0 0 64 64" className="size-full" {...p}>
        <path d="M8 22a4 4 0 0 1 4-4h8l4-6h16l4 6h8a4 4 0 0 1 4 4v26a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z" />
        <circle cx="32" cy="34" r="10" />
        <circle cx="32" cy="34" r="4" />
        <circle cx="48" cy="25" r="1.5" fill={color} />
      </svg>
    );
  if (n.includes("video") || n.includes("edit") || n.includes("film"))
    return (
      <svg viewBox="0 0 64 64" className="size-full" {...p}>
        <rect x="8" y="24" width="48" height="30" rx="3" />
        <path d="M8 24l46-12 2 8-46 12" />
        <path d="M20 21l6 7M32 18l6 7M44 15l6 7" />
        <path d="M28 33v13l11-6.5z" />
      </svg>
    );
  return (
    <span className="grid size-full place-items-center font-serif text-5xl italic" style={{ color }}>
      {name.charAt(0)}
    </span>
  );
}

const ACCENTS = ["#ff8a3d", "#d4ff3a", "#4ade80", "#38bdf8", "#c084fc", "#f472b6", "#fbbf24", "#22d3ee"];

function Card({ href, className, children }: { href?: string; className: string; children: React.ReactNode }) {
  if (!href) return <div className={className}>{children}</div>;
  return (
    <a href={href} target="_blank" rel="noreferrer" data-cursor="Open" className={className}>
      {children}
    </a>
  );
}

export function Interests({ items }: { items: Interest[] }) {
  if (!items.length) return null;
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
      {items.map((it, i) => {
        const big = i === 0;
        const color = ACCENTS[i % ACCENTS.length];
        return (
          <Reveal
            key={it.name}
            delay={i * 0.06}
            className={big ? "col-span-2 md:row-span-2" : ""}
          >
            <Card
              href={it.url}
              className="group relative isolate flex h-full min-h-56 flex-col justify-between overflow-hidden rounded-[28px] border border-line bg-ink-2/70 p-6 transition-colors duration-500 hover:border-line-2 md:p-8"
            >
              {it.photo && (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={it.photo} alt={it.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_30%] transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 via-30% to-transparent" aria-hidden />
                </>
              )}
              <div
                className="absolute -right-10 -top-10 size-56 rounded-full opacity-20 blur-3xl transition-opacity duration-700 group-hover:opacity-40"
                style={{ background: color }}
                aria-hidden
              />
              <div className={`relative transition-transform ${it.photo ? "drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]" : ""} duration-700 ease-out-expo group-hover:rotate-[-8deg] group-hover:scale-110 ${big ? "size-28 md:size-40" : "size-16 md:size-20"}`}>
                <Icon name={it.name} color={color} />
              </div>
              <div className="relative mt-8">
                <h3 className={`font-semibold tracking-[-0.04em] ${big ? "text-5xl md:text-7xl" : "text-3xl"}`}>
                  {big ? (
                    <>
                      {it.name}
                      <span className="font-serif font-normal italic" style={{ color }}>.</span>
                    </>
                  ) : (
                    it.name
                  )}
                </h3>
                {it.note && <p className={`mt-3 max-w-md text-pretty ${it.photo ? "text-fg/80" : "text-mute"} ${big ? "text-lg md:text-xl" : "text-sm"}`}>{it.note}</p>}
                {it.url && (
                  <span className="relative mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em]" style={{ color }}>
                    {it.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "").replace("instagram.com/", "@")} <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                  </span>
                )}
              </div>
            </Card>
          </Reveal>
        );
      })}
    </div>
  );
}
