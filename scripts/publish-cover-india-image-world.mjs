/**
 * Publish the Independence Day 2026 COVER essay to prod Turso:
 *   - "How the world has seen India" (heritage) — pegged to Modi's 80th I-Day
 *     Red Fort speech naming soft power a pillar of Viksit Bharat.
 * Sets is_cover=1 and clears the previous cover (drops to the past-covers rail).
 * body_md from scripts/drafts-aug2026/. Idempotent: ON CONFLICT(slug) DO UPDATE.
 * Hero = the supplied Modi Red Fort photo (committed under heroes/).
 */
import { createClient } from "@libsql/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));
const body_md = readFileSync(join(__dir, "drafts-aug2026", "cover-india-image-world.md"), "utf8").trim();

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

const now = new Date().toISOString();
const a = {
  title: "The Western Heaven now has embassies: how the world has always seen India",
  slug: "how-the-world-has-seen-india-diaspora-2026",
  desk: "heritage",
  regions: null,
  hero_image_url: "/article-img/heroes/india-image-world-independence-day-2026.jpg",
  hero_caption: "Prime Minister Narendra Modi salutes during the Independence Day ceremony at the Red Fort, New Delhi, 15 August 2026.",
  excerpt: "On India's 80th Independence Day, the Prime Minister named 'soft power' one of seven pillars of a developed India — the oldest thing about the country's place in the world. For two thousand years China, Japan and the Greeks looked to India as a wellspring of wisdom and wealth; today its 35-million diaspora carries that image out into the world.",
  body_md,
};

const authorId = await ensureAuthor();
const cleared = await run("UPDATE articles SET is_cover=0 WHERE is_cover=1 RETURNING slug", []);
console.log("Cleared previous cover(s):", cleared.rows.map(r => r.slug));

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
     is_cover=excluded.is_cover, is_brief=excluded.is_brief, regions=excluded.regions,
     cover_at=COALESCE(excluded.cover_at, articles.cover_at), updated_at=excluded.updated_at`,
  [
    a.title, a.slug, a.desk, authorId, a.hero_image_url, a.hero_caption, a.excerpt,
    a.body_md, "published", 1, 0, 0, 0,
    a.regions ? JSON.stringify(a.regions) : null, now, now, now, now,
  ]
);
console.log("COVER ✓", a.slug);
console.log("https://diasporadreams.com/article/" + a.slug);
