/**
 * find-orphans.mjs — the monthly "link the orphans" SEO pass.
 *
 * Lists published articles by how many OTHER articles link to them in-body,
 * lowest first. Pages with 0-1 inbound links can't build authority and stall
 * on page 2-3, however good the content. Series parts are flagged because the
 * series component already renders prev/next nav links for them (so they are
 * not truly orphaned even at 0 in-body links).
 *
 *   cd /Users/chandankumarsingh/diasporadream
 *   set -a; . ./.env.publish; set +a
 *   node scripts/find-orphans.mjs
 *
 * Then hand-add CONTEXTUAL links from relevant neighbours to the top orphans
 * (never forced) and redeploy. Re-ranking takes 2-6 weeks.
 */
import { createClient } from "@libsql/client";
import fs from "node:fs";

const db = createClient({ url: process.env.TURSO_DATABASE_URL, authToken: process.env.TURSO_AUTH_TOKEN });

// slugs that are wired into a series (they get rendered prev/next nav links)
const seriesTxt = fs.readFileSync(new URL("../src/lib/series.ts", import.meta.url), "utf8");
const seriesSlugs = new Set([...seriesTxt.matchAll(/\/article\/([a-z0-9-]+)/g)].map((m) => m[1]));

const rows = (await db.execute(
  "SELECT slug, title, desk FROM articles WHERE status='published' AND (is_brief IS NULL OR is_brief=0)"
)).rows;

// count inbound in-body links for each slug
const bodies = (await db.execute(
  "SELECT slug, body_md FROM articles WHERE status='published'"
)).rows;
const inbound = new Map(rows.map((r) => [r.slug, 0]));
for (const b of bodies) {
  for (const s of inbound.keys()) {
    if (b.slug !== s && b.body_md.includes(`/article/${s}`)) inbound.set(s, inbound.get(s) + 1);
  }
}

const ranked = rows
  .map((r) => ({ ...r, inbound: inbound.get(r.slug), series: seriesSlugs.has(r.slug) }))
  .sort((a, b) => a.inbound - b.inbound || a.desk.localeCompare(b.desk));

const trueOrphans = ranked.filter((r) => r.inbound === 0 && !r.series);
console.log(`\n${rows.length} published articles. ${trueOrphans.length} TRUE orphans (0 in-body links, not in a series):\n`);
for (const r of trueOrphans) console.log(`  [${r.desk}] ${r.slug}`);

console.log(`\n--- all pages with <=1 inbound link (series-linked flagged §) ---`);
for (const r of ranked.filter((r) => r.inbound <= 1)) {
  console.log(`  ${String(r.inbound)}${r.series ? "§" : " "}  [${r.desk}] ${r.slug}`);
}
console.log(`\nFix: add a contextual in-body link to each true orphan from a relevant same-desk/topic neighbour, then redeploy + IndexNow.`);
