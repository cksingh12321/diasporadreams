/**
 * Publish the Girmitiyalogy symposium announcement (heritage; not cover/brief).
 * Third-party academic event; facts only from the organisers' announcement.
 * Wired into the Girmitiya hub via src/lib/girmitiya.ts (code change, deploy).
 */
import { createClient } from "@libsql/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));
const body_md = readFileSync(join(__dir, "drafts-aug2026", "girmitiyalogy-symposium.md"), "utf8").trim();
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
  title: "‘Girmitiyalogy’: an online symposium on India's indentured migration (10–12 September 2026)",
  slug: "girmitiyalogy-symposium-indentured-migration-september-2026",
  desk: "heritage",
  regions: ["caribbean-south-america", "africa", "asia-pacific"],
  hero_image_url: "/article-img/heroes/girmitiyalogy-symposium-indentured-labourers.jpg",
  hero_caption: "Newly arrived indentured Indian labourers in Trinidad, circa 1897. Between 1834 and around 1920, more than a million Indians were shipped as indentured labour across the British Empire. Photo: public domain / Wikimedia Commons.",
  excerpt: "Scholars from India, Mauritius and the Netherlands convene online, 10–12 September 2026, for an international symposium on India's indentured migration — under a banner they call 'Girmitiyalogy: Text, Theory and Literature.' What the field is, and how to attend.",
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
console.log("article ✓", a.slug, "[heritage · girmitiya]");
console.log("https://diasporadreams.com/article/" + a.slug);
