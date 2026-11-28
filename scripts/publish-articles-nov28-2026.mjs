/**
 * Publish two diaspora articles for 28 Nov 2026 (standard features, not covers):
 *  1. Navdeep Bains — first racialised leader of the Ontario Liberals (politics)
 *     — hero: Bains at Collision (Vaughn Ridley / Collision via Sportsfile, CC BY 2.0).
 *  2. H-1B "deference rule" — removal of deference to prior USCIS determinations (visas-law)
 *     — hero: US passport visa page (Tony Webster, CC BY 2.0).
 * Facts verified against official (DHS/USCIS Federal Register docket, courts) + mainstream press.
 * No fabrication. Newsroom byline. (PBD 2027 draft held back — id 310 already covers that event.)
 * Run: node scripts/publish-articles-nov28-2026.mjs
 */
import { createClient } from "@libsql/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));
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
    file: "navdeep-bains.md",
    title: "He rebuilt one party from the back room. Now Navdeep Bains wants to lead another from the front.",
    slug: "navdeep-bains-ontario-liberal-leader",
    desk: "politics",
    regions: ["north-america"],
    hero_image_url: "/article-img/heroes/navdeep-bains-ontario-liberal-leader.jpg",
    hero_caption: "Navdeep Bains, now leader of the Ontario Liberal Party, pictured at the Collision tech conference. Photo: Vaughn Ridley / Collision via Sportsfile (CC BY 2.0), cropped.",
    excerpt: "A former federal cabinet minister with Punjabi roots has just become the first racialised leader of the Ontario Liberals — and he does it without a seat in the legislature he hopes to run.",
  },
  {
    file: "h1b-deference-rule.md",
    title: "The $100,000 fee grabbed the headlines. A one-sentence rule change may hurt Indians more.",
    slug: "h1b-deference-rule-fee-what-it-means-for-indians",
    desk: "visas-law",
    regions: ["north-america"],
    hero_image_url: "/article-img/heroes/h1b-deference-rule-fee-what-it-means-for-indians.jpg",
    hero_caption: "The visa page of a US passport. Photo: Tony Webster (CC BY 2.0), cropped.",
    excerpt: "A quiet proposal to stop US officers deferring to a worker's previous approval could turn routine H-1B renewals into fresh fights — and Indians, who hold roughly seven in ten of these visas, stand to feel it first.",
  },
];

const authorId = await ensureAuthor();
const now = new Date().toISOString();

for (const a of articles) {
  const body_md = readFileSync(join(__dir, "drafts-nov2026", a.file), "utf8").trim();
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
      body_md, "published", 0, 0, 0, 0,
      a.regions ? JSON.stringify(a.regions) : null, now, now, now,
    ]
  );
  console.log("✓", a.slug, "(" + body_md.split(/\s+/).length + " words) · desk=" + a.desk);
  console.log("  https://diasporadreams.com/article/" + a.slug);
}
console.log("\nBoth published to Turso. Now commit+push heroes so the deploy serves them.");
