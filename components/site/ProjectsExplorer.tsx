"use client";

import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useMemo, useState } from "react";
import type { Project } from "@/lib/types";
import { ProjectCard } from "./ProjectCard";

/** Filterable project index: a list with a floating preview that follows the cursor, or a grid. */
export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const cats = useMemo(() => ["all", ...Array.from(new Set(projects.map((p) => p.category)))], [projects]);
  const [cat, setCat] = useState("all");
  const [view, setView] = useState<"list" | "grid">("list");
  const visible = cat === "all" ? projects : projects.filter((p) => p.category === cat);

  return (
    <>
      <div className="sticky top-20 z-30 mb-10 flex flex-wrap items-center justify-between gap-3">
        <div className="glass flex flex-wrap gap-1 rounded-full p-1.5">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`relative rounded-full px-4 py-2 text-sm capitalize transition-colors ${cat === c ? "text-ink" : "text-mute hover:text-fg"}`}
            >
              {cat === c && <motion.span layoutId="cat-pill" className="absolute inset-0 rounded-full bg-volt" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              <span className="relative">
                {c} <span className="font-mono text-[10px] opacity-60">{c === "all" ? projects.length : projects.filter((p) => p.category === c).length}</span>
              </span>
            </button>
          ))}
        </div>
        <div className="glass flex gap-1 rounded-full p-1.5">
          {(["list", "grid"] as const).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`rounded-full px-4 py-2 text-sm capitalize ${view === v ? "bg-fg text-ink" : "text-mute hover:text-fg"}`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>
      {view === "list" ? (
        <ProjectList projects={visible} />
      ) : (
        <motion.div layout className="grid gap-5 md:grid-cols-2 md:gap-6">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <ProjectCard p={p} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </>
  );
}

function ProjectList({ projects }: { projects: Project[] }) {
  const [hover, setHover] = useState<Project | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 500, damping: 40, mass: 0.4 });
  const y = useSpring(my, { stiffness: 500, damping: 40, mass: 0.4 });
  return (
    <div onPointerMove={(e) => { mx.set(e.clientX + 28); my.set(e.clientY - 112); }} onPointerLeave={() => setHover(null)}>
      <ul className="border-t border-line">
        <AnimatePresence initial={false}>
          {projects.map((p, i) => (
            <motion.li
              key={p.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: i * 0.03 }}
              className="group relative border-b border-line"
              onPointerEnter={() => setHover(p)}
            >
              <Link href={`/projects/${p.slug}`} data-cursor="View" className="relative grid grid-cols-12 items-center gap-4 py-7 md:py-10">
                <span
                  className="absolute inset-0 origin-left scale-x-0 transition-transform duration-700 ease-out-expo group-hover:scale-x-100"
                  style={{ background: `linear-gradient(90deg, ${p.accent}22, transparent 70%)` }}
                  aria-hidden
                />
                <span className="relative col-span-2 font-mono text-xs text-dim md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                <span className="relative col-span-10 text-3xl font-semibold tracking-[-0.04em] transition-[transform,color] duration-500 ease-out-expo group-hover:translate-x-4 group-hover:text-volt md:col-span-5 md:text-6xl">
                  {p.title}
                </span>
                <span className="relative col-span-8 col-start-3 line-clamp-1 text-sm text-mute md:col-span-4 md:col-start-auto">{p.summary}</span>
                <span className="relative col-span-4 text-right font-mono text-xs uppercase tracking-[0.12em] text-mute md:col-span-2">
                  {p.status === "in-progress" ? <span className="text-[#ffb547]">Building {p.progress}%</span> : p.category} · {p.year}
                </span>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {projects.length === 0 && <p className="py-20 text-center text-mute">Nothing in this category yet.</p>}

      {/* floating preview */}
      <AnimatePresence>
        {hover && (
          <motion.div
            key="preview"
            className="pointer-events-none fixed left-0 top-0 z-40 hidden h-56 w-80 overflow-hidden rounded-2xl border border-line-2 shadow-2xl shadow-black/60 md:block"
            initial={{ opacity: 0, scale: 0.6 }}
            style={{ x, y }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ type: "spring", stiffness: 260, damping: 28, mass: 0.6 }}
          >
            <AnimatePresence mode="popLayout">
              <motion.div
                key={hover.id}
                className="absolute inset-0"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "-100%" }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  background: hover.cover_url
                    ? `center / cover no-repeat url(${JSON.stringify(hover.cover_url)})`
                    : `radial-gradient(70% 80% at 30% 30%, ${hover.accent}dd, transparent 60%), linear-gradient(160deg, #101016, #060608)`,
                }}
              >
                {!hover.cover_url && (
                  <span className="absolute bottom-[-0.2em] right-2 font-serif text-[10rem] italic leading-none text-white/80 mix-blend-overlay">
                    {hover.title.charAt(0)}
                  </span>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
