/**
 * Publish the culture feature on a century of Indian-origin women in the
 * global spotlight (Merle Oberon → today). Not a cover/brief. Sourced; real
 * public-domain hero. Idempotent (ON CONFLICT slug).
 */
import { createClient } from "@libsql/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));
const body_md = readFileSync(join(__dir, "drafts-aug2026", "feature-diaspora-women-spotlight.md"), "utf8").trim();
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
  title: "From Merle Oberon to the red carpet: a century of Indian-origin women in the spotlight",
  slug: "indian-origin-women-global-spotlight-history",
  desk: "culture",
  regions: ["north-america", "uk-europe"],
  hero_image_url: "/article-img/heroes/diaspora-women-merle-oberon-1937.jpg",
  hero_caption: "Merle Oberon in a 1937 publicity portrait. Born in Bombay in 1911, she became the first person of South Asian descent nominated for an acting Oscar — while hiding her Indian heritage her entire life. Photo: public domain / Wikimedia Commons.",
  excerpt: "From Merle Oberon — the 1930s Hollywood star who hid her Bombay birth — to Persis Khambatta on the Oscar stage, Nina Davuluri's Miss America crown, and today's Padma Lakshmi, Priyanka Chopra and Maitreyi Ramakrishnan: a century of Indian-origin women in the global spotlight, and the barriers they broke.",
};

const authorId = await ensureAuthor();
const now = new Date().toISOString();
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
     is_brief=excluded.is_brief, regions=excluded.regions, updated_at=excluded.updated_at`,
  [
    a.title, a.slug, a.desk, authorId, a.hero_image_url, a.hero_caption, a.excerpt,
    body_md, "published", 0, 0, 0, 0,
    JSON.stringify(a.regions), null, now, now, now,
  ]
);
console.log("feature ✓", a.slug, "[culture · " + a.regions.join(",") + "]");
console.log("https://diasporadreams.com/article/" + a.slug);
