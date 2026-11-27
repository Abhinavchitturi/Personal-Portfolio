import Link from "next/link";
import { getCounts, getProfile } from "@/lib/queries";
import { PageHeader } from "@/components/admin/Field";

export default async function AdminHome() {
  const [counts, profile] = await Promise.all([getCounts(), getProfile()]);
  const cards = [
    { href: "/admin/projects", label: "Projects", n: counts.projects, cta: "/admin/projects/new" },
    { href: "/admin/achievements", label: "Achievements", n: counts.achievements, cta: "/admin/achievements/new" },
    { href: "/admin/experience", label: "Experience & education", n: counts.experience, cta: "/admin/experience/new" },
  ];
  return (
    <>
      <PageHeader title={`Hey, ${profile.name.split(" ")[0]}.`} />
      <p className="-mt-4 mb-10 max-w-xl text-mute">
        Everything on your public site comes from here. Changes go live the moment you save.
      </p>
      <div className="grid gap-4 md:grid-cols-3">
        {cards.map((c) => (
          <div key={c.href} className="rounded-2xl border border-line bg-ink-2/60 p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-mute">{c.label}</p>
            <p className="mt-3 font-serif text-6xl">{c.n}</p>
            <div className="mt-6 flex gap-2 text-sm">
              <Link href={c.href} className="rounded-lg border border-line-2 px-3 py-1.5 hover:border-fg">Manage</Link>
              <Link href={c.cta} className="rounded-lg bg-volt px-3 py-1.5 font-medium text-ink">+ Add</Link>
            </div>
          </div>
        ))}
      </div>
      <Link
        href="/admin/profile"
        className="mt-4 flex items-center justify-between rounded-2xl border border-line bg-ink-2/60 p-6 transition hover:border-line-2"
      >
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-mute">Profile</p>
          <p className="mt-2 text-lg">{profile.name} · {profile.role}</p>
          <p className="mt-1 text-sm text-mute">Name, bio, résumé, photo, links, skills, availability</p>
        </div>
        <span className="text-2xl">→</span>
      </Link>
    </>
  );
}
