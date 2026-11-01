/**
 * Publish the Priya Mani "In Conversation" interview (Spiced / Phaidon).
 * Free editorial, solicited interview; her answers edited for length, verbatim
 * in substance. NOT a cover. Culture desk, is_in_conversation=1. Idempotent.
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
  const ex = await run("SELECT id FROM authors WHERE slug=?", ["chandan-kumar-singh"]);
  if (ex.rows.length) return Number(ex.rows[0].id);
  const r = await run("INSERT INTO authors (name, slug, bio) VALUES (?,?,?) RETURNING id",
    ["Chandan Kumar Singh", "chandan-kumar-singh", "Chandan Kumar Singh is the editor of Diaspora Dreams."]);
  return Number(r.rows[0].id);
}
const authorId = await ensureAuthor();
const now = new Date().toISOString();

const a = {
  file: "priya-mani-spiced-in-conversation.md",
  title: "Priya Mani: ‘A spice box is absolutely a portable homeland’",
  slug: "priya-mani-spiced-in-conversation",
  desk: "culture",
  hero: "/article-img/heroes/priya-mani-portrait-v2.jpg",
  caption: "Priya Mani, the Copenhagen-based food historian and author of Spiced (Phaidon). Courtesy Priya Mani.",
  excerpt: "The food historian Priya Mani grew up in India and studies its food from Copenhagen. On her new book Spiced, the migration of spices, and why the diaspora’s spice box is the most portable homeland there is.",
  regions: ["uk-europe"],
};

await run(
  `INSERT INTO articles
     (title, slug, desk, author_id, hero_image_url, hero_caption, excerpt,
      body_md, status, is_cover, is_in_conversation, is_sponsored, is_brief,
      regions, published_at, created_at, updated_at)
   VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
   ON CONFLICT(slug) DO UPDATE SET
     title=excluded.title, desk=excluded.desk, author_id=excluded.author_id,
     hero_image_url=excluded.hero_image_url,
     hero_caption=excluded.hero_caption, excerpt=excluded.excerpt, body_md=excluded.body_md,
     status=excluded.status, is_in_conversation=excluded.is_in_conversation,
     regions=excluded.regions, updated_at=excluded.updated_at`,
  [a.title, a.slug, a.desk, authorId, a.hero, a.caption, a.excerpt, read(a.file),
   "published", 0, 1, 0, 0, JSON.stringify(a.regions), now, now, now]
);
console.log("✓ " + a.slug + " (" + read(a.file).split(/\s+/).length + "w)");
console.log("https://diasporadreams.com/article/" + a.slug);
