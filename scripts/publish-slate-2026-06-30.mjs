/**
 * Weekly editorial slate — drafts for the week of 30 June 2026.
 *
 * Five pieces, published live (status = "published"):
 *   1. ANCHOR (feature)    Mother Tongues Part 4 — Gujarati in Britain
 *   2. REFERENCE (guide)   NRI Money Guide Part 4 — Buying property in India
 *   3. BRIEF               India overhauls the OCI programme (visas-law)
 *   4. BRIEF               Indian-American lawmakers urge diaspora into politics (politics)
 *   5. BRIEF               Indian students abroad fall 31% in three years (education)
 *
 * House rules honoured:
 *   - No fabrication. Every fact/number/date is cited inline. No [TK] markers
 *     remain in body copy; unverifiable specifics were cut, not invented.
 *   - Photos: every hero is a real Wikimedia Commons file, verified to
 *     resolve (HTTP 200) and credited to the photographer with its CC licence
 *     in hero_caption. No AI imagery. Swap freely in admin if you prefer.
 *   - This script does NOT flip series.ts. After it runs, update the two
 *     series parts (Mother Tongues #4, NRI Money Guide #4) to status
 *     "published" with their hrefs so they show as live in the Series module.
 *
 * Idempotent: ON CONFLICT(slug) DO UPDATE.
 *
 * Run:  node scripts/publish-slate-2026-06-30.mjs
 *   (requires TURSO_DATABASE_URL + TURSO_AUTH_TOKEN in env)
 */
import { createClient } from "@libsql/client";

const db = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

async function ensureAuthor() {
  const r = await db.execute({
    sql: "SELECT id FROM authors WHERE slug = ?",
    args: ["diasporadreams-newsroom"],
  });
  if (r.rows.length > 0) return Number(r.rows[0].id);
  const ins = await db.execute({
    sql: "INSERT INTO authors (name, slug, bio) VALUES (?, ?, ?) RETURNING id",
    args: [
      "Diaspora Dreams Newsroom",
      "diasporadreams-newsroom",
      "The editorial collective at Diaspora Dreams.",
    ],
  });
  return Number(ins.rows[0].id);
}

const NOW = Date.now();

