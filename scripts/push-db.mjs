// Copies the local database (data/portfolio.db) to the hosted Turso database.
// Usage: TURSO_DATABASE_URL=libsql://... TURSO_AUTH_TOKEN=... node scripts/push-db.mjs
// It REPLACES the remote tables with the local ones.
import { createClient } from "@libsql/client";

const url = process.env.TURSO_DATABASE_URL || process.env.DATABASE_URL;
const authToken = process.env.TURSO_AUTH_TOKEN || process.env.DATABASE_AUTH_TOKEN;
if (!url || url.startsWith("file:")) {
  console.error("Set TURSO_DATABASE_URL (libsql://...) and TURSO_AUTH_TOKEN first.");
  process.exit(1);
}

const local = createClient({ url: "file:data/portfolio.db" });
const remote = createClient({ url, authToken });
const tables = ["profile", "projects", "achievements", "experience"];

for (const t of tables) {
  const def = (await local.execute({ sql: "SELECT sql FROM sqlite_master WHERE type='table' AND name=?", args: [t] })).rows[0];
  if (!def) continue;
  const rows = (await local.execute(`SELECT * FROM ${t}`)).rows;
  const cols = rows.length ? Object.keys(rows[0]) : [];
  const stmts = [`DROP TABLE IF EXISTS ${t}`, String(def.sql)];
  for (const r of rows) {
    stmts.push({
      sql: `INSERT INTO ${t} (${cols.map((c) => `"${c}"`).join(", ")}) VALUES (${cols.map(() => "?").join(", ")})`,
      args: cols.map((c) => r[c]),
    });
  }
  await remote.batch(stmts, "write");
  console.log(`${t}: ${rows.length} rows`);
}
console.log("Done. The live site now matches your local database.");
