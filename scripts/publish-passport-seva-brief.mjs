/**
 * Single news brief — Passport Seva Divas 2026 (24 June).
 * Fills a genuine gap: the site had no dedicated piece on the MEA's
 * passport-issuance numbers. Published live (status = "published").
 *
 * No fabrication: every figure cited inline. Hero is a real, verified
 * Wikimedia Commons file credited with its CC licence. Idempotent.
 */
import { createClient } from "@libsql/client";

const db = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

async function authorId() {
  const r = await db.execute({
    sql: "SELECT id FROM authors WHERE slug = ?",
    args: ["diasporadreams-newsroom"],
  });
  return Number(r.rows[0].id);
}

const a = {
  title: "India issues 1.38 crore passports in a year as the Seva network expands",
  slug: "passport-seva-divas-2026-passport-numbers",
  desk: "visas-law",
  is_brief: 1,
  hero_image_url:
    "https://upload.wikimedia.org/wikipedia/commons/7/7b/Indian_Passport_2021_Edition.jpg",
  hero_caption:
    "An Indian passport, 2021 edition. Photo: Vikassinghhhh / Wikimedia Commons (CC BY-SA 4.0).",
  excerpt:
    "On the 14th Passport Seva Divas, the Ministry of External Affairs put numbers to a decade of growth: passport issuance up two-thirds, the Kendra network up sixfold, and a backend overhaul aimed squarely at diaspora applicants abroad.",
  body_md: `India marked the 14th Passport Seva Divas on 24 June 2026 with figures that show how much the country's busiest citizen service has grown.

The Ministry of External Affairs said it issued [more than 1.38 crore passports in the last financial year](https://www.nriaffairs.com/india-passport-boom-numbers-nri-2026/) — about 138 lakh — up from 83 lakh a decade ago, a rise of roughly 66 per cent. Across the 2025 calendar year, [1.5 crore passport-related services were delivered, of which passports alone accounted for 1.39 crore](https://organiser.org/2026/06/24/359627/bharat/passport-seva-divas-india-issues-1-39-crore-passports-in-2025-as-passport-seva-network-expands-to-545-centres/).

The network behind that has expanded just as fast. There are now [545 Passport Seva Kendras across the country, up from 77 a decade ago](https://organiser.org/2026/06/24/359627/bharat/passport-seva-divas-india-issues-1-39-crore-passports-in-2025-as-passport-seva-network-expands-to-545-centres/) — a sixfold increase. And the Indian passport itself now carries [visa-free entry to 27 countries, up from 16 in 2019](https://www.nriaffairs.com/india-passport-boom-numbers-nri-2026/).

For the diaspora, the relevant change is at the back end. External Affairs Minister S. Jaishankar [used the day to highlight the programme's digital milestones](https://www.newkerala.com/news/a/eam-jaishankar-highlights-milestone-digital-advancements-services-14th-561.htm), including the Global Passport Seva Programme V2.0, which since late 2025 has run behind the counter at Indian missions abroad — the practical difference for most non-resident Indians being faster turnaround and fewer administrative errors on renewals handled overseas.

One point the MEA repeated is worth underlining for anyone dealing with OCI paperwork: a passport is a travel document, [not proof of citizenship](https://www.nriaffairs.com/india-passport-boom-numbers-nri-2026/). It is a distinction that routinely trips up applicants, and one the ministry seems keen to make stick.

---

*Sources: [NRI Affairs — India's passport boom, by the numbers](https://www.nriaffairs.com/india-passport-boom-numbers-nri-2026/) · [Organiser — 1.39 crore passports issued in 2025; network expands to 545 centres](https://organiser.org/2026/06/24/359627/bharat/passport-seva-divas-india-issues-1-39-crore-passports-in-2025-as-passport-seva-network-expands-to-545-centres/) · [New Kerala — Jaishankar on the 14th Passport Seva Divas](https://www.newkerala.com/news/a/eam-jaishankar-highlights-milestone-digital-advancements-services-14th-561.htm).*`,
};

const author = await authorId();
const ts = new Date().toISOString();

await db.execute({
  sql: `INSERT INTO articles
          (title, slug, desk, author_id, hero_image_url, hero_caption, excerpt,
           body_md, status, is_cover, is_in_conversation, is_sponsored, is_brief,
           published_at, created_at, updated_at)
        VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
        ON CONFLICT(slug) DO UPDATE SET
          title=excluded.title, desk=excluded.desk, author_id=excluded.author_id,
          hero_image_url=excluded.hero_image_url, hero_caption=excluded.hero_caption,
          excerpt=excluded.excerpt, body_md=excluded.body_md, status=excluded.status,
          is_brief=excluded.is_brief, updated_at=excluded.updated_at,
          published_at=COALESCE(articles.published_at, excluded.published_at)`,
  args: [
    a.title, a.slug, a.desk, author,
    a.hero_image_url, a.hero_caption, a.excerpt, a.body_md,
    "published", 0, 0, 0, a.is_brief,
    ts, ts, ts,
  ],
});

console.log(`✓ published [brief] ${a.desk}  ${a.slug}`);
