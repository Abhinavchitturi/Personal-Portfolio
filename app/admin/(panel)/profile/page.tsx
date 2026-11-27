import { getProfile } from "@/lib/queries";
import { saveProfile } from "../../actions";
import { ActionForm } from "@/components/admin/ActionForm";
import { Check, Field, PageHeader, Section } from "@/components/admin/Field";
import { UploadInput } from "@/components/admin/UploadInput";

export default async function ProfilePage() {
  const p = await getProfile();
  return (
    <>
      <PageHeader title="Profile & links" />
      <ActionForm action={saveProfile}>
        <Section title="Who you are">
          <Field label="Name"><input name="name" defaultValue={p.name} required className="field" /></Field>
          <Field label="Role / title"><input name="role" defaultValue={p.role} className="field" placeholder="Software Engineer" /></Field>
          <Field label="Tagline" hint="One or two sentences. Shown big in the hero." className="md:col-span-2">
            <textarea name="tagline" defaultValue={p.tagline} className="field !min-h-20" />
          </Field>
          <Field label="Bio" hint="Blank line = new paragraph. Lines starting with '- ' become bullets." className="md:col-span-2">
            <textarea name="bio" defaultValue={p.bio} className="field !min-h-56" />
          </Field>
          <Field label="Location"><input name="location" defaultValue={p.location} className="field" /></Field>
          <Field label="Email"><input name="email" type="email" defaultValue={p.email} className="field" /></Field>
        </Section>

        <Section title="Availability">
          <Check name="available" label="Show the “available” badge" defaultChecked={p.available} />
          <Field label="Badge text"><input name="status_text" defaultValue={p.status_text} className="field" placeholder="Open to new opportunities" /></Field>
        </Section>

        <Section title="Résumé & photos">
          <Field label="Résumé PDF — upload" hint={p.resume_url ? `Current: ${p.resume_url}` : "No résumé yet"}>
            <UploadInput name="resume_file" target="resume_url" accept="application/pdf" />
          </Field>
          <Field label="…or résumé URL"><input name="resume_url" defaultValue={p.resume_url} className="field" placeholder="https://…" /></Field>
          <Field label="Photo — upload" hint={p.avatar_url ? `Current: ${p.avatar_url}` : "Optional"}>
            <UploadInput name="avatar_file" target="avatar_url" accept="image/*" />
          </Field>
          <Field label="…or photo URL"><input name="avatar_url" defaultValue={p.avatar_url} className="field" placeholder="https://…" /></Field>
          <Field label="Home page photo — upload" hint={p.hero_image_url ? `Current: ${p.hero_image_url}` : "Shown next to your name on the home page"}>
            <UploadInput name="hero_file" target="hero_image_url" accept="image/*" />
          </Field>
          <Field label="…or home page photo URL"><input name="hero_image_url" defaultValue={p.hero_image_url} className="field" placeholder="https://…" /></Field>
        </Section>

        <Section title="Links, interests & skills">
          <Field label="Social links" hint="One per line:  Label | https://url" className="md:col-span-2">
            <textarea
              name="socials"
              defaultValue={p.socials.map((s) => `${s.label} | ${s.url}`).join("\n")}
              className="field font-mono text-sm"
            />
          </Field>
          <Field label="Interests (beyond the code)" hint="One per line:  Name | short note | optional link | optional photo URL. The first one gets the big card." className="md:col-span-2">
            <textarea
              name="interests"
              defaultValue={p.interests.map((i) => [i.name, i.note, i.url, i.photo].filter((x) => x !== undefined && x !== "").join(" | ")).join("\n")}
              className="field font-mono text-sm"
            />
          </Field>
          <Field label="Places I've been" hint="One per line:  Place | Country | lat, lng | photo URL. Coordinates put a pin on the map (copy them from Google Maps). Photo is optional." className="md:col-span-2">
            <textarea
              name="places"
              defaultValue={p.places.map((pl) => [pl.name, pl.country, pl.lat != null && pl.lng != null ? `${pl.lat}, ${pl.lng}` : "", pl.photo ?? ""].join(" | ").replace(/( \| )+$/, "")).join("\n")}
              className="field !min-h-48 font-mono text-sm"
            />
          </Field>
          <Field label="Skills" hint="One group per line:  Group: skill, skill, skill" className="md:col-span-2">
            <textarea
              name="skills"
              defaultValue={p.skills.map((g) => `${g.group}: ${g.items.join(", ")}`).join("\n")}
              className="field font-mono text-sm"
            />
          </Field>
        </Section>
      </ActionForm>
    </>
  );
}
