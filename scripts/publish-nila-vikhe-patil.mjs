/**
 * Publish the diaspora-politics feature: Nila Vikhe Patil, elected to Sweden's
 * Riksdag at the 13 Sep 2026 general election. Standard feature (not cover).
 * Facts verified against Swedish parliamentary records + Indian press
 * (Business Today); no free-licensed portrait exists, so the hero is the
 * Riksdag building (CC BY-SA 3.0). No fabricated biographical detail.
 */
import { createClient } from "@libsql/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));
const body_md = readFileSync(join(__dir, "drafts-sep2026", "nila-vikhe-patil.md"), "utf8").trim();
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
  title: "Nila Vikhe Patil: the Indian-origin MP elected to Sweden's parliament",
  slug: "nila-vikhe-patil-indian-origin-sweden-riksdag-mp-2026",
  desk: "politics",
  regions: ["uk-europe"],
  hero_image_url: "/article-img/heroes/nila-vikhe-patil-riksdag-stockholm.jpg",
  hero_caption: "The Riksdag, Sweden's parliament, in Stockholm. Nila Vikhe Patil won a Stockholm seat for the Green Party at the September 2026 election. Photo: CEphoto, Uwe Aranas / Wikimedia Commons (CC BY-SA 3.0).",
  excerpt: "A Green Party accountant of Maharashtrian descent, Nila Vikhe Patil has been elected to Sweden's Riksdag from Stockholm at the 13 September 2026 election — among the first of Indian descent to reach the Swedish parliament.",
};

const authorId = await ensureAuthor();
const now = new Date().toISOString();
await run(
  `INSERT INTO articles
     (title, slug, desk, author_id, hero_image_url, hero_caption, excerpt,
      body_md, status, is_cover, is_in_conversation, is_sponsored, is_brief,
      regions, published_at, created_at, updated_at)
   VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
   ON CONFLICT(slug) DO UPDATE SET
     title=excluded.title, desk=excluded.desk, author_id=excluded.author_id,
     hero_image_url=excluded.hero_image_url, hero_caption=excluded.hero_caption,
     excerpt=excluded.excerpt, body_md=excluded.body_md, status=excluded.status,
     regions=excluded.regions, updated_at=excluded.updated_at`,
  [
    a.title, a.slug, a.desk, authorId, a.hero_image_url, a.hero_caption, a.excerpt,
    body_md, "published", 0, 0, 0, 0,
    JSON.stringify(a.regions), now, now, now,
  ]
);
console.log("✓", a.slug, "(" + body_md.split(/\s+/).length + " words)");
console.log("https://diasporadreams.com/article/" + a.slug);
