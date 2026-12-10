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

type SocialLink = { label: string; url: string };

function SocialIcon({ label, url }: SocialLink) {
  const key = (label + url).toLowerCase();
  if (key.includes("linkedin"))
    return (
      <svg viewBox="0 0 24 24" className="size-[17px]" fill="currentColor" aria-hidden>
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" className="size-[18px]" fill="currentColor" aria-hidden>
      <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3Z" />
    </svg>
  );
}

export function Nav({ name, resumeUrl, links: socials = [] }: { name: string; resumeUrl: string; links?: SocialLink[] }) {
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
            {socials.map((s) => (
              <a
                key={s.url}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                title={s.label}
                className="glass hidden size-11 place-items-center rounded-full text-mute transition hover:-translate-y-0.5 hover:text-fg sm:grid"
              >
                <SocialIcon {...s} />
              </a>
            ))}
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
            <div className="mt-8 flex gap-3">
              {socials.map((s) => (
                <a key={s.url} href={s.url} target="_blank" rel="noreferrer" aria-label={s.label} className="glass grid size-14 shrink-0 place-items-center rounded-full text-fg">
                  <SocialIcon {...s} />
                </a>
              ))}
              {resumeUrl && (
                <a href={resumeUrl} target="_blank" rel="noreferrer" className="flex-1 rounded-full bg-volt py-4 text-center font-semibold text-ink">
                  Résumé ↗
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
