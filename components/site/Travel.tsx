import type { Place } from "@/lib/types";
import { INDIA, INDIA_DOTS, WORLD, WORLD_DOTS } from "@/lib/mapDots";
import { Counter, Reveal } from "./Motion";
import { Globe } from "./Globe";

const COUNTRY_ACCENT: Record<string, string> = {
  India: "#ff9933",
  Indonesia: "#ff5a5f",
  Australia: "#38bdf8",
  Singapore: "#f472b6",
  Malaysia: "#facc15",
};

const COUNTRY_CODE: Record<string, string> = { India: "IN", Indonesia: "ID", Australia: "AU", Singapore: "SG", Malaysia: "MY" };

type Frame = { lon0: number; lat0: number; k: number };
const project = (f: Frame, lat: number, lng: number) => ({ x: (lng - f.lon0) * f.k, y: (f.lat0 - lat) * f.k });

/** One map pin: a pulsing ring, a dot, and a label that shows on hover. */
function Pin({ x, y, r, color, label, size, always = false }: { x: number; y: number; r: number; color: string; label: string; size: number; always?: boolean }) {
  return (
    <g className="group/pin cursor-default">
      <circle cx={x} cy={y} r={r * 3.2} fill={color} opacity={0.18} className="origin-center animate-[pinpulse_2.4s_ease-out_infinite]" style={{ transformBox: "fill-box" }} />
      <circle cx={x} cy={y} r={r} fill={color} stroke="#060608" strokeWidth={r * 0.45} />
      <circle cx={x} cy={y} r={r * 4} fill="transparent" />
      <g className={`transition-opacity duration-200 ${always ? "opacity-100" : "opacity-0 group-hover/pin:opacity-100"}`}>
        <text x={x + r * 2.2} y={y - r * 1.6} fontSize={size} fontWeight={600} fill="#f3f1ec" stroke="#060608" strokeWidth={size * 0.28} paintOrder="stroke" style={{ fontFamily: "var(--font-geist)" }}>
          {label}
        </text>
      </g>
    </g>
  );
}

function WorldMap({ places, home }: { places: Place[]; home: string }) {
  const pinned = places.filter((p) => p.lat != null && p.lng != null);
  const abroad = pinned.filter((p) => p.country !== home);
  const homeCenter = home === "India" ? project(WORLD, 21, 79) : null;
  return (
    <svg viewBox={`0 0 ${WORLD.w} ${WORLD.h}`} className="h-auto w-full" role="img" aria-label={`World map with ${abroad.length + 1} countries visited`}>
      <path d={WORLD_DOTS} stroke="#f3f1ec" strokeOpacity={0.16} strokeWidth={4.2} strokeLinecap="round" fill="none" />
      {homeCenter &&
        abroad
          .filter((p, i) => abroad.findIndex((q) => q.country === p.country) === i)
          .map((p) => {
          const to = project(WORLD, p.lat!, p.lng!);
          const mx = (homeCenter.x + to.x) / 2;
          const my = Math.min(homeCenter.y, to.y) - 60;
          return (
            <path
              key={`arc-${p.name}`}
              d={`M${homeCenter.x} ${homeCenter.y}Q${mx} ${my} ${to.x} ${to.y}`}
              fill="none"
              stroke={COUNTRY_ACCENT[p.country] ?? "#d4ff3a"}
              strokeOpacity={0.55}
              strokeWidth={1.6}
              strokeDasharray="4 6"
            />
          );
        })}
      {homeCenter && <Pin {...homeCenter} r={8} color={COUNTRY_ACCENT[home] ?? "#ff9933"} label={home} size={24} always />}
      {abroad.map((p) => {
        const { x, y } = project(WORLD, p.lat!, p.lng!);
        return <Pin key={p.name} x={x} y={y} r={6} color={COUNTRY_ACCENT[p.country] ?? "#d4ff3a"} label={p.name === p.country ? p.name : `${p.name}, ${p.country}`} size={22} />;
      })}
    </svg>
  );
}

