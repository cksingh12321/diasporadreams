/**
 * Publish the 4 Aug 2026 slate to prod Turso:
 *   - COVER: FCNR / RBI diaspora-deposit window (business)
 *   - BRIEF: September US visa bulletin & FY2027 reset (visas-law)
 *   - BRIEF: UAE Golden Visa widened for Indians (business/gulf)
 *   - BRIEF: Indian students in US fell 6.9% + four-year rule (education)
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
    title: "FCNR deposits: the RBI window NRIs are racing to beat before 30 September",
    slug: "rbi-fcnr-diaspora-deposit-window-september-2026",
    desk: "business",
    regions: ["gulf", "north-america", "uk-europe"],
    is_cover: 1, is_brief: 0,
    hero_image_url: "/article-img/heroes/rbi-fcnr-diaspora-deposits.jpg",
    hero_caption: "A ₹500 note issued by the Reserve Bank of India. NRIs have moved tens of billions of dollars into Indian foreign-currency deposits since June, drawn by rates of up to 7%. Photo: Teacher1943 / Wikimedia Commons (CC BY-SA 4.0).",
    excerpt: "India's Reserve Bank has drawn about $40 billion from non-resident Indians since June through a concessional FCNR(B) deposit window paying up to 7% — but the offer closes on 30 September. What it is, why it works, and the catch.",
    body_md: draft("cover-rbi-fcnr-deposits.md"),
  },
  {
    title: "September 2026 US visa bulletin: what Indians should expect from the FY2027 reset",
    slug: "us-september-2026-visa-bulletin-fy2027-reset-india",
    desk: "visas-law",
    regions: ["north-america"],
    is_cover: 0, is_brief: 1,
    hero_image_url: "/article-img/heroes/us-state-dept-visa-bulletin.jpg",
    hero_caption: "The US Department of State in Washington, which publishes the monthly visa bulletin governing employment-based green cards. Photo: U.S. Department of State (public domain).",
    excerpt: "September closes a brutal US fiscal year for Indian green-card applicants — EB-2 and EB-5 India have been Unavailable since July. The October bulletin brings the FY2027 reset, when the categories are expected to reopen.",
    body_md: draft("brief-sept-visa-bulletin.md"),
  },
  {
    title: "UAE widens its Golden Visa: more Indians now qualify for long-term residency",
    slug: "uae-golden-visa-expansion-indians-2026",
    desk: "business",
    regions: ["gulf"],
    is_cover: 0, is_brief: 1,
    hero_image_url: "/article-img/heroes/uae-golden-visa-dubai.jpg",
    hero_caption: "Dubai Marina. Indians are the UAE's largest expatriate community, and the emirates have widened long-term residency to more professions. Photo: CT Cooper / Wikimedia Commons (public domain).",
    excerpt: "The UAE — home to the world's largest overseas Indian population after the US — has widened its 5- and 10-year Golden Visa to more professions in 2026, giving Indian workers a decade-long residency they hold in their own right.",
    body_md: draft("brief-uae-golden-visa.md"),
  },
  {
    title: "Indian students in the US fell 6.9% — and the four-year rule lands on 15 September",
    slug: "indian-students-us-decline-2026-four-year-rule",
    desk: "education",
    regions: ["north-america"],
    is_cover: 0, is_brief: 1,
    hero_image_url: "/article-img/heroes/indian-students-us-campus.jpg",
    hero_caption: "Students on a US university campus. The number of Indian students in the United States fell to 352,644 in early 2026, down 6.9% year on year. Photo: Tulane Public Relations / Wikimedia Commons (CC BY 2.0).",
    excerpt: "The number of Indian students in the United States dropped to 352,644 in early 2026, down 6.9% year on year as visa screening tightened — and a rule capping most student stays at four years takes effect on 15 September.",
    body_md: draft("brief-us-student-numbers.md"),
  },
];

const authorId = await ensureAuthor();
console.log("Author id:", authorId);

const cleared = await run("UPDATE articles SET is_cover=0 WHERE is_cover=1 RETURNING slug", []);
console.log("Cleared previous cover(s):", cleared.rows.map(r => r.slug));

for (const a of articles) {
  const coverAt = a.is_cover ? now : null;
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
       cover_at=COALESCE(excluded.cover_at, articles.cover_at), updated_at=excluded.updated_at`,
    [
      a.title, a.slug, a.desk, authorId, a.hero_image_url, a.hero_caption, a.excerpt,
      a.body_md, "published", a.is_cover, 0, 0, a.is_brief,
      a.regions ? JSON.stringify(a.regions) : null, coverAt, now, now, now,
    ]
  );
  console.log(`${a.is_cover ? "COVER " : "brief "}✓ ${a.slug}`);
}
console.log("\nDone. https://diasporadreams.com/");
