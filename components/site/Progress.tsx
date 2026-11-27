"use client";

import { motion } from "motion/react";

/** Small pill: "Building · 55%". */
export function BuildingBadge({ progress, className = "" }: { progress: number; className?: string }) {
  return (
    <span className={`glass inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-fg ${className}`}>
      <span className="relative flex size-1.5">
        <span className="absolute inset-0 animate-ping rounded-full bg-[#ffb547]" />
        <span className="relative size-1.5 rounded-full bg-[#ffb547]" />
      </span>
      Building · {progress}%
    </span>
  );
}

/** A bar that fills to `progress` when it scrolls into view. */
export function ProgressBar({ progress, accent, className = "", thick = false }: { progress: number; accent: string; className?: string; thick?: boolean }) {
  const p = Math.max(0, Math.min(100, progress));
  return (
    <div
      className={`relative w-full overflow-hidden rounded-full bg-white/10 ${thick ? "h-2.5" : "h-1"} ${className}`}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={p}
      aria-label={`${p}% complete`}
    >
      <motion.div
        className="absolute inset-y-0 left-0 rounded-full"
        style={{ background: `linear-gradient(90deg, ${accent}99, ${accent})`, boxShadow: `0 0 16px ${accent}` }}
        initial={{ width: 0 }}
        whileInView={{ width: `${p}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
      />
    </div>
  );
}
