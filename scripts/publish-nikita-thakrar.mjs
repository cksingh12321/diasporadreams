/**
 * In Conversation: Nikita Thakrar — British-Indian Kathak dancer, teacher and
 * TEDx speaker, on identity, the Berkshire studio she built and gave away, and
 * her "journey from karma to dharma." Free editorial interview (not sponsored):
 * her story runs as journalism; the book gets a single factual mention, no
 * promotion of her courses/coaching, no funnel links. Every biographical fact
 * (Shila Mehta, the 2005 studio, 2024 Women Who Achieves award, June 2026
 * TEDxTruro talk) verified against public records + UK press. Idempotent on slug.
 */
import { createClient } from "@libsql/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));
const read = (f) => readFileSync(join(__dir, "drafts-sep2026", f), "utf8").trim();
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
const authorId = await ensureAuthor();
const now = new Date().toISOString();

const a = {
  file: "nikita-thakrar-karma-dharma.md",
  title: "Nikita Thakrar: ‘I looked Indian, but I didn’t know where I came from’",
  slug: "nikita-thakrar-karma-to-dharma-kathak",
  desk: "culture",
  hero: "/article-img/heroes/nikita-thakrar-karma-dharma.jpg",
  caption: "Nikita Thakrar, the British-Indian Kathak dancer, teacher and author. Photo: Courtesy of Nikita Thakrar / DNC Studio.",
  excerpt: "At eighteen she flew to Mumbai alone to claim a heritage she had only ever looked like — and spent two decades turning it into a life in Kathak. The British-Indian dancer, teacher and TEDx speaker on identity, the school she built and gave away, and her journey “from karma to dharma.”",
  regions: ["United Kingdom", "India"],
};

// one-time: ensure the interviewer column exists (no-op if already added)
try { await run("ALTER TABLE articles ADD COLUMN interviewer TEXT"); }
catch (e) { if (!/duplicate column/i.test(e.message)) throw e; }

await run(
  `INSERT INTO articles
     (title, slug, desk, author_id, hero_image_url, hero_caption, excerpt,
      body_md, status, is_cover, is_in_conversation, is_sponsored, is_brief,
      regions, interviewer, published_at, created_at, updated_at)
   VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
   ON CONFLICT(slug) DO UPDATE SET
     title=excluded.title, desk=excluded.desk, hero_image_url=excluded.hero_image_url,
     hero_caption=excluded.hero_caption, excerpt=excluded.excerpt, body_md=excluded.body_md,
     status=excluded.status, is_in_conversation=excluded.is_in_conversation,
     regions=excluded.regions, interviewer=excluded.interviewer, updated_at=excluded.updated_at`,
  [a.title, a.slug, a.desk, authorId, a.hero, a.caption, a.excerpt, read(a.file),
   "published", 0, 1, 0, 0, JSON.stringify(a.regions), "Chandan Kumar Singh", now, now, now]
);
console.log("✓ published " + a.slug + " (" + read(a.file).split(/\s+/).length + "w)");
console.log("https://diasporadreams.com/article/" + a.slug);
