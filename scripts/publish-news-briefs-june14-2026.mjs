/**
 * Publish a fresh batch of 6 In Brief news items — 14 June 2026.
 * Every fact is sourced to a real, cited report (no fabrication).
 * Photos are genuinely-free Unsplash images (premium/Unsplash+ excluded),
 * verified HTTP 200 with photographer attribution.
 *
 * Idempotent: ON CONFLICT(slug) DO UPDATE.
 */
import { createClient } from "@libsql/client";

const db = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

async function ensureAuthor() {
  const existing = await db.execute({
    sql: "SELECT id FROM authors WHERE slug = ?",
    args: ["diasporadreams-newsroom"],
  });
  if (existing.rows.length > 0) return Number(existing.rows[0].id);
  const result = await db.execute({
    sql: "INSERT INTO authors (name, slug, bio) VALUES (?, ?, ?) RETURNING id",
    args: [
      "Diaspora Dreams Newsroom",
      "diasporadreams-newsroom",
      "The editorial collective at Diaspora Dreams.",
    ],
  });
  return Number(result.rows[0].id);
}

const NOW = Date.now();
const u = (id) =>
  `https://images.unsplash.com/${id}?w=1600&q=80&auto=format&fit=crop`;

const HEROES = {
  "rbi-nri-oci-equity-investment-limit-10-percent-2026": {
    photo: u("photo-1753805561770-dfc3f65330e4"),
    caption:
      "A financial-district skyline. The RBI has doubled the equity-investment ceiling for a single overseas Indian investor to 10 per cent of a listed company. Photo: Zoshua Colah / Unsplash.",
  },
  "e-oci-citizenship-amendment-rules-2026-digital": {
    photo: u("photo-1586441133374-ed1cb4007a47"),
    caption:
      "A passport with a boarding pass. India's Citizenship (Amendment) Rules 2026 replace the blue OCI booklet with a digital e-OCI record. Photo: CardMapr.nl / Unsplash.",
  },
  "international-day-of-yoga-2026-diaspora-healthy-ageing": {
    photo: u("photo-1687436874044-2c593fbf0245"),
    caption:
      "A group practising yoga outdoors. International Day of Yoga 2026, themed 'Yoga for Healthy Ageing', is observed on 21 June. Photo: Marea Wellness / Unsplash.",
  },
  "f1-visa-refusal-rate-indian-students-2026-study-abroad-shift": {
    photo: u("photo-1661693758705-4fa65572bced"),
    caption:
      "Graduates at a university ceremony. US F-1 refusals for Indian students reached about 61 per cent in 2025, pushing applicants toward Germany, Ireland and Canada. Photo: Christian Lendl / Unsplash.",
  },
  "second-generation-indian-american-matrimony-platforms-trust-2026": {
    photo: u("photo-1756190564669-215843660e93"),
    caption:
      "A couple in traditional Indian wedding attire. Second-generation Indian Americans are drifting away from the large matrimony platforms, a matchmaker argues. Photo: roshan pms / Unsplash.",
  },
  "india-top-remittance-recipient-2026-world-migration-report": {
    photo: u("photo-1509602742943-0bf62bd36166"),
    caption:
      "Indian rupee currency. India remained the world's top remittance recipient in 2024, at about $138 billion. Photo: Ishant Mishra / Unsplash.",
  },
};

