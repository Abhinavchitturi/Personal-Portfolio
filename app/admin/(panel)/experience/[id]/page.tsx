import { notFound } from "next/navigation";
import { getExperienceById } from "@/lib/queries";
import { PageHeader } from "@/components/admin/Field";
import { ExperienceForm } from "@/components/admin/ExperienceForm";

export default async function EditExperience({ params }: { params: Promise<{ id: string }> }) {
  const e = await getExperienceById(Number((await params).id));
  if (!e) notFound();
  return (
    <>
      <PageHeader title="Edit entry" />
      <ExperienceForm e={e} />
    </>
  );
}
