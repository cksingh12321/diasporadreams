/**
 * Publish the 25 Jul 2026 slate to prod Turso:
 *   - COVER: Kanishka Narayan — UK's first AI Minister (politics)
 *   - FEATURE: EB-2 India unavailable / July visa wall (visas-law)
 *   - FEATURE: US four-year student-visa rule (education)
 *   - BRIEF:  OCI RC/RP removed for in-India applicants (visas-law)
 *   - BRIEF:  Carnegie 2026 Great Immigrants — 4 Indian-born (heritage)
 *
 * body_md read from scripts/drafts-jul2026/*.md. Idempotent: ON CONFLICT(slug) DO UPDATE.
 * Heroes are committed CC/CC0/PD files under public/article-img/heroes/.
 */
import { createClient } from "@libsql/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));
const draft = (f) => readFileSync(join(__dir, "drafts-jul2026", f), "utf8").trim();

const db = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});
async function run(sql, args) {
  for (let i = 0; i < 5; i++) {
    try { return await db.execute({ sql, args }); }
    catch (e) { if (i === 4) throw e; await new Promise(r => setTimeout(r, 2500)); }
  }
}
async function ensureAuthor() {
  const ex = await run("SELECT id FROM authors WHERE slug=?", ["diasporadreams-newsroom"]);
  if (ex.rows.length) return Number(ex.rows[0].id);
  const r = await run(
    "INSERT INTO authors (name, slug, bio) VALUES (?,?,?) RETURNING id",
    ["Diaspora Dreams Newsroom", "diasporadreams-newsroom", "The editorial collective at Diaspora Dreams."]
  );
  return Number(r.rows[0].id);
}

const now = new Date().toISOString();

const articles = [
  {
    title: "Kanishka Narayan: from Muzaffarpur to Britain's first Minister for AI",
    slug: "kanishka-narayan-uk-first-ai-minister-bihar",
    desk: "politics",
    regions: ["uk-europe"],
    is_cover: 1, is_brief: 0,
    hero_image_url: "/article-img/heroes/kanishka-narayan-ai-minister.jpg",
    hero_caption: "Kanishka Narayan, appointed the United Kingdom's first Minister for Artificial Intelligence on 20 July 2026. Photo: Department for Science, Innovation and Technology / Wikimedia Commons (CC BY 4.0).",
    excerpt: "Born in Muzaffarpur and raised in Cardiff from the age of 12, Kanishka Narayan was sworn into the British Cabinet on 20 July 2026 as the country's first Minister for Artificial Intelligence — a role created for him by new Prime Minister Andy Burnham.",
    body_md: draft("cover-kanishka.md"),
  },
  {
    title: "EB-2 India goes unavailable: the July 2026 US green-card wall, explained",
    slug: "eb2-india-unavailable-july-2026-green-card-wall",
    desk: "visas-law",
    regions: ["north-america"],
    is_cover: 0, is_brief: 0,
    hero_image_url: "/article-img/heroes/us-visa-wall-statue-liberty.jpg",
    hero_caption: "The Statue of Liberty, New York. For Indian employment-based applicants, three green-card categories are now shut or moving backwards. Photo: AskALotl / Wikimedia Commons (CC0).",
    excerpt: "For the rest of the 2026 US fiscal year, no Indian applicant can be issued an EB-2 employment green card — the category went Unavailable in the July visa bulletin, EB-1 India retrogressed, and a new signature rule now lets USCIS deny filings after accepting them. What changed, and what to do.",
    body_md: draft("feature1-visa-wall.md"),
  },
  {
    title: "America's new four-year rule: what the student-visa cap means for Indians",
    slug: "us-four-year-student-visa-rule-2026-indian-students",
    desk: "education",
    regions: ["north-america"],
    is_cover: 0, is_brief: 0,
    hero_image_url: "/article-img/heroes/us-student-visa-four-year-rule.jpg",
    hero_caption: "A university convocation. A new US rule caps most student visas at four years, including for those already enrolled. Photo: Tibor Kovacs / Wikimedia Commons (CC BY 2.0).",
    excerpt: "On 17 July 2026 the US finalised a rule replacing 'duration of status' with a fixed admission period capped at four years for international students — and it applies to those already enrolled. With Indians now the largest group of foreign students in America, diaspora bodies are pressing Washington to halt it.",
    body_md: draft("feature2-four-year-rule.md"),
  },
  {
    title: "Applying for an OCI card inside India just got simpler — no more RC or RP",
    slug: "oci-application-india-rc-rp-removed-july-2026",
    desk: "visas-law",
    regions: null,
    is_cover: 0, is_brief: 1,
    hero_image_url: "/article-img/heroes/oci-application-india-mumbai-airport.jpg",
    hero_caption: "Chhatrapati Shivaji Maharaj International Airport, Mumbai. From 17 July 2026, OCI applicants filing within India no longer need an RC or RP. Photo: Innocentbunny / Wikimedia Commons (CC BY-SA 3.0).",
    excerpt: "From 17 July 2026, foreign nationals applying for an OCI card from within India no longer need a Registration Certificate or Residential Permit — a valid long-term visa with at least three months left now suffices, the Bureau of Immigration says.",
    body_md: draft("brief3-oci-rc-rp.md"),
  },
  {
    title: "Four Indian-born Americans named to Carnegie's 2026 Great Immigrants list",
    slug: "carnegie-great-immigrants-2026-indian-americans",
    desk: "heritage",
    regions: ["north-america"],
    is_cover: 0, is_brief: 1,
    hero_image_url: "/article-img/heroes/great-immigrants-naturalization-2026.jpg",
    hero_caption: "A US naturalisation ceremony. Four Indian-born citizens feature in Carnegie's 2026 Great Immigrants list. Photo: Staff Sgt. Ian M. Terry / U.S. Department of Defense (public domain).",
    excerpt: "Nikesh Arora, Mahzarin Banaji, Sanjiv Chopra and Reshma Kewalramani are among 25 naturalised citizens honoured by the Carnegie Corporation of New York in its 2026 Great Immigrants list, released as the United States marks its 250th year.",
    body_md: draft("brief5-great-immigrants.md"),
  },
];

const authorId = await ensureAuthor();
console.log("Author id:", authorId);

// The new cover replaces the old one; the old cover keeps its cover_at and drops
// into the "previously featured" rail.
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
  console.log(`${a.is_cover ? "COVER " : a.is_brief ? "brief " : "artcl "}✓ ${a.slug}`);
}
console.log("\nDone. https://diasporadreams.com/");
