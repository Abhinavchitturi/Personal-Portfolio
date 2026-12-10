export type Social = { label: string; url: string };
export type SkillGroup = { group: string; items: string[] };
export type Interest = { name: string; note: string; url?: string; photo?: string };
export type Place = { name: string; country: string; lat?: number; lng?: number; photo?: string };

export type Profile = {
  name: string;
  role: string;
  tagline: string;
  bio: string;
  location: string;
  email: string;
  resume_url: string;
  avatar_url: string;
  hero_image_url: string;
  available: boolean;
  status_text: string;
  socials: Social[];
  skills: SkillGroup[];
  interests: Interest[];
  places: Place[];
};

export const PROJECT_CATEGORIES = ["personal", "college", "team", "work", "hackathon", "open-source", "other"] as const;
export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export type Project = {
  id: number;
  slug: string;
  title: string;
  summary: string;
  description: string;
  category: string;
  role: string;
  tags: string[];
  cover_url: string;
  repo_url: string;
  live_url: string;
  demo_url: string;
  demo_poster: string;
  /** "" = finished, "in-progress" = still being built */
  status: string;
  progress: number;
  /** Extra screenshots shown as a scrolling gallery on the project page */
  gallery: string[];
  year: string;
  /** YYYY-MM of the latest work on it; used to sort newest first */
  date: string;
  accent: string;
  featured: boolean;
  sort_order: number;
};

export const ACHIEVEMENT_CATEGORIES = ["career", "award", "sports", "hackathon", "certification", "academic", "publication", "other"] as const;

export type Achievement = {
  id: number;
  title: string;
  issuer: string;
  date: string;
  category: string;
  description: string;
  url: string;
  image_url: string;
  featured: boolean;
  sort_order: number;
};

export type Experience = {
  id: number;
  kind: "work" | "education";
  org: string;
  title: string;
  location: string;
  start: string;
  end: string;
  description: string;
  image_url: string;
  logo_url: string;
  image_credit: string;
  sort_order: number;
};
