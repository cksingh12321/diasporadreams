/**
 * Publish the 10 Sep 2026 slate — the H-1B "Plan B" cluster:
 *   COVER    — H-1B alternatives / Plan B (flips is_cover off the $103k fee)
 *   GUIDE    — O-1 vs EB-1A for Indians
 *   GUIDE    — Moving from the US to Canada as an H-1B holder
 * Evergreen guides. body_md from scripts/drafts-aug2026/. Idempotent (ON CONFLICT slug).
 */
import { createClient } from "@libsql/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));
const md = (f) => readFileSync(join(__dir, "drafts-aug2026", f), "utf8").trim();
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

const items = [
  { cover:true, file:"cover-h1b-alternatives-plan-b.md",
    title:"H-1B alternatives in 2026: the real Plan B for Indians",
    slug:"h1b-alternatives-plan-b-indians-2026",
    desk:"visas-law", regions:["north-america"],
    hero:"/article-img/heroes/h1b-alternatives-departures-board.jpg",
    hero_caption:"For Indian professionals priced out of the H-1B lottery, the alternatives are real — and several end somewhere the H-1B may not reach for twenty years. Photo: Kgbo / Wikimedia Commons (CC BY-SA 4.0).",
    excerpt:"Priced out of the H-1B lottery? The real alternatives for Indians in 2026 — the O-1 that needs no lottery, self-petitioned EB-1A/NIW green cards, the L-1 transfer, and the Canada, UK and Australia routes that grant permanent residence in years, not decades." },
  { cover:false, file:"guide-o1-vs-eb1a.md",
    title:"O-1 visa vs EB-1A green card: which should an Indian choose?",
    slug:"o-1-visa-vs-eb-1a-green-card-indians",
    desk:"visas-law", regions:["north-america"],
    hero:"/article-img/heroes/o1-eb1a-us-green-card.jpg",
    hero_caption:"A US permanent-resident card (USCIS specimen). The EB-1A lets high-achievers self-petition for one — but for Indians the green-card queue still bites. Photo: USCIS / public domain.",
    excerpt:"The O-1 is a work visa with no cap or lottery; the EB-1A is a self-petitioned green card. For an Indian escaping the H-1B, the smart play is usually both — the O-1 to work now, the EB-1A to build toward a green card despite the India backlog. How they compare, and how to use them together." },
  { cover:false, file:"guide-us-to-canada-h1b.md",
    title:"Moving from the US to Canada as an H-1B holder: the 2026 routes",
    slug:"us-to-canada-h1b-holders-move-guide-2026",
    desk:"visas-law", regions:["north-america"],
    hero:"/article-img/heroes/us-to-canada-toronto-skyline.jpg",
    hero_caption:"The Toronto skyline at dusk. For H-1B holders weighing a move, Canada offers a path to permanent residence in months, not decades. Photo: Jchmrt / Wikimedia Commons (CC BY-SA 4.0).",
    excerpt:"Moving from the US to Canada as an H-1B holder in 2026: the special 2023 open work permit is closed, but Express Entry lets you apply for permanent residence — often in under a year — using your US experience, no Canadian job needed. The real routes, the process, and the honest trade-offs." },
];

const authorId = await ensureAuthor();
const now = new Date().toISOString();
const flip = await run("UPDATE articles SET is_cover=0, updated_at=? WHERE is_cover=1", [now]);
console.log("demoted previous cover(s):", flip.rowsAffected);

for (const a of items) {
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
       is_cover=excluded.is_cover, is_brief=excluded.is_brief, regions=excluded.regions,
       cover_at=excluded.cover_at, updated_at=excluded.updated_at`,
    [
      a.title, a.slug, a.desk, authorId, a.hero, a.hero_caption, a.excerpt,
      md(a.file), "published", a.cover?1:0, 0, 0, 0,
      JSON.stringify(a.regions), a.cover?now:null, now, now, now,
    ]
  );
  console.log(`${a.cover?"COVER":"guide"} ✓ ${a.slug}`);
}
console.log("\nDone.");
items.forEach(a => console.log(`  https://diasporadreams.com/article/${a.slug}${a.cover?"  [COVER]":""}`));
