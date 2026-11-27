import { notFound } from "next/navigation";
import { getProjectById } from "@/lib/queries";
import { PageHeader } from "@/components/admin/Field";
import { ProjectForm } from "@/components/admin/ProjectForm";

export default async function EditProject({ params }: { params: Promise<{ id: string }> }) {
  const p = await getProjectById(Number((await params).id));
  if (!p) notFound();
  return (
    <>
      <PageHeader title={p.title} />
      <ProjectForm p={p} />
    </>
  );
}