const articles = [
  {
    title: "RBI doubles the NRI and OCI equity investment ceiling to 10%",
    slug: "rbi-nri-oci-equity-investment-limit-10-percent-2026",
    desk: "business",
    excerpt:
      "At the 5 June Monetary Policy Committee meeting, RBI Governor Sanjay Malhotra doubled the cap a single overseas Indian investor can hold in a listed Indian company from 5% to 10% — and extended the facility to all overseas individuals, widening diaspora access to Indian equities.",
    body_md: `On 5 June 2026, at the close of the Monetary Policy Committee meeting, RBI Governor Sanjay Malhotra announced that the investment limit for a single overseas individual investor in a listed Indian company has been **doubled from 5 per cent to 10 per cent** of paid-up capital, [Business Standard reported](https://www.business-standard.com/markets/news/rbi-opens-equity-markets-wider-to-overseas-investors-with-higher-limits-126060501057_1.html).

The aggregate ceiling for all NRIs and OCIs together in a single company stays at 10 per cent, but [can be raised to **24 per cent**](https://www.outlookmoney.com/invest/rbi-proposes-higher-investment-limits-in-equity-instruments-for-nris-ocis-and-other-overseas-indians) if the company's general body passes a special resolution to that effect.

The bigger structural shift is in *who* qualifies: the same facility is being extended to **all individual Persons Resident Outside India (PROIs)** — not only NRIs and OCIs — [putting non-Indian-origin foreign individuals on a par](https://www.goodreturns.in/hw/wealth/rbi-doubles-nri-oci-equity-investment-limit-to-10-016-1514075.html) with the diaspora for direct equity holdings.

For an overseas Indian investor, the practical effect is the ability to take a larger, more meaningful position in a single Indian listed company than the old 5 per cent rule allowed — part of a broader push to draw diaspora and foreign capital into India's markets.

---

*Sources: [Business Standard](https://www.business-standard.com/markets/news/rbi-opens-equity-markets-wider-to-overseas-investors-with-higher-limits-126060501057_1.html) · [Outlook Money](https://www.outlookmoney.com/invest/rbi-proposes-higher-investment-limits-in-equity-instruments-for-nris-ocis-and-other-overseas-indians) · [Goodreturns](https://www.goodreturns.in/hw/wealth/rbi-doubles-nri-oci-equity-investment-limit-to-10-016-1514075.html).*`,
  },

  {
    title: "India's Citizenship (Amendment) Rules 2026 turn the OCI card fully digital",
    slug: "e-oci-citizenship-amendment-rules-2026-digital",
    desk: "visas-law",
    excerpt:
      "Notified on 1 May 2026, the new rules replace the familiar blue OCI booklet with a digital e-OCI record and move every OCI application online. Minors may no longer hold an Indian and a foreign passport at the same time.",
    body_md: `India's Ministry of Home Affairs notified the **Citizenship (Amendment) Rules, 2026** on 1 May 2026, overhauling how Overseas Citizens of India are registered and recognised, [immigration firm Envoy Global reported](https://www.envoyglobal.com/news-alert/india-notifies-citizenship-amendment-rules-with-new-provisions-for-oci-cardholders/).

The headline change: the physical blue OCI booklet gives way to a **digital e-OCI record**. A physical card stays available on request, but it is [no longer mandatory](https://newsonair.gov.in/govt-notifies-citizenship-amendment-rules-2026-introducing-revised-provisions-related-to-oci-cardholders-citizenship-applications/) for travel or immigration clearance.

Every OCI application — registration, re-issuance, renunciation and cancellation — must now be filed **electronically** through the official portal, with supporting documents uploaded digitally.

Two provisions matter most for families. **Biometric consent** is now mandatory for those using India's Fast Track Immigration Programme. And a **minor child may no longer hold the passport of another country while also holding an Indian passport** — a point worth checking for dual-national children well before any India trip.

---

*Sources: [Envoy Global](https://www.envoyglobal.com/news-alert/india-notifies-citizenship-amendment-rules-with-new-provisions-for-oci-cardholders/) · [Akashvani / News on Air](https://newsonair.gov.in/govt-notifies-citizenship-amendment-rules-2026-introducing-revised-provisions-related-to-oci-cardholders-citizenship-applications/) · [VisaHQ](https://www.visahq.com/news/2026-05-07/in/india-issues-digital-e-oci-cards-under-citizenship-amendment-rules-2026/).*`,
  },

  {
    title: "Yoga for Healthy Ageing: diaspora marks Yoga Day 2026 from the Lincoln Memorial to Times Square",
    slug: "international-day-of-yoga-2026-diaspora-healthy-ageing",
    desk: "yoga-spiritualism",
    excerpt:
      "The theme for the 12th International Day of Yoga on 21 June is 'Yoga for Healthy Ageing'. Ahead of it, the Indian Embassy holds a session at Washington's Lincoln Memorial on 19 June, with a flagship celebration in Times Square on 21 June.",
    body_md: `The theme for the 12th International Day of Yoga, observed on **21 June 2026**, is **"Yoga for Healthy Ageing"** — [announced by Union Ayush Minister Prataprao Jadhav](https://www.thestatesman.com/sports/kolkata-to-host-main-event-of-international-day-of-yoga-2026-on-june-21-jadhav-1503598841.html) at the Yoga Mahotsav in Khajuraho, marking the start of a 25-day countdown. India's main national event will be held in **Kolkata**.

For the diaspora, the day has become a global stage. In the United States, the **Indian Embassy will hold a session at the Lincoln Memorial in Washington, D.C., on 19 June**, while a flagship celebration takes over **Times Square in New York on 21 June**, led by Padma Shri H R Nagendra, [The Tribune reported](https://www.tribuneindia.com/news/usa-news/yoga-at-lincoln-memorial-indian-embassy-brings-international-day-of-yoga-2026-to-iconic-us-landmark/).

The "healthy ageing" framing leans on yoga's documented role in flexibility, mobility and mental well-being into later life — a theme with particular resonance for an ageing first-generation diaspora, and for the second generation now bringing parents to community practice.

---

*Sources: [The Statesman](https://www.thestatesman.com/sports/kolkata-to-host-main-event-of-international-day-of-yoga-2026-on-june-21-jadhav-1503598841.html) · [The Tribune](https://www.tribuneindia.com/news/usa-news/yoga-at-lincoln-memorial-indian-embassy-brings-international-day-of-yoga-2026-to-iconic-us-landmark/) · [Yogajala](https://yogajala.com/international-yoga-day-2026-theme-healthy-ageing-kolkata/).*`,
  },

  {
    title: "F-1 refusals for Indian students hit ~61% as the study-abroad map redraws",
    slug: "f1-visa-refusal-rate-indian-students-2026-study-abroad-shift",
    desk: "education",
    excerpt:
      "US F-1 student-visa refusals for Indian applicants rose from 23% in 2015 to about 61% in 2025, even as European applicants faced roughly 9%. The gap is pushing Indian students toward Germany, Ireland and Canada's graduate routes.",
    body_md: `The refusal rate on US F-1 student visas for Indian applicants has climbed from **23 per cent in 2015 to 36 per cent in 2023 to roughly 61 per cent in 2025**, according to US State Department data compiled in Shorelight's 2026 analysis and [reported by IMFS](https://www.imfs.co.in/study-abroad-in-2026-is-america-losing-its-edge/). European applicants, by contrast, faced about a **9 per cent** refusal rate — a gap of more than 50 percentage points.

The widening divergence is rerouting the world's largest outbound student population. More than 1.3 million Indian students studied abroad in 2025, and the destination map is diversifying fast: **Germany** (no tuition at public universities, an 18-month post-study job-seeker visa), **Ireland** (a Critical Skills Employment Permit that took effect in March 2026), and **Canada**, which [from January 2026 exempts master's and PhD applicants from its study-permit cap](https://terratern.com/news/canada-us-uk-top-choices-indian-students-abroad/).

For Indian families weighing a degree abroad, the question in 2026 is shifting from "which US university" to "which country offers the surest path from classroom to career."

---

*Sources: [IMFS](https://www.imfs.co.in/study-abroad-in-2026-is-america-losing-its-edge/) · [TerraTern](https://terratern.com/news/canada-us-uk-top-choices-indian-students-abroad/).*`,
  },

  {
    title: "Why second-generation Indian Americans are drifting from the matrimony giants",
    slug: "second-generation-indian-american-matrimony-platforms-trust-2026",
    desk: "culture",
    excerpt:
      "A June essay by matchmaker Lakshmi Nagasamudra argues the big matrimony platforms won over the immigrant generation but are losing their children — who distrust profiles in an age of fakes and AI-generated content.",
    body_md: `The large matrimonial platforms that defined diaspora matchmaking for a generation are losing the next one, argues matchmaker Lakshmi Nagasamudra in [a 10 June essay for American Bazaar](https://americanbazaaronline.com/2026/06/10/how-matrimony-giants-captured-the-indian-diaspora-482522/).

Her thesis: first-generation immigrant parents still pay for and trust the big databases, while their **second-generation children dismiss them as unreliable** — wary of fake profiles and, increasingly, of AI-generated photos and messages. The generational split, she writes, plays out inside the same household.

Nagasamudra runs a smaller, founder-led service, so the argument is self-interested — but it lands on a real tension. As authenticity gets harder to assume online, she makes the case that personal verification and real human conversation will matter more than scale: *"Trust has never scaled. It gets built one real conversation at a time."*

It is one practitioner's view rather than survey data. But it names something many diaspora families will recognise from their own dinner-table debates.

---

*Source: [American Bazaar](https://americanbazaaronline.com/2026/06/10/how-matrimony-giants-captured-the-indian-diaspora-482522/).*`,
  },

  {
    title: "India stays the world's top remittance recipient at about $138 billion",
    slug: "india-top-remittance-recipient-2026-world-migration-report",
    desk: "business",
    excerpt:
      "The IOM's World Migration Report 2026 confirms India received about $138 billion in remittances in 2024 — the most of any country, and nearly double second-placed Mexico — underscoring the diaspora's economic weight.",
    body_md: `India received roughly **$138 billion in remittances in 2024**, holding its place as the world's largest recipient, according to the IOM's World Migration Report 2026. Mexico followed at about **$68 billion** and the Philippines at **$40 billion**, [BW Businessworld reported](https://www.businessworld.in/article/india-emerges-as-top-global-recipient-of-remittances-world-bank-542465).

India's own figures align: inflows reached **$135.4 billion in FY25**, supporting the external account, [per RBI data carried by Akashvani](https://www.newsonair.gov.in/remittances-by-indians-working-abroad-scale-record-high-of-135-billion-in-fy25/). The United States is now the single largest source of those inflows — about **27.7 per cent** — ahead of the UAE (19.2%), the UK (10.8%) and Singapore (6.6%).

Behind the headline number is a structural change in where the money comes from: advanced economies with skilled, higher-earning Indian workers now outweigh the traditional Gulf corridors. Remittances have become one of the most stable pillars of India's external finances — a quiet, recurring vote of confidence from citizens working abroad.

---

*Sources: [BW Businessworld](https://www.businessworld.in/article/india-emerges-as-top-global-recipient-of-remittances-world-bank-542465) · [Akashvani / News on Air](https://www.newsonair.gov.in/remittances-by-indians-working-abroad-scale-record-high-of-135-billion-in-fy25/) · [Manorama Yearbook](https://www.manoramayearbook.in/current-affairs/india/2026/02/07/india-world-s-largest-recipient-of-remittances.html).*`,
  },
];

const authorId = await ensureAuthor();

let ok = 0;
for (let i = 0; i < articles.length; i++) {
  const a = articles[i];
  const ts = new Date(NOW - i * 3600_000).toISOString();
  try {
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
              is_brief=excluded.is_brief, updated_at=excluded.updated_at`,
      args: [
        a.title, a.slug, a.desk, authorId,
        HEROES[a.slug]?.photo || "",
        HEROES[a.slug]?.caption || "",
        a.excerpt, a.body_md, "published", 0, 0, 0, 1,
        ts, ts, ts,
      ],
    });
    ok++;
    console.log(`✓ ${a.desk.padEnd(17)} ${a.title.slice(0, 60)}`);
  } catch (e) {
    console.error(`✗ FAILED: ${a.title}`);
    console.error(e.message);
  }
}

console.log(`\n${ok}/${articles.length} briefs published.`);
