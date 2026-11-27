"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";

const links = [
  { href: "/", label: "Index" },
  { href: "/projects", label: "Work" },
  { href: "/achievements", label: "Achievements" },
  { href: "/about", label: "About" },
];

export function Nav({ name, resumeUrl }: { name: string; resumeUrl: string }) {
  const path = usePathname();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 240 && !open);
  });
  useEffect(() => setOpen(false), [path]);

  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));
  const initials = name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-6"
        animate={{ y: hidden ? -110 : 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4">
          <Link href="/" className="group flex items-center gap-3" aria-label="Home">
            <span className="grid size-10 place-items-center rounded-full bg-fg font-mono text-xs font-bold text-ink transition-transform duration-500 group-hover:rotate-[360deg]">
              {initials}
            </span>
            <span className="hidden font-medium tracking-tight sm:block">{name}</span>
          </Link>

          <nav className="glass hidden items-center gap-1 rounded-full p-1.5 md:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`relative rounded-full px-4 py-2 text-sm transition-colors ${isActive(l.href) ? "text-ink" : "text-mute hover:text-fg"}`}
              >
                {isActive(l.href) && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-fg" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                )}
                <span className="relative">{l.label}</span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.dispatchEvent(new Event("open-palette"))}
              className="glass hidden items-center gap-2 rounded-full px-4 py-2.5 text-sm text-mute transition hover:text-fg lg:flex"
            >
              Search <kbd className="rounded bg-ink-3 px-1.5 py-0.5 font-mono text-[10px]">⌘K</kbd>
            </button>
            {resumeUrl && (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="hidden rounded-full bg-volt px-5 py-2.5 text-sm font-semibold text-ink transition hover:brightness-110 sm:block"
              >
                Résumé ↗
              </a>
            )}
            <button
              onClick={() => setOpen((o) => !o)}
              className="glass grid size-11 place-items-center rounded-full md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              <span className="relative block h-3 w-5">
                <span className={`absolute left-0 top-0 h-px w-5 bg-fg transition ${open ? "top-1.5 rotate-45" : ""}`} />
                <span className={`absolute bottom-0 left-0 h-px w-5 bg-fg transition ${open ? "bottom-1.5 -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-end bg-ink/95 px-6 pb-12 backdrop-blur-xl md:hidden"
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            {links.map((l, i) => (
              <motion.div key={l.href} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15 + i * 0.06 }}>
                <Link href={l.href} className={`block py-2 font-serif text-6xl italic ${isActive(l.href) ? "text-volt" : ""}`}>
                  {l.label}
                </Link>
              </motion.div>
            ))}
            {resumeUrl && (
              <a href={resumeUrl} target="_blank" rel="noreferrer" className="mt-8 rounded-full bg-volt py-4 text-center font-semibold text-ink">
                Résumé ↗
              </a>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
