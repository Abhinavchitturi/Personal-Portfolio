import { saveAchievement } from "@/app/admin/actions";
import { ACHIEVEMENT_CATEGORIES, type Achievement } from "@/lib/types";
import { ActionForm } from "./ActionForm";
import { Check, Field, Section } from "./Field";
import { UploadInput } from "@/components/admin/UploadInput";

export function AchievementForm({ a }: { a?: Achievement }) {
  return (
    <ActionForm action={saveAchievement} submitLabel={a ? "Save changes" : "Add achievement"}>
      {a && <input type="hidden" name="id" value={a.id} />}
      <Section title="Achievement">
        <Field label="Title" className="md:col-span-2"><input name="title" defaultValue={a?.title} required className="field" /></Field>
        <Field label="Issuer / organisation"><input name="issuer" defaultValue={a?.issuer} className="field" /></Field>
        <Field label="Date" hint="YYYY-MM or YYYY"><input name="date" defaultValue={a?.date} className="field" placeholder="2026-03" /></Field>
        <Field label="Type">
          <select name="category" defaultValue={a?.category ?? "award"} className="field capitalize">
            {ACHIEVEMENT_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </Field>
        <Field label="Link (certificate, article…)"><input name="url" defaultValue={a?.url} className="field" /></Field>
        <Field label="Photo — upload" hint={a?.image_url ? `Current: ${a.image_url}` : "Optional. Shown when this is the spotlight."}>
          <UploadInput name="image_file" target="image_url" accept="image/*" />
        </Field>
        <Field label="…or photo URL"><input name="image_url" defaultValue={a?.image_url} className="field" /></Field>
        <Field label="Description" className="md:col-span-2">
          <textarea name="description" defaultValue={a?.description} className="field" />
        </Field>
        <Field label="Display order (tie-breaker)"><input type="number" name="sort_order" defaultValue={a?.sort_order ?? 0} className="field" /></Field>
        <Check name="featured" label="Feature on the home page" defaultChecked={a?.featured} />
      </Section>
    </ActionForm>
  );
}
