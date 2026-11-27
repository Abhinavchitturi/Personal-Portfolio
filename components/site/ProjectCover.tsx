import type { Project } from "@/lib/types";

/** Shows the uploaded cover, or draws a generative one from the project's accent colour. */
export function ProjectCover({ p, className = "", large = false }: { p: Project; className?: string; large?: boolean }) {
  if (p.cover_url) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={p.cover_url}
        alt=""
        className={`h-full w-full object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04] ${className}`}
      />
    );
  }
  const seed = [...p.slug].reduce((a, c) => a + c.charCodeAt(0), 0);
  const x1 = 20 + (seed % 50);
  const y1 = 15 + ((seed * 7) % 50);
  const x2 = 50 + ((seed * 3) % 45);
  const y2 = 45 + ((seed * 11) % 45);
  return (
    <div
      className={`relative h-full w-full overflow-hidden transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04] ${className}`}
      style={{
        background: `radial-gradient(60% 70% at ${x1}% ${y1}%, ${p.accent}cc, transparent 60%),
                     radial-gradient(50% 60% at ${x2}% ${y2}%, ${p.accent}55, transparent 65%),
                     linear-gradient(160deg, #101016, #060608)`,
      }}
    >
      <div className="hairline-grid absolute inset-0 opacity-50 mix-blend-overlay" />
      <svg className="absolute inset-0 h-full w-full opacity-[0.18] mix-blend-overlay" aria-hidden>
        <filter id={`n-${p.id}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#n-${p.id})`} />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <div
          className="size-[46%] rounded-full opacity-80 blur-2xl transition-transform duration-[1.4s] ease-out-expo group-hover:scale-125"
          style={{ background: `conic-gradient(from ${seed % 360}deg, ${p.accent}, #ffffff22, ${p.accent}88, ${p.accent})` }}
        />
      </div>
      <span
        className={`absolute bottom-[-0.2em] right-[0.06em] select-none font-serif italic leading-none ${
          large ? "text-[34vw] md:text-[24vw]" : "text-[12rem] md:text-[15rem]"
        }`}
        style={{ color: "transparent", WebkitTextStroke: `1.5px ${p.accent}`, opacity: 0.9 }}
      >
        {p.title.charAt(0)}
      </span>
      <span className="absolute bottom-5 left-5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
        {p.tags.slice(0, 3).join(" / ")}
      </span>
    </div>
  );
}
