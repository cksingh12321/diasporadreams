/**
 * Add the editorial fields needed for the two-product Hall of Fame:
 *
 *   - category         TEXT     editorial category slug (see hall-of-fame-categories.ts)
 *   - cohort_year      INTEGER  the class year (NULL for Founders' Roll)
 *   - is_posthumous    INTEGER  flag (0/1)
 *   - citation         TEXT     long-form editorial citation
 *   - field            TEXT     open descriptor (writer, surgeon, organiser)
 *   - birth_year       INTEGER  chronology
 *   - death_year       INTEGER  NULL if living
 *   - related_article_slugs TEXT comma-separated link list
 *
 * Idempotent: each ALTER runs only if the column is missing.
 */
import { createClient } from "@libsql/client";

const db = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

const COLUMNS = [
  ["category", "TEXT"],
  ["cohort_year", "INTEGER"],
  ["is_posthumous", "INTEGER DEFAULT 0"],
  ["citation", "TEXT"],
  ["field", "TEXT"],
  ["birth_year", "INTEGER"],
  ["death_year", "INTEGER"],
  ["related_article_slugs", "TEXT"],
];

const info = await db.execute("PRAGMA table_info(hall_of_fame)");
const existing = new Set(info.rows.map((r) => r.name));

for (const [col, type] of COLUMNS) {
  if (existing.has(col)) {
    console.log(`• ${col}: already exists`);
    continue;
  }
  await db.execute(`ALTER TABLE hall_of_fame ADD COLUMN ${col} ${type}`);
  console.log(`✓ added column: ${col} (${type})`);
}

const after = await db.execute("PRAGMA table_info(hall_of_fame)");
console.log("\nhall_of_fame columns now:");
for (const r of after.rows) console.log(`  - ${r.name} (${r.type})`);
