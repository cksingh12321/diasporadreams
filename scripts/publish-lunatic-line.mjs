/**
 * Publish the heritage feature: "The Lunatic Line" — the Indian indentured
 * labourers who built the Uganda/Kenya railway (1896–1903), origin of the East
 * African Asian community. Figures from the railway's labour records (31,983
 * came; 2,493 died; 6,724 stayed), sourced to the National Railway Museum / CNN
 * — no competitor-site citations. Non-cover. Idempotent on slug.
 */
import { createClient } from "@libsql/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));
const body_md = readFileSync(join(__dir, "drafts-sep2026", "lunatic-line.md"), "utf8").trim();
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
  title: "The Lunatic Line: the Indians who built East Africa's railway",
  slug: "lunatic-line-indians-uganda-railway-east-africa-history",
  desk: "heritage",
  regions: ["africa"],
  hero_image_url: "/article-img/heroes/lunatic-line-uganda-railway-bridge.jpg",
  hero_caption: "A train on a Uganda Railway bridge, c.1910. The 600-mile line was built by Indian indentured labour between 1896 and 1903. Photo: Public domain / Wikimedia Commons.",
  excerpt: "Between 1896 and 1903, nearly 32,000 Indians — mostly Punjabi Sikhs — built the 600-mile 'Lunatic Line' from Mombasa to Lake Victoria. Some 2,493 died; 6,724 stayed to found East Africa's Indian community. The forgotten origin story of a diaspora.",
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
