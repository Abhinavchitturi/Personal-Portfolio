import { getAchievements } from "@/lib/queries";
import { Reveal, SplitWords } from "@/components/site/Motion";
import { TimelineRail } from "@/components/site/Timeline";
import { formatMonth } from "@/components/site/AchievementRow";

export const dynamic = "force-dynamic";
export const metadata = { title: "Achievements" };

export default async function AchievementsPage() {
  const all = await getAchievements();
  const spot = all[0]?.featured ? all[0] : null;
  const items = spot ? all.slice(1) : all;
  const byYear = new Map<string, typeof items>();
  for (const a of items) {
    const y = a.date.slice(0, 4) || "Along the way";
    byYear.set(y, [...(byYear.get(y) ?? []), a]);
  }
  const cats = Array.from(new Set(all.map((a) => a.category)));
  let n = 0;

  return (
    <div className="mx-auto max-w-[1400px] px-4 pt-40 md:px-6 md:pt-52">
      <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.2em] text-mute">Recognition · {all.length} entries</p>
      <h1 className="text-[18vw] font-semibold leading-[0.82] tracking-[-0.065em] md:text-[11vw]">
        <SplitWords text="Milestones" immediate /> <br />
        <SplitWords text="& wins" immediate delay={0.12} wordClassName="font-serif font-normal italic text-volt" />
      </h1>
      <Reveal delay={0.3} className="mb-28 mt-10 flex flex-wrap gap-2">
        {cats.map((c) => (
          <span key={c} className="glass rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-mute">
            {c} · {all.filter((a) => a.category === c).length}
          </span>
        ))}
      </Reveal>

      {spot && (
        <Reveal className="mb-32">
          <div className="relative overflow-hidden rounded-[36px] border border-line bg-ink-2 p-8 md:p-14">
            <div className="absolute -right-24 -top-24 size-[420px] rounded-full bg-ember/30 blur-[110px]" aria-hidden />
            <div className="absolute -bottom-32 left-1/3 size-[360px] rounded-full bg-volt/10 blur-[110px]" aria-hidden />
            {spot.category === "sports" && (
              <svg viewBox="0 0 64 64" className="absolute -right-10 bottom-[-40px] size-[340px] opacity-[0.12] md:size-[460px]" fill="none" stroke="#ff8a3d" strokeWidth="1.2" aria-hidden>
                <circle cx="32" cy="32" r="26" />
                <path d="M6 32h52M32 6v52M13 13c9 8 9 30 0 38M51 13c-9 8-9 30 0 38" />
              </svg>
            )}
            <div className={spot.image_url ? "relative grid items-center gap-10 md:grid-cols-[1fr_minmax(240px,340px)]" : "relative"}>
            <div>
            <p className="relative flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-volt">
              <span className="size-1.5 rounded-full bg-volt animate-pulse-dot" /> Spotlight · {spot.category}
            </p>
            <h2 className="relative mt-6 max-w-5xl text-balance text-5xl font-semibold leading-[0.95] tracking-[-0.05em] md:text-7xl lg:text-8xl">{spot.title}</h2>
            {spot.issuer && <p className="relative mt-4 font-serif text-2xl italic text-mute md:text-3xl">{spot.issuer}</p>}
            {spot.description && <p className="relative mt-6 max-w-xl text-pretty text-lg text-fg/80">{spot.description}</p>}
            </div>
            {spot.image_url && (
              <figure className="relative rotate-2 overflow-hidden rounded-[24px] border border-line-2 shadow-2xl shadow-black/60 transition-transform duration-700 ease-out-expo hover:rotate-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={spot.image_url} alt={spot.title} className="aspect-[3/4] w-full object-cover" />
              </figure>
            )}
            </div>
          </div>
        </Reveal>
      )}

      <TimelineRail>
        {[...byYear.entries()].sort(([a], [b]) => (a === "Along the way" ? 1 : b === "Along the way" ? -1 : b.localeCompare(a))).map(([year, list]) => (
          <section key={year} className="relative pb-20">
            <Reveal className="sticky top-24 z-10 mb-10 pl-10 md:pl-0 md:text-center">
              <span className="glass inline-block rounded-full px-5 py-2 font-serif text-3xl italic md:text-4xl">{year}</span>
            </Reveal>
            <ol className="space-y-10 md:space-y-16">
              {list.map((a) => {
                const left = n++ % 2 === 0;
                return (
                  <li key={a.id} className="relative md:grid md:grid-cols-2 md:gap-16">
                    <span className="absolute left-0 top-7 size-[15px] rounded-full border-2 border-ink bg-volt shadow-[0_0_20px_#d4ff3a] md:left-1/2 md:-translate-x-1/2" aria-hidden />
                    <Reveal className={`pl-10 md:pl-0 ${left ? "md:col-start-1 md:text-right" : "md:col-start-2"}`} y={40}>
                      <div className="group rounded-3xl border border-line bg-ink-2/70 p-6 transition-colors duration-500 hover:border-line-2 md:p-8">
                        <div className={`flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-mute ${left ? "md:justify-end" : ""}`}>
                          <span className="rounded-full bg-fg/5 px-2.5 py-1 text-volt">{a.category}</span>
                          <span>{formatMonth(a.date)}</span>
                        </div>
                        <h2 className="mt-4 text-2xl font-semibold tracking-[-0.03em] md:text-3xl">{a.title}</h2>
                        {a.issuer && <p className="mt-1 font-serif text-xl italic text-mute">{a.issuer}</p>}
                        {a.description && <p className="mt-4 text-pretty text-fg/75">{a.description}</p>}
                        {a.url && (
                          <a href={a.url} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-1 text-sm text-volt hover:underline">
                            View credential ↗
                          </a>
                        )}
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </TimelineRail>
      {all.length === 0 && <p className="text-mute">Achievements coming soon.</p>}
    </div>
  );
}