function IndiaMap({ places }: { places: Place[] }) {
  const pinned = places.filter((p) => p.lat != null && p.lng != null);
  return (
    <svg viewBox={`0 0 ${INDIA.w} ${INDIA.h}`} className="h-auto w-full" role="img" aria-label={`Map of India with ${pinned.length} places`}>
      <path d={INDIA_DOTS} stroke="#ff9933" strokeOpacity={0.28} strokeWidth={4.6} strokeLinecap="round" fill="none" />
      {pinned.map((p) => {
        const { x, y } = project(INDIA, p.lat!, p.lng!);
        return <Pin key={p.name} x={x} y={y} r={5} color="#d4ff3a" label={p.name} size={17} />;
      })}
    </svg>
  );
}

/** Places I've been: counters, a world map + India close-up, photos, and every place by country. */
export function Travel({ places, home = "India", instagram }: { places: Place[]; home?: string; instagram?: string }) {
  if (!places.length) return null;
  const byCountry = new Map<string, Place[]>();
  for (const p of places) byCountry.set(p.country, [...(byCountry.get(p.country) ?? []), p]);
  const abroad = [...byCountry.entries()].filter(([c]) => c !== home);
  const homePlaces = byCountry.get(home) ?? [];
  const photos = places.filter((p) => p.photo);
  const pinned = places.filter((p) => p.lat != null && p.lng != null);
  const anchorPlace = homePlaces.find((p) => p.lat != null && /hyderabad/i.test(p.name)) ?? homePlaces.find((p) => p.lat != null);
  const homeAnchor = { lat: anchorPlace?.lat ?? 21, lng: anchorPlace?.lng ?? 79 };

  return (
    <div>
      <div className="mb-4 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {[
          { n: byCountry.size, label: "Countries" },
          { n: places.length, label: "Places" },
          { n: homePlaces.length, label: `Across ${home}` },
          { n: abroad.length, label: "Trips abroad" },
        ].map((s) => (
          <Reveal key={s.label} className="rounded-[24px] border border-line bg-ink-2/70 p-5 md:p-6">
            <p className="text-5xl font-semibold tracking-[-0.05em] md:text-6xl">
              <Counter value={s.n} />
            </p>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-mute">{s.label}</p>
          </Reveal>
        ))}
      </div>

      {/* maps */}
      <Reveal className="mb-4 grid gap-3 md:grid-cols-5 md:gap-4">
        <div className="relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-line bg-ink-2/70 p-4 md:col-span-3 md:p-8">
          <div className="absolute -left-24 -top-24 size-80 rounded-full bg-iris/20 blur-3xl" aria-hidden />
          <p className="relative mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-mute">The world · drag to spin, tap a country to fly there</p>
          <div className="relative my-auto">
            <Globe
              home={home}
              homeLat={homeAnchor.lat}
              homeLng={homeAnchor.lng}
              pins={pinned.map((p) => ({ name: p.name, country: p.country, lat: p.lat!, lng: p.lng!, color: COUNTRY_ACCENT[p.country] ?? "#d4ff3a" }))}
              countries={[...byCountry.entries()].map(([country, list]) => {
                const first = list.find((p) => p.lat != null) ?? homeAnchor;
                return {
                  country,
                  count: list.length,
                  color: COUNTRY_ACCENT[country] ?? "#d4ff3a",
                  lat: country === home ? 21 : first.lat!,
                  lng: country === home ? 79 : first.lng!,
                };
              })}
              fallback={<WorldMap places={places} home={home} />}
            />
          </div>
        </div>
        <div className="relative overflow-hidden rounded-[28px] border border-line bg-ink-2/70 p-4 md:col-span-2 md:p-8">
          <div className="absolute -right-20 -top-20 size-64 rounded-full bg-[#ff9933] opacity-15 blur-3xl" aria-hidden />
          <p className="relative mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-mute">{home}, up close</p>
          <IndiaMap places={homePlaces} />
        </div>
      </Reveal>

      {/* photos */}
      {photos.length > 0 && (
        <div className="mb-4 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {photos.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08} className={i % 2 ? "md:translate-y-8" : ""}>
              <figure
                className={`group overflow-hidden rounded-[22px] border border-line-2 bg-fg p-2 pb-0 shadow-2xl shadow-black/50 transition-transform duration-500 ease-out-expo hover:rotate-0 hover:scale-[1.02] ${i % 2 ? "rotate-2" : "-rotate-2"}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.photo} alt={`Abhinav in ${p.name}`} loading="lazy" className="aspect-[4/5] w-full rounded-[16px] object-cover" />
                <figcaption className="flex items-center justify-between px-2 py-3 text-ink">
                  <span className="font-serif text-xl italic">{p.name}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/60">{COUNTRY_CODE[p.country] ?? p.country}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
          {instagram && photos.length % 4 !== 0 && (
            <Reveal delay={0.2} className={photos.length % 4 === 1 ? "col-span-1 md:col-span-3" : photos.length % 4 === 2 ? "col-span-2" : "col-span-2 md:col-span-1"}>
              <a
                href={instagram}
                target="_blank"
                rel="noreferrer"
                data-cursor="Open"
                className="group relative flex h-full min-h-56 flex-col justify-between overflow-hidden rounded-[28px] border border-line bg-ink-2/70 p-6 transition-colors duration-500 hover:border-line-2 md:p-10"
              >
                <div className="absolute -bottom-24 -right-24 size-80 rounded-full bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af] opacity-30 blur-3xl transition-opacity duration-700 group-hover:opacity-50" aria-hidden />
                <p className="relative font-mono text-[11px] uppercase tracking-[0.16em] text-mute">More frames</p>
                <div className="relative">
                  <p className="text-4xl font-semibold leading-[0.95] tracking-[-0.04em] md:text-6xl">
                    On <span className="font-serif font-normal italic">Instagram</span>
                  </p>
                  <p className="mt-4 inline-flex items-center gap-2 font-mono text-sm text-fg/80">
                    @{instagram.replace(/^https?:\/\/(www\.)?instagram\.com\//, "").replace(/\/.*$/, "")}
                    <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
                  </p>
                </div>
              </a>
            </Reveal>
          )}
        </div>
      )}

      <div className={`grid gap-3 md:grid-cols-4 md:gap-4 ${photos.length ? "mt-12" : ""}`}>
        {homePlaces.length > 0 && (
          <Reveal className="md:col-span-4">
            <div className="group relative overflow-hidden rounded-[28px] border border-line bg-ink-2/70 p-6 md:p-10">
              <div className="absolute -right-24 -top-24 size-80 rounded-full opacity-25 blur-3xl" style={{ background: COUNTRY_ACCENT[home] ?? "#d4ff3a" }} aria-hidden />
              <div className="relative flex flex-wrap items-end justify-between gap-4">
                <h3 className="text-5xl font-semibold tracking-[-0.05em] md:text-7xl">
                  {home}
                  <span className="font-serif font-normal italic text-mute"> · home</span>
                </h3>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-mute">{homePlaces.length} places and counting</span>
              </div>
              <ul className="relative mt-8 flex flex-wrap gap-2">
                {homePlaces.map((pl) => (
                  <li
                    key={pl.name}
                    className="rounded-full border border-line-2 px-4 py-2 text-sm transition-colors duration-300 hover:border-[#ff9933] hover:bg-[#ff9933] hover:text-ink md:text-base"
                  >
                    {pl.name}
                    {pl.photo && <span className="ml-1.5 text-xs opacity-60">◉</span>}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        )}

        {abroad.map(([country, list], i) => {
          const accent = COUNTRY_ACCENT[country] ?? "#d4ff3a";
          const spots = list.map((p) => p.name).filter((n) => n !== country);
          return (
            <Reveal key={country} delay={i * 0.06}>
              <div className="group relative flex h-full min-h-48 flex-col justify-between overflow-hidden rounded-[28px] border border-line bg-ink-2/70 p-6 transition-colors duration-500 hover:border-line-2">
                <div className="absolute -bottom-16 -right-16 size-48 rounded-full opacity-20 blur-3xl transition-opacity duration-700 group-hover:opacity-40" style={{ background: accent }} aria-hidden />
                <span className="relative font-mono text-xs tracking-[0.2em]" style={{ color: accent }}>
                  {COUNTRY_CODE[country] ?? country.slice(0, 2).toUpperCase()}
                </span>
                <div className="relative">
                  <h3 className="text-3xl font-semibold tracking-[-0.04em]">{spots[0] ?? country}</h3>
                  {spots.length > 0 && <p className="mt-1 font-serif text-lg italic text-mute">{country}</p>}
                  {spots.length > 1 && <p className="mt-2 text-sm text-mute">{spots.slice(1).join(" · ")}</p>}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