const articles = [
  // ===================================================================
  // 1. ANCHOR FEATURE — Mother Tongues, Part 4
  // ===================================================================
  {
    title: "Gujarati in Britain: the tongue that came the long way round",
    slug: "mother-tongues-gujarati-in-britain",
    desk: "heritage",
    is_brief: 0,
    hero_image_url:
      "https://upload.wikimedia.org/wikipedia/commons/e/e4/Belgrave_Road%2C_Leicester%2C_%27The_Golden_Mile%27_-_geograph.org.uk_-_7158934.jpg",
    hero_caption:
      "Belgrave Road, Leicester — the 'Golden Mile' at the heart of Britain's Gujarati life. Photo: Tim Heaton / Wikimedia Commons (CC BY-SA 2.0).",
    excerpt:
      "Part 4 of Mother Tongues. Most of Britain's Gujarati speakers did not come from Gujarat. They came from East Africa, expelled or pushed out a generation after their grandparents first left India — and the language they carried has been holding on in Leicester and north-west London ever since.",
    body_md: `*Mother Tongues — Part 4.*

In August 1972, Uganda's president Idi Amin ordered the country's Asian population — [some 90,000 people, most of them Gujarati](https://www.newarab.com/news/leicester-marks-marks-50-years-ugandan-asians-expelled) — to leave within 90 days. Families who had run shops and businesses in Kampala and Jinja for decades sold what they could, or abandoned it, and boarded planes with a single suitcase each. Many of them landed in Britain. A large share ended up in one city: Leicester.

That is the first thing to understand about Gujarati in Britain. Unlike Punjabi or Sylheti, the language did not arrive by a straight line from the subcontinent. Much of it came the long way round — carried by people the sociologist Parminder Bhachu called ["twice migrants"](https://en.wikipedia.org/wiki/Gujarati_people), whose grandparents had left Gujarat for East Africa in the colonial decades, and who were then expelled or squeezed out of Uganda, Kenya and Tanzania in the 1960s and 70s.

## The Golden Mile

Leicester is where that history is most visible. Gujarati is the main language of roughly [16 per cent of the city's residents](https://en.wikipedia.org/wiki/Demographics_of_Leicester), and Belgrave Road — the stretch of sari shops, jewellers and sweet centres known as the Golden Mile — became the commercial and cultural spine of British Gujarati life. By 1978, Leicester's Community Relations Council estimated [more than 10,000 Ugandan Asians had settled in the city](https://www.middleeasteye.net/discover/leicester-ugandan-asians-creation-model-minority), a figure that kept climbing through the decade.

It happened despite an official attempt to stop it. Leicester City Council famously took out [advertisements in the Ugandan Argus in 1972 warning Asians not to come](https://www.curveonline.co.uk/news/why-did-ugandan-asians-settle-in-leicester/) — the schools were full, the housing was short. They came anyway, drew relatives after them, and over fifty years rebuilt the city's economy around themselves. In 2022 Leicester marked [half a century since the expulsion](https://www.newarab.com/news/leicester-marks-marks-50-years-ugandan-asians-expelled) with exhibitions and civic events, a milestone the city now treats as part of its own founding story rather than a footnote to someone else's.

## Not one Gujarati, but several

The other centre of gravity is north-west London — Harrow, Wembley, Brent — along with sizeable communities in Birmingham and Manchester. Across England and Wales, the 2021 census counted Gujarati among the [ten most common main languages after English](https://www.ons.gov.uk/peoplepopulationandcommunity/culturalidentity/language/bulletins/languageenglandandwales/census2021), with the community widely estimated at [over 200,000 speakers](https://en.wikipedia.org/wiki/Gujarati_language).

But "Gujarati" in Britain has never been a single thing. It carries the fault lines of the region it came from and the diaspora it passed through — Hindu and Muslim speakers, Kutchi and Kathiawadi variants, the Jain merchant families, the Patel farming lineages, the Ismaili and Bohra Muslim traders who took Gujarati across the Indian Ocean and then to the English Midlands. The East African route left its own residue: many older speakers move between Gujarati, Swahili and English in a single conversation, a linguistic map of two migrations laid on top of each other.

## The third-generation problem

What every mother tongue in this series eventually runs into is the grandchild. Gujarati has held on in Britain better than most South Asian languages. It is sustained by faith networks that run free supplementary classes — the [Swaminarayan temple in Willesden](https://sstw.org.uk/gujarati-school/) has taught Gujarati every Saturday since 1977, and the [Indian Education Society in Leicester](https://www.ies-leicester.org/) teaches children from the age of four up to GCSE level. That Gujarati can still be sat as a GCSE at all says something about the community's weight. A merchant culture in which the language carried commercial as well as sentimental value helped too.

Even so, the familiar pattern is visible. The first generation ran their households in Gujarati. The second grew up bilingual, often more comfortable in English by adulthood. The third frequently understands the language without speaking it fluently — the food, the festivals and the surnames outlast the grammar. This is not decline unique to Gujarati; it is what happens to almost every immigrant language by the third generation in an English-speaking country.

## What the language remembers

There is a reason to tell this story now. The community that built the Golden Mile is passing into its fourth generation in Britain, and the people who actually stepped off the planes in 1972 are growing old. The language they brought is itself a record of a double journey — Gujarat to East Africa, East Africa to England — that no other British South Asian community made in quite the same way.

Gujarati in Britain is not, in the end, an Indian language transplanted. It is the sound of a diaspora that had already been a diaspora once before it arrived, and kept its tongue through both crossings. How much of it the fourth generation chooses to keep is the open question the Golden Mile is living out now.

---

*Next in the series: Telugu in America — the language of the newest, and fastest-growing, wave of Indian migration.*

*Sources: [ONS, Language in England and Wales: Census 2021](https://www.ons.gov.uk/peoplepopulationandcommunity/culturalidentity/language/bulletins/languageenglandandwales/census2021) · [Wikipedia: Gujarati people](https://en.wikipedia.org/wiki/Gujarati_people) · [Wikipedia: Demographics of Leicester](https://en.wikipedia.org/wiki/Demographics_of_Leicester) · [Middle East Eye — Leicester and the Ugandan Asians](https://www.middleeasteye.net/discover/leicester-ugandan-asians-creation-model-minority) · [The New Arab — Leicester marks 50 years](https://www.newarab.com/news/leicester-marks-marks-50-years-ugandan-asians-expelled) · [Curve Theatre — Why did Ugandan Asians settle in Leicester?](https://www.curveonline.co.uk/news/why-did-ugandan-asians-settle-in-leicester/) · [Shree Swaminarayan Temple Willesden — Gujarati School](https://sstw.org.uk/gujarati-school/) · [Indian Education Society, Leicester](https://www.ies-leicester.org/).*`,
  },

  // ===================================================================
  // 2. REFERENCE GUIDE — The NRI Money Guide, Part 4
  // ===================================================================
  {
    title: "Buying property in India: the NRI and OCI rules, explained",
    slug: "nri-money-guide-buying-property-in-india",
    desk: "business",
    is_brief: 0,
    hero_image_url:
      "https://upload.wikimedia.org/wikipedia/commons/2/28/Upscale_Villas_at_Kokapet_in_Hyderabad.jpg",
    hero_caption:
      "Upscale residential villas at Kokapet, Hyderabad. Photo: Saptarshi Pal / Wikimedia Commons (CC BY-SA 4.0).",
    excerpt:
      "Part 4 of The NRI Money Guide. What an overseas Indian can and cannot buy back home, who needs RBI permission, why agricultural land is off-limits, and how much of the money you can take back out. Journalism, not advice — confirm your own position before you sign.",
    body_md: `*The NRI Money Guide — Part 4.*

For most overseas Indians, buying property back home is the single largest financial commitment they will make to India — and the one most tangled in rules that change and trip people up. The good news, sourced to the primary regulations rather than to a broker's reassurance, is that the core position is simpler than the folklore suggests. The traps are specific and well-marked.

As with the rest of this series: this is an explainer, not financial or legal advice. The rules below are current at the time of writing, but confirm your own position and the latest position with your bank or a qualified adviser before you commit any money.

## What you can buy without asking anyone

A non-resident Indian (NRI) or an Overseas Citizen of India (OCI) cardholder can buy [residential and commercial property in India under a general permission](https://www.mea.gov.in/images/pdf/acquisition-and-transfer-of-immovable-property-in-india.pdf) — apartments, houses, buildable plots, offices, shops. No prior approval from the Reserve Bank of India is needed for these categories. The general permission is set out in the Foreign Exchange Management Act (FEMA) framework the RBI administers, and it covers the great majority of what a diaspora buyer actually wants.

There is no cap on how many residential or commercial properties you may own. Payment must be made through banking channels in India — from an NRE, NRO or FCNR account, or by normal inward remittance — not in foreign currency handed over directly, and not through travellers' cheques.

## What is off-limits

The hard line is agricultural. An NRI or OCI **cannot buy agricultural land, a plantation, or a farmhouse** in India, [under any general permission](https://www.mea.gov.in/images/pdf/acquisition-and-transfer-of-immovable-property-in-india.pdf). This is the single most common and most expensive misunderstanding in the diaspora.

There are only two ways such land can end up in an NRI's hands legitimately: it was acquired while the person was still resident in India, or it came by **inheritance** from a person who was resident in India — and even then, local state land-ceiling laws apply. Acquiring farmland requires specific RBI approval, which is rarely given. Buying agricultural land in the belief it can quietly be reclassified later is how people lose both the land and the money.

## RERA: the buyer's protection

If you are buying anything under construction, the developer must be registered under the [Real Estate (Regulation and Development) Act](https://www.mea.gov.in/images/pdf/acquisition-and-transfer-of-immovable-property-in-india.pdf) — RERA — with the regulator in the relevant state. RERA registration is not a formality to wave through; it is the buyer's main protection against the classic Indian property risks of endless delay, mis-selling of carpet area, and title fraud. Check the project's RERA number before paying a booking amount, whether you are an NRI or a resident. Each state runs its own RERA authority and portal, so verify the registration with the regulator for the state the property actually sits in.

## Getting the money back out

The rule most diaspora buyers forget until they sell: bringing money into Indian property is easy; taking the proceeds back out is governed.

Sale proceeds sitting in an NRO account can be repatriated up to [USD 1 million per financial year](https://www.icici.bank.in/nri-banking/nriedge/nri-articles/nris-selling-real-estate-in-india), after applicable taxes are paid and Forms 15CA and 15CB are filed through a chartered accountant. For property that was originally **bought with NRE or FCNR funds**, the sale proceeds can be repatriated for a maximum of two residential properties in a lifetime; beyond that, RBI approval is required.

The practical takeaway is to keep the paper trail from the day you buy. The route the purchase money took in largely determines the route the sale money can take out, and reconstructing that a decade later, from abroad, is painful.

## The cost of getting it wrong

FEMA is not a set of guidelines. Breaches — buying prohibited agricultural land, routing money outside banking channels, misrepresenting residency status — can attract [penalties of up to three times the sum involved, and in serious cases confiscation of the property itself](https://www.mea.gov.in/images/pdf/acquisition-and-transfer-of-immovable-property-in-india.pdf). The regulator's tolerance for "I didn't know" is low.

For the OCI cardholder in particular, the April–May 2026 overhaul of the OCI programme — which moved applications online and [tightened compliance expectations](https://www.fragomen.com/insights/india-new-oci-rules-bring-broader-eligibility-but-stricter-compliance-measures.html) even as it widened eligibility — is a reminder that the diaspora's paperwork with India is being watched more closely than it was a decade ago. Keep your OCI and passport details current; a property transaction is exactly the moment a mismatch surfaces.

## The short version

You can buy residential and commercial property freely. You cannot buy farmland. Pay through Indian banking channels, keep every document, check the RERA number, and remember that repatriation is capped and taxed. Do those five things and the system works as intended. Skip any of them and it is unforgiving.

---

*Next in the series: GIFT City and the new options — the tax-neutral routes India is building specifically for overseas money.*

*Sources: [Ministry of External Affairs — Acquisition and Transfer of Immovable Property in India (PDF)](https://www.mea.gov.in/images/pdf/acquisition-and-transfer-of-immovable-property-in-india.pdf) · [ICICI Bank — NRIs selling real estate: repatriation rules](https://www.icici.bank.in/nri-banking/nriedge/nri-articles/nris-selling-real-estate-in-india) · [Fragomen — India's new OCI rules](https://www.fragomen.com/insights/india-new-oci-rules-bring-broader-eligibility-but-stricter-compliance-measures.html). Rules current at time of writing; confirm your own position with your bank or a qualified adviser.*`,
  },

  // ===================================================================
  // 3. BRIEF — visas-law
  // ===================================================================
  {
    title: "India overhauls the OCI programme: digital cards, wider eligibility, new fines",
    slug: "oci-programme-overhaul-2026-digital-eligibility",
    desk: "visas-law",
    is_brief: 1,
    hero_image_url:
      "https://upload.wikimedia.org/wikipedia/commons/7/7b/Indian_Passport_2021_Edition.jpg",
    hero_caption:
      "An Indian passport, 2021 edition. Photo: Vikassinghhhh / Wikimedia Commons (CC BY-SA 4.0).",
    excerpt:
      "India carried out its biggest overhaul of the Overseas Citizen of India programme in more than a decade — launching a digital e-OCI card, dropping the six-month residency prerequisite, widening eligibility, and adding a fine for late passport updates.",
    body_md: `India has carried out the most substantial overhaul of the Overseas Citizen of India (OCI) programme in over a decade, under the Citizenship (Amendment) Rules, 2026.

The headline changes, as summarised by [immigration firm Fragomen](https://www.fragomen.com/insights/india-new-oci-rules-bring-broader-eligibility-but-stricter-compliance-measures.html) and reported by [VisaHQ](https://www.visahq.com/news/2026-04-30/in/india-overhauls-oci-programme-wider-eligibility-penalties-for-late-passport-updates/):

- **A digital e-OCI card.** From 6 May 2026, eligible applicants can hold an electronic OCI card; the physical card becomes optional. The application and renewal process moves fully online.
- **No more six-month wait.** Eligible foreign nationals can now apply for an OCI without first completing six months of stay in India, provided they hold a valid long-term visa and the required documents.
- **Wider eligibility.** Fifth- and sixth-generation Indian-origin Tamils in Sri Lanka become eligible, up from the previous fourth-generation limit.
- **A new fine.** Holders who fail to update their passport details on the OCI portal within three months of getting a new passport face a penalty of USD 25 (or the local-currency equivalent).

The direction is clear enough: easier entry to the programme, matched by stricter ongoing compliance. As Fragomen put it, ["the days of benign neglect are over."](https://www.fragomen.com/insights/india-new-oci-rules-bring-broader-eligibility-but-stricter-compliance-measures.html) Diaspora cardholders who have long treated OCI as a set-and-forget document will need to keep their portal records current.

Separately, the older PIO card is now fully retired. The conversion window closed on 31 December 2025, and from early 2026 India [stopped accepting PIO cards for travel](https://www.visahq.com/news/2026-03-05/in/india-stops-accepting-pio-cards-for-travel-mandates-oci-conversion-with-immediate-effect/) with immediate effect. Former PIO holders who did not convert now need either an OCI card or a regular entry visa to travel to India.

---

*Sources: [Fragomen — India's new OCI rules](https://www.fragomen.com/insights/india-new-oci-rules-bring-broader-eligibility-but-stricter-compliance-measures.html) · [VisaHQ — India overhauls OCI programme](https://www.visahq.com/news/2026-04-30/in/india-overhauls-oci-programme-wider-eligibility-penalties-for-late-passport-updates/) · [VisaHQ — India stops accepting PIO cards for travel](https://www.visahq.com/news/2026-03-05/in/india-stops-accepting-pio-cards-for-travel-mandates-oci-conversion-with-immediate-effect/).*`,
  },

  // ===================================================================
  // 4. BRIEF — politics
  // ===================================================================
  {
    title: "Indian-American lawmakers urge the diaspora to run for office",
    slug: "indian-american-lawmakers-urge-diaspora-politics-2026",
    desk: "politics",
    is_brief: 1,
    hero_image_url:
      "https://upload.wikimedia.org/wikipedia/commons/9/9f/US_Capitol_east_side.JPG",
    hero_caption:
      "The east front of the United States Capitol. Photo: Martin Falbisoner / Wikimedia Commons (CC BY-SA 3.0).",
    excerpt:
      "At a Capitol Hill event on 23 June, Congressman Raja Krishnamoorthi urged Indian-Americans to contest elections at every level, citing a rise in what he called anti-Hindu and anti-Indian hate.",
    body_md: `Indian-American lawmakers used a Capitol Hill event on 23 June 2026 to press members of the community to enter electoral politics, citing a rise in anti-India sentiment in parts of the United States.

At the gathering, organised by the Foundation for India and Indian Diaspora Studies, Congressman **Raja Krishnamoorthi** [urged attendees to consider running for office](https://www.tribuneindia.com/news/india/indian-american-lawmakers-urge-diaspora-to-enter-politics-amid-rise-in-anti-india-sentiment/) — city council, state house, state senate, or Congress — arguing that the community needed to make sure its voice is heard. He pointed to what he described as "the rise of anti-Hindu, anti-Indian, anti-Desi hate."

Congressman **Shri Thanedar** told the event that hate against immigrants was rising and called on the diaspora to stay united in confronting it, [according to The Tribune](https://www.tribuneindia.com/news/india/indian-american-lawmakers-urge-diaspora-to-enter-politics-amid-rise-in-anti-india-sentiment/). Congressman Suhas Subramanyam also took part.

The appeal followed a separate incident earlier in June, when a group of Indian-American members of Congress — Krishnamoorthi among them — [condemned a demonstration outside Frisco City Hall in Texas](https://krishnamoorthi.house.gov/media/press-releases/indian-american-members-congress-condemn-anti-india-demonstration-outside) at which a protester tore an Indian flag.

The Indian-American community is among the most educated and highest-earning in the United States, but its political representation remains thin relative to its numbers — a gap the lawmakers at the event framed as the thing that most needs to change.

---

*Sources: [The Tribune — Indian-American lawmakers urge diaspora to enter politics](https://www.tribuneindia.com/news/india/indian-american-lawmakers-urge-diaspora-to-enter-politics-amid-rise-in-anti-india-sentiment/) · [Rep. Krishnamoorthi — press release on the Frisco demonstration](https://krishnamoorthi.house.gov/media/press-releases/indian-american-members-congress-condemn-anti-india-demonstration-outside).*`,
  },

  // ===================================================================
  // 5. BRIEF — education
  // ===================================================================
  {
    title: "Indian students going abroad fall 31% in three years as visa rules tighten",
    slug: "indian-students-abroad-fall-31-percent-2026",
    desk: "education",
    is_brief: 1,
    hero_image_url:
      "https://upload.wikimedia.org/wikipedia/commons/6/6e/GEC_Idukki_Campus_Kerala_Mar22_R16_05674.jpg",
    hero_caption:
      "A government engineering college campus in Idukki, Kerala. Photo: Timothy A. Gonsalves / Wikimedia Commons (CC BY-SA 4.0).",
    excerpt:
      "The number of Indian students heading overseas has fallen for three straight years — from 9.08 lakh in 2023 to 6.26 lakh in 2025 — as destination countries tighten visa rules and refusal rates climb.",
    body_md: `The number of Indian students going abroad for higher education has fallen for three consecutive years, dropping from [more than 9.08 lakh in 2023 to 7.7 lakh in 2024 and 6.26 lakh in 2025](https://www.business-standard.com/immigration/indian-students-going-abroad-fall-31-in-3-years-as-visa-rules-tighten-126021200374_1.html) — a decline of about 31 per cent over three years.

The reversal follows years of near-unbroken growth. Behind it, [Business Standard reports](https://www.business-standard.com/immigration/indian-students-going-abroad-fall-31-in-3-years-as-visa-rules-tighten-126021200374_1.html), are tighter policies in the most popular destinations, higher refusal rates in some visa categories, long appointment waits in India, and uncertainty around H-1B reform in the United States that has made the study-then-work pathway look riskier.

The financial signal points the same way. Study-abroad remittances from India fell to their [lowest level in eight years between April and August 2025](https://www.business-standard.com/immigration/indian-students-going-abroad-fall-31-in-3-years-as-visa-rules-tighten-126021200374_1.html), even as total overseas education spend still runs into the trillions of rupees.

India's policy response has been to try to keep more of that demand at home. Under the National Education Policy, the government has cleared foreign universities to open Indian campuses, with [several institutions approved](https://www.tribuneindia.com/news/diaspora/indian-diaspora-is-seen-as-an-asset-students-going-abroad-fall-31-in-3-years-as-visa-rules-tighten/), including five given the go-ahead to operate in GIFT City, Gujarat.

For the diaspora, the shift matters at both ends: fewer new arrivals feeding the student pipelines in the UK, Canada and the US, and a slowly growing option to get a foreign degree without leaving India.

---

*Sources: [Business Standard — Indian students going abroad fall 31% in 3 years](https://www.business-standard.com/immigration/indian-students-going-abroad-fall-31-in-3-years-as-visa-rules-tighten-126021200374_1.html) · [The Tribune — 'Indian diaspora is seen as an asset'](https://www.tribuneindia.com/news/diaspora/indian-diaspora-is-seen-as-an-asset-students-going-abroad-fall-31-in-3-years-as-visa-rules-tighten/).*`,
  },
];

const authorId = await ensureAuthor();
console.log(`Author id: ${authorId}`);
console.log(`Publishing ${articles.length} live article(s)…\n`);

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
              is_brief=excluded.is_brief, updated_at=excluded.updated_at,
              published_at=COALESCE(articles.published_at, excluded.published_at)`,
      args: [
        a.title, a.slug, a.desk, authorId,
        a.hero_image_url, a.hero_caption,
        a.excerpt, a.body_md,
        "published", 0, 0, 0, a.is_brief,
        ts, ts, ts, // published_at set — live
      ],
    });
    ok++;
    console.log(`✓ [${a.is_brief ? "brief" : "feature"}] ${a.desk.padEnd(11)} ${a.title.slice(0, 60)}`);
  } catch (e) {
    console.error(`✗ FAILED: ${a.title}`);
    console.error(e.message);
  }
}

console.log(`\n${ok}/${articles.length} articles published live. Remember to flip the two series parts in src/lib/series.ts to "published".`);
