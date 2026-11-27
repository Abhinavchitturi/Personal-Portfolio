import type { Client } from "@libsql/client";

export const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS profile (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    name TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT '',
    tagline TEXT NOT NULL DEFAULT '',
    bio TEXT NOT NULL DEFAULT '',
    location TEXT NOT NULL DEFAULT '',
    email TEXT NOT NULL DEFAULT '',
    resume_url TEXT NOT NULL DEFAULT '',
    avatar_url TEXT NOT NULL DEFAULT '',
    hero_image_url TEXT NOT NULL DEFAULT '',
    available INTEGER NOT NULL DEFAULT 1,
    status_text TEXT NOT NULL DEFAULT '',
    socials TEXT NOT NULL DEFAULT '[]',
    skills TEXT NOT NULL DEFAULT '[]',
    interests TEXT NOT NULL DEFAULT '[]',
    places TEXT NOT NULL DEFAULT '[]',
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    summary TEXT NOT NULL DEFAULT '',
    description TEXT NOT NULL DEFAULT '',
    category TEXT NOT NULL DEFAULT 'personal',
    role TEXT NOT NULL DEFAULT '',
    tags TEXT NOT NULL DEFAULT '[]',
    cover_url TEXT NOT NULL DEFAULT '',
    repo_url TEXT NOT NULL DEFAULT '',
    live_url TEXT NOT NULL DEFAULT '',
    demo_url TEXT NOT NULL DEFAULT '',
    demo_poster TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT '',
    gallery TEXT NOT NULL DEFAULT '[]',
    progress INTEGER NOT NULL DEFAULT 0,
    year TEXT NOT NULL DEFAULT '',
    date TEXT NOT NULL DEFAULT '',
    accent TEXT NOT NULL DEFAULT '#7c5cff',
    featured INTEGER NOT NULL DEFAULT 0,
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE TABLE IF NOT EXISTS achievements (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    issuer TEXT NOT NULL DEFAULT '',
    date TEXT NOT NULL DEFAULT '',
    category TEXT NOT NULL DEFAULT 'award',
    description TEXT NOT NULL DEFAULT '',
    url TEXT NOT NULL DEFAULT '',
    image_url TEXT NOT NULL DEFAULT '',
    featured INTEGER NOT NULL DEFAULT 0,
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE TABLE IF NOT EXISTS experience (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    kind TEXT NOT NULL DEFAULT 'work',
    org TEXT NOT NULL,
    title TEXT NOT NULL DEFAULT '',
    location TEXT NOT NULL DEFAULT '',
    start TEXT NOT NULL DEFAULT '',
    "end" TEXT NOT NULL DEFAULT '',
    description TEXT NOT NULL DEFAULT '',
    image_url TEXT NOT NULL DEFAULT '',
    logo_url TEXT NOT NULL DEFAULT '',
    image_credit TEXT NOT NULL DEFAULT '',
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
];

/** Columns added after the first release. Safe to re-run: duplicates are ignored. */
export const MIGRATIONS = [
  `ALTER TABLE profile ADD COLUMN interests TEXT NOT NULL DEFAULT '[]'`,
  `ALTER TABLE projects ADD COLUMN demo_url TEXT NOT NULL DEFAULT ''`,
  `ALTER TABLE projects ADD COLUMN demo_poster TEXT NOT NULL DEFAULT ''`,
  `ALTER TABLE achievements ADD COLUMN image_url TEXT NOT NULL DEFAULT ''`,
  `ALTER TABLE projects ADD COLUMN date TEXT NOT NULL DEFAULT ''`,
  `ALTER TABLE projects ADD COLUMN gallery TEXT NOT NULL DEFAULT '[]'`,
  `ALTER TABLE projects ADD COLUMN status TEXT NOT NULL DEFAULT ''`,
  `ALTER TABLE projects ADD COLUMN progress INTEGER NOT NULL DEFAULT 0`,
  `ALTER TABLE profile ADD COLUMN places TEXT NOT NULL DEFAULT '[]'`,
  `ALTER TABLE profile ADD COLUMN hero_image_url TEXT NOT NULL DEFAULT ''`,
  `ALTER TABLE experience ADD COLUMN image_url TEXT NOT NULL DEFAULT ''`,
  `ALTER TABLE experience ADD COLUMN logo_url TEXT NOT NULL DEFAULT ''`,
  `ALTER TABLE experience ADD COLUMN image_credit TEXT NOT NULL DEFAULT ''`,
];

export { seedDatabase } from "./seed";
