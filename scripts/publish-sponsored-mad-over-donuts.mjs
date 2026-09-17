/**
 * Publish the Mad Over Donuts "Bold New Savoury Pops" SPONSORED (Paid Post)
 * article. is_sponsored=1, sponsor_name="Mad Over Donuts". Content faithful to
 * the supplied press release — flavour/quality claims attributed to the company;
 * nothing invented (India-only availability stated honestly, no NRI/ships-abroad
 * claim); the CEO quote is verbatim. Hero = the brand's own product press shot
 * (credited to Mad Over Donuts). sponsor_url left null (no URL in the release) —
 * set later to make the credit a link. desk=business. Idempotent: ON CONFLICT.
 */
import { createClient } from "@libsql/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));
const body_md = readFileSync(join(__dir, "drafts-aug2026", "sponsored-mad-over-donuts-pops.md"), "utf8").trim();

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
  title: "A taste of home turns savoury: Mad Over Donuts launches its Bold New Pops",
  slug: "mad-over-donuts-savoury-pops-launch-2026",
  desk: "business",
  regions: null,
  hero_image_url: "/article-img/heroes/mad-over-donuts-savoury-pops.jpg",
  hero_caption: "Mad Over Donuts' new savoury Pops, in five seasonings. Photo: Mad Over Donuts.",
  excerpt: "Paid Post: Mad Over Donuts — the mall-food-court favourite back home — has added a savoury side. Five boldly-named seasoned 'Pops', from Sour Cream & Onion to Ghost Chilli, are now in stores and on delivery apps across Mumbai, Pune, Bangalore and Delhi at ₹79 a box.",
  sponsor_name: "Mad Over Donuts",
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
    a.regions ? JSON.stringify(a.regions) : null, now, now, now,
  ]
);
console.log("SPONSORED ✓", a.slug);
console.log("https://diasporadreams.com/article/" + a.slug);
