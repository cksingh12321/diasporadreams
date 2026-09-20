/**
 * Publish two genuinely-new visas-law pieces for 2026-09-20:
 *  1. EB-5 grandfathering deadline (30 Sep 2026) for Indian H-1B holders
 *  2. Trump's H-1B layoff-scrutiny executive order (signed 18 Sep 2026)
 * The e-OCI guide was deliberately NOT published — the site already has ~5
 * e-OCI articles, so a sixth would cannibalise our own rankings.
 * Every fact sourced (RIA/USCIS/State Dept Visa Bulletin; White House fact
 * sheet + Business Standard). Non-cover, non-brief. Idempotent on slug.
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

const articles = [
  {
    title: "The EB-5 September 30 deadline: what it means for Indian H-1B holders",
    slug: "eb5-grandfathering-deadline-september-30-2026-indians",
    desk: "visas-law",
    regions: ["north-america"],
    hero_image_url: "/article-img/heroes/eb5-deadline-wall-street.jpg",
    hero_caption: "Wall Street, New York. The EB-5 route trades a seven-figure investment for a US green card — and a statutory deadline falls on 30 September. Photo: Ajay Suresh / Wikimedia Commons (CC BY 4.0).",
    excerpt: "File an EB-5 petition on or before 30 September 2026 and you lock in the Reform and Integrity Act's grandfathering protection. It matters most for Indians — the reserved EB-5 set-asides are current while the main queue is backlogged. What the deadline changes.",
    body: read("eb5-deadline.md"),
  },
  {
    title: "Trump's H-1B layoff-scrutiny order: what it means for Indians",
    slug: "h1b-layoff-scrutiny-executive-order-2026-indians",
    desk: "visas-law",
    regions: ["north-america"],
    hero_image_url: "/article-img/heroes/h1b-layoff-order-oval-office.jpg",
    hero_caption: "The Oval Office. President Trump signed the H-1B layoff-scrutiny executive order on 18 September 2026. Photo: White House / Wikimedia Commons (public domain).",
    excerpt: "On 18 September 2026 President Trump signed an order making an employer's recent layoffs of US workers a factor in H-1B approvals. For the Indian majority of H-1B holders, here's what it actually says — and how it fits the year's $100k fee and wage-weighted lottery.",
    body: read("h1b-layoff-order.md"),
  },
];

const authorId = await ensureAuthor();
const now = new Date().toISOString();

for (const a of articles) {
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
      a.body, "published", 0, 0, 0, 0,
      JSON.stringify(a.regions), now, now, now,
    ]
  );
  console.log("✓", a.slug, "(" + a.body.split(/\s+/).length + " words)");
  console.log("  https://diasporadreams.com/article/" + a.slug);
}
console.log("Done. e-OCI draft held back (already covered 5×).");
