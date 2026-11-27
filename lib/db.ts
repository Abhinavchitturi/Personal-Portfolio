import { createClient, type Client } from "@libsql/client";
import { copyFileSync, existsSync } from "node:fs";
import path from "node:path";
import { MIGRATIONS, SCHEMA, seedDatabase } from "./schema";

declare global {
  // eslint-disable-next-line no-var
  var __db: Client | undefined;
  // eslint-disable-next-line no-var
  var __dbReady: Promise<void> | undefined;
}

/**
 * Where the data lives:
 * - DATABASE_URL / TURSO_DATABASE_URL set: a hosted Turso database (edits persist).
 * - On Vercel without one: a copy of the bundled snapshot in /tmp, so the site works fully
 *   but admin edits reset whenever Vercel starts a fresh instance.
 * - Locally: data/portfolio.db.
 */
function resolveUrl() {
  const remote = process.env.DATABASE_URL || process.env.TURSO_DATABASE_URL;
  if (remote) return remote;
  if (process.env.VERCEL) {
    const target = "/tmp/portfolio.db";
    if (!existsSync(target)) copyFileSync(path.join(process.cwd(), "db", "snapshot.db"), target);
    return `file:${target}`;
  }
  return "file:data/portfolio.db";
}

function makeClient() {
  return createClient({
    url: resolveUrl(),
    authToken: process.env.DATABASE_AUTH_TOKEN || process.env.TURSO_AUTH_TOKEN || undefined,
  });
}

const client = globalThis.__db ?? makeClient();
if (process.env.NODE_ENV !== "production") globalThis.__db = client;

/** Creates tables on first use and seeds starter content when the DB is empty. */
async function init() {
  await client.batch(SCHEMA, "write");
  for (const m of MIGRATIONS) {
    try {
      await client.execute(m);
    } catch (e) {
      if (!String(e).includes("duplicate column")) throw e;
    }
  }
  const r = await client.execute("SELECT COUNT(*) AS n FROM profile");
  if (Number(r.rows[0].n) === 0) await seedDatabase(client);
}

export async function db(): Promise<Client> {
  globalThis.__dbReady ??= init().catch((e) => {
    globalThis.__dbReady = undefined;
    throw e;
  });
  await globalThis.__dbReady;
  return client;
}
