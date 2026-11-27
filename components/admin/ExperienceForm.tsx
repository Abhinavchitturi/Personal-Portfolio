import { saveExperience } from "@/app/admin/actions";
import type { Experience } from "@/lib/types";
import { ActionForm } from "./ActionForm";
import { Field, Section } from "./Field";
import { UploadInput } from "@/components/admin/UploadInput";

export function ExperienceForm({ e }: { e?: Experience }) {
  return (
    <ActionForm action={saveExperience} submitLabel={e ? "Save changes" : "Add entry"}>
      {e && <input type="hidden" name="id" value={e.id} />}
      <Section title="Entry">
        <Field label="Type">
          <select name="kind" defaultValue={e?.kind ?? "work"} className="field">
            <option value="work">Work / internship</option>
            <option value="education">Education</option>
          </select>
        </Field>
        <Field label="Organisation / school"><input name="org" defaultValue={e?.org} required className="field" /></Field>
        <Field label="Title / degree"><input name="title" defaultValue={e?.title} className="field" /></Field>
        <Field label="Location"><input name="location" defaultValue={e?.location} className="field" /></Field>
        <Field label="Start" hint="YYYY-MM"><input name="start" defaultValue={e?.start} className="field" placeholder="2024-06" /></Field>
        <Field label="End" hint="Leave blank if current"><input name="end" defaultValue={e?.end} className="field" placeholder="2025-05" /></Field>
        <Field label="Description" hint="One point per line starting with &quot;- &quot;. Add a last line &quot;Stack: Go, Java, …&quot; for tech tags." className="md:col-span-2"><textarea name="description" defaultValue={e?.description} className="field !min-h-48" /></Field>
        <Field label="Photo — upload" hint={e?.image_url ? `Current: ${e.image_url}` : "Optional. A campus or office photo."}>
          <UploadInput name="image_file" target="image_url" accept="image/*" />
        </Field>
        <Field label="…or photo URL"><input name="image_url" defaultValue={e?.image_url} className="field" /></Field>
        <Field label="Logo — upload" hint={e?.logo_url ? `Current: ${e.logo_url}` : "Optional"}>
          <UploadInput name="logo_file" target="logo_url" accept="image/*" />
        </Field>
        <Field label="…or logo URL"><input name="logo_url" defaultValue={e?.logo_url} className="field" /></Field>
        <Field label="Photo credit" hint="Shown small under the photo, e.g. for Wikimedia images" className="md:col-span-2">
          <input name="image_credit" defaultValue={e?.image_credit} className="field" />
        </Field>
        <Field label="Display order (tie-breaker)"><input type="number" name="sort_order" defaultValue={e?.sort_order ?? 0} className="field" /></Field>
      </Section>
    </ActionForm>
  );
}
