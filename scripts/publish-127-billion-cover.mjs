/**
 * Publish the new COVER feature: the diaspora's record $127bn FCNR deposits.
 * Flips is_cover off the Instagram "names to follow" cover. Every figure sourced
 * to the RBI (as reported by ThePrint / Bloomberg) — no competitor-site citations.
 * Framed as analysis (RBI data, Sep 2026), not badged breaking. Idempotent on slug.
 */
import { createClient } from "@libsql/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));
const body_md = readFileSync(join(__dir, "drafts-sep2026", "cover-127-billion-diaspora.md"), "utf8").trim();
const db = createClient({ url: process.env.TURSO_DATABASE_URL, authToken: process.env.TURSO_AUTH_TOKEN });
async function run(sql, args) {
  for (let i = 0; i < 6; i++) {
    try { return await db.execute({ sql, args }); }
    catch (e) { if (i === 5) throw e; await new Promise(r => setTimeout(r, 3000)); }
  }
}
async function ensureAuthor() {
  const ex = await run("SELECT id FROM authors WHERE slug=?", ["diasporadreams-newsroom"]);
  if (ex.rows.length) return Number(ex.rows[0].id);
  const r = await run("INSERT INTO authors (name, slug, bio) VALUES (?,?,?) RETURNING id",
    ["Diaspora Dreams Newsroom", "diasporadreams-newsroom", "The editorial collective at Diaspora Dreams."]);
  return Number(r.rows[0].id);
}

const a = {
  title: "The $127 billion homecoming: how NRIs became India's financial backstop",
  slug: "diaspora-127-billion-fcnr-forex-rupee-2026",
  desk: "business",
  hero_image_url: "/article-img/heroes/diaspora-127bn-forex-bkc.jpg",
  hero_caption: "The Bandra Kurla Complex, Mumbai's financial district. In the summer of 2026 the diaspora poured a record $127 billion into FCNR deposits, shoring up the rupee. Photo: Udaykumar PR / Wikimedia Commons (CC BY 3.0).",
  excerpt: "Between June and August 2026, non-resident Indians poured a record $127.23 billion into FCNR deposits under an RBI swap facility — a diaspora-built buffer for a rupee under strain. How 35 million people abroad became India's financial backstop.",
};

const authorId = await ensureAuthor();
const now = new Date().toISOString();
const flip = await run("UPDATE articles SET is_cover=0, updated_at=? WHERE is_cover=1", [now]);
console.log("demoted previous cover(s):", flip.rowsAffected);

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
     is_cover=excluded.is_cover, cover_at=excluded.cover_at, updated_at=excluded.updated_at`,
  [
    a.title, a.slug, a.desk, authorId, a.hero_image_url, a.hero_caption, a.excerpt,
    body_md, "published", 1, 0, 0, 0,
    null, now, now, now, now,
  ]
);
console.log("✓ COVER", a.slug, "(" + body_md.split(/\s+/).length + " words)");
console.log("https://diasporadreams.com/article/" + a.slug);
