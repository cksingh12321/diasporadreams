/**
 * Publish the Young Diasporas feature on Adrian Abraham, the 9-year-old
 * British-Indian guitarist attempting the Trinity Grade 8 electric guitar exam.
 * Built from the family's own interview answers + supplied photos (credited
 * "Courtesy the Abraham family"). Record framed as an ATTEMPT (Guinness category
 * application in progress); Marshall/Solar framed as an informal arrangement,
 * no signed contract. No fabrication. Idempotent on slug.
 */
import { createClient } from "@libsql/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));
const body_md = readFileSync(join(__dir, "drafts-sep2026", "adrian-abraham-feature.md"), "utf8").trim();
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
  title: "Adrian Abraham: the 9-year-old British-Indian guitarist chasing a world record",
  slug: "adrian-abraham-9-year-old-guitarist-world-record-grade-8",
  desk: "young-diasporas",
  hero_image_url: "/article-img/heroes/adrian-abraham-park-acoustic-hero.jpg",
  hero_caption: "Adrian Abraham, nine, with an acoustic guitar near his home in Greater Manchester. He is attempting the Trinity Grade 8 electric guitar exam in October, before his tenth birthday. Photo: Courtesy the Abraham family.",
  excerpt: "At nine, Adrian Abraham is weeks from attempting the Trinity Grade 8 electric guitar exam — a pass would make him among the youngest ever, and the family has applied to Guinness for a world record. The British-Indian metalhead from Greater Manchester on Iron Maiden, A.R. Rahman, and the amplifier that makes his nerves disappear.",
  regions: ["uk-europe"],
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
     title=excluded.title, desk=excluded.desk, hero_image_url=excluded.hero_image_url,
     hero_caption=excluded.hero_caption, excerpt=excluded.excerpt, body_md=excluded.body_md,
     status=excluded.status, regions=excluded.regions, updated_at=excluded.updated_at`,
  [a.title, a.slug, a.desk, authorId, a.hero_image_url, a.hero_caption, a.excerpt,
   body_md, "published", 0, 1, 0, 0, JSON.stringify(a.regions), now, now, now]
);
console.log("✓", a.slug, "(" + body_md.split(/\s+/).length + " words)");
