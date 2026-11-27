"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

/** A horizontal strip of screenshots; click one to see it full size. */
export function Gallery({ images, title, accent }: { images: string[]; title: string; accent: string }) {
  const strip = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    window.__lenis?.stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % images.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + images.length) % images.length));
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.__lenis?.start();
    };
  }, [open, images.length]);

  const scrollBy = (dir: number) => strip.current?.scrollBy({ left: dir * strip.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <>
      <div className="mb-6 flex items-end justify-between gap-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">Screens · {images.length}</p>
        <div className="flex gap-2">
          <button onClick={() => scrollBy(-1)} aria-label="Previous screens" className="grid size-11 place-items-center rounded-full border border-line-2 transition hover:border-fg">←</button>
          <button onClick={() => scrollBy(1)} aria-label="Next screens" className="grid size-11 place-items-center rounded-full border border-line-2 transition hover:border-fg">→</button>
        </div>
      </div>
      <div
        ref={strip}
        data-lenis-prevent
        className="mask-fade-x -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 md:-mx-6 md:gap-6 md:px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {images.map((src, i) => (
          <button
            key={src + i}
            onClick={() => setOpen(i)}
            data-cursor="Open"
            className="group relative h-[420px] shrink-0 snap-center overflow-hidden rounded-[24px] border border-line bg-ink-2 md:h-[560px]"
            style={{ boxShadow: `0 30px 80px -40px ${accent}66` }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={`${title} screen ${i + 1}`} loading="lazy" className="h-full w-auto max-w-none transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]" />
          </button>
        ))}
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 z-[95] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-md md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.img
              key={open}
              src={images[open]}
              alt={`${title} screen ${open + 1}`}
              className="max-h-full max-w-full rounded-2xl border border-line-2 object-contain shadow-2xl shadow-black/70"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            />
            <span className="absolute bottom-5 left-1/2 -translate-x-1/2 font-mono text-xs text-mute">
              {open + 1} / {images.length} · ← → to browse · Esc to close
            </span>
            <button onClick={() => setOpen(null)} aria-label="Close" className="absolute right-5 top-5 grid size-11 place-items-center rounded-full border border-line-2 bg-ink-2 text-lg">
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
