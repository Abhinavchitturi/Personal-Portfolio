import Link from "next/link";
import { getExperience } from "@/lib/queries";
import { deleteItem } from "../../actions";
import { PageHeader } from "@/components/admin/Field";
import { ListRow } from "@/components/admin/ListRow";

export default async function ExperienceAdmin() {
  const items = await getExperience();
  return (
    <>
      <PageHeader
        title="Experience & education"
        action={<Link href="/admin/experience/new" className="rounded-xl bg-volt px-4 py-2.5 text-sm font-semibold text-ink">+ New entry</Link>}
      />
      <ul className="space-y-3">
        {items.map((e) => (
          <ListRow
            key={e.id}
            href={`/admin/experience/${e.id}`}
            title={`${e.title} · ${e.org}`}
            meta={`${e.kind} · ${e.start || "?"} → ${e.end || "present"}`}
            onDelete={deleteItem.bind(null, "experience", e.id)}
          />
        ))}
        {items.length === 0 && <p className="text-mute">Nothing here yet.</p>}
      </ul>
    </>
  );
}
