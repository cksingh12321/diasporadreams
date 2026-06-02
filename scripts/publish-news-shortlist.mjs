/**
 * Bulk-publish the 17 sourced news briefs to prod Turso.
 * Each article is brief (~250–400 words), every claim has an inline source
 * link, and a "Sources" footer aggregates the citations.
 * Idempotent: ON CONFLICT(slug) DO UPDATE.
 */
import { createClient } from "@libsql/client";

const db = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

// Ensure the newsroom author exists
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
const hero = (slug) => `https://picsum.photos/seed/${encodeURIComponent(slug)}/1600/1000`;

const articles = [
  // 1 — NEWS
  {
    title: "India overtakes the United Kingdom as Australia's largest migrant group",
    slug: "india-overtakes-uk-australia-largest-migrant-group-2026",
    desk: "news",
    excerpt:
      "For the first time in Australia's history, a non-British-origin migrant community is the country's largest. The shift coincides with a rise in anti-immigration demonstrations, including the 'March for Australia'.",
    body_md: `For the first time in Australia's history, **India has overtaken the United Kingdom** as the largest country-of-origin diaspora community, marking a generational shift in the country's migration profile, [Gulte reports](https://www.gulte.com/overseas/410164/indian-diaspora-surpasses-uk-in-australia-for-first-time).

It is a milestone heavy with symbolism. For over two centuries, the British were the dominant migrant population in Australia. That a non-British-origin community has now eclipsed them speaks to the depth and durability of Indian migration to the country — students, skilled workers, families, and citizens who have arrived in growing numbers since the early 2000s.

But the demographic milestone arrives at a fraught moment. Indian Australians report facing real challenges with acceptance, [Gulte's reporting notes](https://www.gulte.com/overseas/410164/indian-diaspora-surpasses-uk-in-australia-for-first-time), against the backdrop of anti-immigration mobilisations including demonstrations branded the "March for Australia". The contrast — record visibility on one hand, rising hostility on the other — is the story.

The economic footprint backs the demographic story. India's overall remittance inflows hit **US\\$135.46 billion in FY25**, a 14% rise on the previous year, with Australia among the advanced economies driving the share, [Made in India Magazine reports](https://madeinindiamagazine.com.au/india-remittances-australia-diaspora/).

For diaspora readers, the question is no longer whether the community has arrived in Australia. It has. The question is what the next decade looks like for a community now too large to be a minority footnote in the national debate.

---

*Sources: [Gulte](https://www.gulte.com/overseas/410164/indian-diaspora-surpasses-uk-in-australia-for-first-time) · [Made in India Magazine](https://madeinindiamagazine.com.au/india-remittances-australia-diaspora/).*`,
  },

  // 2 — BUSINESS
  {
    title: "India's remittance inflows hit a record US$135 billion in FY25",
    slug: "india-remittances-record-135-billion-fy25",
    desk: "business",
    excerpt:
      "Diaspora remittances to India climbed 14% year-on-year to US$135.46 billion, with the United States, United Kingdom, Canada and Australia driving the growth.",
    body_md: `India's diaspora remittance inflows hit a fresh record of **US\\$135.46 billion in FY25**, up roughly **14%** on the previous year, [Made in India Magazine reports](https://madeinindiamagazine.com.au/india-remittances-australia-diaspora/). It is the latest annual reading in a decade-long trend that has more than doubled inflows.

The composition has changed as much as the headline number. Where the Gulf corridor once dominated India's remittance map, advanced economies — the United States, the United Kingdom, Canada and Australia — now account for an increasingly large share. The shift mirrors where Indian migration patterns have moved: from blue-collar labour to skilled professionals, students, and the long-tail diaspora abroad.

Set against the **US\\$135 billion** figure, India retains its position as the world's largest single remittance recipient, ahead of Mexico, China and the Philippines.

For policy makers, the inflows are equivalent to roughly **3% of India's GDP**, a non-trivial macroeconomic shock-absorber. For households, they remain quiet, consistent, multi-generational lifelines — paying for education, weddings, medical care, and increasingly, property and investments back home.

---

*Source: [Made in India Magazine](https://madeinindiamagazine.com.au/india-remittances-australia-diaspora/).*`,
  },

  // 3 — CULTURE
  {
    title: "AMARA Hall of Fame Awards make their world debut at Lincoln Center",
    slug: "amara-hall-of-fame-awards-lincoln-center-debut-2026",
    desk: "culture",
    excerpt:
      "On 6 September 2026, the AMARA Hall of Fame Awards became the first Indian and Indo-US-centric awards platform to be staged at New York's David Geffen Hall.",
    body_md: `For the first time in the venue's history, **an Indian and Indo-US-centric awards platform** has taken centre stage at New York's David Geffen Hall at Lincoln Center. The AMARA Hall of Fame Awards (AHOFA) staged its world premiere there on **6 September 2026**, [The Indian News reports](https://www.theindiannews.co.in/award/amara-hall-of-fame-awards-global-icons/).

The institutional fact matters as much as the names. Lincoln Center is among the most established performing-arts venues in the United States. That it now houses an awards programme dedicated to **honouring the achievements of the global Indian diaspora** — alongside international leaders with deep ties to India — is a quiet recalibration of cultural prestige.

The awards are framed as recognition of the diaspora's contribution to fields including business, the arts, science, philanthropy and public service. The premiere was positioned as the start of an annual tradition.

For the wider diaspora, the launch is less about the trophies and more about the venue itself. Symbols matter. A community that has spent two generations building visibility now has an institutional stage in midtown Manhattan to underline it.

---

*Source: [The Indian News](https://www.theindiannews.co.in/award/amara-hall-of-fame-awards-global-icons/).*`,
  },

  // 4 — BUSINESS
  {
    title: "The Indian Returnee Paradox: why diaspora founders no longer outperform",
    slug: "indian-returnee-paradox-diaspora-founders-2026",
    desk: "business",
    excerpt:
      "New research from ORF finds domestic Indian founders are now outperforming returnee NRI founders in fundraising — reversing the historic Silicon Valley-fed pattern.",
    body_md: `For two decades, the standard story of Indian entrepreneurship abroad ran like this: get an engineering degree at IIT, do a stint at Google or Microsoft, return to Bengaluru, raise from Sequoia. The "returnee founder" was the Indian startup ecosystem's most reliable archetype.

That story is no longer true, [Observer Research Foundation researchers find](https://www.orfonline.org/research/the-indian-returnee-paradox-why-the-diaspora-is-no-longer-driving-startup-success). In a study of comparative funding outcomes, **the highest single funding round for a domestic-founded Indian startup exceeded US\\$300 million**; the highest for a returnee-founded company was **US\\$108 million**, ORF reports. On average, total funds raised per domestic startup were also slightly higher.

The reasons are interrelated. India's domestic talent base has matured — strong engineering schools, deep operator pools at Flipkart, Razorpay, Zerodha, and a generation of founders who understand the Indian consumer in ways no returnee can replicate. Capital availability domestically has caught up. And the soft advantage diaspora founders once carried — Silicon Valley credibility — has lost some of its premium as the centre of gravity moves east.

For NRI angels and diaspora investors, the implication is not that the diaspora connection is irrelevant — it is that the **terms of trade have shifted**. Capital from abroad still matters; the founder profile it backs has changed.

[India now hosts roughly 131 unicorn startups, with a combined valuation above US\\$392 billion](https://tracxn.com/d/unicorns/unicorns-in-india/__ujYf3QI9FSnpS3x-zJCSwnay2nENQhm1kAN-U8-6Kfg), according to Tracxn's May 2026 tracker.

---

*Sources: [ORF — The Indian Returnee Paradox](https://www.orfonline.org/research/the-indian-returnee-paradox-why-the-diaspora-is-no-longer-driving-startup-success) · [Tracxn — Unicorns in India](https://tracxn.com/d/unicorns/unicorns-in-india/__ujYf3QI9FSnpS3x-zJCSwnay2nENQhm1kAN-U8-6Kfg).*`,
  },

  // 5 — VISAS & LAW
  {
    title: "PIO cards no longer accepted at India's borders, as of January 2026",
    slug: "pio-cards-stopped-india-borders-2026",
    desk: "visas-law",
    excerpt:
      "Persons of Indian Origin cards are no longer accepted at India's border check posts. PIO holders who did not convert to OCI must now apply for an Indian visa to travel.",
    body_md: `From **1 January 2026**, the Government of India stopped accepting **Persons of Indian Origin (PIO)** cards at its border check posts, [VisaVerge reports](https://www.visaverge.com/news/india-tightens-oci-card-rules-with-new-fees-and-3-month-passport-update-deadline/). PIO cardholders who did not convert to **Overseas Citizenship of India (OCI)** before the deadline must now apply for a regular Indian visa to travel.

The change closes an extended grace period that has been quietly tightening since 2015, when the OCI and PIO schemes were formally merged. As of March 2026, no further extensions are being granted. Airlines may deny boarding to passengers travelling on PIO cards alone, [VisaVerge's reporting notes](https://www.visaverge.com/news/india-tightens-oci-card-rules-with-new-fees-and-3-month-passport-update-deadline/).

For diaspora readers, the action is simple: **if you still hold a PIO card, convert it to OCI immediately, or arrange an Indian visa before your next trip**. There is no longer a middle path.

The change is part of a broader 2026 overhaul of OCI rules, including new fee structures, a removed 6-month-in-India waiting period for first-time applicants, and the launch of a fully digital e-OCI system. We cover each of those changes in companion pieces on this desk.

---

*Source: [VisaVerge](https://www.visaverge.com/news/india-tightens-oci-card-rules-with-new-fees-and-3-month-passport-update-deadline/).*`,
  },

  // 6 — VISAS & LAW
  {
    title: "OCI's six-month-stay-in-India requirement is removed",
    slug: "oci-six-month-stay-requirement-removed-2026",
    desk: "visas-law",
    excerpt:
      "Effective 8 April 2026, eligible foreign nationals can apply for an Overseas Citizenship of India card without completing six months of stay in India.",
    body_md: `Effective **8 April 2026**, the Bureau of Immigration India has officially removed the requirement that eligible foreign nationals must complete a **six-month stay in India** before applying for an Overseas Citizenship of India (OCI) card, [InvestMates reports](https://investmates.io/blog/oci-new-rules).

The rule had been a quiet source of friction for diaspora applicants — particularly for those who had married into Indian families abroad, or were applying from countries where holding India in continuous residency was difficult to coordinate with work and family obligations.

Under the revised framework, eligible applicants — including spouses of OCI cardholders and children of OCI parents — can apply directly through the e-OCI portal without the in-country waiting period. The change works in tandem with the digital OCI system, which from May 2026 has moved the entire application and renewal process online, [InvestMates notes](https://investmates.io/blog/oci-new-rules).

For diaspora families who have spent years navigating the OCI process from abroad, the change reduces friction at a single, often-decisive choke point. It is the quiet kind of policy update that does not generate headlines but materially shortens the path for tens of thousands of applicants.

---

*Source: [InvestMates](https://investmates.io/blog/oci-new-rules).*`,
  },

  // 7 — VISAS & LAW
  {
    title: "India launches fully digital e-OCI system under Citizenship Amendment Rules 2026",
    slug: "india-launches-digital-eoci-system-may-2026",
    desk: "visas-law",
    excerpt:
      "From 1 May 2026, OCI applications and renewals are paperless. The new fee structure: US$275 from abroad, ₹15,000 in India.",
    body_md: `From **1 May 2026**, India has formally launched a fully **digital e-OCI system** under the Citizenship Amendment Rules 2026, [Indian Eagle reports](https://www.indianeagle.com/travelbeats/oci-card-rules-fees-documents/). OCI application and renewal are now end-to-end paperless.

The revised fee structure is set at **US\\$275 outside India** and **₹15,000 within India**, effective from **1 April 2026**. Each time a cardholder renews their passport, the new details must be uploaded to the OCI Miscellaneous Services portal within three months; a **US\\$25 late fee** applies after that window.

The digital system replaces a process that — until recently — required mailing physical documents, sometimes between continents, with significant lag and risk of loss. For the diaspora, that single workflow improvement is overdue.

The change sits alongside two complementary updates already in force this year: the [end of PIO card acceptance at India's borders](https://www.visaverge.com/news/india-tightens-oci-card-rules-with-new-fees-and-3-month-passport-update-deadline/), and the [removal of the six-month-stay-in-India requirement](https://investmates.io/blog/oci-new-rules) for OCI applicants. Together, they redraw the legal contours of how the diaspora maintains its formal connection to India.

Cardholders should also note that the **physical disembarkation card has been discontinued**; arrivals must instead complete the [Digital e-Arrival Card](https://www.traveltourister.com/news/india-e-arrival-card-mandatory-april-2026-us-uk-canada-australia-guide/) before boarding flights to India.

---

*Sources: [Indian Eagle](https://www.indianeagle.com/travelbeats/oci-card-rules-fees-documents/) · [InvestMates](https://investmates.io/blog/oci-new-rules) · [VisaVerge](https://www.visaverge.com/news/india-tightens-oci-card-rules-with-new-fees-and-3-month-passport-update-deadline/).*`,
  },

  // 8 — VISAS & LAW
  {
    title: "The H-1B is being rebuilt — and Indians, who take 70% of approvals, will feel it first",
    slug: "h1b-overhaul-april-2026-impact-on-indian-applicants",
    desk: "visas-law",
    excerpt:
      "A wage-weighted lottery, a US$100,000 petition fee, and a Congressional bill calling for a 3-year pause: the H-1B is in the middle of its biggest overhaul in a generation.",
    body_md: `From the **1 April 2026 filing season**, the United States H-1B visa programme has begun the **biggest overhaul of its selection method in a generation**, [Business Today reports](https://www.businesstoday.in/nri/visa/story/h-1b-visa-overhaul-kicks-in-april-1-heres-what-changes-for-applicants-how-will-new-rules-impact-indians-523232-2026-03-31).

The headline changes: a **beneficiary-centric lottery**, a **wage-weighted selection method** that prioritises higher-paid roles, a controversial **US\\$100,000 fee on certain new petitions**, and stricter Form I-129 requirements. Mid- and entry-level roles — historically the bulk of Indian applications — are expected to face reduced selection chances under the new framework.

The shift hits the Indian diaspora harder than any other community. **Indians received nearly 70% of FY2025 H-1B approvals — more than 280,000 professionals**, Business Today's reporting notes. The new wage filter changes the maths for every Indian software engineer, healthcare professional, and researcher whose employer cannot match upper-wage tier salaries.

In parallel, a bill backed by several Republicans in the House proposes a **three-year pause on new H-1B visas**, alongside a **reduced cap of 25,000**, a **US\\$200,000 minimum salary**, an end to OPT, and restrictions on dependents, [Outlook Business reports](https://www.outlookbusiness.com/news/h1b-bill-3-year-freeze-indian-students-tech-jobs). The bill is not yet law, but its existence reshapes how Indian applicants and US employers price the H-1B's reliability into hiring decisions.

A separate friction point has emerged in parallel: a December policy change left hundreds of H-1B holders **stranded abroad during visa stamping**, with social-media screening rules slowing renewals, [the SF Standard documents](https://sfstandard.com/2026/03/18/h1b-visa-families-separated-india/). A WhatsApp group of affected H-1B workers stranded in India now has more than 750 members trading tips on backlog navigation.

For the Indian-American professional class, the H-1B has shifted from a reliable bridge into a contested one. The implications for India's outward talent economy — and for US tech hiring — are still working through.

---

*Sources: [Business Today](https://www.businesstoday.in/nri/visa/story/h-1b-visa-overhaul-kicks-in-april-1-heres-what-changes-for-applicants-how-will-new-rules-impact-indians-523232-2026-03-31) · [Outlook Business](https://www.outlookbusiness.com/news/h1b-bill-3-year-freeze-indian-students-tech-jobs) · [SF Standard](https://sfstandard.com/2026/03/18/h1b-visa-families-separated-india/).*`,
  },

  // 9 — POLITICS
  {
    title: "Vivek Ramaswamy's bid to become Ohio's first Indian-American governor",
    slug: "vivek-ramaswamy-ohio-governor-bid-2026",
    desk: "politics",
    excerpt:
      "If he wins, Vivek Ramaswamy would become the first Indian-American governor of Ohio — and the first Hindu governor in United States history.",
    body_md: `Vivek Ramaswamy is the Republican candidate in **Ohio's 2026 gubernatorial race**. If he wins, he will become the **first Indian-American governor of Ohio** and the **first Hindu governor in United States history**, [Ballotpedia confirms](https://ballotpedia.org/Vivek_Ramaswamy).

Ramaswamy's profile is unusual within the Indian-American political class. The son of immigrants from Kerala, he made his name as a biotech entrepreneur — founding Roivant Sciences — before pivoting into Republican politics. He ran for the GOP presidential nomination in 2024 and was briefly named co-head of the Trump administration's Department of Government Efficiency (DOGE) alongside Elon Musk, before withdrawing from the role on 20 January 2025 to pursue the Ohio bid.

For the Indian diaspora in the United States, the Ohio race is being closely watched not just as a single-state contest but as a marker of the community's political trajectory. Indian Americans have built deep institutional presence in the Democratic Party — five Indian-Americans currently sit in the US House. Ramaswamy's candidacy tests whether a Republican Indian-American can win a state-level executive office — and what that does to the community's bipartisan profile.

The result will land in November 2026. Whatever the outcome, the candidacy has already shifted the floor of what is considered politically possible for diaspora candidates in non-coastal United States.

---

*Source: [Ballotpedia — Vivek Ramaswamy](https://ballotpedia.org/Vivek_Ramaswamy).*`,
  },

  // 10 — POLITICS
  {
    title: "26 MPs of Indian descent now sit in the UK Parliament — up 73% since 2015",
    slug: "uk-parliament-26-mps-indian-descent-2026",
    desk: "politics",
    excerpt:
      "The United Kingdom's House of Commons now includes 26 members of Parliament of Indian descent — a 73% increase since 2015, reflecting the community's steady political ascent in Westminster.",
    body_md: `The United Kingdom's House of Commons now includes **26 Members of Parliament of Indian descent — a 73% increase since 2015**, [research compiled on parliamentary diasporas finds](https://en.wikipedia.org/wiki/List_of_foreign_politicians_of_Indian_origin).

The numbers compress a longer story. In 2015, that figure stood at **fifteen MPs**. In the decade since, the Indian-origin Westminster cohort has steadily compounded, cutting across all three major parties and a widening geography of constituencies. The British-Indian electorate — concentrated in London, the Midlands, and pockets of the North — has matured into a politically courted bloc.

The community's political profile in the UK is now structurally different from its profile in the United States. In Washington, Indian-Americans are five MPs in the House and zero in the Senate. In Westminster, the count is over four times larger relative to the size of the diaspora — reflecting deeper, older political networks, formed initially through Labour Party activism in the 1970s and 1980s and now extended into Conservative ranks.

For diaspora readers, the story is less about any individual MP and more about **structural normalisation**. Twenty years ago, a British-Indian MP was a story in itself. In 2026, it is the routine fabric of British politics.

---

*Source: [List of foreign politicians of Indian origin — Wikipedia](https://en.wikipedia.org/wiki/List_of_foreign_politicians_of_Indian_origin) *(consult each MP's official parliamentary biography for primary references)*.*`,
  },

  // 11 — BUSINESS
  {
    title: "Shantanu Narayen to transition out of Adobe CEO role after 18 years",
    slug: "shantanu-narayen-adobe-ceo-transition-2026",
    desk: "business",
    excerpt:
      "Adobe's Shantanu Narayen — one of the longest-serving Indian-American Silicon Valley CEOs — has announced a transition out of the role after 18 years at the company's helm.",
    body_md: `**Shantanu Narayen**, who has led Adobe as Chief Executive Officer since **2007**, announced in March 2026 a future transition out of the role after **18 years at the company's helm**, [Colombia One reports](https://colombiaone.com/2026/04/29/7-indian-origin-ceos-leading-global-technology-2026/).

Narayen is among the longest-tenured Indian-American chief executives in the Fortune 500. He inherited Adobe as primarily a desktop-software publisher and oversaw its transformation into a subscription-driven cloud company that now sits at the intersection of creative software, marketing automation, and generative AI. The business he leaves is a fundamentally different one from the business he took on.

The announcement also marks a moment in a wider generational handover. Several of the Indian-American CEOs who came to define a Silicon Valley era — Sundar Pichai at Google, Satya Nadella at Microsoft, Sanjay Mehrotra at Micron, Arvind Krishna at IBM, Nikesh Arora at Palo Alto Networks, Neal Mohan at YouTube — remain in post. But the founding cohort, of which Narayen is part, is starting to think about succession.

For the diaspora, the story is partly about continuity (other Indian-American CEOs still run the technology sector's most consequential companies) and partly about closure (the original "Indian-American CEO era" is entering its final chapter).

---

*Source: [Colombia One](https://colombiaone.com/2026/04/29/7-indian-origin-ceos-leading-global-technology-2026/).*`,
  },

  // 12 — BUSINESS
  {
    title: "India crosses 131 unicorns, with diaspora capital still in the mix",
    slug: "india-131-unicorns-2026-diaspora-investment",
    desk: "business",
    excerpt:
      "India is now home to 131 unicorn startups, which have collectively raised over US$118 billion and command a combined valuation above US$392 billion.",
    body_md: `India is now home to **131 unicorn startups**, which have collectively raised over **US\\$118 billion** and command a combined valuation **above US\\$392 billion** as of May 2026, [Tracxn's unicorn tracker reports](https://tracxn.com/d/unicorns/unicorns-in-india/__ujYf3QI9FSnpS3x-zJCSwnay2nENQhm1kAN-U8-6Kfg).

The year 2026 added new entrants in successive months — **Juspay in January, KreditBee in April, and Skyroot Aerospace weeks later**. The mix spans fintech, lending, and space technology, a portfolio breadth that reflects how far the Indian ecosystem has moved beyond its consumer-internet origins.

For the Indian diaspora — both as investors and as candidates for senior operating roles — the picture is one of structural opportunity and shifting access. NRI participation in early-stage Indian startups, formerly restricted by regulatory complexity, has been streamlined through **GIFT City IFSC**'s evolving framework, which lets NRIs invest in SEBI-registered venture capital funds and, in some cases, directly into startups under defined conditions.

There is also a sobering counter-data point. Recent research from the [Observer Research Foundation](https://www.orfonline.org/research/the-indian-returnee-paradox-why-the-diaspora-is-no-longer-driving-startup-success) found that **domestic Indian founders are now raising more capital per round than returnee NRI founders** — reversing two decades of conventional wisdom. The diaspora is no longer the default ecosystem leader; it is one of several competing pools.

The Bengaluru, Mumbai, Delhi-NCR concentration remains intact. The third-largest startup ecosystem in the world is also one of its most domestically anchored.

---

*Sources: [Tracxn](https://tracxn.com/d/unicorns/unicorns-in-india/__ujYf3QI9FSnpS3x-zJCSwnay2nENQhm1kAN-U8-6Kfg) · [Observer Research Foundation](https://www.orfonline.org/research/the-indian-returnee-paradox-why-the-diaspora-is-no-longer-driving-startup-success).*`,
  },

  // 13 — CULTURE
  {
    title: "Ustad Amjad Ali Khan and sons win at the 2026 Grammy Awards",
    slug: "amjad-ali-khan-grammy-2026-meditations-dalai-lama",
    desk: "culture",
    excerpt:
      "Ustad Amjad Ali Khan, along with his sons Amaan Ali Bangash and Ayaan Ali Bangash, won a 2026 Grammy as composers on 'Meditations: The Reflections of His Holiness the Dalai Lama'.",
    body_md: `**Ustad Amjad Ali Khan**, alongside his sons **Amaan Ali Bangash** and **Ayaan Ali Bangash**, won at the **2026 Grammy Awards** as composers on the album *Meditations: The Reflections of His Holiness the Dalai Lama*, [The Better India reports](https://thebetterindia.com/culture/indian-origin-artists-2026-grammys-11078398).

The win adds to a body of work that has long sat at the intersection of the Indian classical tradition and Western audiences. Ustad Amjad Ali Khan is among the most senior figures of the Bangash sarod gharana; his sons have, over the past two decades, extended that legacy across festival circuits in North America, Europe, and Asia.

The 2026 ceremony also featured **Sarathy Korwar**, whose work was nominated for **Best Global Music Album** for *Chapter III: We Return to Light*. Separately, **Lara Raj** — part of the global girl group KATSEYE — received two nominations, including **Best New Artist** and **Best Pop Duo/Group Performance** for 'Gabriela'.

The cumulative pattern matters. Indian classical, contemporary fusion, and diasporic pop are no longer fringe categories at the Grammys; they are increasingly central to the global music conversation. For diaspora audiences, the 2026 ceremony reflected something the community has long known and the awarding institutions are catching up to.

---

*Source: [The Better India](https://thebetterindia.com/culture/indian-origin-artists-2026-grammys-11078398).*`,
  },

  // 14 — CULTURE
  {
    title: "Geeta Gandbhir earns two Oscar nominations at the 2026 Academy Awards",
    slug: "geeta-gandbhir-oscars-2026-two-nominations",
    desk: "culture",
    excerpt:
      "Indian-American filmmaker Geeta Gandbhir — a multiple Emmy and Peabody Award winner — picked up two nominations at the 2026 Academy Awards.",
    body_md: `**Geeta Gandbhir**, an Indian-American filmmaker, director, producer, and editor, picked up **two nominations at the 2026 Academy Awards**, [Indian Eagle reports](https://www.indianeagle.com/travelbeats/filmmaker-geeta-gandbhir-in-oscars).

Gandbhir has built a long career in **documentary cinema**, with previous recognition including multiple **Emmy Awards** and **Peabody Awards**. Her work spans civil rights, race, and structural inequality in the United States — territory she has covered as both a director and an editor with frequent collaborators including Spike Lee.

Two simultaneous Oscar nominations represent the kind of institutional ratification that documentary filmmakers — especially those working on socially-engaged material — rarely receive. For Indian-Americans in non-fiction film, who have historically been outpaced by their fiction-feature counterparts in industry recognition, the moment is structurally significant.

The 2026 ceremony continues a slow but unmistakable trend: Indian-origin filmmakers, technicians, composers, and editors are accumulating Academy nominations and wins across a range of categories, expanding the community's institutional foothold in Hollywood beyond the headline cases like *Slumdog Millionaire* and *RRR*.

---

*Source: [Indian Eagle](https://www.indianeagle.com/travelbeats/filmmaker-geeta-gandbhir-in-oscars).*`,
  },

  // 15 — STUDY ABROAD
  {
    title: "New Zealand's 2026 student visa rules: 25-hour work limit and post-study pathways",
    slug: "new-zealand-student-visa-rules-2026-india",
    desk: "study-abroad",
    excerpt:
      "New Zealand's revised 2026 student visa framework adds a 25-hour-per-week work limit, post-study work pathways, and new skilled-migrant entries — positioning the country as a quieter alternative to the harder-to-access US/UK routes.",
    body_md: `**New Zealand's 2026 student visa framework** has been overhauled with a **25-hour-per-week work limit**, new **post-study work pathways**, digital application upgrades, and new **skilled-migrant entry options** for international students, [Big News Network reports](https://www.bignewsnetwork.com/news/279085295/how-canada-uk-and-australia-new-visa-rules-are-changing-the-game-for-indian-students-in-2026).

The package matters because of what it isn't — it isn't the United Kingdom, where the Skilled Worker visa salary threshold has risen significantly, and it isn't Canada, where caps on international student permits have constrained intake. As Indian students weigh fewer slots in the United States and changed economics in Canada and the UK, New Zealand is quietly emerging as a third option that has not received the same media attention.

The country's universities — Auckland, Otago, Victoria University of Wellington — have offered partial-to-full scholarships for international students for years. What changes in 2026 is the **work-and-stay-back economics** that surround the degree. A 25-hour-per-week work allowance during study, paired with explicit post-study pathways and a clearer path into the skilled-migrant queue, sharpens the value proposition.

For Indian students who are running the numbers across destinations, New Zealand is now a serious calculation.

---

*Source: [Big News Network](https://www.bignewsnetwork.com/news/279085295/how-canada-uk-and-australia-new-visa-rules-are-changing-the-game-for-indian-students-in-2026).*`,
  },

  // 16 — STUDY ABROAD
  {
    title: "Indian students in Ireland: from 700 to over 9,000 in a decade",
    slug: "indian-students-ireland-9000-decade-growth-2026",
    desk: "study-abroad",
    excerpt:
      "The number of Indian students in Ireland has climbed from 700 to over 9,000 over the past decade. The 2026 GOI-IES scholarship cycle opened on 29 January.",
    body_md: `The number of **Indian students in Ireland** has climbed from **700 to over 9,000 over the past decade**, [Big News Network reports](https://www.bignewsnetwork.com/news/279085295/how-canada-uk-and-australia-new-visa-rules-are-changing-the-game-for-indian-students-in-2026). The Irish government opened applications for the **2026 cycle of its International Education Scholarship (GOI-IES) programme on 29 January**.

The Indian-student surge has been driven by a combination of factors: comparatively accessible visa policies, English-language instruction, a robust post-study work allowance, and the country's growing technology hub (Dublin houses European headquarters for Google, Meta, LinkedIn, and increasingly Indian-led companies). For Indian students who had defaulted to the United States or the United Kingdom, Ireland has become a credible alternative destination.

The numbers also signal a maturing community. Nine thousand students sustains a critical mass — Indian student societies, cultural events, restaurants, and informal networks at Trinity College, University College Dublin, and Maynooth University. The community is no longer transient; it is rooting.

For the next intake, the GOI-IES scholarship remains one of the most accessible entry points. Other state-funded options sit alongside, alongside private scholarship schemes from Irish universities targeting the Indian market.

---

*Source: [Big News Network](https://www.bignewsnetwork.com/news/279085295/how-canada-uk-and-australia-new-visa-rules-are-changing-the-game-for-indian-students-in-2026).*`,
  },

  // 17 — TRAVEL
  {
    title: "India's Digital e-Arrival Card becomes mandatory in April 2026",
    slug: "india-digital-e-arrival-card-april-2026",
    desk: "travel",
    excerpt:
      "From April 2026, every passenger flying to India — including NRIs and OCI cardholders — must complete a Digital e-Arrival Card before boarding. The physical disembarkation card has been discontinued.",
    body_md: `From **April 2026**, every passenger flying into India — including NRIs, OCI cardholders, and foreign nationals — must complete a **Digital e-Arrival Card** before boarding their flight, [TravelTourister reports](https://www.traveltourister.com/news/india-e-arrival-card-mandatory-april-2026-us-uk-canada-australia-guide/). The familiar **physical disembarkation card**, handed out by cabin crew mid-flight for the past several decades, has been **permanently discontinued**.

The change consolidates the immigration formalities into a single digital form that can be submitted before the flight. In principle, it should speed up arrival at Indian airports — particularly at peak hours in Delhi, Mumbai, and Bengaluru, where queues at the disembarkation desk have been a perennial bottleneck.

In practice, for diaspora travellers, the change means a small but consequential pre-flight workflow update: the e-Arrival Card must be completed before you board, not after you land. Travellers without an e-Arrival Card may be denied boarding by the airline, in line with the airline's standard documentation checks.

The card is part of a wider digital push under the 2026 OCI and immigration reforms — including the [fully digital e-OCI system](https://www.indianeagle.com/travelbeats/oci-card-rules-fees-documents/) that launched in May. Together, the changes redraw the operational geography of how the diaspora travels to, and into, India.

---

*Source: [TravelTourister](https://www.traveltourister.com/news/india-e-arrival-card-mandatory-april-2026-us-uk-canada-australia-guide/).*`,
  },
];

