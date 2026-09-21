/**
 * Publish the balanced Greece Golden Visa explainer for NRIs. Origin: a
 * submitted advertorial by Maria Lots, fully rewritten by the newsroom into
 * independent, fact-checked editorial — promotion + contact details stripped,
 * every figure re-verified (Bank of Greece; FinMin Pierrakakis tax measure;
 * 2024–25 threshold reforms). Maria credited in the standfirst ("research
 * contributed by"), NOT bylined; no handle/contact anywhere. Newsroom byline.
 */
import { createClient } from "@libsql/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));
const body_md = readFileSync(join(__dir, "drafts-sep2026", "greece-golden-visa-nri.md"), "utf8").trim();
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
  title: "Greece's €250,000 Golden Visa: what it really costs an Indian family",
  slug: "greece-golden-visa-250k-indian-families-2026",
  desk: "visas-law",
  regions: ["uk-europe"],
  hero_image_url: "/article-img/heroes/greece-golden-visa-symi.jpg",
  hero_caption: "Houses on the Greek island of Symi. Greece's Golden Visa still ties residence to owning property — but the real cost runs well past the headline €250,000. Photo: Jebulon / Wikimedia Commons (CC0).",
  excerpt: "Greece's Golden Visa still runs on property you own — but the advertised €250,000 is a narrow special route (the real floor is €400k–€800k), and a 15% tax on non-EU buyers lands in 2027. What an Indian family should weigh before buying a European Plan B.",
};

const authorId = await ensureAuthor();
const now = new Date().toISOString();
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
    JSON.stringify(a.regions), now, now, now,
  ]
);
console.log("✓", a.slug, "(" + body_md.split(/\s+/).length + " words)");
console.log("https://diasporadreams.com/article/" + a.slug);
