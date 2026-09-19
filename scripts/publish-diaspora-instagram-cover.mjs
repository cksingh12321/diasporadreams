/**
 * Publish the culture COVER: "The diaspora on your feed" — Indian-origin names
 * to follow on Instagram right now. Flips is_cover off the H-1B Plan B piece.
 * Every handle verified before publishing (no guessed handles). Idempotent.
 */
import { createClient } from "@libsql/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));
const body_md = readFileSync(join(__dir, "drafts-aug2026", "cover-diaspora-instagram-follow.md"), "utf8").trim();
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
  title: "The diaspora on your feed: the Indian-origin names to follow right now",
  slug: "indian-diaspora-instagram-names-to-follow-2026",
  desk: "culture",
  regions: ["north-america", "uk-europe"],
  hero_image_url: "/article-img/heroes/diaspora-instagram-follow-feed.jpg",
  hero_caption: "A phone open to an Instagram profile. The diaspora's biggest names now live on the feed. Photo: Erik Lucatero / Unsplash (CC0).",
  excerpt: "The Indian diaspora isn't waiting to be discovered anymore — it's posting. Twelve Indian-origin names worth a follow right now, across screen, comedy, music, wellness and food — from Maitreyi Ramakrishnan and Simone Ashley to Hasan Minhaj, Raja Kumari, Jay Shetty and Padma Lakshmi — each with their verified Instagram handle.",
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
     is_cover=excluded.is_cover, is_brief=excluded.is_brief, regions=excluded.regions,
     cover_at=excluded.cover_at, updated_at=excluded.updated_at`,
  [
    a.title, a.slug, a.desk, authorId, a.hero_image_url, a.hero_caption, a.excerpt,
    body_md, "published", 1, 0, 0, 0,
    JSON.stringify(a.regions), now, now, now, now,
  ]
);
console.log("COVER ✓", a.slug);
console.log("https://diasporadreams.com/article/" + a.slug);
