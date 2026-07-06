/**
 * New series launch — Batch B (Parts 1 of four new series).
 * Mother Tongues · Temples of the Diaspora · The NRI Money Guide · The Crossing
 * Facts verified (cited inline). Images free/licensed. Idempotent upsert.
 */
import { createClient } from "@libsql/client";

const db = createClient({ url: process.env.TURSO_DATABASE_URL, authToken: process.env.TURSO_AUTH_TOKEN });

async function ensureAuthor() {
  const r = await db.execute({ sql: "SELECT id FROM authors WHERE slug = ?", args: ["diasporadreams-newsroom"] });
  if (r.rows.length > 0) return Number(r.rows[0].id);
  const ins = await db.execute({
    sql: "INSERT INTO authors (name, slug, bio) VALUES (?, ?, ?) RETURNING id",
    args: ["Diaspora Dreams Newsroom", "diasporadreams-newsroom", "The editorial collective at Diaspora Dreams."],
  });
  return Number(ins.rows[0].id);
}

const articles = [
  {
    title: "Fiji Hindi: the language the cane fields made",
    slug: "mother-tongues-fiji-hindi-girmitiya-language",
    desk: "heritage",
    hero: "https://images.unsplash.com/photo-1740984430819-dd8b4e5288b6?w=1600&q=80&auto=format&fit=crop",
    hero_caption: "A sugarcane field at harvest. Fiji Hindi was forged in the cane fields where indentured Indians laboured from 1879. Photo: Sandie Peters / Unsplash.",
    excerpt: "Part 1 of Mother Tongues. When labourers from a dozen Indian districts were thrown together on Fijian plantations, their languages fused into something new — a tongue that is now the mother language of a people.",
    body_md: `*Mother Tongues — Part 1.*

A language is the most intimate thing a diaspora carries — and the first thing it tends to lose, or remake. This series follows what happened to Indian languages abroad, and it begins with one of the most remarkable outcomes of all: a brand-new language, born in the sugar fields of the South Pacific.

## A Babel on the plantation

Indentured Indians began arriving in **Fiji in 1879**, and kept coming until **1916**. They did not arrive speaking one language. [Roughly 39% spoke Bihari tongues](https://en.wikipedia.org/wiki/Fiji_Hindi) — Bhojpuri, Maithili, Magahi — and about 37% spoke Eastern Hindi varieties, chiefly **Awadhi**, with Tamil, Telugu and others mixed in. On the plantations, thrown together in barracks regardless of region, these speakers had to understand one another. What emerged, within a generation, was not any of their home dialects but a fusion of them.

## How it works

Linguists class **Fiji Hindi** (or *Fiji Baat*) as a koine — a levelled, blended language built mostly on **Awadhi**, heavily shaped by Bhojpuri, and seasoned with English, Fijian and the South Indian languages of fellow labourers. It has its own grammar, not a broken version of someone else's: it drops grammatical plurals, orders numerals differently from standard Hindi, and softens sounds in the Eastern way — *shaadi* (wedding) becomes **saadi**. By the late 1920s, the article notes, "all Fiji Indian children born in Fiji learned Fiji Hindi," and it became the shared tongue of North and South Indian descendants alike.

## From kitchen to canon

What makes Fiji Hindi extraordinary among diaspora languages is that it did not merely survive — it became foundational. It is the **mother tongue of the Indo-Fijian people**, taught compulsorily in Fijian schools alongside the indigenous iTaukei language, and offered as a subject at the University of the South Pacific. It has even crossed into literature: **Subramani's _Duaka Puraan_ (2001)** is regarded as the first novel written in Fiji Hindi — a language that began as the improvised speech of the barracks now carrying a body of written art.

## The wider lesson

Fiji Hindi is the vivid extreme of a pattern this series will trace across the diaspora — Mauritian Bhojpuri, the Tamil of Malaysia and Singapore, the Gujarati of Britain, the Telugu of America, the Sarnami Hindustani of Suriname. Some of these tongues are fading, spoken now mainly in temples and by the old. Others, like Fiji Hindi, have become something stronger than what left India: not a relic of the homeland, but a living language of a new home, made by the people the *girmit* carried across the sea.

---

*Next in the series: Mauritian Bhojpuri, the village tongue now fighting for its life.*

*Sources: [Wikipedia: Fiji Hindi](https://en.wikipedia.org/wiki/Fiji_Hindi).*`,
  },

  {
    title: "The Akshardham that rose in New Jersey",
    slug: "temples-diaspora-akshardham-new-jersey",
    desk: "culture",
    hero: "https://upload.wikimedia.org/wikipedia/commons/e/ef/BAPS_Robbinsville_Mandir_-_Exterior.jpg",
    hero_caption: "The BAPS Swaminarayan Akshardham in Robbinsville, New Jersey, inaugurated in 2023 — the largest Hindu mandir in the Western Hemisphere. Image: Wikimedia Commons (CC BY-SA).",
    excerpt: "Part 1 of Temples of the Diaspora. In the fields of central New Jersey, a hand-carved stone mandir the size of a cathedral announced that the Indian diaspora in America had come of age.",
    body_md: `*Temples of the Diaspora — Part 1.*

A diaspora announces its permanence in stone. The temples it builds abroad are statements — that it is here to stay, that it has the wealth and confidence to raise something monumental on foreign soil. This series visits the great ones, and there is no better place to start than a farm town in New Jersey.

## A cathedral in stone

The **BAPS Swaminarayan Akshardham in Robbinsville, New Jersey**, was [inaugurated on 8 October 2023](https://en.wikipedia.org/wiki/Swaminarayan_Akshardham_(New_Jersey)), after the nine-day Akshardham Mahotsav. It is, by the organisation's account, the **largest Hindu mandir in the Western Hemisphere and the second-largest in the world**. The central mandir rises **191 feet**, stretches **255 feet by 345 feet**, and is crowned by a **213-foot spire** — a scale closer to a medieval cathedral than a suburban temple.

## Carved by hand, across the world

What sets it apart is how it was made. More than **12,500 volunteers** worked on it between 2011 and 2023. Some **two million cubic feet of stone** were hand-carved — not by machine, but in the old temple-building way, by artisans. The logistics were staggering: stone quarried in Europe was shipped to **Rajasthan** to be carved by Indian craftsmen, then shipped again — some 12,500 miles — to New Jersey to be assembled like a vast puzzle. The materials read like an atlas: marble from Greece, Turkey and Italy; pink sandstone from Rajasthan; limestone from Bulgaria and Turkey.

## The movement behind it

The mandir is the work of **BAPS** (Bochasanwasi Akshar Purushottam Swaminarayan Sanstha), a global Hindu denomination with deep roots in the Gujarati diaspora. It was envisioned under **Pramukh Swami Maharaj** and completed under his successor, **Mahant Swami Maharaj** — the same organisation behind the famous Akshardham complexes in Delhi and Gandhinagar, and the Neasden mandir in London that this series will visit later.

## Not without controversy

An honest account must note the shadow. In **2021, a lawsuit alleged forced-labour and wage violations** in the temple's construction, involving workers brought from India. BAPS denied wrongdoing; **twelve of the plaintiffs withdrew from the suit by July 2023**, several citing their religious conviction and devotion to the project. The episode sat uneasily beside the temple's spiritual ambitions, and it remains part of its story.

## A coming of age

For the Indian diaspora in America — long worshipping in converted houses, strip-mall halls and modest community mandirs — a structure on this scale is a milestone. It says the community is no longer provisional. Like the cathedrals that announced the settlement of earlier migrant faiths, the Robbinsville Akshardham plants something permanent and unmistakable in the American landscape: a declaration, in carved limestone, that the diaspora has arrived.

---

*Next in the series: the BAPS mandir at Neasden, the temple that did the same for Britain a generation earlier.*

*Sources: [Wikipedia: Swaminarayan Akshardham (New Jersey)](https://en.wikipedia.org/wiki/Swaminarayan_Akshardham_(New_Jersey)).*`,
  },

  {
    title: "NRE, NRO and FCNR: which account does an NRI actually need?",
    slug: "nri-money-guide-nre-nro-fcnr-accounts",
    desk: "business",
    hero: "https://images.unsplash.com/photo-1509602742943-0bf62bd36166?w=1600&q=80&auto=format&fit=crop",
    hero_caption: "Indian rupee currency. Photo: Ishant Mishra / Unsplash.",
    excerpt: "Part 1 of The NRI Money Guide. Three little acronyms decide how an overseas Indian holds money back home — and getting them wrong is one of the most common, and costly, NRI mistakes.",
    body_md: `*The NRI Money Guide — Part 1.*

This series is the money companion to our OCI's Guide to India: one careful explainer on each of the financial systems an overseas Indian has to navigate back home. A note up front — this is journalism, not financial advice. Rules and limits change; confirm your own position with your bank, and where it matters, a qualified adviser.

The first thing almost every Non-Resident Indian discovers is that they can no longer keep an ordinary Indian savings account. Once your status changes to NRI, the law (under India's Foreign Exchange Management Act, or **FEMA**) requires a different kind of account — and there are three, designed for three different jobs.

## NRE — for the money you earn abroad

A **Non-Resident External (NRE)** account is the home for income you earn *outside* India — your foreign salary, sent back and converted into rupees. Its two great advantages are **repatriability and tax**: both the principal and the interest can be freely sent back out of India at any time, and the interest is **exempt from Indian income tax**. The trade-off is currency risk — because the money sits in rupees, a falling rupee erodes its value in dollar or pound terms. NRE is the account for the NRI who wants to move foreign earnings into India while keeping the freedom to take them out again.

## NRO — for the money you earn in India

A **Non-Resident Ordinary (NRO)** account is for income that arises *within* India — rent from a flat, dividends, a pension, the proceeds of something you sold. It is the account that keeps your Indian financial life running. But it comes with two important limits: the interest is **taxable in India** (with tax deducted at source), and repatriation is **capped — generally up to USD 1 million per financial year** — and requires tax paperwork (the well-known Form 15CA/15CB certificates) before money can leave the country. NRO is essential, but it is the more restricted of the two rupee accounts.

## FCNR(B) — for those who fear the rupee

The third option sidesteps currency risk entirely. A **Foreign Currency Non-Resident (Bank) — FCNR(B)** account is a *term deposit held in a foreign currency* — US dollars, pounds, euros and others — for a fixed period of one to five years. Because your money never converts to rupees, you carry **no exchange-rate risk**, the interest is **tax-free in India**, and the deposit is fully repatriable. For an NRI who wants to earn Indian-bank interest without betting on the rupee, FCNR(B) is the instrument built for exactly that.

## The short version

In practice most NRIs end up holding more than one: an **NRE** account to bring in and park foreign earnings, an **NRO** account to receive Indian income, and sometimes an **FCNR(B)** deposit to hold foreign currency safely. The mistakes that cost people are usually simple — routing Indian rent into an NRE account, or foreign salary into an NRO one, and creating tax and repatriation tangles that take years to unwind. Get the plumbing right first, and the rest of NRI investing gets much easier — which is where the next parts of this guide will go.

---

*Next in the series: how to actually move money out of India — repatriation, limits, and the forms that gate it.*

*Sources: Reserve Bank of India FEMA framework on deposits by persons resident outside India; standard NRI banking practice. Confirm current limits with your bank.*`,
  },

  {
    title: "Where to study abroad in 2026: the new map",
    slug: "the-crossing-where-to-study-abroad-2026",
    desk: "education",
    hero: "https://images.unsplash.com/photo-1661693758705-4fa65572bced?w=1600&q=80&auto=format&fit=crop",
    hero_caption: "Graduates at a university ceremony. Photo: Christian Lendl / Unsplash.",
    excerpt: "Part 1 of The Crossing. For decades the answer was America. In 2026, with US student-visa refusals near record highs, the world's largest cohort of outbound students is redrawing its map.",
    body_md: `*The Crossing — Part 1.*

For the Indian family, sending a child abroad to study is one of the largest decisions — and largest cheques — of a lifetime. This series walks through that journey end to end: choosing the country, clearing the visa, finding the money, surviving the culture shock, and weighing the return. It starts with the question everything else hangs on: *where?*

## The country that is losing its lock

For a generation, the default answer was the United States. That assumption is now under real strain. The refusal rate on **US F-1 student visas for Indian applicants has climbed steeply — from about 23% in 2015 to 36% in 2023 to roughly 61% in 2025**, [according to US State Department data compiled in Shorelight's 2026 analysis](https://www.imfs.co.in/study-abroad-in-2026-is-america-losing-its-edge/). European applicants, by contrast, have faced refusal rates closer to 9%. When a majority of applicants from your country are being turned away, "just apply to America" stops being a strategy.

## The world's largest student exporter, rerouting

This matters because the numbers are vast: **more than 1.3 million Indian students were studying abroad in 2025**, the largest outbound student population on earth. As the US door narrows, that flow is redirecting — and several countries have moved deliberately to catch it:

- **Germany** — no tuition fees at public universities, and an 18-month post-study job-seeker visa, making it one of the best value-for-money destinations anywhere.
- **Ireland** — a Critical Skills Employment Permit aimed squarely at graduates in technology and other shortage fields.
- **Canada** — still a top destination, and from **January 2026 it exempts master's and PhD applicants from its study-permit cap**, a pointed signal to higher-degree students.

The United Kingdom, with its two-year post-study Graduate Route, remains firmly in the mix as well.

## The new question

What has really changed is the *basis* of the decision. For years the calculation was about prestige — which famous university, in which famous country. In 2026 it is increasingly about **the path from classroom to career**: which country will actually grant the visa, allow the graduate to work afterwards, and offer a realistic route to stay. Tuition, post-study work rights, and the odds of approval now matter as much as the name on the degree.

That reframing runs through the rest of this series. A degree abroad is no longer just an education; it is an immigration decision made years early. Choosing the country wisely — eyes open to the visa odds and the after-study rules, not just the rankings — is the first and most important crossing of all.

---

*Next in the series: the visa — how to read the odds, and how not to lose your re-entry.*

*Sources: [IMFS, "Study Abroad in 2026"](https://www.imfs.co.in/study-abroad-in-2026-is-america-losing-its-edge/) (citing US State Department / Shorelight) · [TerraTern](https://terratern.com/news/canada-us-uk-top-choices-indian-students-abroad/).*`,
  },
];

const authorId = await ensureAuthor();
const NOW = Date.now();
let ok = 0;
for (let i = 0; i < articles.length; i++) {
  const a = articles[i];
  const ts = new Date(NOW - i * 60_000).toISOString();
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
      args: [a.title, a.slug, a.desk, authorId, a.hero, a.hero_caption, a.excerpt, a.body_md,
             "published", 0, 0, 0, 0, ts, ts, ts],
    });
    ok++;
    console.log(`✓ ${a.desk.padEnd(17)} ${a.title.slice(0, 55)}`);
  } catch (e) {
    console.error(`✗ FAILED ${a.slug}: ${e.message}`);
  }
}
console.log(`\n${ok}/${articles.length} published (Batch B).`);
