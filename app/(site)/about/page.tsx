import { getExperience, getProfile } from "@/lib/queries";
import { Reveal, SplitWords } from "@/components/site/Motion";
import { Prose } from "@/components/site/Prose";
import { formatMonth } from "@/components/site/AchievementRow";
import { Interests } from "@/components/site/Interests";
import { Travel } from "@/components/site/Travel";
import { RoleDetails } from "@/components/site/RoleDetails";

export const dynamic = "force-dynamic";
export const metadata = { title: "About" };

export default async function AboutPage() {
  const [p, exp] = await Promise.all([getProfile(), getExperience()]);
  const work = exp.filter((e) => e.kind === "work");
  const edu = exp.filter((e) => e.kind === "education");
  const initials = p.name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2);

  return (
    <div className="mx-auto max-w-[1400px] px-4 pt-40 md:px-6 md:pt-52">
      <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.2em] text-mute">About</p>
      <h1 className="max-w-6xl text-[14vw] font-semibold leading-[0.85] tracking-[-0.06em] md:text-[8vw]">
        <SplitWords text="Curious by default," immediate />{" "}
        <SplitWords text="builder by habit." immediate delay={0.2} wordClassName="font-serif font-normal italic text-volt" />
      </h1>

      <section className="mt-24 grid gap-14 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <div className="group relative aspect-[4/5] overflow-hidden rounded-[32px] border border-line md:sticky md:top-28">
            {p.avatar_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.avatar_url} alt={p.name} className="h-full w-full object-cover grayscale transition duration-[1.2s] ease-out-expo group-hover:scale-105 group-hover:grayscale-0" />
            ) : (
              <div className="relative h-full w-full bg-[radial-gradient(70%_60%_at_30%_25%,#7c5cffaa,transparent_60%),radial-gradient(60%_50%_at_80%_80%,#ff6b3d77,transparent_60%),linear-gradient(160deg,#101016,#060608)]">
                <div className="hairline-grid absolute inset-0 opacity-50" />
                <span className="absolute bottom-[-0.15em] left-4 font-serif text-[16rem] italic leading-none text-white/85 mix-blend-overlay">{initials}</span>
              </div>
            )}
            <div className="glass absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl px-4 py-3 text-sm">
              <span>{p.name}</span>
              <span className="text-mute">{p.location}</span>
            </div>
          </div>
        </Reveal>
        <div className="md:col-span-7">
          <Reveal>
            <Prose text={p.bio} className="text-xl text-fg/85 md:text-2xl" />
          </Reveal>

          {p.skills.length > 0 && (
            <div className="mt-24">
              <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.2em] text-mute">Toolkit</p>
              <div className="space-y-8">
                {p.skills.map((g, i) => (
                  <Reveal key={g.group} delay={i * 0.05} className="grid gap-4 border-t border-line pt-6 md:grid-cols-[180px_1fr]">
                    <p className="font-serif text-2xl italic">{g.group}</p>
                    <div className="flex flex-wrap gap-2">
                      {g.items.map((s) => (
                        <span key={s} className="rounded-full border border-line-2 px-4 py-2 text-sm transition-colors hover:border-volt hover:bg-volt hover:text-ink">
                          {s}
                        </span>
                      ))}
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          )}

          {[{ title: "Experience", list: work }, { title: "Education", list: edu }].map(
            (block) =>
              block.list.length > 0 && (
                <div key={block.title} className="mt-24">
                  <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.2em] text-mute">{block.title}</p>
                  <ul>
                    {block.list.map((e, i) => e.image_url ? (
                      <Reveal as="li" key={e.id} delay={i * 0.05} className="mb-6 list-none border-t border-line pt-7">
                        <div className="group relative overflow-hidden rounded-[28px] border border-line">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={e.image_url} alt={e.org} className="aspect-[16/10] w-full object-cover object-center transition-transform md:aspect-[2/1] duration-700 ease-out-expo group-hover:scale-[1.03]" />
                          <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/10 via-45% to-transparent" />
                          <div className="absolute inset-x-0 bottom-0 flex items-end gap-4 p-5 md:gap-5 md:p-7">
                            {e.logo_url && (
                              <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-white p-2 shadow-lg shadow-black/40 md:size-20">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={e.logo_url} alt={`${e.org} logo`} className="h-full w-full object-contain" />
                              </span>
                            )}
                            <div className="min-w-0">
                              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg/70">
                                {formatMonth(e.start)} to {e.end ? formatMonth(e.end) : "Now"}
                              </p>
                              <h3 className="mt-1 text-2xl font-semibold tracking-[-0.02em] md:text-3xl">{e.org}</h3>
                              <p className="font-serif text-lg italic text-fg/80 md:text-xl">{e.title}</p>
                            </div>
                          </div>
                        </div>
                        {e.description && <RoleDetails text={e.description} className="mt-5" />}
                        {e.image_credit && <p className="mt-2 text-[11px] text-dim">{e.image_credit}</p>}
                      </Reveal>
                    ) : (
                      <Reveal as="li" key={e.id} delay={i * 0.05} className="group grid gap-2 border-t border-line py-7 md:grid-cols-[180px_1fr]">
                        <p className="font-mono text-xs uppercase tracking-[0.12em] text-mute">
                          {formatMonth(e.start)} to {e.end ? formatMonth(e.end) : <span className="text-volt">Now</span>}
                        </p>
                        <div>
                          <h3 className="text-2xl font-semibold tracking-[-0.02em]">
                            {e.title} <span className="font-serif font-normal italic text-mute">at {e.org}</span>
                          </h3>
                          {e.location && <p className="mt-1 text-sm text-dim">{e.location}</p>}
                          {e.description && <RoleDetails text={e.description} className="mt-4" />}
                        </div>
                      </Reveal>
                    ))}
                  </ul>
                </div>
              )
          )}
        </div>
      </section>

      {p.interests.length > 0 && (
        <section className="mt-32">
          <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.2em] text-mute">When I&apos;m not building</p>
          <Interests items={p.interests} />
        </section>
      )}

      {p.places.length > 0 && (
        <section className="mt-32">
          <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.2em] text-mute">Places I&apos;ve been</p>
          <Travel places={p.places} instagram={p.socials.find((x) => /instagram/i.test(x.url))?.url} />
        </section>
      )}
    </div>
  );
}
