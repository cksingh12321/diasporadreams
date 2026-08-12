/**
 * Publish the bilingual (English + Hindi) book feature to prod Turso:
 *   - "Yah, Vah Desh To Nahin" — Devendra Choubey's Mauritius travelogue (heritage)
 * Not a cover, not a brief. body_md from scripts/drafts-aug2026/. Idempotent.
 * Hero = the book's front cover on a blurred backdrop (committed under heroes/).
 */
import { createClient } from "@libsql/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));
const body_md = readFileSync(join(__dir, "drafts-aug2026", "book-yah-vah-desh-to-nahin.md"), "utf8").trim();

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
  title: "‘Yah, Vah Desh To Nahin’: Devendra Choubey's social journey through Mauritius",
  slug: "yah-vah-desh-to-nahin-devendra-choubey-mauritius",
  desk: "heritage",
  regions: ["africa"],
  hero_image_url: "/article-img/heroes/yah-vah-desh-to-nahin-cover.jpg",
  hero_caption: "The cover of ‘Yah, Vah Desh To Nahin: Mauritius — A Social Journey’ by Devendra Choubey (Aadhar Prakashan, 2026). Cover design: Aamir Hamza.",
  excerpt: "A new Hindi travelogue by the noted writer Devendra Choubey — ‘Yah, Vah Desh To Nahin: Mauritius, a social journey’ (Aadhar Prakashan, 2026) — reads the island not through its temples and festivals but through the freedom struggle of its African slaves and Indian indentured labourers. A book note, in English and Hindi.",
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
console.log("book ✓", a.slug, "[heritage · africa]");
console.log("https://diasporadreams.com/article/" + a.slug);
