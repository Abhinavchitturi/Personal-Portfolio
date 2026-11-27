import { PageHeader } from "@/components/admin/Field";
import { ProjectForm } from "@/components/admin/ProjectForm";

export default function NewProject() {
  return (
    <>
      <PageHeader title="New project" />
      <ProjectForm />
    </>
  );
}
