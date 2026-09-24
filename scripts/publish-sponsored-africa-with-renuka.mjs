/**
 * Paid Post (advertorial) for Africa with Renuka — luxury African safari
 * specialist, founder/spokesperson Renuka Natu. is_sponsored=1 fires the
 * "Paid Post — Sponsored by …" banner, lists it in /sponsored, and excludes it
 * from the news sitemap. Every fact is from the client's supplied company +
 * spokesperson profiles and attributed; the quote is verbatim; diaspora framing
 * is in the open/close only (no invented facts). Supplied press photo as hero,
 * credited to the sponsor. sponsor_url left null until the client's official URL
 * is confirmed (set later via UPDATE to make the credit a link).
 */
import { createClient } from "@libsql/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));
const body_md = readFileSync(join(__dir, "drafts-sep2026", "sponsored-africa-with-renuka.md"), "utf8").trim();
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
  title: "In the AI age, an Indian Africa specialist bets on human expertise",
  slug: "africa-with-renuka-luxury-safari-2026",
  desk: "business",
  hero_image_url: "/article-img/heroes/africa-with-renuka-safari.jpg",
  hero_caption: "Renuka Natu (in green) with Maasai community members on one of her African journeys. Photo: Africa with Renuka.",
  excerpt: "Renuka Natu, founder of luxury travel company Africa with Renuka — born in Wai, in the hills below Panchgani — on why, in an age of AI itineraries, true luxury is human expertise and time well spent.",
  sponsor_name: null, // NOT paid — runs as an editorial feature, no Paid Post label
  sponsor_url: null,
};

const authorId = await ensureAuthor();
const now = new Date().toISOString();
await run(
  `INSERT INTO articles
     (title, slug, desk, author_id, hero_image_url, hero_caption, excerpt,
      body_md, status, is_cover, is_in_conversation, is_sponsored, is_brief,
      sponsor_name, sponsor_url, regions, published_at, created_at, updated_at)
   VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
   ON CONFLICT(slug) DO UPDATE SET
     title=excluded.title, desk=excluded.desk, author_id=excluded.author_id,
     hero_image_url=excluded.hero_image_url, hero_caption=excluded.hero_caption,
     excerpt=excluded.excerpt, body_md=excluded.body_md, status=excluded.status,
     is_sponsored=excluded.is_sponsored, sponsor_name=excluded.sponsor_name,
     sponsor_url=excluded.sponsor_url, updated_at=excluded.updated_at`,
  [
    a.title, a.slug, a.desk, authorId, a.hero_image_url, a.hero_caption, a.excerpt,
    body_md, "published", 0, 0, 0, 0,
    a.sponsor_name, a.sponsor_url, null, now, now, now,
  ]
);
console.log("✓ FEATURE (not sponsored)", a.slug, "(" + body_md.split(/\s+/).length + " words)");
console.log("https://diasporadreams.com/article/" + a.slug);
