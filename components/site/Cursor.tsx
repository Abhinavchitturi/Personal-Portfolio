"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A blend-mode cursor: a dot that tracks exactly and a ring that trails.
 * Elements with data-cursor="label" grow the ring and show the label.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [hover, setHover] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");

    const pos = { x: -100, y: -100, rx: -100, ry: -100 };
    let raf = 0;
    let lastTarget: HTMLElement | null | undefined;
    const onMove = (e: PointerEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      const t = (e.target as HTMLElement | null)?.closest?.("a, button, [data-cursor], input, textarea, select, label") as HTMLElement | null;
      if (t === lastTarget) return;
      lastTarget = t;
      setHover(!!t);
      setLabel(t?.dataset.cursor ?? null);
    };
    const tick = () => {
      pos.rx += (pos.x - pos.rx) * 0.32;
      pos.ry += (pos.y - pos.ry) * 0.32;
      if (dot.current) dot.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${pos.rx}px, ${pos.ry}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    const onLeave = () => { pos.x = pos.y = -100; };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  if (!enabled) return null;
  const size = label ? 88 : hover ? 48 : 30;
  return (
    <>
      <div ref={dot} className="pointer-events-none fixed left-0 top-0 z-[100] mix-blend-difference" aria-hidden>
        <div className={`-translate-x-1/2 -translate-y-1/2 rounded-full bg-fg transition-[width,height,opacity] duration-200 ${label ? "size-0 opacity-0" : "size-1.5"}`} />
      </div>
      <div ref={ring} className="pointer-events-none fixed left-0 top-0 z-[100]" aria-hidden>
        <div
          className={`grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full transition-[width,height,background-color,border-color] duration-300 ease-out-expo ${
            label ? "bg-volt text-ink" : hover ? "border border-fg/70 bg-fg/5 backdrop-invert-[0.08]" : "border border-fg/30"
          }`}
          style={{ width: size, height: size }}
        >
          {label && <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em]">{label}</span>}
        </div>
      </div>
    </>
  );
}
