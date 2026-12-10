import { getProfile, getProjects } from "@/lib/queries";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { Cursor } from "@/components/site/Cursor";
import { CommandPalette, type PaletteItem } from "@/components/site/CommandPalette";
import { composeUrl } from "@/lib/email";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [profile, projects] = await Promise.all([getProfile(), getProjects()]);
  const items: PaletteItem[] = [
    { group: "Pages", label: "Home", hint: "Start here", href: "/" },
    { group: "Pages", label: "Work", hint: "All projects", href: "/projects" },
    { group: "Pages", label: "Achievements", hint: "Awards, certs, wins", href: "/achievements" },
    { group: "Pages", label: "About", hint: "Story, skills, timeline", href: "/about" },
    ...projects.map((p) => ({ group: "Projects", label: p.title, hint: p.category, href: `/projects/${p.slug}` })),
    ...(profile.resume_url ? [{ group: "Links", label: "Résumé", hint: "PDF", href: profile.resume_url, external: true }] : []),
    ...(profile.email ? [{ group: "Links", label: "Email me", hint: profile.email, href: composeUrl(profile.email), external: true }] : []),
    ...profile.socials.map((s) => ({ group: "Links", label: s.label, hint: s.url.replace(/^https?:\/\/(www\.)?/, ""), href: s.url, external: true })),
  ];

  return (
    <>
      <SmoothScroll />
      <Cursor />
      <div className="grain" aria-hidden />
      <Nav
        name={profile.name}
        resumeUrl={profile.resume_url}
        links={profile.socials.filter((s) => /linkedin|github/i.test(s.label + s.url)).sort((a, b) => Number(/linkedin/i.test(b.label + b.url)) - Number(/linkedin/i.test(a.label + a.url)))}
      />
      <CommandPalette items={items} />
      {children}
      <Footer profile={profile} />
    </>
  );
}
