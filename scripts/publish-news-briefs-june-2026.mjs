/**
 * Publish a fresh batch of 7 In Brief news items for June 2026.
 * Refreshes the Trending Now strip — previous briefs were from 1 June.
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
  `https://images.unsplash.com/photo-${id}?w=1600&q=80&auto=format&fit=crop`;

// Per-slug hero photo + caption. Mapping kept in one place so the
// publish script and the fix-brief-photos.mjs migration stay in sync.
const HEROES = {
  "h1b-registrations-collapse-fy2027-cap-2026": {
    photo: u("1653410772359-0ef817e04207"),
    caption: "The United States Capitol. The FY 2027 H-1B cap registration collapsed by nearly 40 per cent year on year. Photo: Wilmer Olano / Unsplash.",
  },
  "uscis-may-2026-memo-green-card-return-home": {
    photo: u("1588384153148-ebd739ac430c"),
    caption: "The Statue of Liberty. A USCIS Policy Memorandum dated 21 May 2026 redraws the route to permanent residence for temporary-visa holders. Photo: Richard Iwaki / Unsplash.",
  },
  "boong-manipuri-bafta-2026-childrens-film": {
    photo: u("1635400138431-0bbde4d01484"),
    caption: "A cinema interior. 'Boong' became the first Indian film to win the BAFTA Best Children's and Family Film. Photo: Lennon Cheng / Unsplash.",
  },
  "indian-origin-tech-diplomacy-global-50-2026": {
    photo: u("1761301643716-1cf7a6ffb6fe"),
    caption: "The United Nations headquarters in New York. Indian-origin leadership in technology-governance institutions reached a new high in the 2026 Tech Diplomacy Global 50. Photo: Maxim Klimashin / Unsplash.",
  },
  "india-trinidad-archival-agreement-girmitiya-2026": {
    photo: u("1773266109454-765e229ccc4a"),
    caption: "Antique leather-bound books on a shelf. The India-Trinidad archival cooperation agreement supports the diaspora's effort to trace family histories back to the indenture period. Photo: Daniel Brzdęk / Unsplash.",
  },
  "texas-housing-cool-h1b-indian-buyers-2026": {
    photo: u("1573208078429-16e423f5f1e3"),
    caption: "A suburban American home. Texas markets that depended on Indian-American H-1B buyers for cash-purchase demand are cooling sharply in 2026. Photo: K. Mitch Hodge / Unsplash.",
  },
  "oci-sixth-generation-diaspora-trinidad-2026": {
    photo: u("1641409804256-47419b1ec134"),
    caption: "The Caribbean coast. India has extended OCI eligibility to the sixth generation of Indo-Trinidadian diaspora — descendants of indentured Girmitiya labourers who arrived in 1845. Photo: Renaldo Matamoro / Unsplash.",
  },
};

const articles = [
  {
    title: "H-1B registrations collapse 38.5% for FY 2027 cap, USCIS data shows",
    slug: "h1b-registrations-collapse-fy2027-cap-2026",
    desk: "visas-law",
    excerpt:
      "Total H-1B registrations fell from 343,981 in FY 2026 to 211,600 in FY 2027 — the steepest year-on-year drop in the programme's history. Indian-origin workers, who account for roughly 71% of approvals, take the brunt.",
    body_md: `Total H-1B registrations for the FY 2027 cap fell to **211,600**, down from **343,981** in FY 2026 — a 38.5 per cent year-on-year collapse, [USCIS confirmed in newsroom updates released in late May 2026](https://www.uscis.gov/working-in-the-united-states/temporary-workers/h-1b-specialty-occupations/h-1b-cap-season).

It is the steepest single-year fall in the programme's history. The drop reflects three converging changes: the [weighted-selection final rule that took effect 27 February 2026](https://www.federalregister.gov/documents/2025/12/29/2025-23853/weighted-selection-process-for-registrants-and-petitioners-seeking-to-file-cap-subject-h-1b), which now favours higher-wage and higher-skilled candidates; a $100,000 additional fee for certain post-21-September-2025 petitions under [a Presidential Proclamation](https://www.uscis.gov/working-in-the-united-states/h-1b-specialty-occupations); and broad employer adjustment to the new economics.

The composition of selected registrations also shifted. Only **17.7 per cent** of selections landed in the lowest wage category, while **71.5 per cent** of selected applicants held a US master's degree or higher — up from 57 per cent in the prior cycle.

For Indian-origin workers — who [historically account for around 71 per cent of all H-1B approvals](https://www.visaverge.com/news/h-1b-visa-crackdown-slows-indian-buyers-cooling-texas-real-estate-boom/) — the reform shifts the candidate profile substantially. Entry-level Indian IT consultants are out; senior engineers and specialty-occupation post-graduates are in. The diaspora pipeline from Hyderabad-trained IT services to American H-1B is the part most directly affected.

What the new economics means for FY 2028 planning is the question every immigration adviser to Indian employers and employees is now working through.

---

*Sources: [USCIS Newsroom](https://www.uscis.gov/working-in-the-united-states/temporary-workers/h-1b-specialty-occupations/h-1b-cap-season) · [Federal Register, weighted selection rule](https://www.federalregister.gov/documents/2025/12/29/2025-23853/weighted-selection-process-for-registrants-and-petitioners-seeking-to-file-cap-subject-h-1b) · [VisaVerge analysis](https://www.visaverge.com/news/h-1b-visa-crackdown-slows-indian-buyers-cooling-texas-real-estate-boom/).*`,
  },

  {
    title: "USCIS May 2026 memo: temporary-visa holders must return home to apply for Green Card",
    slug: "uscis-may-2026-memo-green-card-return-home",
    desk: "visas-law",
    excerpt:
      "A USCIS Policy Memorandum issued on 21 May 2026 stipulates that aliens in the United States temporarily seeking permanent residence must return to their home country to apply, except in extraordinary circumstances. The change disproportionately affects Indian H-1B and L-1 holders.",
    body_md: `On **21 May 2026**, [USCIS issued a Policy Memorandum](https://www.uscis.gov/newsroom/news-releases/dhs-changes-process-for-awarding-h-1b-work-visas-to-better-protect-american-workers) stating that aliens in the United States on temporary visas who seek lawful permanent resident status must return to their home country to apply, except in extraordinary circumstances.

For the diaspora workforce sitting on long Green Card backlogs — overwhelmingly Indian nationals on H-1B and L-1 — the change is significant. It reverses years of practice in which adjustment of status (Form I-485) was the standard route for in-country processing. Under the new approach, consular processing in the home country becomes the default.

The practical consequences worth tracking:

- Families currently mid-process for adjustment of status will need to re-route through US consular posts in India — Mumbai, Chennai, Delhi, Hyderabad, Kolkata — already operating at maximum throughput.
- Employer-sponsored cases requiring travel introduce a return-to-India step that did not previously exist, with corresponding wait times and renewed visa-interview risk.
- The Green Card backlog for Indian-born applicants in EB-2 and EB-3 categories, already running into the decades, [is unlikely to shrink](https://www.visaverge.com/news/h-1b-visa-crackdown-slows-indian-buyers-cooling-texas-real-estate-boom/) under the new procedure.

For the Indian diaspora that has historically counted on the adjustment-of-status pathway as a quietly reliable route to permanent residence, the new memo is a structural change worth taking seriously.

---

*Sources: [USCIS DHS H-1B Changes Newsroom](https://www.uscis.gov/newsroom/news-releases/dhs-changes-process-for-awarding-h-1b-work-visas-to-better-protect-american-workers) · [VisaVerge — H-1B impact analysis](https://www.visaverge.com/news/h-1b-visa-crackdown-slows-indian-buyers-cooling-texas-real-estate-boom/).*`,
  },

  {
    title: "Manipuri film 'Boong' becomes first Indian film to win Best Children's BAFTA",
    slug: "boong-manipuri-bafta-2026-childrens-film",
    desk: "culture",
    excerpt:
      "Directed by Lakshmipriya Devi and backed by Farhan Akhtar, the Manipuri-language film 'Boong' won Best Children's and Family Film at the 2026 EE BAFTA Film Awards — the first Indian film to take the category in the prize's history.",
    body_md: `The Manipuri-language film ***Boong*** became the **first Indian film to win Best Children's and Family Film** at the **2026 EE BAFTA Film Awards**, [The Hollywood Reporter India reports](https://www.hollywoodreporterindia.com/features/insight/bafta-2026-boong-wins-best-childrens-and-family-film-becomes-first-indian-winner).

Directed by **Lakshmipriya Devi** and backed by Farhan Akhtar, *Boong* tells the story of a young Manipuri boy on a journey to find his missing father. It is the first BAFTA win in any major category for a film in a North-East Indian language — a region whose cinema rarely enters the global awards circuit.

The win matters for several diaspora-relevant reasons. **First**, it accelerates the recognition that Indian cinema is not synonymous with Bollywood — Manipuri, Malayalam, Tamil, and Marathi-language work has been claiming international category recognition with growing regularity. **Second**, the BAFTA win positions *Boong* as a contender on the international family-cinema circuit through 2026, giving North-East Indian filmmaking distribution it does not normally see. **Third**, the Manipuri diaspora — small but globally distributed, with notable populations in the UK, US, Canada, Myanmar, and the Indian metros — gets a moment of visibility it has rarely had at this scale.

For the broader Indian-origin film community, the win sits alongside [four Indian titles on the Oscars Best Picture reminder list](https://thebetterindia.com/culture/indian-films-oscars-2026-best-picture-reminder-list-cinema-global-stage-10985454) for the 2026 awards: *Kantara: A Legend – Chapter 1*, *Mahavatar Narsimha*, *Tanvi the Great*, and *Tourist Family*. The 2026 awards season is shaping up to be the busiest year on the global cinema circuit Indian-language film has yet had.

---

*Sources: [The Hollywood Reporter India](https://www.hollywoodreporterindia.com/features/insight/bafta-2026-boong-wins-best-childrens-and-family-film-becomes-first-indian-winner) · [The Better India](https://thebetterindia.com/culture/indian-films-oscars-2026-best-picture-reminder-list-cinema-global-stage-10985454).*`,
  },

  {
    title: "Six Indian-origin leaders named to the 2026 Tech Diplomacy Global 50",
    slug: "indian-origin-tech-diplomacy-global-50-2026",
    desk: "business",
    excerpt:
      "The 2026 Tech Diplomacy Global 50, recognising the world's most influential leaders advancing responsible technology policy and digital governance, names six leaders of Indian origin — including the UN's Amandeep Gill and the McGovern Foundation's Vilas Dhar.",
    body_md: `Six Indian-origin leaders have been named to the **2026 Tech Diplomacy Global 50**, the annual list recognising the world's most influential figures advancing responsible technology policy, digital governance, and international cooperation, [New India Abroad reports](https://www.newindiaabroad.com/english/technology/indian-diaspora-dominates-global-tech-diplomacy-list).

Notable appointees include:

- **Amandeep Gill**, a retired Indian diplomat who currently serves as **Under-Secretary-General and Special Envoy for Digital and Emerging Technologies at the United Nations** — the most senior multilateral technology-governance position in the international system.
- **Vilas Dhar**, **President of the Patrick J. McGovern Foundation**, a USD 1.5 billion global philanthropy focused on the responsible use of artificial intelligence and data.
- Four additional Indian-origin leaders across multilateral institutions, civil society, and the private sector.

The list, compiled annually, has tracked a steady upward concentration of Indian-origin leadership in technology-policy circles over the past five years. The 2026 cohort represents the highest count to date.

The pattern matters because the technology-governance moment — AI regulation, cross-border data flows, digital identity, semiconductor diplomacy — is being shaped now, in international fora where being at the table matters. The Indian diaspora has historically been heavily represented in technology *industry* leadership. The shift toward *governance* leadership is more recent and arguably more consequential for India's strategic positioning in the next decade.

---

*Source: [New India Abroad — Indian diaspora dominates global tech diplomacy list](https://www.newindiaabroad.com/english/technology/indian-diaspora-dominates-global-tech-diplomacy-list).*`,
  },

  {
    title: "India and Trinidad sign archival agreement to help diaspora trace Girmitiya roots",
    slug: "india-trinidad-archival-agreement-girmitiya-2026",
    desk: "heritage",
    excerpt:
      "External Affairs Minister Jaishankar signed an archival cooperation agreement with Trinidad and Tobago to help members of the Indo-Caribbean diaspora trace their ancestral roots. The Government of India is creating a comprehensive global Girmitiya database.",
    body_md: `India and Trinidad and Tobago have signed an **archival cooperation agreement** designed to help members of the Indo-Caribbean diaspora trace their ancestral roots, [The Daily Pioneer reports](https://dailypioneer.com/news/slug-lite/india-trinidad-archival-pact-to-help-diaspora-trace-roots-jaishankar?year=2026).

The agreement was one of eight Memoranda of Understanding signed during External Affairs Minister **S. Jaishankar's** recent visit to Trinidad and Tobago — the first major Indian ministerial visit to the country in several years.

In remarks at the National Council of Indian Culture Heritage Centre, Jaishankar recalled the arrival of the first Indian indentured labourers in Trinidad and Tobago **180 years ago** and paid tribute to their "fortitude, determination and resolve" in building new lives under the conditions of the indenture system.

The archival cooperation has practical dimensions:

- A **Quick Impact Project** for the upgradation of cultural heritage facilities at **Nelson Island** — the first arrival point for indentured labourers — including a memorial monument, a digital hub of historical archives, and an audio-visual experience.
- Work is ongoing on a **comprehensive global database of the Girmitiya community** — extending across Mauritius, South Africa, Guyana, Suriname, Trinidad, Fiji, and the smaller Indo-Caribbean and Indian Ocean diaspora communities.
- A working relationship with the **Global Girmit Institute in Fiji** that produced the 2023 Global Indian Diaspora Conference and continues to host the annual Girmitiya-country rotating conference.

For the long-tail diaspora — the descendants of indentured labour now in their fourth, fifth, and sixth generations — the archival agreement is the closest thing yet to a concerted effort by the Government of India to maintain the historical record.

---

*Source: [The Daily Pioneer — Jaishankar Highlights Girmitiya Heritage in Trinidad](https://dailypioneer.com/news/slug-lite/india-trinidad-archival-pact-to-help-diaspora-trace-roots-jaishankar?year=2026).*`,
  },

  {
    title: "Texas housing markets cool as H-1B reforms slow Indian-American buyer demand",
    slug: "texas-housing-cool-h1b-indian-buyers-2026",
    desk: "business",
    excerpt:
      "Texas housing markets that depended on Indian-American H-1B buyers for cash-purchase demand are cooling sharply through 2026, as the new H-1B fee regime and registration drop reduce the pipeline of work-authorised Indian-origin home buyers.",
    body_md: `Texas housing markets that historically depended on Indian-American H-1B buyers for cash-purchase demand are **cooling sharply through 2026**, [VisaVerge reports](https://www.visaverge.com/news/h-1b-visa-crackdown-slows-indian-buyers-cooling-texas-real-estate-boom/), as the new H-1B fee regime and registration collapse reduce the pipeline of work-authorised Indian-origin buyers.

The story is most visible in **Austin, Dallas-Fort Worth, and Houston**, where Indian-origin H-1B holders have for the past decade made up a meaningful share of new-home cash purchases in the USD 400,000–700,000 segment. The buyer profile — early-career engineer or consultant on H-1B, partnered, planning to file for permanent residence, and ready to put down 20–40 per cent of the purchase price in cash — has been a structural feature of Texas suburban demand since at least 2015.

The new H-1B economics affect that pipeline at three points:

- **Fewer new H-1Bs.** FY 2027 registrations fell 38.5 per cent. Fewer arrivals means a smaller pool of first-time Texas home buyers in the diaspora segment.
- **A $100,000 additional fee** under the September 2025 Presidential Proclamation for certain new petitions reduces the financial buffer for early home purchase.
- **The May 21, 2026 Policy Memorandum** requiring temporary-visa holders to return home for Green Card processing introduces uncertainty that delays large purchase decisions.

The cooling is not collapse — Texas Indian-American populations are substantial and many are now on green cards or in citizenship status, where home demand continues. But the *new-arrival* segment, which had been a quietly important demand source, is materially smaller in 2026 than it was in 2025.

For diaspora-aware Texas realtors, the calculation has shifted. For diaspora buyers contemplating Texas, the market is more accommodating than it has been in years.

---

*Source: [VisaVerge — H-1B visa crackdown slows Indian buyers, cooling Texas real estate boom](https://www.visaverge.com/news/h-1b-visa-crackdown-slows-indian-buyers-cooling-texas-real-estate-boom/).*`,
  },

  {
    title: "OCI cards extended to sixth-generation diaspora from Trinidad and Tobago",
    slug: "oci-sixth-generation-diaspora-trinidad-2026",
    desk: "visas-law",
    excerpt:
      "The Government of India has extended Overseas Citizen of India eligibility to the sixth generation of Indian-origin diaspora in Trinidad and Tobago — recognising the descendants of indentured Girmitiya labourers who arrived in 1845. A historic outreach with implications for other long-tail diaspora communities.",
    body_md: `The Government of India has, in a historic step, **extended Overseas Citizen of India (OCI) eligibility to the sixth generation** of Indian-origin diaspora in Trinidad and Tobago — recognising the descendants of indentured **Girmitiya labourers** who arrived in 1845, [the Vision IAS policy brief notes](https://www.visionias.in/blog/current-affairs/oci-cards-for-6th-generation-diaspora-indias-historic-outreach-to-trinidad-tobago).

OCI eligibility was previously capped at the **fourth generation** for most diaspora communities — sufficient to cover first-and-second-generation NRIs and their immediate descendants, but insufficient for the long-tail diaspora communities whose ancestors arrived in the indenture period (1834–1920).

The Trinidad extension is the first formal expansion of OCI generational eligibility specifically tied to the indentured-labour diaspora. The implications are significant:

- **Hundreds of thousands of Indo-Trinidadians**, who previously could not establish OCI eligibility because they were too many generations removed, become OCI-eligible under the new rules.
- The decision creates a **precedent that may extend to Mauritius, Guyana, Suriname, Fiji, and South Africa** — countries whose Indo-descendant populations are similarly multi-generational.
- For the diaspora communities themselves, OCI provides lifelong multiple-entry visa to India, the right to purchase non-agricultural property, and a formal connection to the ancestral country that prior generations could not access.

The announcement came alongside the [archival cooperation agreement on Girmitiya heritage](/article/india-trinidad-archival-agreement-girmitiya-2026), signed during External Affairs Minister Jaishankar's recent visit to Port of Spain. Together, the two announcements signal a shift in India's diaspora policy — from the established NRI-and-immediate-descendant focus toward formal recognition of the long-tail indentured-labour diaspora.

---

*Sources: [Vision IAS — OCI Cards for 6th Generation Diaspora](https://www.visionias.in/blog/current-affairs/oci-cards-for-6th-generation-diaspora-indias-historic-outreach-to-trinidad-tobago) · [The Daily Pioneer — Jaishankar Trinidad visit](https://dailypioneer.com/news/slug-lite/india-trinidad-archival-pact-to-help-diaspora-trace-roots-jaishankar?year=2026).*`,
  },
];

const authorId = await ensureAuthor();
console.log(`Author id: ${authorId}`);
console.log(`Publishing ${articles.length} brief(s)…\n`);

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
    console.log(`✓ ${a.desk.padEnd(11)} ${a.title.slice(0, 65)}`);
  } catch (e) {
    console.error(`✗ FAILED: ${a.title}`);
    console.error(e.message);
  }
}

console.log(`\n${ok}/${articles.length} briefs published.`);
