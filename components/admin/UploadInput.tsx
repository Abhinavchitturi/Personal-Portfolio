"use client";

import { upload } from "@vercel/blob/client";
import { useEffect, useRef, useState } from "react";

let blobEnabled: Promise<boolean> | null = null;
function checkBlob() {
  blobEnabled ??= fetch("/api/upload", { cache: "no-store" })
    .then((r) => r.json())
    .then((d) => Boolean(d.enabled))
    .catch(() => false);
  return blobEnabled;
}

function safeName(file: File) {
  const dot = file.name.lastIndexOf(".");
  const base = (dot > 0 ? file.name.slice(0, dot) : file.name).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "file";
  const ext = dot > 0 ? file.name.slice(dot + 1).toLowerCase().replace(/[^a-z0-9]/g, "") : "bin";
  return `portfolio/${base.slice(0, 60)}.${ext}`;
}

/**
 * A file picker that, when Vercel Blob is connected, uploads straight from the browser
 * (no size cap from the server) and writes the resulting URL into the paired URL field.
 * Without Blob (local dev) it acts as a plain file input and the server action stores the file.
 */
export function UploadInput({
  name,
  target,
  accept,
  multiple = false,
}: {
  name: string;
  /** Name of the URL input (or textarea, for `multiple`) in the same form to fill in. */
  target: string;
  accept?: string;
  multiple?: boolean;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState<{ text: string; tone: "mute" | "ok" | "err" } | null>(null);

  useEffect(() => {
    checkBlob();
  }, []);

  async function onChange() {
    const input = ref.current;
    const form = input?.form;
    if (!input?.files?.length || !form) return;
    if (!(await checkBlob())) {
      setMsg(null);
      return; // the server action will store it on save
    }
    const files = Array.from(input.files);
    const buttons = Array.from(form.querySelectorAll<HTMLButtonElement>('button[type="submit"], button:not([type])'));
    buttons.forEach((b) => (b.disabled = true));
    try {
      const urls: string[] = [];
      for (const [i, file] of files.entries()) {
        const label = files.length > 1 ? ` ${i + 1}/${files.length}` : "";
        const blob = await upload(safeName(file), file, {
          access: "public",
          handleUploadUrl: "/api/upload",
          contentType: file.type,
          multipart: file.size > 8 * 1024 * 1024,
          onUploadProgress: ({ percentage }) => setMsg({ text: `Uploading${label}… ${Math.round(percentage)}%`, tone: "mute" }),
        });
        urls.push(blob.url);
      }
      const field = form.elements.namedItem(target) as HTMLInputElement | HTMLTextAreaElement | null;
      if (field) {
        field.value = multiple ? [field.value.trim(), ...urls].filter(Boolean).join("\n") : urls[0];
        field.dispatchEvent(new Event("input", { bubbles: true }));
      }
      input.value = ""; // already uploaded, don't send it again with the form
      setMsg({ text: `Uploaded ${files.length > 1 ? `${files.length} files` : "✓"} — press save to keep it.`, tone: "ok" });
    } catch (e) {
      input.value = "";
      setMsg({ text: e instanceof Error ? e.message : "Upload failed", tone: "err" });
    } finally {
      buttons.forEach((b) => (b.disabled = false));
    }
  }

  return (
    <>
      <input ref={ref} type="file" name={name} accept={accept} multiple={multiple} onChange={onChange} className="field" />
      {msg && (
        <p className={`mt-1.5 text-xs ${msg.tone === "ok" ? "text-volt" : msg.tone === "err" ? "text-ember" : "text-mute"}`}>{msg.text}</p>
      )}
    </>
  );
}
