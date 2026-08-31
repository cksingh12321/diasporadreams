/**
 * Publish the 31 Aug 2026 update:
 *   COVER — the $103,265 H-1B fee (DHS proposed rule, 25 Aug) — flips is_cover
 *   GUIDE — how the wage-based H-1B lottery works (evergreen explainer)
 * Idempotent (ON CONFLICT slug). body_md from scripts/drafts-aug2026/.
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
  { cover:true, brief:false, file:"cover-h1b-103265-fee.md",
    title:"The $103,265 H-1B fee: what DHS's new rule means for Indians",
    slug:"h1b-103265-dollar-fee-proposed-rule-indians-2026",
    desk:"visas-law", regions:["north-america"],
    hero:"/article-img/heroes/h1b-103265-fee-us-hundred-dollar-bill.jpg",
    hero_caption:"DHS's proposed rule would attach a $103,265 fee to every cap-subject H-1B petition, payable at filing. Photo: Mohammadmahdi Dourani / Wikimedia Commons (CC BY 4.0).",
    excerpt:"DHS has proposed a $103,265 fee on every cap-subject H-1B petition — charged at filing, on top of every other fee, and aimed squarely at new hires. Indians take 71% of H-1B approvals. What the rule says, who is exempt, and why it follows the struck-down $100,000 proclamation." },
  { cover:false, brief:false, file:"guide-h1b-weighted-lottery.md",
    title:"How the new wage-based H-1B lottery works (and who it favours)",
    slug:"h1b-wage-based-weighted-selection-lottery-explained",
    desk:"visas-law", regions:["north-america"],
    hero:"/article-img/heroes/h1b-weighted-lottery-dept-of-labor.jpg",
    hero_caption:"The Frances Perkins Building, headquarters of the US Department of Labor, whose prevailing-wage levels now set the odds in the H-1B lottery. Photo: US Department of Labor / Wikimedia Commons (CC BY 2.0).",
    excerpt:"Winning an H-1B is no longer pure luck. Since February 2026, the cap lottery is weighted by salary — higher-paid registrations are entered up to four times, entry-level ones once. How the wage-based selection works, and why it hits Indian freshers and IT-services firms hardest." },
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
      md(a.file), "published", a.cover?1:0, 0, 0, a.brief?1:0,
      JSON.stringify(a.regions), a.cover?now:null, now, now, now,
    ]
  );
  console.log(`${a.cover?"COVER":"guide"} ✓ ${a.slug}`);
}
console.log("\nDone.");
items.forEach(a => console.log(`  https://diasporadreams.com/article/${a.slug}${a.cover?"  [COVER]":""}`));
