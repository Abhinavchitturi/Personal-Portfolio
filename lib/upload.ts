import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

export const ALLOWED_TYPES = ["image/png", "image/jpeg", "image/webp", "image/gif", "image/avif", "image/svg+xml", "application/pdf", "video/mp4", "video/webm", "video/quicktime"];
const ALLOWED = new Set(ALLOWED_TYPES);
export const MAX_UPLOAD_BYTES = 200 * 1024 * 1024;
const MAX = MAX_UPLOAD_BYTES;

/**
 * Stores an uploaded file and returns its public URL.
 * Uses Vercel Blob when BLOB_READ_WRITE_TOKEN is set (production), else public/uploads (local dev).
 */
export async function storeUpload(file: File | null): Promise<string | null> {
  if (!file || typeof file === "string" || file.size === 0) return null;
  if (!ALLOWED.has(file.type)) throw new Error(`Unsupported file type: ${file.type}`);
  if (file.size > MAX) throw new Error("File is larger than 200 MB");

  const ext = (file.name.split(".").pop() || "bin").toLowerCase().replace(/[^a-z0-9]/g, "");
  const name = `${randomUUID()}.${ext}`;

  if (process.env.BLOB_READ_WRITE_TOKEN) {
    const { put } = await import("@vercel/blob");
    const blob = await put(`portfolio/${name}`, file, { access: "public", contentType: file.type });
    return blob.url;
  }
  if (process.env.VERCEL) {
    throw new Error("Uploads need BLOB_READ_WRITE_TOKEN on Vercel. Paste an image URL instead, or connect Vercel Blob.");
  }
  const dir = path.join(process.cwd(), "public", "uploads");
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));
  return `/uploads/${name}`;
}
