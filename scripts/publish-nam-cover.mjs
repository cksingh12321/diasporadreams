/**
 * Publish the NAM class-of-2026 cover: five of Indian origin elected to the US
 * National Academy of Medicine (announced 19 Oct 2026). Facts verified against
 * NAM's own announcement + The ASCO Post's published full list + the electees'
 * institutions. Cover-flip off the current cover. Idempotent on slug.
 */
import { createClient } from "@libsql/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));
const read = (f) => readFileSync(join(__dir, "drafts-oct2026", f), "utf8").trim();
const db = createClient({ url: process.env.TURSO_DATABASE_URL, authToken: process.env.TURSO_AUTH_TOKEN });
async function run(sql, args) {
  for (let i = 0; i < 6; i++) { try { return await db.execute({ sql, args }); } catch (e) { if (i === 5) throw e; await new Promise(r => setTimeout(r, 3000)); } }
}
async function ensureAuthor() {
  const ex = await run("SELECT id FROM authors WHERE slug=?", ["diasporadreams-newsroom"]);
  if (ex.rows.length) return Number(ex.rows[0].id);
  const r = await run("INSERT INTO authors (name, slug, bio) VALUES (?,?,?) RETURNING id",
    ["Diaspora Dreams Newsroom", "diasporadreams-newsroom", "The editorial collective at Diaspora Dreams."]);
  return Number(r.rows[0].id);
}
const authorId = await ensureAuthor();
const now = new Date().toISOString();

const a = {
  file: "nam-indian-origin-class-2026.md",
  title: "Five of Indian origin are elected to the US National Academy of Medicine",
  slug: "indian-origin-national-academy-of-medicine-class-2026",
  desk: "business",
  hero: "/article-img/heroes/kiran-musunuru-nam-2026.jpg",
  caption: "Kiran Musunuru, the gene-editing cardiologist at the University of Pennsylvania, speaking at the AAAS meeting in 2025 — one of five people of Indian origin elected to the National Academy of Medicine's class of 2026. Photo: John Sears / Wikimedia Commons (CC BY-SA 4.0).",
  excerpt: "On 19 October the US National Academy of Medicine elected 100 new members to its class of 2026 — among them five scientists and physicians of Indian origin, from gene-editing at Penn to running Medicare in Washington.",
  regions: ["United States"],
};

// flip the current cover off
const flip = await run("UPDATE articles SET is_cover=0, updated_at=? WHERE is_cover=1", [now]);
console.log("demoted previous cover(s):", flip.rowsAffected);

await run(
  `INSERT INTO articles
     (title, slug, desk, author_id, hero_image_url, hero_caption, excerpt,
      body_md, status, is_cover, is_in_conversation, is_sponsored, is_brief,
      regions, cover_at, published_at, created_at, updated_at)
   VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
   ON CONFLICT(slug) DO UPDATE SET
     title=excluded.title, desk=excluded.desk, hero_image_url=excluded.hero_image_url,
     hero_caption=excluded.hero_caption, excerpt=excluded.excerpt, body_md=excluded.body_md,
     status=excluded.status, is_cover=excluded.is_cover, regions=excluded.regions,
     cover_at=excluded.cover_at, updated_at=excluded.updated_at`,
  [a.title, a.slug, a.desk, authorId, a.hero, a.caption, a.excerpt, read(a.file),
   "published", 1, 0, 0, 0, JSON.stringify(a.regions), now, now, now, now]
);
console.log("✓ COVER " + a.slug + " (" + read(a.file).split(/\s+/).length + "w)");
console.log("https://diasporadreams.com/article/" + a.slug);
