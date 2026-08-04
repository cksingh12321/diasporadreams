/**
 * Publish the launch feature for the new "Young Diasporas" desk to prod Turso:
 *   - Chhath, explained for a child who has never seen the Ganga (young-diasporas)
 *
 * body_md read from scripts/drafts-aug2026/young-diasporas-chhath.md.
 * Idempotent: ON CONFLICT(slug) DO UPDATE. Not a cover — leaves the current
 * cover untouched. Hero is a committed CC BY-SA 4.0 file under
 * public/article-img/heroes/. Run:
 *   cd /Users/chandankumarsingh/diasporadream && set -a; . ./.env.publish; set +a
 *   node scripts/publish-young-diasporas-chhath.mjs
 */
import { createClient } from "@libsql/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));
const draft = (f) => readFileSync(join(__dir, "drafts-aug2026", f), "utf8").trim();

const db = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});
async function run(sql, args) {
  for (let i = 0; i < 6; i++) {
    try { return await db.execute({ sql, args }); }
    catch (e) { if (i === 5) throw e; await new Promise(r => setTimeout(r, 3000)); }
  }
}
async function ensureAuthor() {
  const ex = await run("SELECT id FROM authors WHERE slug=?", ["diasporadreams-newsroom"]);
  if (ex.rows.length) return Number(ex.rows[0].id);
  const r = await run(
    "INSERT INTO authors (name, slug, bio) VALUES (?,?,?) RETURNING id",
    ["Diaspora Dreams Newsroom", "diasporadreams-newsroom", "The editorial collective at Diaspora Dreams."]
  );
  return Number(r.rows[0].id);
}

const now = new Date().toISOString();

const a = {
  title: "Chhath, explained for a child who has never seen the Ganga",
  slug: "chhath-explained-diaspora-children",
  desk: "young-diasporas",
  regions: ["north-america", "uk-europe"],
  is_cover: 0, is_brief: 0,
  hero_image_url: "/article-img/heroes/chhath-puja-family-arghya.jpg",
  hero_caption: "A family offers arghya at the water's edge during Chhath, the bamboo soop heaped with sugarcane, pineapple and seasonal fruit. Photo: Punpuntrails / Wikimedia Commons (CC BY-SA 4.0).",
  excerpt: "A festival with no temple, no idol and no priest — just a family, some water and the sun. Here is what Chhath means, when its four days fall in 2026, and how to give it to a child growing up a long way from any river.",
  body_md: draft("young-diasporas-chhath.md"),
};

const authorId = await ensureAuthor();
console.log("Author id:", authorId);

await run(
  `INSERT INTO articles
     (title, slug, desk, author_id, hero_image_url, hero_caption, excerpt,
      body_md, status, is_cover, is_in_conversation, is_sponsored, is_brief,
      regions, cover_at, published_at, created_at, updated_at)
   VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
   ON CONFLICT(slug) DO UPDATE SET
     title=excluded.title, desk=excluded.desk, author_id=excluded.author_id,
     hero_image_url=excluded.hero_image_url, hero_caption=excluded.hero_caption,
     excerpt=excluded.excerpt, body_md=excluded.body_md, status=excluded.status,
     is_cover=excluded.is_cover, is_brief=excluded.is_brief, regions=excluded.regions,
     updated_at=excluded.updated_at`,
  [
    a.title, a.slug, a.desk, authorId, a.hero_image_url, a.hero_caption, a.excerpt,
    a.body_md, "published", a.is_cover, 0, 0, a.is_brief,
    a.regions ? JSON.stringify(a.regions) : null, null, now, now, now,
  ]
);
console.log(`artcl ✓ ${a.slug}  [desk=${a.desk}]`);
console.log("\nDone. https://diasporadreams.com/desk/young-diasporas");
