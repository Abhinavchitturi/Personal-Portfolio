import { notFound } from "next/navigation";
import { getAchievementById } from "@/lib/queries";
import { PageHeader } from "@/components/admin/Field";
import { AchievementForm } from "@/components/admin/AchievementForm";

export default async function EditAchievement({ params }: { params: Promise<{ id: string }> }) {
  const a = await getAchievementById(Number((await params).id));
  if (!a) notFound();
  return (
    <>
      <PageHeader title="Edit achievement" />
      <AchievementForm a={a} />
    </>
  );
}
