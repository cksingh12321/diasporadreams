/**
 * Weekly update: new COVER (India's diaspora embrace — analysis, pegged to
 * Goyal's "watching your back" Chicago speech on Gandhi Jayanti 2026) + two
 * briefs (October visa bulletin green-card reopening; GOPIO's memo to Jaishankar).
 * Cover-flip off the $127bn FCNR cover. Every fact sourced (IANS/Hans India,
 * State Dept Oct bulletin via IIUSA/Ogletree/Murthy, GOPIO) — no competitor
 * citations. Idempotent on slug.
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
const authorId = await ensureAuthor();
const now = new Date().toISOString();

async function upsert(a) {
  await run(
    `INSERT INTO articles
       (title, slug, desk, author_id, hero_image_url, hero_caption, excerpt,
        body_md, status, is_cover, is_in_conversation, is_sponsored, is_brief,
        regions, cover_at, published_at, created_at, updated_at)
     VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
     ON CONFLICT(slug) DO UPDATE SET
       title=excluded.title, desk=excluded.desk, hero_image_url=excluded.hero_image_url,
       hero_caption=excluded.hero_caption, excerpt=excluded.excerpt, body_md=excluded.body_md,
       status=excluded.status, is_cover=excluded.is_cover, is_brief=excluded.is_brief,
       cover_at=excluded.cover_at, updated_at=excluded.updated_at`,
    [a.title, a.slug, a.desk, authorId, a.hero, a.caption, a.excerpt, read(a.file),
     "published", a.is_cover ? 1 : 0, 0, 0, a.is_brief ? 1 : 0,
     a.regions ? JSON.stringify(a.regions) : null, a.is_cover ? now : null, now, now, now]
  );
  console.log((a.is_cover ? "✓ COVER " : a.is_brief ? "✓ brief " : "✓ ") + a.slug + " (" + read(a.file).split(/\s+/).length + "w)");
}

// flip the current cover off
const flip = await run("UPDATE articles SET is_cover=0, updated_at=? WHERE is_cover=1", [now]);
console.log("demoted previous cover(s):", flip.rowsAffected);

await upsert({
  file: "cover-diaspora-embrace.md",
  title: "'We're watching your back': India's new diaspora embrace",
  slug: "india-diaspora-embrace-goyal-living-bridge-2026",
  desk: "politics",
  is_cover: true,
  hero: "/article-img/heroes/india-diaspora-embrace-goyal.jpg",
  caption: "Union Commerce Minister Piyush Goyal. On Gandhi Jayanti 2026 he told Indian-Americans in Chicago, 'we back home are watching your back.' Photo: Ministry of Commerce and Industry (India) / GODL-India.",
  excerpt: "In 2026 India is courting its diaspora as never before — financially and politically. The week a minister told US Indians 'we're watching your back,' the diaspora had just handed home a record $127 billion. Inside New Delhi's strategic embrace of its 35 million global Indians — and what the diaspora should ask in return.",
});

await upsert({
  file: "brief-green-cards-reopen.md",
  title: "Green cards reopen for Indians: the October 2026 visa bulletin",
  slug: "october-2026-visa-bulletin-eb2-eb5-india-reopen",
  desk: "visas-law",
  is_brief: true,
  hero: "/article-img/heroes/green-card-reopen-october-2026.jpg",
  caption: "A United States permanent-resident ('green') card — this historic example John Lennon's. The October 2026 bulletin reopens EB-2 and EB-5 numbers for Indian applicants. Photo: Public domain / Wikimedia Commons.",
  excerpt: "The green-card wall is down: the October 2026 visa bulletin reopens EB-2 and EB-5 for Indian applicants. EB-2 India returns to 1 November 2013; EB-5 jumps 19 months to 1 December 2023. The FY2027 reset, and what it means for your priority date.",
});

await upsert({
  file: "brief-gopio-jaishankar.md",
  title: "The diaspora's wish list: GOPIO takes its asks to Jaishankar",
  slug: "gopio-memorandum-jaishankar-diaspora-asks-2026",
  desk: "politics",
  is_brief: true,
  hero: "/article-img/heroes/gopio-jaishankar.jpg",
  caption: "External Affairs Minister S. Jaishankar. The diaspora body GOPIO handed him a memorandum of its grievances during his US visit this month. Photo: IAEA Imagebank / Wikimedia Commons (CC BY 2.0).",
  excerpt: "If India has spent 2026 asking its diaspora for money and loyalty, the diaspora has a list of its own. GOPIO handed External Affairs Minister S. Jaishankar a memorandum of grievances — consular services, philanthropy rules, banking headaches — during his US visit this month.",
});

console.log("https://diasporadreams.com/article/india-diaspora-embrace-goyal-living-bridge-2026");
