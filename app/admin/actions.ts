"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { createSession, destroySession, passwordMatches, requireAdmin } from "@/lib/auth";
import { storeUpload } from "@/lib/upload";

export type FormState = { error?: string; ok?: boolean } | undefined;

const str = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const bool = (fd: FormData, k: string) => (fd.get(k) === "on" ? 1 : 0);
const url = z.union([z.literal(""), z.string().url(), z.string().startsWith("/")]);

const slugify = (t: string) =>
  t.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_]+/g, "-").replace(/-+/g, "-").slice(0, 80);

function refresh() {
  revalidatePath("/", "layout");
}

function message(e: unknown) {
  if (e instanceof z.ZodError) return e.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ");
  if (e instanceof Error) return e.message;
  return "Something went wrong";
}

/* ---------------- auth ---------------- */

export async function login(_: FormState, fd: FormData): Promise<FormState> {
  if (!process.env.ADMIN_PASSWORD) return { error: "ADMIN_PASSWORD is not set on the server." };
  if (!passwordMatches(str(fd, "password"))) {
    await new Promise((r) => setTimeout(r, 800));
    return { error: "Wrong password." };
  }
  await createSession();
  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

/* ---------------- profile ---------------- */

const profileSchema = z.object({
  name: z.string().min(1, "required").max(80),
  role: z.string().max(120),
  tagline: z.string().max(400),
  bio: z.string().max(8000),
  location: z.string().max(120),
  email: z.union([z.literal(""), z.string().email()]),
  status_text: z.string().max(80),
  resume_url: url,
  avatar_url: url,
  hero_image_url: url,
});

export async function saveProfile(_: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  try {
    const data = profileSchema.parse({
      name: str(fd, "name"),
      role: str(fd, "role"),
      tagline: str(fd, "tagline"),
      bio: str(fd, "bio"),
      location: str(fd, "location"),
      email: str(fd, "email"),
      status_text: str(fd, "status_text"),
      resume_url: str(fd, "resume_url"),
      avatar_url: str(fd, "avatar_url"),
      hero_image_url: str(fd, "hero_image_url"),
    });
    const resume = await storeUpload(fd.get("resume_file") as File | null);
    const avatar = await storeUpload(fd.get("avatar_file") as File | null);
    const hero = await storeUpload(fd.get("hero_file") as File | null);

    const socials = str(fd, "socials")
      .split("\n")
      .map((l) => l.split("|").map((x) => x.trim()))
      .filter(([label, u]) => label && u)
      .map(([label, u]) => ({ label, url: u }));

    const skills = str(fd, "skills")
      .split("\n")
      .map((l) => {
        const i = l.indexOf(":");
        if (i < 0) return null;
        return { group: l.slice(0, i).trim(), items: l.slice(i + 1).split(",").map((x) => x.trim()).filter(Boolean) };
      })
      .filter((g): g is { group: string; items: string[] } => !!g && !!g.group && g.items.length > 0);

    const interests = str(fd, "interests")
      .split("\n")
      .map((l) => l.split("|").map((x) => x.trim()))
      .filter(([name]) => name)
      .map(([name, note, ...rest]) => {
        const it: { name: string; note: string; url?: string; photo?: string } = { name, note: note ?? "" };
        for (const part of rest) {
          if (!part) continue;
          if (/\.(jpe?g|png|webp|avif|gif)(\?|$)/i.test(part) || part.startsWith("/images/") || part.startsWith("/uploads/")) it.photo = part;
          else it.url = part;
        }
        return it;
      });

    const places = str(fd, "places")
      .split("\n")
      .map((l) => l.split("|").map((x) => x.trim()))
      .filter(([name]) => name)
      .map(([name, country, ...rest]) => {
        const place: { name: string; country: string; lat?: number; lng?: number; photo?: string } = { name, country: country || "India" };
        for (const part of rest) {
          const m = part.match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/);
          if (m) { place.lat = Number(m[1]); place.lng = Number(m[2]); }
          else if (part.startsWith("/") || /^https?:\/\//.test(part)) place.photo = part;
        }
        return place;
      });

    const c = await db();
    await c.execute({
      sql: `UPDATE profile SET name=?, role=?, tagline=?, bio=?, location=?, email=?, status_text=?, available=?,
            resume_url=?, avatar_url=?, hero_image_url=?, socials=?, skills=?, interests=?, places=?, updated_at=datetime('now') WHERE id=1`,
      args: [
        data.name, data.role, data.tagline, data.bio, data.location, data.email, data.status_text, bool(fd, "available"),
        resume ?? data.resume_url, avatar ?? data.avatar_url, hero ?? data.hero_image_url, JSON.stringify(socials), JSON.stringify(skills), JSON.stringify(interests), JSON.stringify(places),
      ],
    });
  } catch (e) {
    return { error: message(e) };
  }
  refresh();
  return { ok: true };
}

/* ---------------- projects ---------------- */

const projectSchema = z.object({
  title: z.string().min(1, "required").max(120),
  slug: z.string().regex(/^[a-z0-9-]+$/, "lowercase letters, numbers and dashes only").max(80),
  summary: z.string().max(400),
  description: z.string().max(20000),
  category: z.string().min(1).max(40),
  role: z.string().max(80),
  year: z.string().max(20),
  date: z.string().regex(/^(\d{4}-\d{2})?$/, "use YYYY-MM"),
  accent: z.string().regex(/^#[0-9a-fA-F]{6}$/, "use a hex colour like #7c5cff"),
  cover_url: url,
  repo_url: url,
  live_url: url,
  demo_url: url,
  demo_poster: url,
  status: z.enum(["", "in-progress"]),
  progress: z.coerce.number().int().min(0).max(100),
  sort_order: z.coerce.number().int(),
});

export async function saveProject(_: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const id = Number(fd.get("id")) || null;
  try {
    const title = str(fd, "title");
    const data = projectSchema.parse({
      title,
      slug: slugify(str(fd, "slug") || title),
      summary: str(fd, "summary"),
      description: str(fd, "description"),
      category: str(fd, "category") || "personal",
      role: str(fd, "role"),
      year: str(fd, "year"),
      date: str(fd, "date"),
      accent: str(fd, "accent") || "#7c5cff",
      cover_url: str(fd, "cover_url"),
      repo_url: str(fd, "repo_url"),
      live_url: str(fd, "live_url"),
      demo_url: str(fd, "demo_url"),
      demo_poster: str(fd, "demo_poster"),
      status: str(fd, "status"),
      progress: str(fd, "progress") || "0",
      sort_order: str(fd, "sort_order") || "0",
    });
    const cover = await storeUpload(fd.get("cover_file") as File | null);
    const demo = await storeUpload(fd.get("demo_file") as File | null);
    const uploaded: string[] = [];
    for (const f of fd.getAll("gallery_files")) {
      const u = await storeUpload(f as File);
      if (u) uploaded.push(u);
    }
    const gallery = JSON.stringify([
      ...str(fd, "gallery").split("\n").map((l) => l.trim()).filter((l) => l.startsWith("/") || /^https?:\/\//.test(l)),
      ...uploaded,
    ]);
    const tags = JSON.stringify(str(fd, "tags").split(",").map((t) => t.trim()).filter(Boolean));
    const args = [
      data.slug, data.title, data.summary, data.description, data.category, data.role, tags, cover ?? data.cover_url,
      data.repo_url, data.live_url, demo ?? data.demo_url, data.demo_poster, data.status, data.progress, gallery, data.year, data.date, data.accent, bool(fd, "featured"), data.sort_order,
    ];
    const c = await db();
    if (id) {
      await c.execute({
        sql: `UPDATE projects SET slug=?, title=?, summary=?, description=?, category=?, role=?, tags=?, cover_url=?,
              repo_url=?, live_url=?, demo_url=?, demo_poster=?, status=?, progress=?, gallery=?, year=?, date=?, accent=?, featured=?, sort_order=? WHERE id=?`,
        args: [...args, id],
      });
    } else {
      await c.execute({
        sql: `INSERT INTO projects (slug, title, summary, description, category, role, tags, cover_url, repo_url, live_url,
              demo_url, demo_poster, status, progress, gallery, year, date, accent, featured, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args,
      });
    }
  } catch (e) {
    const m = message(e);
    return { error: m.includes("UNIQUE") ? "Another project already uses that slug." : m };
  }
  refresh();
  redirect("/admin/projects");
}

/* ---------------- achievements ---------------- */

const achievementSchema = z.object({
  title: z.string().min(1, "required").max(160),
  issuer: z.string().max(120),
  date: z.string().regex(/^(\d{4}(-\d{2})?)?$/, "use YYYY or YYYY-MM"),
  category: z.string().min(1).max(40),
  description: z.string().max(4000),
  url,
  image_url: url,
  sort_order: z.coerce.number().int(),
});

export async function saveAchievement(_: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const id = Number(fd.get("id")) || null;
  try {
    const d = achievementSchema.parse({
      title: str(fd, "title"),
      issuer: str(fd, "issuer"),
      date: str(fd, "date"),
      category: str(fd, "category") || "award",
      description: str(fd, "description"),
      url: str(fd, "url"),
      image_url: str(fd, "image_url"),
      sort_order: str(fd, "sort_order") || "0",
    });
    const image = await storeUpload(fd.get("image_file") as File | null);
    const args = [d.title, d.issuer, d.date, d.category, d.description, d.url, image ?? d.image_url, bool(fd, "featured"), d.sort_order];
    const c = await db();
    if (id) {
      await c.execute({
        sql: `UPDATE achievements SET title=?, issuer=?, date=?, category=?, description=?, url=?, image_url=?, featured=?, sort_order=? WHERE id=?`,
        args: [...args, id],
      });
    } else {
      await c.execute({
        sql: `INSERT INTO achievements (title, issuer, date, category, description, url, image_url, featured, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args,
      });
    }
  } catch (e) {
    return { error: message(e) };
  }
  refresh();
  redirect("/admin/achievements");
}

/* ---------------- experience ---------------- */

const experienceSchema = z.object({
  kind: z.enum(["work", "education"]),
  org: z.string().min(1, "required").max(120),
  title: z.string().max(120),
  location: z.string().max(120),
  start: z.string().regex(/^(\d{4}(-\d{2})?)?$/, "use YYYY or YYYY-MM"),
  end: z.string().regex(/^(\d{4}(-\d{2})?)?$/, "use YYYY or YYYY-MM, or leave blank for present"),
  description: z.string().max(4000),
  image_url: url,
  logo_url: url,
  image_credit: z.string().max(300),
  sort_order: z.coerce.number().int(),
});

export async function saveExperience(_: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const id = Number(fd.get("id")) || null;
  try {
    const d = experienceSchema.parse({
      kind: str(fd, "kind") || "work",
      org: str(fd, "org"),
      title: str(fd, "title"),
      location: str(fd, "location"),
      start: str(fd, "start"),
      end: str(fd, "end"),
      description: str(fd, "description"),
      image_url: str(fd, "image_url"),
      logo_url: str(fd, "logo_url"),
      image_credit: str(fd, "image_credit"),
      sort_order: str(fd, "sort_order") || "0",
    });
    const image = await storeUpload(fd.get("image_file") as File | null);
    const logo = await storeUpload(fd.get("logo_file") as File | null);
    const args = [d.kind, d.org, d.title, d.location, d.start, d.end, d.description, image ?? d.image_url, logo ?? d.logo_url, d.image_credit, d.sort_order];
    const c = await db();
    if (id) {
      await c.execute({
        sql: `UPDATE experience SET kind=?, org=?, title=?, location=?, start=?, "end"=?, description=?, image_url=?, logo_url=?, image_credit=?, sort_order=? WHERE id=?`,
        args: [...args, id],
      });
    } else {
      await c.execute({
        sql: `INSERT INTO experience (kind, org, title, location, start, "end", description, image_url, logo_url, image_credit, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args,
      });
    }
  } catch (e) {
    return { error: message(e) };
  }
  refresh();
  redirect("/admin/experience");
}

/* ---------------- delete / toggle ---------------- */

const TABLES = { projects: "projects", achievements: "achievements", experience: "experience" } as const;
type Table = keyof typeof TABLES;

export async function deleteItem(table: Table, id: number) {
  await requireAdmin();
  if (!(table in TABLES)) throw new Error("bad table");
  const c = await db();
  await c.execute({ sql: `DELETE FROM ${TABLES[table]} WHERE id = ?`, args: [id] });
  refresh();
}

export async function toggleFeatured(table: "projects" | "achievements", id: number) {
  await requireAdmin();
  if (table !== "projects" && table !== "achievements") throw new Error("bad table");
  const c = await db();
  await c.execute({ sql: `UPDATE ${table} SET featured = 1 - featured WHERE id = ?`, args: [id] });
  refresh();
}
