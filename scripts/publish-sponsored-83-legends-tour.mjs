/**
 * Publish the Mariners' Cricket Club Singapore "'83 Legends Tour" SPONSORED
 * (Paid Post) article to prod Turso. is_sponsored=1,
 * sponsor_name="Mariners' Cricket Club Singapore". Content faithful to the
 * supplied press release — every claim attributed to the club; nothing invented;
 * the quote is verbatim. Hero = the club's own event photo (credited to MCC);
 * the 1983 team montage runs as an inline figure (supplied press material).
 * sponsor_url left null (no URL in the release) — set later to make it a link.
 * desk=business, regions=["asia-pacific"]. Idempotent: ON CONFLICT(slug) DO UPDATE.
 */
import { createClient } from "@libsql/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));
const body_md = readFileSync(join(__dir, "drafts-aug2026", "sponsored-83-legends-tour.md"), "utf8").trim();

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
  title: "Kapil Dev, Gavaskar and Amarnath reunite in Singapore for the '83 Legends Tour",
  slug: "83-legends-tour-singapore-mariners-cricket-club",
  desk: "business",
  regions: ["asia-pacific"],
  hero_image_url: "/article-img/heroes/mariners-83-legends-tour-singapore.jpg",
  hero_caption: "Members and guests of the Mariners' Cricket Club at its Singapore ground; the club hosts the '83 Legends Tour from 7–9 August 2026. Photo: Mariners' Cricket Club Singapore.",
  excerpt: "Mariners' Cricket Club Singapore will host the '83 Legends Tour from 7–9 August 2026, reuniting Kapil Dev, Sunil Gavaskar and Mohinder Amarnath in what the club calls the first reunion of India's 1983 World Cup-winning squad in South-East Asia.",
  sponsor_name: "Mariners' Cricket Club Singapore",
  sponsor_url: null,
  body_md,
};

const authorId = await ensureAuthor();
const now = new Date().toISOString();
await run(
  `INSERT INTO articles
     (title, slug, desk, author_id, hero_image_url, hero_caption, excerpt,
      body_md, status, is_cover, is_in_conversation, is_sponsored, sponsor_name, sponsor_url,
      is_brief, regions, published_at, created_at, updated_at)
   VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
   ON CONFLICT(slug) DO UPDATE SET
     title=excluded.title, desk=excluded.desk, author_id=excluded.author_id,
     hero_image_url=excluded.hero_image_url, hero_caption=excluded.hero_caption,
     excerpt=excluded.excerpt, body_md=excluded.body_md, status=excluded.status,
     is_sponsored=excluded.is_sponsored, sponsor_name=excluded.sponsor_name,
     sponsor_url=excluded.sponsor_url, regions=excluded.regions, updated_at=excluded.updated_at`,
  [
    a.title, a.slug, a.desk, authorId, a.hero_image_url, a.hero_caption, a.excerpt,
    a.body_md, "published", 0, 0, 1, a.sponsor_name, a.sponsor_url, 0,
    JSON.stringify(a.regions), now, now, now,
  ]
);
console.log("SPONSORED ✓", a.slug);
console.log("https://diasporadreams.com/article/" + a.slug);
