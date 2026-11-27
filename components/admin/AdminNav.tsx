"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/profile", label: "Profile & links" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/achievements", label: "Achievements" },
  { href: "/admin/experience", label: "Experience & education" },
];

export function AdminNav() {
  const path = usePathname();
  return (
    <nav className="-mx-1 mt-4 flex gap-1 overflow-x-auto md:mx-0 md:mt-10 md:flex-col">
      {items.map((i) => {
        const active = i.href === "/admin" ? path === "/admin" : path.startsWith(i.href);
        return (
          <Link
            key={i.href}
            href={i.href}
            className={`shrink-0 rounded-xl px-3 py-2 text-sm transition md:px-4 md:py-2.5 ${
              active ? "bg-fg text-ink" : "text-mute hover:bg-ink-3 hover:text-fg"
            }`}
          >
            {i.label}
          </Link>
        );
      })}
    </nav>
  );
}