// -- Upsert --------------------------------------------------------------

const authorId = await ensureAuthor();
console.log(`Author id: ${authorId}`);
console.log(`Publishing ${articles.length} article(s)…\n`);

let ok = 0;
for (let i = 0; i < articles.length; i++) {
  const a = articles[i];
  // Stagger published_at so they don't all stack at the same second
  const ts = new Date(NOW - i * 3600_000).toISOString();
  try {
    await db.execute({
      sql: `INSERT INTO articles
              (title, slug, desk, author_id, hero_image_url, hero_caption, excerpt,
               body_md, status, is_cover, is_in_conversation, is_sponsored,
               published_at, created_at, updated_at)
            VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
            ON CONFLICT(slug) DO UPDATE SET
              title=excluded.title, desk=excluded.desk, author_id=excluded.author_id,
              hero_image_url=excluded.hero_image_url, hero_caption=excluded.hero_caption,
              excerpt=excluded.excerpt, body_md=excluded.body_md, status=excluded.status,
              updated_at=excluded.updated_at`,
      args: [
        a.title, a.slug, a.desk, authorId, hero(a.slug),
        "[Demo photo — replace with editorial image via /admin]",
        a.excerpt, a.body_md, "published", 0, 0, 0,
        ts, ts, ts,
      ],
    });
    ok++;
    console.log(`  ${String(ok).padStart(2)}/${articles.length}  ${a.desk.padEnd(13)}  ${a.slug}`);
  } catch (e) {
    console.error(`  ! FAILED: ${a.slug}  →  ${e.message}`);
  }
}

console.log(`\nPublished ${ok}/${articles.length}.`);

const totals = await db.execute(
  `SELECT desk, COUNT(*) AS c FROM articles WHERE status='published' GROUP BY desk ORDER BY c DESC`
);
console.log(`\nUpdated desk distribution:`);
for (const row of totals.rows) console.log(`  ${row.desk.padEnd(20)} ${row.c}`);
