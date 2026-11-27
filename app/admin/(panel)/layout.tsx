import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { logout } from "../actions";
import { AdminNav } from "@/components/admin/AdminNav";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin", robots: { index: false } };

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <div className="min-h-dvh md:grid md:grid-cols-[240px_1fr]">
      <aside className="border-b border-line bg-ink-2/80 p-4 md:sticky md:top-0 md:h-dvh md:border-b-0 md:border-r md:p-6">
        <div className="flex items-center justify-between md:block">
          <Link href="/admin" className="font-serif text-2xl italic">Control room</Link>
          <div className="flex items-center gap-2 md:mt-10 md:hidden">
            <Link href="/" target="_blank" className="rounded-lg border border-line-2 px-3 py-1.5 text-xs">View site ↗</Link>
          </div>
        </div>
        <AdminNav />
        <div className="mt-6 hidden space-y-2 md:absolute md:bottom-6 md:left-6 md:right-6 md:block">
          <Link href="/" target="_blank" className="block rounded-xl border border-line-2 px-4 py-2.5 text-center text-sm hover:border-volt">
            View live site ↗
          </Link>
          <form action={logout}>
            <button className="w-full rounded-xl px-4 py-2.5 text-sm text-mute hover:text-fg">Log out</button>
          </form>
        </div>
      </aside>
      <main className="mx-auto w-full max-w-5xl px-4 py-8 md:px-10 md:py-12">{children}</main>
    </div>
  );
}
