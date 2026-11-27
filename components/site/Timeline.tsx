"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";

/** A vertical rail that fills as you scroll through its children. */
export function TimelineRail({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <div ref={ref} className="relative">
      <div className="absolute bottom-0 left-[7px] top-0 w-px bg-line md:left-1/2" aria-hidden />
      <motion.div
        className="absolute bottom-0 left-[7px] top-0 w-px origin-top bg-gradient-to-b from-volt via-iris to-ember md:left-1/2"
        style={{ scaleY }}
        aria-hidden
      />
      {children}
    </div>
  );
}
