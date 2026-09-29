/**
 * Post-consolidation DB edits (idempotent):
 *  1. Repoint the one live inbound link from a merged brief -> the new guide.
 *  2. Add contextual inbound links to two "not-indexed" orphans:
 *       - Krishnamacharya  <- BKS Iyengar (his own student) + Int'l Day of Yoga
 *       - Dunki route      <- Indian migration to America (history)
 *  3. Fix the Nila Vikhe Patil (Sweden) country over-tag -> just Sweden.
 *  4. Set the 7 merged OCI-overhaul briefs to draft (drops them from the sitemap;
 *     next.config.js 301-redirects their URLs to the new guide).
 */
import { createClient } from "@libsql/client";
const db = createClient({ url: process.env.TURSO_DATABASE_URL, authToken: process.env.TURSO_AUTH_TOKEN });
async function run(sql, args = []) {
  for (let i = 0; i < 6; i++) {
    try { return await db.execute({ sql, args }); }
    catch (e) { if (i === 5) throw e; await new Promise(r => setTimeout(r, 3000)); }
  }
}
const NEW = "/article/oci-new-rules-2026-e-oci-digital-card-guide";
const now = new Date().toISOString();

// 1. repoint inbound link
const rep = await run(
  "UPDATE articles SET body_md = REPLACE(body_md, ?, ?), updated_at=? WHERE slug=? AND body_md LIKE ?",
  ["/article/e-oci-card-launch-2026-digital-25-dollar-fine", NEW, now,
   "uae-indian-consular-services-al-hind-bls-2026", "%e-oci-card-launch-2026-digital-25-dollar-fine%"]
);
console.log("1. repointed inbound link, rows:", rep.rowsAffected);

// 2. append contextual inbound links (guarded so re-runs don't duplicate)
async function appendLink(slug, marker, line) {
  const r = await run("SELECT body_md FROM articles WHERE slug=? AND status='published'", [slug]);
  if (!r.rows.length) { console.log("   ! missing:", slug); return; }
  if (r.rows[0].body_md.includes(marker)) { console.log("   = already linked:", slug); return; }
  await run("UPDATE articles SET body_md = body_md || ?, updated_at=? WHERE slug=?", ["\n\n" + line, now, slug]);
  console.log("   + linked", slug, "->", marker);
}
const KRISH = "/article/tirumalai-krishnamacharya-father-of-modern-yoga";
const DUNKI = "/article/dunki-donkey-route-illegal-migration-diaspora-2026";
await appendLink("bks-iyengar-light-on-yoga-alignment", KRISH,
  "*Iyengar learned it all from one teacher: read about [Tirumalai Krishnamacharya, the father of modern yoga](" + KRISH + ").*");
await appendLink("international-day-of-yoga-2026-diaspora-healthy-ageing", KRISH,
  "*The postures the world practises today were largely codified by one man: [Tirumalai Krishnamacharya, the father of modern yoga](" + KRISH + ").*");
await appendLink("indian-migration-to-america-origins-history", DUNKI,
  "*The dangerous crossing did not end with history: read about [the \"dunki\" or donkey route and illegal migration today](" + DUNKI + ").*");

// 3. Sweden over-tag fix
const sw = await run("UPDATE articles SET countries=?, updated_at=? WHERE slug=?",
  [JSON.stringify(["sweden"]), now, "nila-vikhe-patil-indian-origin-sweden-riksdag-mp-2026"]);
console.log("3. Sweden tag fixed, rows:", sw.rowsAffected);

// 4. draft the 7 merged briefs
const merged = [
  "oci-application-india-rc-rp-removed-july-2026",
  "e-oci-card-launch-2026-digital-25-dollar-fine",
  "india-eoci-card-fully-digital-2026",
  "oci-programme-overhaul-2026-digital-eligibility",
  "e-oci-citizenship-amendment-rules-2026-digital",
  "india-launches-digital-eoci-system-may-2026",
  "oci-six-month-stay-requirement-removed-2026",
];
let drafted = 0;
for (const s of merged) {
  const r = await run("UPDATE articles SET status='draft', updated_at=? WHERE slug=? AND status='published'", [now, s]);
  drafted += r.rowsAffected;
}
console.log("4. briefs set to draft:", drafted, "/ 7");
