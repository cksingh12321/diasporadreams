/**
 * tag-countries.mjs — (re)populate the articles.countries column.
 *
 * Countries are a sub-facet of regions (see src/lib/countries.ts). For each
 * published article, for every region it already carries, this runs that
 * region's country match-regexes over the title + excerpt + body and stores the
 * matched country slugs as a JSON array in `countries`. Matching is therefore
 * region-scoped: a country regex only runs when the article is already in that
 * country's region, so cross-region false positives are impossible.
 *
 * Run it after publishing a batch of new articles (their country tags won't
 * exist until this runs), then redeploy so the ISR-cached /country and /region
 * pages pick up the new counts:
 *
 *   cd /Users/chandankumarsingh/diasporadream
 *   set -a; . ./.env.publish; set +a
 *   node scripts/tag-countries.mjs
 *   vercel deploy --prod --yes
 *
 * Idempotent: re-running simply recomputes every article's tags from scratch.
 */
import { createClient } from "@libsql/client";
import { COUNTRIES } from "../src/lib/countries.ts";

const db = createClient({ url: process.env.TURSO_DATABASE_URL, authToken: process.env.TURSO_AUTH_TOKEN });
async function run(sql, args) {
  for (let i = 0; i < 5; i++) {
    try { return await db.execute({ sql, args }); }
    catch (e) { if (i === 4) throw e; await new Promise((r) => setTimeout(r, 2500)); }
  }
}

// Ensure the column exists (no-op after the first run).
try { await run("ALTER TABLE articles ADD COLUMN countries TEXT"); } catch { /* exists */ }

const byRegion = {};
for (const c of COUNTRIES) (byRegion[c.region] ??= []).push(c);

const arts = (await run("SELECT slug, title, excerpt, body_md, regions FROM articles WHERE status='published'")).rows;
let tagged = 0;
const tally = {};
for (const a of arts) {
  const regions = JSON.parse(a.regions || "[]");
  const text = [a.title, a.excerpt, a.body_md].filter(Boolean).join("\n");
  const hits = new Set();
  for (const r of regions) for (const c of byRegion[r] || []) if (c.match.test(text)) hits.add(c.slug);
  const countries = [...hits];
  await run("UPDATE articles SET countries=? WHERE slug=?", [JSON.stringify(countries), a.slug]);
  if (countries.length) { tagged++; for (const s of countries) tally[s] = (tally[s] || 0) + 1; }
}

console.log(`Tagged ${tagged}/${arts.length} published articles.`);
for (const [s, n] of Object.entries(tally).sort((a, b) => b[1] - a[1])) {
  console.log(`  ${String(n).padStart(3)}  ${s}`);
}
console.log("\nRedeploy to refresh the ISR-cached /country and /region pages.");
