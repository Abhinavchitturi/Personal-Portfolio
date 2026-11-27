import Link from "next/link";
import type { Project } from "@/lib/types";
import { ProjectCover } from "./ProjectCover";
import { TiltCard } from "./Motion";
import { demoKind } from "./demo";
import { BuildingBadge, ProgressBar } from "./Progress";

export function ProjectCard({ p, index, size = "md" }: { p: Project; index?: number; size?: "lg" | "md" }) {
  return (
    <TiltCard accent={p.accent} intensity={size === "lg" ? 4 : 6} className="rounded-[28px]">
      <Link
        href={`/projects/${p.slug}`}
        data-cursor="View"
        className="relative isolate block overflow-hidden rounded-[28px] border border-line bg-ink-2 [transform:translateZ(0)] transition-colors duration-500 hover:border-line-2"
      >
        <div className={`relative overflow-hidden ${size === "lg" ? "aspect-[16/10] md:aspect-[21/9]" : "aspect-[4/3]"}`}>
          <ProjectCover p={!p.cover_url && p.demo_poster ? { ...p, cover_url: p.demo_poster } : p} />
          <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5">
            <span className="flex gap-2">
              <span className="glass rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em]">{p.category}</span>
              {p.demo_url && (
                <span className="flex items-center gap-1.5 rounded-full bg-volt px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink">
                  {demoKind(p.demo_url) === "site" ? (
                    <><span className="size-1.5 rounded-full bg-ink" /> Live</>
                  ) : (
                    <>▶ Demo</>
                  )}
                </span>
              )}
              {p.status === "in-progress" && <BuildingBadge progress={p.progress} />}
            </span>
            {index !== undefined && (
              <span className="font-mono text-xs text-fg/70">{String(index + 1).padStart(2, "0")}</span>
            )}
          </div>
          {p.status === "in-progress" && <ProgressBar progress={p.progress} accent={p.accent} className="absolute inset-x-0 bottom-0 rounded-none" />}
        </div>
        <div className="flex items-end justify-between gap-6 p-6 md:p-7">
          <div className="min-w-0">
            <h3 className={`font-semibold tracking-[-0.03em] ${size === "lg" ? "text-3xl md:text-4xl" : "text-2xl"}`}>{p.title}</h3>
            <p className="mt-2 line-clamp-2 max-w-xl text-pretty text-mute">{p.summary}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {p.tags.slice(0, 4).map((t) => (
                <span key={t} className="rounded-full border border-line-2 px-2.5 py-1 font-mono text-[10px] text-mute">{t}</span>
              ))}
            </div>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-3">
            <span className="font-mono text-xs text-dim">{p.year}</span>
            <span
              className="relative grid size-12 place-items-center rounded-full border border-line-2 transition-all duration-500 ease-out-expo group-hover:rotate-[-45deg] group-hover:border-transparent group-hover:text-ink"
              style={{ ["--a" as string]: p.accent }}
            >
              <span className="absolute size-12 scale-0 rounded-full bg-[var(--a)] transition-transform duration-500 ease-out-expo group-hover:scale-100" />
              <span className="relative">→</span>
            </span>
          </div>
        </div>
      </Link>
    </TiltCard>
  );
}
