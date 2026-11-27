import Link from "next/link";
import type { Profile } from "@/lib/types";
import { LocalClock } from "./LocalClock";
import { Magnetic, SplitWords } from "./Motion";
import { EmailButton } from "./EmailButton";

export function Footer({ profile }: { profile: Profile }) {
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-40 overflow-hidden border-t border-line">
      <div className="absolute left-1/2 top-0 h-[420px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-iris/20 blur-[140px]" aria-hidden />
      <div className="relative mx-auto max-w-[1400px] px-4 pb-10 pt-24 md:px-6 md:pt-36">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">What&apos;s next?</p>
        <h2 className="mt-6 max-w-5xl text-[13vw] font-semibold leading-[0.9] tracking-[-0.05em] md:text-[7.5vw]">
          <SplitWords text="Let's build" />{" "}
          <SplitWords text="something great." className="font-serif font-normal italic text-volt" delay={0.15} />
        </h2>

        <div className="mt-14 flex flex-wrap items-center gap-4">
          {profile.email && <EmailButton email={profile.email} />}
          {profile.resume_url && (
            <Magnetic>
              <a href={profile.resume_url} target="_blank" rel="noreferrer" className="block rounded-full border border-line-2 px-8 py-5 text-lg transition hover:border-fg md:text-xl">
                Download résumé
              </a>
            </Magnetic>
          )}
        </div>

        <div className="mt-24 grid gap-10 border-t border-line pt-10 text-sm md:grid-cols-4">
          <div>
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-dim">Local time</p>
            <LocalClock />
          </div>
          <div>
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-dim">Based in</p>
            <p>{profile.location || "Earth"}</p>
          </div>
          <div>
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-dim">Elsewhere</p>
            <ul className="space-y-1.5">
              {profile.socials.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1 text-mute hover:text-fg">
                    {s.label} <span className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-dim">Pages</p>
            <ul className="space-y-1.5 text-mute">
              <li><Link href="/projects" className="hover:text-fg">Work</Link></li>
              <li><Link href="/achievements" className="hover:text-fg">Achievements</Link></li>
              <li><Link href="/about" className="hover:text-fg">About</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="relative select-none overflow-hidden" aria-hidden>
        <p className="text-stroke -mb-[0.22em] whitespace-nowrap text-center text-[22vw] font-bold leading-none tracking-[-0.06em]">
          {profile.name.split(" ")[0]}
        </p>
      </div>
      <div className="relative mx-auto flex max-w-[1400px] flex-wrap justify-between gap-2 px-4 py-6 font-mono text-[11px] text-dim md:px-6">
        <span>© {year} {profile.name}</span>
        <span>Designed &amp; built by hand · Press ⌘K to navigate</span>
      </div>
    </footer>
  );
}
