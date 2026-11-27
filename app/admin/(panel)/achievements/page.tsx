import Link from "next/link";
import { getAchievements } from "@/lib/queries";
import { deleteItem, toggleFeatured } from "../../actions";
import { PageHeader } from "@/components/admin/Field";
import { ListRow } from "@/components/admin/ListRow";

export default async function AchievementsAdmin() {
  const items = await getAchievements();
  return (
    <>
      <PageHeader
        title="Achievements"
        action={<Link href="/admin/achievements/new" className="rounded-xl bg-volt px-4 py-2.5 text-sm font-semibold text-ink">+ New achievement</Link>}
      />
      <p className="-mt-4 mb-6 text-sm text-mute">Sorted newest first by date. Featured ones appear on the home page.</p>
      <ul className="space-y-3">
        {items.map((a) => (
          <ListRow
            key={a.id}
            href={`/admin/achievements/${a.id}`}
            title={a.title}
            meta={`${a.category} · ${a.issuer || "—"} · ${a.date || "no date"}`}
            featured={a.featured}
            onToggle={toggleFeatured.bind(null, "achievements", a.id)}
            onDelete={deleteItem.bind(null, "achievements", a.id)}
          />
        ))}
        {items.length === 0 && <p className="text-mute">No achievements yet.</p>}
      </ul>
    </>
  );
}
