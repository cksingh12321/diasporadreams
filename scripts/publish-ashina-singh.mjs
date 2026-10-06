/**
 * Publish the Ashina Singh "In Conversation" profile — Mrs Indian Ocean Globe
 * 2026/27, a Durban-born, New-Zealand-raised titleholder of Indian descent.
 * Free editorial. Titles attributed to her; Mrs Globe / W.I.N. Foundation /
 * Dr Tracy Kemble / "Reclaiming Me" verified against mrsglobe.com. Idempotent on slug.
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

try { await run("ALTER TABLE articles ADD COLUMN interviewer TEXT"); }
catch (e) { if (!/duplicate column/i.test(e.message)) throw e; }

const a = {
  file: "ashina-singh-mrs-globe.md",
  title: "Ashina Singh: three countries, one crown",
  slug: "ashina-singh-mrs-indian-ocean-globe",
  desk: "culture",
  hero: "/article-img/heroes/ashina-singh-mrs-globe-v2.jpg",
  caption: "Ashina Singh, crowned Mrs Indian Ocean Globe 2026/27. Photo: Courtesy of Ashina Singh.",
  excerpt: "Born in Durban, raised in New Zealand from the age of 15, and Indian by heritage — Ashina Singh now wears the Mrs Indian Ocean Globe 2026/27 crown, and heads to a world final in the United States next June. She talks to Diaspora Dreams about identity, resilience, and why, she says, there is “an entire journey behind the crown.”",
  regions: ["New Zealand", "South Africa", "India"],
  interviewer: "Chandan Kumar Singh",
};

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
   "published", 0, 1, 0, 0, JSON.stringify(a.regions), a.interviewer, now, now, now]
);
console.log("✓ published " + a.slug + " (" + read(a.file).split(/\s+/).length + "w)");
console.log("https://diasporadreams.com/article/" + a.slug);
