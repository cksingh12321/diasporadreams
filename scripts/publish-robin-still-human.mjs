/**
 * In Conversation: Robin Leo Hoffmann — German writer and host of the "Still
 * Human" podcast — on first touching India as a toddler, returning at eighteen,
 * and coming back a decade later to sit with an Aghori monk ("Sadhu Ji") at the
 * Aghor Foundation's ashram in Varanasi. Free editorial interview under the
 * broadened "Indian in essence" lens (a foreigner who carries an Indian
 * tradition out into the world). Built entirely on Robin's own answers to our
 * questions; essays on his Substack used only to fact-check. Nothing invented —
 * the guru/lineage is NOT named because Robin did not name it. Idempotent on slug.
 *
 * HERO/INLINE serve from /article-img (deploy-served). If a deploy is not
 * available, swap the two image URLs for Blob URLs and re-run (idempotent).
 */
import { createClient } from "@libsql/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));
const read = (f) => readFileSync(join(__dir, "drafts-oct2026", f), "utf8").trim();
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
const authorId = await ensureAuthor();
const now = new Date().toISOString();

const a = {
  file: "robin-still-human-aghori-varanasi.md",
  title: "Robin Leo Hoffmann: the German who went looking for an Aghori — and found a way to live",
  slug: "robin-leo-hoffmann-aghori-varanasi",
  desk: "culture",
  hero: "https://kpxsemri9y0p3xxa.public.blob.vercel-storage.com/editorial/robin-still-human-aghori-hero-5BEa1w5z8oipcRo5AF6cbpf8WxPNY8.jpg",
  caption: "Robin Leo Hoffmann, the German writer and host of the Still Human podcast. Photo: Courtesy of Robin Leo Hoffmann / Still Human.",
  excerpt: "He first touched India at two and a half, went back alone at eighteen, and returned a decade later to sit with an Aghori monk in the lanes of Varanasi. Robin Leo Hoffmann of the Still Human podcast on sadhana, seva, samadhi — and the monk who told him a better world is simply ours to build.",
  regions: ["Germany", "India"],
};

try { await run("ALTER TABLE articles ADD COLUMN interviewer TEXT"); }
catch (e) { if (!/duplicate column/i.test(e.message)) throw e; }

await run(
  `INSERT INTO articles
     (title, slug, desk, author_id, hero_image_url, hero_caption, excerpt,
      body_md, status, is_cover, is_in_conversation, is_sponsored, is_brief,
      regions, interviewer, published_at, created_at, updated_at)
   VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
   ON CONFLICT(slug) DO UPDATE SET
     title=excluded.title, desk=excluded.desk, hero_image_url=excluded.hero_image_url,
     hero_caption=excluded.hero_caption, excerpt=excluded.excerpt, body_md=excluded.body_md,
     status=excluded.status, is_in_conversation=excluded.is_in_conversation,
     regions=excluded.regions, interviewer=excluded.interviewer, updated_at=excluded.updated_at`,
  [a.title, a.slug, a.desk, authorId, a.hero, a.caption, a.excerpt, read(a.file),
   "published", 0, 1, 0, 0, JSON.stringify(a.regions), "Chandan Kumar Singh", now, now, now]
);
console.log("✓ published " + a.slug + " (" + read(a.file).split(/\s+/).length + "w)");
console.log("https://diasporadreams.com/article/" + a.slug);
