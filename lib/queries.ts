import { db } from "./db";
import type { Achievement, Experience, Profile, Project } from "./types";

type Row = Record<string, unknown>;

const json = <T,>(v: unknown, fallback: T): T => {
  try {
    return v ? (JSON.parse(String(v)) as T) : fallback;
  } catch {
    return fallback;
  }
};
const s = (v: unknown) => (v == null ? "" : String(v));

const toProject = (r: Row): Project => ({
  id: Number(r.id),
  slug: s(r.slug),
  title: s(r.title),
  summary: s(r.summary),
  description: s(r.description),
  category: s(r.category),
  role: s(r.role),
  tags: json<string[]>(r.tags, []),
  cover_url: s(r.cover_url),
  repo_url: s(r.repo_url),
  live_url: s(r.live_url),
  demo_url: s(r.demo_url),
  demo_poster: s(r.demo_poster),
  status: s(r.status),
  progress: Number(r.progress) || 0,
  gallery: json<string[]>(r.gallery, []),
  year: s(r.year),
  date: s(r.date),
  accent: s(r.accent) || "#7c5cff",
  featured: Number(r.featured) === 1,
  sort_order: Number(r.sort_order),
});

const toAchievement = (r: Row): Achievement => ({
  id: Number(r.id),
  title: s(r.title),
  issuer: s(r.issuer),
  date: s(r.date),
  category: s(r.category),
  description: s(r.description),
  url: s(r.url),
  image_url: s(r.image_url),
  featured: Number(r.featured) === 1,
  sort_order: Number(r.sort_order),
});

const toExperience = (r: Row): Experience => ({
  id: Number(r.id),
  kind: s(r.kind) === "education" ? "education" : "work",
  org: s(r.org),
  title: s(r.title),
  location: s(r.location),
  start: s(r.start),
  end: s(r.end),
  description: s(r.description),
  image_url: s(r.image_url),
  logo_url: s(r.logo_url),
  image_credit: s(r.image_credit),
  sort_order: Number(r.sort_order),
});

export async function getProfile(): Promise<Profile> {
  const c = await db();
  const r = (await c.execute("SELECT * FROM profile WHERE id = 1")).rows[0] as Row;
  return {
    name: s(r.name),
    role: s(r.role),
    tagline: s(r.tagline),
    bio: s(r.bio),
    location: s(r.location),
    email: s(r.email),
    resume_url: s(r.resume_url),
    avatar_url: s(r.avatar_url),
    hero_image_url: s(r.hero_image_url),
    available: Number(r.available) === 1,
    status_text: s(r.status_text),
    socials: json(r.socials, []),
    skills: json(r.skills, []),
    interests: json(r.interests, []),
    places: json(r.places, []),
  };
}

export async function getProjects(opts: { featured?: boolean } = {}): Promise<Project[]> {
  const c = await db();
  const where = opts.featured ? "WHERE featured = 1" : "";
  const r = await c.execute(`SELECT * FROM projects ${where} ORDER BY date DESC, sort_order ASC, id DESC`);
  return r.rows.map((x) => toProject(x as Row));
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const c = await db();
  const r = await c.execute({ sql: "SELECT * FROM projects WHERE slug = ?", args: [slug] });
  return r.rows[0] ? toProject(r.rows[0] as Row) : null;
}

export async function getProjectById(id: number): Promise<Project | null> {
  const c = await db();
  const r = await c.execute({ sql: "SELECT * FROM projects WHERE id = ?", args: [id] });
  return r.rows[0] ? toProject(r.rows[0] as Row) : null;
}

export async function getAchievements(opts: { featured?: boolean } = {}): Promise<Achievement[]> {
  const c = await db();
  const where = opts.featured ? "WHERE featured = 1" : "";
  const r = await c.execute(`SELECT * FROM achievements ${where} ORDER BY sort_order ASC, date DESC`);
  return r.rows.map((x) => toAchievement(x as Row));
}

export async function getAchievementById(id: number): Promise<Achievement | null> {
  const c = await db();
  const r = await c.execute({ sql: "SELECT * FROM achievements WHERE id = ?", args: [id] });
  return r.rows[0] ? toAchievement(r.rows[0] as Row) : null;
}

export async function getExperience(): Promise<Experience[]> {
  const c = await db();
  const r = await c.execute(`SELECT * FROM experience ORDER BY start DESC, sort_order ASC`);
  return r.rows.map((x) => toExperience(x as Row));
}

export async function getExperienceById(id: number): Promise<Experience | null> {
  const c = await db();
  const r = await c.execute({ sql: "SELECT * FROM experience WHERE id = ?", args: [id] });
  return r.rows[0] ? toExperience(r.rows[0] as Row) : null;
}

export async function getCounts() {
  const c = await db();
  const r = await c.execute(
    "SELECT (SELECT COUNT(*) FROM projects) AS p, (SELECT COUNT(*) FROM achievements) AS a, (SELECT COUNT(*) FROM experience) AS e"
  );
  const row = r.rows[0] as Row;
  return { projects: Number(row.p), achievements: Number(row.a), experience: Number(row.e) };
}
