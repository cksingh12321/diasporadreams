/**
 * Publish the "dunki route" COVER story (visas-law) to prod Turso.
 * Ethical feature: the illegal donkey/dunki route as the dark underside of the
 * migration dream. Ceuta (30-31 Jul 2026) is BACKDROP only — explicitly African
 * migrants, NOT Indians, to avoid reader confusion. Every figure attributed to a
 * named mainstream/official source; no fabrication. Sets is_cover=1 + cover_at,
 * clears the previous cover. Idempotent: ON CONFLICT(slug) DO UPDATE.
 */
import { createClient } from "@libsql/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));
const body_md = readFileSync(join(__dir, "drafts-jul2026", "cover-dunki-route.md"), "utf8").trim();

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
  title: "The 'dunki' route: the deadly underside of the migration dream",
  slug: "dunki-donkey-route-illegal-migration-diaspora-2026",
  desk: "visas-law",
  regions: ["north-america"],
  hero_image_url: "/article-img/heroes/dunki-route-border-wall.jpg",
  hero_caption: "The US–Mexico border fence at Tijuana, where crosses memorialise migrants who died attempting to cross — the northern end of the illegal 'dunki' route. Photo: Tomás Castelazo / Wikimedia Commons (CC BY-SA 4.0).",
  excerpt: "It doesn't run through Ceuta. India's version of the migration crisis is the illegal 'dunki' route — a multi-country smuggling network that charges families ₹45–50 lakh, sends young men through the Darién jungle, and too often ends in a deportation flight, or worse.",
  body_md,
};

const authorId = await ensureAuthor();
const now = new Date().toISOString();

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
     is_cover=excluded.is_cover, regions=excluded.regions,
     cover_at=COALESCE(excluded.cover_at, articles.cover_at), updated_at=excluded.updated_at`,
  [
    a.title, a.slug, a.desk, authorId, a.hero_image_url, a.hero_caption, a.excerpt,
    a.body_md, "published", 1, 0, 0, 0, JSON.stringify(a.regions), now, now, now, now,
  ]
);
console.log("COVER ✓", a.slug);
console.log("https://diasporadreams.com/article/" + a.slug);
