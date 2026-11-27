import Link from "next/link";
import { getProjects } from "@/lib/queries";
import { deleteItem, toggleFeatured } from "../../actions";
import { PageHeader } from "@/components/admin/Field";
import { ListRow } from "@/components/admin/ListRow";

export default async function ProjectsAdmin() {
  const projects = await getProjects();
  return (
    <>
      <PageHeader
        title="Projects"
        action={<Link href="/admin/projects/new" className="rounded-xl bg-volt px-4 py-2.5 text-sm font-semibold text-ink">+ New project</Link>}
      />
      <p className="-mt-4 mb-6 text-sm text-mute">Featured projects appear on the home page. Lower “order” numbers come first.</p>
      <ul className="space-y-3">
        {projects.map((p) => (
          <ListRow
            key={p.id}
            href={`/admin/projects/${p.id}`}
            publicHref={`/projects/${p.slug}`}
            title={p.title}
            meta={`${p.category} · ${p.year || "—"} · order ${p.sort_order}`}
            accent={p.accent}
            featured={p.featured}
            onToggle={toggleFeatured.bind(null, "projects", p.id)}
            onDelete={deleteItem.bind(null, "projects", p.id)}
          />
        ))}
        {projects.length === 0 && <p className="text-mute">No projects yet.</p>}
      </ul>
    </>
  );
}
