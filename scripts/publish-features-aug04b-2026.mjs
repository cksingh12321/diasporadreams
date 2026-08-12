/**
 * Publish 2 Aug 2026 features to prod Turso (the FCNR cover stays the cover — this
 * script does NOT touch is_cover):
 *   - FEATURE: Onam, explained for a diaspora child (young-diasporas)
 *   - FEATURE: The $100,000 H-1B fee, one year on (visas-law)
 *
 * body_md read from scripts/drafts-aug2026/*.md. Idempotent: ON CONFLICT(slug) DO UPDATE.
 * Heroes are committed CC/PD files under public/article-img/heroes/.
 */
import { createClient } from "@libsql/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));
const draft = (f) => readFileSync(join(__dir, "drafts-aug2026", f), "utf8").trim();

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

const now = new Date().toISOString();

const articles = [
  {
    title: "Onam, explained for a child who has never seen Kerala",
    slug: "onam-explained-diaspora-children",
    desk: "young-diasporas",
    regions: ["gulf", "north-america", "uk-europe"],
    is_brief: 0,
    hero_image_url: "/article-img/heroes/onam-pookkalam-diaspora.jpg",
    hero_caption: "Families lay pookkalams — carpets of flower petals — to welcome King Mahabali home during Onam, Kerala's harvest festival. Photo: Sidheeq / Wikimedia Commons (CC BY-SA 4.0).",
    excerpt: "Kerala's great harvest festival falls on 26 August this year — the day a good king comes home. What Onam means, when its ten days run in 2026, and how to give it to a child growing up far from Kerala.",
    body_md: draft("feature-onam-diaspora.md"),
  },
  {
    title: "The $100,000 H-1B fee, one year on: where it stands for Indians",
    slug: "h1b-100000-dollar-fee-one-year-on-indians-2026",
    desk: "visas-law",
    regions: ["north-america"],
    is_brief: 0,
    hero_image_url: "/article-img/heroes/h1b-100k-fee-us-capitol.jpg",
    hero_caption: "The US Capitol. A $100,000 fee on new H-1B petitions — a visa that is more than 70% Indian — remains in force a year on, and in the courts. Photo: Architect of the Capitol (public domain).",
    excerpt: "A year after Washington attached a one-time $100,000 fee to new H-1B petitions — a visa that is more than 70% Indian — the charge is still in force and still in court. What it does, who it spares, and where the fight stands.",
    body_md: draft("feature-h1b-100k-fee.md"),
  },
];

const authorId = await ensureAuthor();
console.log("Author id:", authorId);

for (const a of articles) {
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
      a.body_md, "published", 0, 0, 0, a.is_brief,
      a.regions ? JSON.stringify(a.regions) : null, null, now, now, now,
    ]
  );
  console.log(`feature ✓ ${a.slug}  [${a.desk}]`);
}
console.log("\nDone. Cover unchanged (FCNR).");
