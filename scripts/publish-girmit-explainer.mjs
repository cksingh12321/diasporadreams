/**
 * Publish the girmitiya HUB reference: "What was the girmit? The indenture
 * system that built a diaspora." NOT a cover. Heritage desk. Facts sourced to
 * the standard histories (Wikipedia 'Indian indenture system', Leeds 'Striking
 * Women', Hugh Tinker 'A New System of Slavery'). Also wires two inbound links
 * to it (from the Mauritius series-opener and Navi Pillay) so it isn't orphaned.
 */
import { createClient } from "@libsql/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));
const read = (f) => readFileSync(join(__dir, "drafts-oct2026", f), "utf8").trim();
const db = createClient({ url: process.env.TURSO_DATABASE_URL, authToken: process.env.TURSO_AUTH_TOKEN });
async function run(sql, args) {
  for (let i = 0; i < 6; i++) { try { return await db.execute({ sql, args }); } catch (e) { if (i === 5) throw e; await new Promise(r => setTimeout(r, 3000)); } }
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

const SLUG = "what-was-the-girmit-indenture-system-explained";
const a = {
  file: "what-was-the-girmit-indenture-system.md",
  title: "What was the girmit? The indenture system that built a diaspora",
  slug: SLUG,
  desk: "heritage",
  hero: "/article-img/heroes/girmit-indenture-labourers-arrival.jpg",
  caption: "Newly arrived Indian indentured labourers in Trinidad, in a photograph from the indenture era. Between 1834 and 1917, more than 1.3 million Indians were carried across the empire under the 'girmit'. Photo: Unknown / Wikimedia Commons (public domain).",
  excerpt: "The 'girmit' was the agreement — a five-year labour contract that carried more than 1.3 million Indians across the British Empire between 1834 and 1917. How the indenture system worked, from the recruiter's lie to the cane field, and the diaspora it built.",
  regions: ["africa", "asia-pacific", "caribbean-south-america"],
};

await run(
  `INSERT INTO articles
     (title, slug, desk, author_id, hero_image_url, hero_caption, excerpt,
      body_md, status, is_cover, is_in_conversation, is_sponsored, is_brief,
      regions, published_at, created_at, updated_at)
   VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
   ON CONFLICT(slug) DO UPDATE SET
     title=excluded.title, desk=excluded.desk, hero_image_url=excluded.hero_image_url,
     hero_caption=excluded.hero_caption, excerpt=excluded.excerpt, body_md=excluded.body_md,
     status=excluded.status, regions=excluded.regions, updated_at=excluded.updated_at`,
  [a.title, a.slug, a.desk, authorId, a.hero, a.caption, a.excerpt, read(a.file),
   "published", 0, 0, 0, 0, JSON.stringify(a.regions), now, now, now]
);
console.log("✓ " + a.slug + " (" + read(a.file).split(/\s+/).length + "w)");

// inbound links so the hub isn't orphaned
const links = [
  ["girmit-mauritius-indo-mauritian-story",
   "*New to the story? Start with [what the girmit actually was](/article/" + SLUG + ") — the indenture system that carried a million Indians across the empire.*"],
  ["navi-pillay-girmitiya-nobel-peace-prize-2026",
   "*Her grandparents came under the girmit — [the indenture system explained](/article/" + SLUG + ").*"],
];
for (const [linker, line] of links) {
  const r = await run("SELECT body_md FROM articles WHERE slug=? AND status='published'", [linker]);
  if (!r.rows.length) { console.log("  skip (missing):", linker); continue; }
  let body = r.rows[0].body_md;
  if (body.includes("/article/" + SLUG)) { console.log("  already links:", linker); continue; }
  const m = body.match(/\n\n\*Sources?:[\s\S]*$/);
  body = m ? body.slice(0, m.index) + "\n\n" + line + body.slice(m.index) : body.trimEnd() + "\n\n" + line + "\n";
  await run("UPDATE articles SET body_md=?, updated_at=? WHERE slug=?", [body, now, linker]);
  console.log("  inbound link added from:", linker);
}
console.log("https://diasporadreams.com/article/" + SLUG);
