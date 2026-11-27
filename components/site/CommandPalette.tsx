"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

export type PaletteItem = { label: string; hint: string; href: string; group: string; external?: boolean };

export function CommandPalette({ items }: { items: PaletteItem[] }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-palette", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQ("");
      setI(0);
      window.__lenis?.stop();
      setTimeout(() => input.current?.focus(), 30);
    } else window.__lenis?.start();
  }, [open]);

  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return items;
    return items.filter((it) => `${it.label} ${it.hint} ${it.group}`.toLowerCase().includes(s));
  }, [q, items]);

  const go = (it: PaletteItem) => {
    setOpen(false);
    if (it.external) window.open(it.href, "_blank", "noopener");
    else router.push(it.href);
  };

  let lastGroup = "";
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-start justify-center bg-ink/70 px-4 pt-[14vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-label="Search"
            className="w-full max-w-md overflow-hidden rounded-2xl border border-line bg-ink-2/95 shadow-2xl shadow-black/60 backdrop-blur-xl"
            initial={{ y: -16, scale: 0.97, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: -10, scale: 0.98, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <input
                ref={input}
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setI(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") { e.preventDefault(); setI((x) => Math.min(results.length - 1, x + 1)); }
                  if (e.key === "ArrowUp") { e.preventDefault(); setI((x) => Math.max(0, x - 1)); }
                  if (e.key === "Enter" && results[i]) go(results[i]);
                }}
                placeholder="Search…"
                className="h-12 w-full bg-transparent text-[15px] outline-none placeholder:text-dim focus-visible:outline-none"
                style={{ outline: "none", boxShadow: "none" }}
              />
              <kbd className="font-mono text-[10px] text-dim">esc</kbd>
            </div>
            <ul className="max-h-[46vh] overflow-y-auto p-1.5" data-lenis-prevent>
              {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-dim">No results</li>}
              {results.map((it, idx) => {
                const header = it.group !== lastGroup ? it.group : null;
                lastGroup = it.group;
                return (
                  <li key={`${it.group}-${it.href}`}>
                    {header && <p className="px-3 pb-1 pt-2.5 text-[11px] text-dim">{header}</p>}
                    <button
                      onMouseEnter={() => setI(idx)}
                      onClick={() => go(it)}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${idx === i ? "bg-white/[0.06] text-fg" : "text-fg/70"}`}
                    >
                      <span>{it.label}</span>
                      {it.external && <span className="pl-4 text-xs text-dim">↗</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
