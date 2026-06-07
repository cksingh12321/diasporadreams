/**
 * Publish the June 2026 cover story: 'Canada, two years after the cap'.
 *
 * Education desk. Sets is_cover=1 on the new piece and unsets is_cover on
 * any previous cover, so the homepage shows the new lead.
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

const article = {
  title:
    "Canada, two years after the cap — what happened to the Indian student dream",
  slug: "canada-international-student-cap-indian-students-2026-cover",
  desk: "education",
  excerpt:
    "Indian study permits to Canada have collapsed from 188,715 in 2024 to 94,605 in 2025 — a 50 per cent drop in a single year. The approval rate for Indian applicants fell from 81 per cent to 28 per cent. Brampton's agent economy is folding; families in Punjab and Andhra are reassessing; the Canadian dream that Indian families spent two decades constructing is being quietly dismantled. This is what the data shows, and what it does not.",
  hero_image_url:
    "https://images.unsplash.com/photo-1618255630366-f402c45736f6?w=1600&q=80&auto=format&fit=crop",
  hero_caption:
    "Trinity College at the University of Toronto. For two decades, U of T and its peers were the destinations the Indian middle class taught their children to aim at. Photo: Dora Dalberto / Unsplash.",
  body_md: `For a long time the story Indian families told each other about Canada was a simple one. Canada was the safer United States. It had universities you could get into, post-study work that actually translated into permanent residence, a city full of Punjabis where your son would not be alone, a healthcare system, snow you could complain about. It was the version of going abroad that did not require a lottery. By 2023, Canada was issuing more study permits to Indian students than the United States was issuing F-1 visas to them. The dream was working. The agents were running. The Brampton economy was Indian-funded. The story was clean.

Two years later, the data tells a different story.

In 2024, Canada issued **188,715** study permits to Indian nationals. In 2025, it issued **94,605**. That is, in one year, roughly half. The overall Canadian international-student permit count over the same period fell from **514,915 to 383,905** — a 25 per cent decline — which means Indians took the cut at roughly twice the rate of every other country combined.

The Canadian government will tell you this was managed reduction. The Indian student community will tell you it was a wall.

## The cap that was supposed to be modest

The story begins in January 2024. The then-Liberal government, under intense political pressure over housing costs and a perception that international students were straining municipal services, [announced a two-year cap](https://www.applyboard.com/applyinsights-article/canadas-international-student-cap-causes-greater-declines-than-covid-19-shutdown) on study permits. The framing at announcement was modest: roughly 360,000 new study permits in 2024, down from approximately 437,000 the year prior. A 35 per cent cut, distributed by province, allocated by population. Bridge measure. Two years. Then we would see.

What actually happened in 2024 was not a 35 per cent cut. It was, by the [official IRCC numbers](https://www.canada.ca/en/immigration-refugees-citizenship/news/notices/2025-provincial-territorial-allocations-under-international-student-cap.html), a 48 per cent year-on-year reduction. The actual figure of 263,610 new permits in 2024 was nearly 100,000 below the policy ceiling. The policy was not the wall; the policy plus a sharp shift in how applications were processed was the wall.

By the time 2025 numbers came in, the gap between policy and outcome had widened further. ApplyBoard's analysis projected only **80,000 new post-secondary study permits for international students in 2025** — the lowest figure within the past decade.

The cap had not so much trimmed Canadian intake as collapsed it. And the collapse was not evenly distributed.

<figure>
<img src="https://images.unsplash.com/photo-1613059488547-0fc691db5231?w=1400&q=80&auto=format&fit=crop" alt="Parliament Hill, Ottawa, under a clouded sky." />
<figcaption>Parliament Hill, Ottawa. The 2024 student-permit cap was announced as a managed reduction. The application data that followed told a different story. Photo: Benoit Debaix / Unsplash.</figcaption>
</figure>

## The approval rate that nobody is talking about

The single most striking number in this story is the one that did not appear on the press release.

In January 2024, the approval rate on Indian student-visa applications for Canada was approximately **81 per cent**. In January 2025, after a year under the cap, [it was 28 per cent](https://www.tribuneindia.com/news/diaspora/indian-students-see-50-per-cent-drop-in-canadian-study-permits-in-2025).

Eighty-one to twenty-eight is not a managed reduction. It is a wholesale rewriting of how Canada is evaluating Indian applications. A student family in Ludhiana that sent its son for the SDS (Student Direct Stream) process in late 2024, on the assumption that the documentary bar was the documentary bar, is now in a system that rejects three out of four applications that would previously have been accepted. The agents know. The families do not know until the refusal letter comes back.

Why this rate collapsed is not a single answer. Some of it is the SDS programme itself, which Canada [terminated in November 2024](https://thepienews.com/canada-faces-further-international-student-drops/) and replaced with stricter, slower processing. Some of it is the new Provincial Attestation Letter (PAL) requirement — students now need their host province's pre-clearance before applying to IRCC. Some of it is, frankly, a discretionary tightening in officer-level adjudication that has been quietly noticed by every immigration consultancy in Brampton but is not in any published policy document.

The cumulative effect is the same. The visa is harder to get. The harder-to-get is happening specifically to Indian applicants. Canada is, intentionally or not, sending a market signal.

## Why Indians got hit hardest

Three structural reasons, none of them coincidence.

**One.** Indian students were the single largest source country going into the cap — about 37 per cent of all permits in 2023. Cuts at the top of a distribution take the biggest absolute hit from the source the cuts target.

**Two.** Indian students were also the demographic most concentrated in the diploma-mill segment of Canadian post-secondary education. The proliferation of small private "career colleges" in Ontario and British Columbia in the late 2010s — many running 2,000- and 3,000-student campuses with poor academic outcomes but predictable visa-to-PR pipelines — was, in industry shorthand, the Indian segment. Provinces moved against these institutions first. Indian students disproportionately fell through that hole.

**Three.** The political economy of the cap demanded a visible reduction in the population that everyone could see in the housing-crisis discourse. Indian students, concentrated in suburban Greater Toronto and the Lower Mainland, were visible in a way that students from countries with smaller community footprints were not. The cap was a housing-policy crisis dressed in immigration clothes. The visible community absorbed the visible cut.

None of this was said in public. All of it is widely understood inside the consulting industry.

## The Brampton economy and the agent collapse

There is a specific corner of suburban Greater Toronto Area that the cap broke first.

For two decades, the Indian-student migration to Canada ran through a parallel agent economy: study consultants in Punjab, Gujarat and Andhra Pradesh who walked families through admissions, banked the agent commissions from Canadian colleges, helped with the loan paperwork, and pre-sold the post-study work permit as if it were a guaranteed product. Their counterparts in Brampton and Surrey ran the receiving end — housing, part-time job placement, ongoing visa-renewal support, eventual PR application. The whole structure was financed by the willingness of Canadian colleges to pay agent commissions that, in some segments, ran to 20 per cent of the first year's tuition.

When the cap closed the spigot, the entire structure dehydrated in months. By mid-2025, agent storefronts in Brampton's Bramalea City Centre area were closing. College recruiting events in Punjab were cancelled. Indian-language radio in the GTA, which had run thirty-second visa-consulting ads on a perpetual loop, started accepting ads from competing destinations — Germany, the Republic of Ireland, the Netherlands.

The hit at the receiving end was bigger than the visa numbers suggest. Indian-language grocery stores, real-estate offices specialising in student housing, the late-night Tim Hortons franchises that ran almost entirely on student labour — all reported sharp declines in turnover from the summer of 2025. The community is not collapsing. It is, structurally, smaller than it was two years ago, and that smaller-ness is showing up in the suburban GTA economy in ways that the federal cap announcement did not anticipate.

## The PR pathway crisis

The thing the cap really collapsed was the unspoken contract.

Indian families were not buying a Canadian degree. They were buying a Canadian degree as the entry payment for permanent residence. The implicit deal was: two years of study at a community college, three years of post-study work permit, application for the Express Entry pool, PR within five to seven years, citizenship a few years after that. The total cost was a CAD $40,000 to $80,000 investment for an Indian middle-class family — borrowed, often, against ancestral land or jewellery — against the prospect of a Canadian passport for the child and a remittance pipeline for the parents.

That contract is now breaking from both ends.

At the front end, the visa is hard to get. At the back end, Express Entry — the federal pathway through which most student-route applicants applied for PR — is now [issuing draws that explicitly favour healthcare workers, French speakers, and trades](https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/submit-profile/rounds-invitations.html), with a sharp deprioritisation of the general business and IT pool that Indian student-route applicants had been entering. A 2020-cohort Indian graduate of an Ontario community college who completed her two-year programme, worked the three-year PGWP, and earned the requisite Canadian Experience Class score is, in 2026, less likely to get the PR invitation than her 2018-cohort predecessor would have been.

The cumulative effect is that the product Indian families thought they were buying — Canadian PR via the student route — no longer reliably exists. The Canadian government has not announced this. It has implemented it by adjusting the Express Entry weighting, by tightening study-permit approvals at the front end, by replacing the SDS process with one in which the standard of proof is higher and the result less predictable. The Indian families running the numbers in 2026 are running them against a fundamentally different product than the one they bought tickets for in 2022.

## Where Indian students are going instead

Migration markets do not stay still. When one corridor closes, others widen.

The visible Indian-student pivot since the Canadian collapse has gone to four destinations, in roughly this order of growth.

**The Republic of Ireland.** Indian-student numbers in Ireland have climbed from approximately 700 a decade ago to [over 9,000 today](/article/indian-students-ireland-9000-decade-growth-2026), a thirteen-fold increase. Ireland's English-language instruction, comparatively accessible visa policies, robust post-study work allowance, and growing tech-employment market in Dublin (Google, Meta, LinkedIn, Stripe) have made it the surprise winner of the post-cap European corridor. The 2026 GOI-IES scholarship cycle [opened in January](https://www.dfa.ie/our-role-policies/international-priorities/education/government-of-ireland-international-education-scholarships/).

<figure>
<img src="https://images.unsplash.com/photo-1651348317504-9513c52e155c?w=1400&q=80&auto=format&fit=crop" alt="The campanile at Trinity College Dublin against a bright sky." />
<figcaption>The campanile at Trinity College Dublin. Indian-student numbers in Ireland have climbed from approximately 700 a decade ago to over 9,000 today — the surprise winner of the post-cap European corridor. Photo: Rubina Ajdary / Unsplash.</figcaption>
</figure>

**Germany.** The English-language masters market in Germany has, for the first time, become a real destination for Indian engineering students. The tuition-free public-university structure combined with the Blue Card pathway to EU permanent residence offers a math that, for the right candidate, beats Canada on cost and on PR prospects.

**Australia and New Zealand.** Australia [tightened its student visa fees in 2025](/article/new-zealand-student-visa-rules-2026-india) but remains accessible; New Zealand's revised 2026 framework, with its 25-hour-per-week work limit and clearer post-study pathways, is the quieter winner.

**India.** This is the one that nobody is writing about. The 2024 and 2025 admissions cohorts at India's private liberal arts universities — Ashoka, Krea, Jindal Global, FLAME — have seen a noticeable uptick in applicants from the Indian families who would, a decade ago, have automatically chosen overseas. The reverse-flow piece in this publication has [covered the diaspora-kid side of that pattern](/article/oci-students-indian-institutes-iit-aiims-ashoka-jgu-2026-guide); the still-in-India side of the same pattern is the more numerous one.

The combined effect is that Indian student migration is being rerouted, not eliminated. The number who actually went abroad in 2025 did not collapse the way the Canadian-only number suggests — they went elsewhere. The cumulative volume of Indian outward student mobility is, by ApplyBoard's [October 2025 estimate](https://www.applyboard.com/applyinsights-article/canadas-international-student-cap-causes-greater-declines-than-covid-19-shutdown), down only modestly. Canada lost market share. Other destinations gained it.

## The political backdrop, and what comes next

The Carney government inherited the cap and its consequences in the spring of 2025. The political position it has staked out is, broadly, that the cap was right and the consequences are manageable. The 2025 international student allocation kept the cap in place at roughly the same level. The published target — temporary residents under 5 per cent of the Canadian population by end of 2027 — implies further contraction, not relaxation.

This matters for the Indian family planning a 2027 or 2028 intake. The data point worth holding on to is that the cap is, in the current political configuration, a floor not a ceiling. The 80,000 new permits projected for 2025 are not a transient bottom. They are, plausibly, where Canada intends to settle for the next several years.

For Indian intake specifically, the structural pressures are not loosening. The diploma-mill sector that absorbed most of the late-2010s expansion is being deliberately wound down. The Express Entry weighting away from general IT and business is, if anything, sharpening. The Canadian political consensus, across both major parties, is that the housing-and-services pressure of the past decade was real and that the cap is the politically necessary response.

For Indian families running the calculation, the implication is uncomfortable: Canada is no longer the safer-than-the-United-States bet. It is, in approval-rate terms, harder than the United States. The dream that the 2010s constructed will need to be re-imagined for the conditions of the 2030s.

## What this means for Indian families now

The decisions Indian families are making in mid-2026 are, in many cases, decisions that should have been made eighteen months ago. The student who got into Conestoga College in fall 2025 and is wondering whether to defer the visa application until 2026 is, in a sense, making the wrong question's right answer. The real question is whether to apply at all.

The honest framework, for an Indian family in the typical position — middle-class, one child, considering the spend of CAD $60,000 to $80,000 against the expected return of a Canadian PR — is:

- **The visa-to-PR pipeline that worked between 2014 and 2022 is no longer reliably available.** Assume that any Canadian study application made in 2026 has roughly a 30 per cent chance of approval, and that any post-study PR application has roughly a 40 per cent chance of conversion within five years.
- **The compound probability of degree-to-PR for an Indian applicant entering in 2026 is, on those numbers, somewhere between 10 and 15 per cent.** That is, in financial terms, a substantially weaker product than the one available three years ago.
- **The alternative destinations — Ireland, Germany, Australia, New Zealand, the private Indian universities — offer different risk-return profiles that have not been priced into Indian-family planning yet.** They will be, over the next two intake cycles.
- **The agents who continue to push Canada are running on a portfolio from 2022.** Their incentive structure is to close the sale; the families' incentive structure should be to ask the harder questions about what comes after the degree.

This is not a piece arguing that Indian students should not go to Canada. There are still real reasons to go — including for some specific programmes and some specific universities — and the small minority who plan precisely can still make the math work. It is a piece arguing that the default — the family assumption that Canada is where the children go — is no longer the default. That assumption was built on a decade in which the Canadian system was, in effect, recruiting Indian students as a matter of policy. The next decade will be different.

## The bottom line

The Indian student dream of Canada was, like many things diaspora families build, a product of a specific moment. The moment was the 2010s, when Canadian universities needed international tuition revenue, Canadian provinces tolerated diploma-mill expansion, the post-study work permit existed, and the housing market had not yet become the political issue that broke the consensus. The moment closed in 2024. The structures the moment built — the agent economy in Punjab and Brampton, the Indian-language ads on Toronto AM radio, the assumption among middle-class Indian parents that their child's life script ran through Toronto or Vancouver — are still adjusting to the new arithmetic.

The numbers, restated: **188,715 permits in 2024. 94,605 in 2025. An 81 per cent approval rate one year, 28 per cent the next. A 61 per cent drop in actual arrivals. A community-scale reorganisation that is six months into running.**

The Indian middle class will adapt. It always does. Some of the adaptation is already visible in Ireland, in Germany, in the renewed interest in Ashoka and Jindal Global. Some of it has not happened yet. The agents and consultancies that profited from the 2010s consensus are not yet telling families the truth about the 2020s consensus, because the truth is uncomfortable and the commissions are habitual.

For the parents in Delhi or Toronto or Surrey or Brampton or Ludhiana reading this — the honest reading of the data, as of mid-2026, is that the Canadian student-route project that you spent the 2010s preparing your child for is not the project on offer anymore. It is worth knowing that before you make the next decision. It is worth knowing that the alternative destinations are real, that the Indian universities are real, that the question of what your child should do is more open than the agents will tell you.

The Canadian dream did not exactly die. It just became a much narrower bet than it used to be. And the families who do best from here will be the ones who notice the narrowing before they sign the cheque.

---

## Annexure — Sources

### Primary data

1. **Immigration, Refugees and Citizenship Canada (IRCC) — 2025 provincial and territorial allocations under the international student cap**. Official announcement of 2025 cap levels and provincial allocation methodology. [Government of Canada notice](https://www.canada.ca/en/immigration-refugees-citizenship/news/notices/2025-provincial-territorial-allocations-under-international-student-cap.html).
2. **IRCC — Express Entry rounds of invitations 2025–26**. Official record of category-based draws and CRS cut-offs, showing the shift away from general IT and business pools. [Government of Canada portal](https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/submit-profile/rounds-invitations.html).
3. **Statistics Canada — Temporary resident population estimates**. The official series tracking the decline from 1 million-plus in January 2024 to approximately 725,000 by September 2025. Referenced in industry analysis.

### Industry and policy analysis

4. ["Canada's International Student Cap Causes Greater Declines Than COVID-19 Shutdown"](https://www.applyboard.com/applyinsights-article/canadas-international-student-cap-causes-greater-declines-than-covid-19-shutdown), ApplyBoard ApplyInsights. The primary industry-side analysis of the 2024–25 cap fallout, with projections through 2026.
5. ["Canada faces further international student drops"](https://thepienews.com/canada-faces-further-international-student-drops/), The PIE News. Reports the SDS termination in November 2024 and downstream effects.
6. ["Indian students see 50 per cent drop in Canadian study permits in 2025"](https://www.tribuneindia.com/news/diaspora/indian-students-see-50-per-cent-drop-in-canadian-study-permits-in-2025), The Tribune. Source for the 188,715 → 94,605 figure and the January 2025 approval-rate collapse from 81 per cent to 28 per cent.
7. ["Canada's International Student Cap: What It Means for 2026 Applicants"](https://www.scholaro.com/db/News/canadas-international-student-cap-2026-348), Scholaro. Forward-looking analysis for the 2026 intake.
8. ["International student arrivals plunge 97 per cent after study-permit cap, IRCC data reveal"](https://www.visahq.com/news/2026-01-24/ca/international-student-arrivals-plunge-97-after-study-permit-cap-ircc-data-reveal/), VisaHQ. The 97 per cent figure relates to arrivals at specific institutions; useful for the bottom of the distribution.

### Background and earlier coverage

9. **Government of Canada — International Student Program**, official portal. [Canada.ca](https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html).
10. **Ministry of External Affairs, India — Statement on Indian students in Canada**, periodic. Official Indian government position on diaspora student affairs.
11. **Government of Ireland — International Education Scholarships (GOI-IES) 2026–27**. [Department of Foreign Affairs](https://www.dfa.ie/our-role-policies/international-priorities/education/government-of-ireland-international-education-scholarships/).

### Related Diaspora Dreams reporting

12. [Indian students in Ireland: from 700 to over 9,000 in a decade](/article/indian-students-ireland-9000-decade-growth-2026) — the Ireland pivot.
13. [New Zealand's 2026 student visa rules](/article/new-zealand-student-visa-rules-2026-india) — the New Zealand pivot.
14. [How OCI students apply to India's premier institutes](/article/oci-students-indian-institutes-iit-aiims-ashoka-jgu-2026-guide) — the in-India alternative.

---

*Editorial note: This piece is journalism, not migration advice. The decisions an individual Indian family makes about Canadian study should turn on the family's specific circumstances — the child's academic profile, the family's risk tolerance, the proposed institution's quality, and the family's other options. Readers considering the Canadian route should consult an honest immigration consultant (not all of them are honest) and the relevant Canadian institution directly, in addition to the data summarised above.*`,
};

const authorId = await ensureAuthor();
console.log(`Author id: ${authorId}`);

// Step 1: Unset is_cover on any existing cover stories so the new one is the sole cover.
const prevCovers = await db.execute({
  sql: "UPDATE articles SET is_cover = 0 WHERE is_cover = 1 RETURNING slug, title",
});
console.log(`Cleared previous cover(s):`, prevCovers.rows.length);
for (const r of prevCovers.rows) console.log(`  - ${r.title}`);

const now = new Date().toISOString();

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
            is_cover=excluded.is_cover, is_brief=excluded.is_brief,
            updated_at=excluded.updated_at`,
    args: [
      article.title, article.slug, article.desk, authorId,
      article.hero_image_url, article.hero_caption, article.excerpt,
      article.body_md, "published", 1, 0, 0, 0,
      now, now, now,
    ],
  });
  console.log(`✓ Published cover: ${article.title}`);
  console.log(`  https://diasporadream.com/article/${article.slug}`);
} catch (e) {
  console.error(`✗ FAILED: ${article.title}`);
  console.error(e);
  process.exit(1);
}
