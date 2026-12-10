import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProjectBySlug, getProjects } from "@/lib/queries";
import { ProjectCover } from "@/components/site/ProjectCover";
import { Magnetic, Reveal, SplitWords } from "@/components/site/Motion";
import { RoleDetails } from "@/components/site/RoleDetails";
import { Prose } from "@/components/site/Prose";
import { DemoPlayer } from "@/components/site/DemoPlayer";
import { Gallery } from "@/components/site/Gallery";
import { demoKind } from "@/components/site/demo";
import { BuildingBadge, ProgressBar } from "@/components/site/Progress";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProjectBySlug((await params).slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const [p, all] = await Promise.all([getProjectBySlug(slug), getProjects()]);
  if (!p) notFound();
  const idx = all.findIndex((x) => x.id === p.id);
  const next = all[(idx + 1) % all.length];

  const meta = [
    { k: "Year", v: p.year },
    { k: "Type", v: p.category },
    { k: "Role", v: p.role },
    { k: "Stack", v: p.tags.join(", ") },
  ].filter((m) => m.v);

  return (
    <article>
      <header className="mx-auto max-w-[1400px] px-4 pt-40 md:px-6 md:pt-52">
        <Link href="/projects" className="group mb-10 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-mute hover:text-fg">
          <span className="transition-transform group-hover:-translate-x-1">←</span> All work
        </Link>
        <h1 className="text-[15vw] font-semibold leading-[0.85] tracking-[-0.065em] md:text-[9vw]">
          <SplitWords text={p.title} immediate />
        </h1>
        <Reveal delay={0.25}>
          <p className="mt-8 max-w-3xl text-balance text-2xl leading-snug text-fg/85 md:text-3xl">{p.summary}</p>
        </Reveal>
        <Reveal delay={0.35} className="mt-14 grid grid-cols-2 gap-6 border-t border-line pt-6 md:grid-cols-4">
          {meta.map((m) => (
            <div key={m.k}>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim">{m.k}</p>
              <p className={`mt-2 ${m.k === "Type" ? "capitalize" : ""}`}>{m.v}</p>
            </div>
          ))}
        </Reveal>
        {p.status === "in-progress" && (
          <Reveal delay={0.4} className="mt-10 rounded-3xl border border-line bg-ink-2/70 p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <BuildingBadge progress={p.progress} />
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-mute">Still being built · updates as it ships</p>
            </div>
            <div className="mt-6 flex items-end gap-6">
              <p className="text-6xl font-semibold tracking-[-0.05em] md:text-7xl">
                {p.progress}
                <span className="font-serif text-4xl font-normal italic text-mute">%</span>
              </p>
              <ProgressBar progress={p.progress} accent={p.accent} thick className="mb-4" />
            </div>
          </Reveal>
        )}
      </header>

      <Reveal delay={0.4} className="mx-auto mt-16 max-w-[1400px] px-4 md:px-6">
        {p.demo_url ? (
          <>
            <p className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
              <span className="size-1.5 rounded-full bg-volt animate-pulse-dot" />
              {demoKind(p.demo_url) === "site" ? "Live demo" : "Watch the demo"}
            </p>
            <DemoPlayer url={p.demo_url} poster={p.demo_poster} title={p.title} accent={p.accent} />
          </>
        ) : (
          <div className="group relative aspect-[16/10] overflow-hidden rounded-[32px] border border-line md:aspect-[21/9]">
            <ProjectCover p={p} large />
            <div className="absolute inset-0" style={{ boxShadow: `inset 0 0 160px ${p.accent}33` }} />
          </div>
        )}
      </Reveal>

      {p.gallery.length > 0 && (
        <Reveal className="mx-auto mt-24 max-w-[1400px] px-4 md:px-6">
          <Gallery images={p.gallery} title={p.title} accent={p.accent} />
        </Reveal>
      )}

      <section className="mx-auto mt-24 grid max-w-[1400px] gap-12 px-4 md:grid-cols-12 md:px-6">
        <aside className="md:col-span-4">
          <div className="space-y-3 md:sticky md:top-28">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">Overview</p>
            {p.live_url && (
              <Magnetic className="block">
                <a href={p.live_url} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-full bg-volt px-6 py-4 font-medium text-ink">
                  Visit live site <span>↗</span>
                </a>
              </Magnetic>
            )}
            {p.repo_url && (
              <Magnetic className="block">
                <a href={p.repo_url} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-full border border-line-2 px-6 py-4 transition hover:border-fg">
                  View source <span>↗</span>
                </a>
              </Magnetic>
            )}
          </div>
        </aside>
        <Reveal className="md:col-span-8">
          {/\n\s*\n[\s\S]*\n\s*\n/.test(p.description) || p.description.includes("## ") ? (
            // Longer write-ups with paragraphs and headings keep their structure.
            <Prose text={p.description} className="text-lg text-fg/80 md:text-xl [&>p:first-child]:text-[1.15em] [&>p:first-child]:font-medium [&>p:first-child]:leading-snug [&>p:first-child]:text-fg" />
          ) : (
            <RoleDetails text={p.description || p.summary} className="text-lg leading-relaxed md:text-xl" />
          )}
        </Reveal>
      </section>

      {next && next.id !== p.id && (
        <Link href={`/projects/${next.slug}`} data-cursor="Next" className="group mx-auto mt-40 block max-w-[1400px] px-4 md:px-6">
          <div className="border-t border-line pt-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">Next project</p>
            <p className="mt-4 text-[13vw] font-semibold leading-[0.9] tracking-[-0.06em] text-fg transition-[transform,color] duration-700 ease-out-expo group-hover:translate-x-6 group-hover:text-volt md:text-[8vw]">
              {next.title} <span className="inline-block text-volt transition-transform duration-700 group-hover:translate-x-4">→</span>
            </p>
          </div>
        </Link>
      )}
    </article>
  );
}
