import Link from "next/link";
import { getAchievements, getCounts, getExperience, getProfile, getProjects } from "@/lib/queries";
import { ShaderCanvas } from "@/components/site/ShaderCanvas";
import { Counter, Magnetic, Reveal, SplitWords, TiltCard } from "@/components/site/Motion";
import { ScrollText } from "@/components/site/ScrollText";
import { ProjectCard } from "@/components/site/ProjectCard";
import { AchievementRow } from "@/components/site/AchievementRow";
import { LocalClock } from "@/components/site/LocalClock";
import { Interests } from "@/components/site/Interests";
import { Travel } from "@/components/site/Travel";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [profile, featured, all, achievements, counts, experience] = await Promise.all([
    getProfile(),
    getProjects({ featured: true }),
    getProjects(),
    getAchievements({ featured: true }),
    getCounts(),
    getExperience(),
  ]);
  const work = featured.length ? featured : all.slice(0, 3);
  const skills = profile.skills.flatMap((g) => g.items);
  const firstStart = experience.map((e) => Number(e.start.slice(0, 4))).filter(Boolean).sort()[0];
  const years = firstStart ? Math.max(1, new Date().getFullYear() - firstStart) : 0;
  const [first, ...rest] = profile.name.split(" ");
  const intro = profile.bio.split(/\n\s*\n/)[0] ?? "";

  return (
    <>
      {/* ───────────── HERO ───────────── */}
      <section className="relative flex min-h-[100svh] flex-col overflow-hidden">
        <div className="absolute inset-0">
          <ShaderCanvas />
        </div>
        <div className="hairline-grid mask-fade-b pointer-events-none absolute inset-0 opacity-40" aria-hidden />

        <div className="relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-end px-4 pb-10 pt-32 md:px-6 md:pb-14">
          {profile.hero_image_url && (
            <Reveal delay={0.35} y={30} className="z-10 hidden md:block" style={{ position: "absolute", top: 112, right: 24, width: "clamp(180px, 19vw, 300px)" }}>
              <TiltCard accent="#d4ff3a" intensity={7} className="rounded-[32px]">
                <div className="relative isolate overflow-hidden rounded-[32px] border border-line-2 bg-ink-2 shadow-2xl shadow-black/60 [transform:translateZ(0)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={profile.hero_image_url} alt={profile.name} width={300} height={375} className="aspect-[4/5] h-auto w-full object-cover" style={{ display: "block", width: "100%" }} />
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/80 to-transparent" />
                  <div className="absolute inset-x-4 bottom-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-fg/80">
                    <span>{profile.location}</span>
                    <span className="flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-volt animate-pulse-dot" /> Online</span>
                  </div>
                </div>
              </TiltCard>
              <span className="absolute -left-8 -top-5 rotate-[-10deg] rounded-full bg-volt px-4 py-2 font-serif text-xl italic text-ink shadow-lg shadow-black/40">
                Hi, I&apos;m Abhinav
              </span>
            </Reveal>
          )}

          <div className="flex items-center gap-3">
            {profile.hero_image_url && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img src={profile.hero_image_url} alt="" className="size-11 rounded-full border border-line-2 object-cover object-top md:hidden" />
            )}
            {profile.available && (
              <Reveal delay={0.1}>
                <span className="glass inline-flex items-center gap-2.5 rounded-full py-2 pl-3 pr-4 text-sm">
                  <span className="relative size-2 rounded-full bg-volt animate-pulse-dot" />
                  {profile.status_text || "Available"}
                </span>
              </Reveal>
            )}
          </div>

          <h1 className="mt-8 text-[19vw] font-semibold leading-[0.82] tracking-[-0.065em] md:text-[13.5vw]">
            <SplitWords text={first} immediate delay={0.15} />
            <br />
            <SplitWords
              text={rest.length ? rest.join(" ") : profile.role}
              immediate
              delay={0.3}
              className={rest.length ? "" : "text-[0.62em] text-fg/90"}
              wordClassName="font-serif font-normal italic tracking-[-0.03em]"
            />
          </h1>

          <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-12 md:items-end">
            <div className="md:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-volt">
                <SplitWords text={rest.length ? profile.role : `Portfolio · ${new Date().getFullYear()}`} immediate delay={0.5} stagger={0.03} />
              </p>
              <Reveal delay={0.6}>
                <p className="mt-4 max-w-md text-balance text-lg leading-snug text-fg/85 md:text-xl">{profile.tagline}</p>
              </Reveal>
            </div>
            <Reveal delay={0.75} className="flex flex-wrap gap-3 md:col-span-7 md:justify-end">
              <Magnetic>
                <Link
                  href="/projects"
                  data-cursor="Explore"
                  className="group relative flex items-center gap-3 overflow-hidden rounded-full bg-fg px-7 py-4 font-medium text-ink"
                >
                  <span className="absolute inset-0 translate-y-full bg-volt transition-transform duration-500 ease-out-expo group-hover:translate-y-0" />
                  <span className="relative">See my work</span>
                  <span className="relative transition-transform duration-500 group-hover:translate-x-1">→</span>
                </Link>
              </Magnetic>
              {profile.resume_url && (
                <Magnetic>
                  <a href={profile.resume_url} target="_blank" rel="noreferrer" className="glass block rounded-full px-7 py-4 font-medium transition hover:bg-fg/10">
                    Résumé ↗
                  </a>
                </Magnetic>
              )}
            </Reveal>
          </div>

          <Reveal delay={0.9} className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-mute">
            <span>{profile.location}</span>
            <LocalClock />
            <span className="hidden items-center gap-2 md:flex">
              Scroll <span className="inline-block h-5 w-px animate-bounce bg-mute" />
            </span>
            <span className="flex gap-4">
              {profile.socials.slice(0, 3).map((s) => (
                <a key={s.url} href={s.url} target="_blank" rel="noreferrer" className="hover:text-fg">{s.label}</a>
              ))}
            </span>
          </Reveal>
        </div>
      </section>

      {/* ───────────── SKILLS MARQUEE ───────────── */}
      {skills.length > 0 && (
        <section className="mask-fade-x overflow-hidden border-y border-line py-6" aria-label="Skills">
          <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
            {[...skills, ...skills].map((s, i) => (
              <span key={i} className="flex items-center gap-10 whitespace-nowrap text-3xl font-medium tracking-tight text-fg/80 md:text-5xl">
                {i % 3 === 1 ? <em className="font-serif font-normal text-fg">{s}</em> : s}
                <span className="text-xl text-volt">✦</span>
              </span>
            ))}
          </div>
        </section>
      )}

      {/* ───────────── INTRO ───────────── */}
      {intro && (
        <section className="mx-auto max-w-[1400px] px-4 py-32 md:px-6 md:py-48">
          <p className="mb-10 font-mono text-[11px] uppercase tracking-[0.2em] text-mute">(01) · Hello</p>
          <ScrollText text={intro} className="max-w-6xl text-balance text-3xl font-medium leading-[1.15] tracking-[-0.03em] md:text-6xl" />
          <Reveal className="mt-12">
            <Link href="/about" className="group inline-flex items-center gap-3 text-lg">
              <span className="border-b border-fg/40 pb-0.5 transition group-hover:border-volt group-hover:text-volt">More about me</span>
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </Reveal>
        </section>
      )}

      {/* ───────────── FEATURED WORK ───────────── */}
      <section className="mx-auto max-w-[1400px] px-4 md:px-6">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.2em] text-mute">(02) · Selected work</p>
            <h2 className="text-6xl font-semibold leading-[0.9] tracking-[-0.05em] md:text-8xl">
              <SplitWords text="Things I've" /> <SplitWords text="built" className="font-serif font-normal italic" delay={0.12} />
            </h2>
          </div>
          <Link href="/projects" className="glass rounded-full px-6 py-3 text-sm transition hover:bg-fg hover:text-ink">
            All {counts.projects} projects →
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2 md:gap-6">
          {work.map((p, i) => (
            <Reveal
              key={p.id}
              delay={(i % 2) * 0.1}
              className={i === 0 ? "md:col-span-2" : i === work.length - 1 && i % 2 === 1 ? "md:col-span-2 md:mt-16" : i % 2 === 0 ? "md:translate-y-16" : ""}
            >
              <ProjectCard p={p} index={i} size={i === 0 || (i === work.length - 1 && i % 2 === 1) ? "lg" : "md"} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────────── NUMBERS ───────────── */}
      <section className="mx-auto mt-40 max-w-[1400px] px-4 md:px-6">
        <div className="grid grid-cols-2 border-y border-line md:grid-cols-4">
          {[
            { n: counts.projects, label: "Projects shipped", suf: "+" },
            { n: counts.achievements, label: "Achievements", suf: "" },
            { n: years, label: "Years building", suf: "+" },
            { n: skills.length, label: "Tools & skills", suf: "" },
          ].map((s, i) => (
            <div key={s.label} className={`px-2 py-10 md:px-6 md:py-14 ${i % 2 ? "border-l border-line" : ""} ${i === 2 ? "md:border-l" : ""} ${i > 1 ? "border-t border-line md:border-t-0" : ""}`}>
              <p className="text-6xl font-semibold tracking-[-0.05em] md:text-8xl">
                <Counter value={s.n} suffix={s.suf} />
              </p>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-mute">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ───────────── ACHIEVEMENTS ───────────── */}
      {achievements.length > 0 && (
        <section className="mx-auto mt-40 max-w-[1400px] px-4 md:px-6">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.2em] text-mute">(03) · Recognition</p>
              <h2 className="text-6xl font-semibold leading-[0.9] tracking-[-0.05em] md:text-8xl">
                <SplitWords text="Proud" /> <SplitWords text="moments" className="font-serif font-normal italic" delay={0.12} />
              </h2>
            </div>
            <Link href="/achievements" className="glass rounded-full px-6 py-3 text-sm transition hover:bg-fg hover:text-ink">
              Full timeline →
            </Link>
          </div>
          <ul className="border-t border-line">
            {achievements.map((a, i) => (
              <AchievementRow key={a.id} a={a} index={i} />
            ))}
          </ul>
        </section>
      )}

      {/* ───────────── OFF THE CLOCK ───────────── */}
      {profile.interests.length > 0 && (
        <section className="mx-auto mt-40 max-w-[1400px] px-4 md:px-6">
          <div className="mb-12">
            <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.2em] text-mute">(04) · Off the clock</p>
            <h2 className="text-6xl font-semibold leading-[0.9] tracking-[-0.05em] md:text-8xl">
              <SplitWords text="Beyond the" /> <SplitWords text="code" className="font-serif font-normal italic text-volt" delay={0.12} />
            </h2>
          </div>
          <Interests items={profile.interests} />
        </section>
      )}

      {/* ───────────── PLACES ───────────── */}
      {profile.places.length > 0 && (
        <section className="mx-auto mt-40 max-w-[1400px] px-4 md:px-6">
          <div className="mb-12">
            <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.2em] text-mute">(05) · Passport</p>
            <h2 className="text-6xl font-semibold leading-[0.9] tracking-[-0.05em] md:text-8xl">
              <SplitWords text="Places I've" /> <SplitWords text="been" className="font-serif font-normal italic text-volt" delay={0.12} />
            </h2>
          </div>
          <Travel places={profile.places} instagram={profile.socials.find((x) => /instagram/i.test(x.url))?.url} />
        </section>
      )}
    </>
  );
}
