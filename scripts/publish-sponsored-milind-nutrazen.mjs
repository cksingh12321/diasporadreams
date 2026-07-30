/**
 * Publish the Nutrazen × Milind Soman SPONSORED (Paid Post) article to prod Turso.
 * is_sponsored=1, sponsor_name="Nutrazen". Content is faithful to the supplied
 * press release — every health claim attributed to the company; nothing invented.
 * Hero is the supplied press photo (credited to Nutrazen). desk=business.
 * sponsor_url left null (no URL in the release) — set it later to make it a link.
 * Idempotent: ON CONFLICT(slug) DO UPDATE.
 */
import { createClient } from "@libsql/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));
const body_md = readFileSync(join(__dir, "drafts-jul2026", "sponsored-milind-nutrazen.md"), "utf8").trim();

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
  title: "Milind Soman becomes brand ambassador for Nutrazen's science-led, plant-based nutrition",
  slug: "milind-soman-nutrazen-brand-ambassador-2026",
  desk: "business",
  hero_image_url: "/article-img/heroes/milind-soman-nutrazen.jpg",
  hero_caption: "Milind Soman (left), Nutrazen's newly appointed brand ambassador, with the company's founders Dr. Abhinav Sharma and Dr. Bhavna Sharma. Photo: Nutrazen.",
  excerpt: "Fitness icon, supermodel and endurance athlete Milind Soman has become brand ambassador for Nutrazen, a plant-based, science-led nutraceutical company, in a partnership built around preventive health and healthy ageing.",
  sponsor_name: "Nutrazen",
  sponsor_url: null,
  body_md,
};

const authorId = await ensureAuthor();
const now = new Date().toISOString();
await run(
  `INSERT INTO articles
     (title, slug, desk, author_id, hero_image_url, hero_caption, excerpt,
      body_md, status, is_cover, is_in_conversation, is_sponsored, sponsor_name, sponsor_url,
      is_brief, published_at, created_at, updated_at)
   VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
   ON CONFLICT(slug) DO UPDATE SET
     title=excluded.title, desk=excluded.desk, author_id=excluded.author_id,
     hero_image_url=excluded.hero_image_url, hero_caption=excluded.hero_caption,
     excerpt=excluded.excerpt, body_md=excluded.body_md, status=excluded.status,
     is_sponsored=excluded.is_sponsored, sponsor_name=excluded.sponsor_name,
     sponsor_url=excluded.sponsor_url, updated_at=excluded.updated_at`,
  [
    a.title, a.slug, a.desk, authorId, a.hero_image_url, a.hero_caption, a.excerpt,
    a.body_md, "published", 0, 0, 1, a.sponsor_name, a.sponsor_url, 0, now, now, now,
  ]
);
console.log("SPONSORED ✓", a.slug);
console.log("https://diasporadreams.com/article/" + a.slug);
