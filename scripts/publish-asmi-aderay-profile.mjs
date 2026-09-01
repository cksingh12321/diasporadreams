/**
 * Publish the rewritten Asmi Aderay profile (culture; not cover/brief).
 * Newsroom-voice rewrite of a supplied PR draft; verified facts cited to press,
 * self-descriptions attributed; disputed release date deliberately omitted.
 */
import { createClient } from "@libsql/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));
const body_md = readFileSync(join(__dir, "drafts-aug2026", "asmi-aderay-profile.md"), "utf8").trim();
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
  title: "Asmi Aderay, the Hyderabad-to-LA singer who refuses to pick one genre",
  slug: "asmi-aderay-alt-pop-genre-blending-profile-2026",
  desk: "culture",
  regions: ["north-america"],
  hero_image_url: "/article-img/heroes/asmi-aderay-alt-pop-profile.jpg",
  hero_caption: "Asmi Aderay, the India-born, Los Angeles-based singer-songwriter. Photo: courtesy of the artist.",
  excerpt: "From Hindustani classical training in Hyderabad to a Berklee stage and the clubs of Los Angeles, Asmi Aderay writes alt-pop that slips between pop-rock, soul and R&B — betting that a distinct voice and an honest song will outlast a neatly labelled sound.",
};

const authorId = await ensureAuthor();
const now = new Date().toISOString();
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
     is_brief=excluded.is_brief, regions=excluded.regions, updated_at=excluded.updated_at`,
  [
    a.title, a.slug, a.desk, authorId, a.hero_image_url, a.hero_caption, a.excerpt,
    body_md, "published", 0, 0, 0, 0,
    JSON.stringify(a.regions), null, now, now, now,
  ]
);
console.log("article ✓", a.slug, "[culture · north-america]");
console.log("https://diasporadreams.com/article/" + a.slug);
