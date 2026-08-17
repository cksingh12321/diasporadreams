/**
 * Publish the heritage feature on the origins of Indian migration to the USA.
 * Not a cover, not a brief. body_md from scripts/drafts-aug2026/. Idempotent.
 * Hero = Bhagat Singh Thind at Camp Lewis 1918 (public domain, committed).
 */
import { createClient } from "@libsql/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));
const body_md = readFileSync(join(__dir, "drafts-aug2026", "feature-indian-migration-usa-origins.md"), "utf8").trim();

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
  title: "Before Silicon Valley: how Indian migration to America began",
  slug: "indian-migration-to-america-origins-history",
  desk: "heritage",
  regions: ["north-america"],
  hero_image_url: "/article-img/heroes/indian-migration-usa-origins.jpg",
  hero_caption: "Bhagat Singh Thind (turbaned, back row) with his unit at Camp Lewis, Washington, 18 November 1918. A US Army veteran of the First World War, he would be denied American citizenship by the Supreme Court in 1923. Photo: public domain / Wikimedia Commons.",
  excerpt: "A century before the H-1B visa and Silicon Valley, the first Indians in America were Punjabi Sikh farmers — met by mob riots, a Supreme Court that ruled them not 'white,' and a door that stayed shut for decades. How the migration began, and how close it came to never happening.",
  body_md,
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
    a.body_md, "published", 0, 0, 0, 0,
    JSON.stringify(a.regions), null, now, now, now,
  ]
);
console.log("feature ✓", a.slug, "[heritage · north-america]");
console.log("https://diasporadreams.com/article/" + a.slug);
