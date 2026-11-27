import { saveProject } from "@/app/admin/actions";
import { PROJECT_CATEGORIES, type Project } from "@/lib/types";
import { ActionForm } from "./ActionForm";
import { Check, Field, Section } from "./Field";
import { UploadInput } from "@/components/admin/UploadInput";

export function ProjectForm({ p }: { p?: Project }) {
  return (
    <ActionForm action={saveProject} submitLabel={p ? "Save changes" : "Create project"}>
      {p && <input type="hidden" name="id" value={p.id} />}
      <Section title="Basics">
        <Field label="Title"><input name="title" defaultValue={p?.title} required className="field" /></Field>
        <Field label="URL slug" hint="Leave blank to generate from the title">
          <input name="slug" defaultValue={p?.slug} className="field font-mono text-sm" placeholder="my-project" />
        </Field>
        <Field label="Category">
          <select name="category" defaultValue={p?.category ?? "personal"} className="field capitalize">
            {PROJECT_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </Field>
        <Field label="Your role"><input name="role" defaultValue={p?.role} className="field" placeholder="Creator, Team lead…" /></Field>
        <Field label="Year (shown)"><input name="year" defaultValue={p?.year} className="field" placeholder="2026" /></Field>
        <Field label="Date (for sorting)" hint="YYYY-MM of your latest work on it. Newest shows first.">
          <input name="date" defaultValue={p?.date} className="field" placeholder="2026-11" />
        </Field>
        <Field label="Tags" hint="Comma-separated"><input name="tags" defaultValue={p?.tags.join(", ")} className="field" placeholder="React, Python" /></Field>
        <Field label="One-line summary" className="md:col-span-2">
          <textarea name="summary" defaultValue={p?.summary} className="field !min-h-20" />
        </Field>
        <Field label="Full write-up" hint="Blank line = new paragraph. '- ' = bullet. '## ' = heading." className="md:col-span-2">
          <textarea name="description" defaultValue={p?.description} className="field !min-h-64" />
        </Field>
      </Section>
      <Section title="Visuals & links">
        <Field label="Cover image — upload" hint={p?.cover_url ? `Current: ${p.cover_url}` : "Optional. Without one, a generative cover is drawn from the accent colour."}>
          <UploadInput name="cover_file" target="cover_url" accept="image/*" />
        </Field>
        <Field label="…or cover image URL"><input name="cover_url" defaultValue={p?.cover_url} className="field" /></Field>
        <Field label="Accent colour"><input type="color" name="accent" defaultValue={p?.accent ?? "#7c5cff"} className="field" /></Field>
        <Field label="Display order"><input type="number" name="sort_order" defaultValue={p?.sort_order ?? 0} className="field" /></Field>
        <Field label="Source code URL"><input name="repo_url" defaultValue={p?.repo_url} className="field" placeholder="https://github.com/…" /></Field>
        <Field label="Live demo URL"><input name="live_url" defaultValue={p?.live_url} className="field" placeholder="https://…" /></Field>
        <Field label="Demo video — upload" hint={p?.demo_url ? `Current demo: ${p.demo_url}` : "MP4/WebM. Plays on the project page and previews on hover."}>
          <UploadInput name="demo_file" target="demo_url" accept="video/*" />
        </Field>
        <Field label="…or demo URL" hint="A video file, a YouTube/Vimeo link, or a live website to embed">
          <input name="demo_url" defaultValue={p?.demo_url} className="field" placeholder="https://youtu.be/… or https://my-app.vercel.app" />
        </Field>
        <Field label="Demo poster image URL" hint="Optional still shown before the video plays">
          <input name="demo_poster" defaultValue={p?.demo_poster} className="field" />
        </Field>
        <Field label="Screenshots — upload" hint="Pick several at once. Added to the gallery on the project page." className="md:col-span-2">
          <UploadInput name="gallery_files" target="gallery" accept="image/*" multiple />
        </Field>
        <Field label="Screenshot gallery" hint="One image URL per line, in order. Delete a line to remove it." className="md:col-span-2">
          <textarea name="gallery" defaultValue={p?.gallery.join("\n")} className="field font-mono text-sm" />
        </Field>
        <Field label="Status">
          <select name="status" defaultValue={p?.status ?? ""} className="field">
            <option value="">Finished</option>
            <option value="in-progress">Still building</option>
          </select>
        </Field>
        <Field label="Progress %" hint="Shown as a progress bar while it's still being built">
          <input type="number" min={0} max={100} name="progress" defaultValue={p?.progress ?? 0} className="field" />
        </Field>
        <Check name="featured" label="Feature on the home page" defaultChecked={p?.featured} />
      </Section>
    </ActionForm>
  );
}
