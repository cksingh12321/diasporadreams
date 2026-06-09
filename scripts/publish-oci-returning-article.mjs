/**
 * Publish 'Returning to India — the OCI's relocation guide' to prod Turso.
 *
 * Visas & Law desk. Part 5 of The OCI's Guide to India — completes the
 * series at 5/5. Hero from Unsplash (Indian airport / aircraft by
 * Praveen Thirumurugan).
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
    "Returning to India — the OCI's relocation guide",
  slug: "oci-returning-to-india-2026-guide",
  desk: "visas-law",
  excerpt:
    "A growing number of diaspora families are quietly moving back. The plane is the easy part. The actual return runs through tax-residency arithmetic, customs paperwork at Nhava Sheva, banking accounts that have to be redesignated on a clock, and a hundred small adjustments nobody warns you about. This is the practical map.",
  hero_image_url:
    "https://images.unsplash.com/photo-1624562821266-3339f8e0d9da?w=1600&q=80&auto=format&fit=crop",
  hero_caption:
    "An aircraft at the gate. For an increasing share of diaspora families, the question is no longer whether to come back — it is when, and how. Photo: Praveen Thirumurugan / Unsplash.",
  body_md: `Here is the moment most diaspora families do not plan for: the one where they finally come home.

A flat in Bangalore is being viewed by the parents, on FaceTime, from a kitchen in Sydney. A school in Pune has accepted the children pending arrival in July. The wife's company has approved an Indian transfer; the husband's company has not, and he will work out the next six months remotely. The household — twenty-three years of it — is being inventoried for a shipping container. Somebody is asking, with real concern, whether the dog can travel.

The mood, at the airport when the plane finally lands, is its own thing. It is not arrival. It is something like return — a word the English language uses thinly. The diaspora has its own word for it; everyone uses a different one. The Punjabis call it *waapas aana*. The Tamils call it *thirumbi varuthal*. The Bengalis call it *phirey aasha*. The Anglo-Indians do not have a word for it because, for a long time, return was not on the table.

It is on the table now. Indian government estimates put returning NRIs at roughly **300,000 per year**, with the trend rising sharply since the pandemic. India's economic growth, ageing parents, school-age children, the tightening of host-country immigration regimes, and the simple matter of family — all of it is moving the diaspora arithmetic toward home.

The plane is the easy part. The actual return runs through tax-residency arithmetic, customs paperwork at Nhava Sheva, banking accounts that have to be redesignated on a clock, and a hundred small adjustments nobody warns you about. This is the fifth and final piece in [our OCI's Guide to India series](/series/ocis-guide-to-india). It is the one most diaspora families would benefit from reading the year before they buy the ticket.

<figure>
<img src="https://images.unsplash.com/photo-1727806211602-e8aef6df3f04?w=1400&q=80&auto=format&fit=crop" alt="Travellers walking through the concourse of Indira Gandhi International Airport, New Delhi." />
<figcaption>Indira Gandhi International Airport, New Delhi. The arrival hall a returning OCI walks through is the same physical room a first-time tourist does — but the family carrying the boarding passes is, for the next decade, going to be doing something fundamentally different. Photo: Zoshua Colah / Unsplash.</figcaption>
</figure>

## The 60-day window that decides your tax life

The single most consequential calculation in the return is the tax-residency one. It runs on two thresholds — the 182-day rule and the 60-day-plus-365-in-four-years rule — and the difference between landing in March versus landing in October can be lakhs of rupees.

The headline framework, from the Income Tax Act and confirmed by [the Income Tax Department's own portal](https://www.incometax.gov.in/iec/foportal/help/individual/return-applicable-0):

- If you spend **182 days or more** in India in a financial year (1 April to 31 March), you are a resident of India for that year.
- Or, if you spend **60 days or more** in India in a financial year AND **365 days or more** across the four preceding financial years, you are also a resident.
- For Indian-origin individuals — including OCIs — the 60-day threshold extends to **120 days** for FY 2025–26 onward, provided your Indian-source income exceeds ₹15 lakh.

Plan around the 182 figure. A return on **1 October** lands you with 182 days in India in that financial year (Oct–Mar), which makes you a tax resident. A return on **2 October** gives you 181 days — non-resident. The difference is one day. The difference in tax treatment is enormous.

The deeper trick is this: **even when you become a tax resident, you may qualify as Resident but Not Ordinarily Resident (RNOR)** — a halfway category that preserves most of the tax advantages of NRI status for up to **three financial years** after your return.

## RNOR — the three-year glide path

[RNOR status](https://cleartax.in/s/nri-status-and-taxation) is the diaspora's quietly-best-kept tax benefit. It applies to a returning Indian-origin person who has been an NRI for nine of the ten preceding financial years, or who has spent fewer than 729 days in India in the seven preceding financial years.

For an RNOR, **foreign income is not taxable in India.** Specifically:

- Salary earned abroad before the move (and trailing post-return) — not taxable.
- Rental income from property held abroad — not taxable.
- Interest, dividends, and capital gains from investments held abroad — not taxable.
- Foreign pensions — not taxable.

Only Indian-source income is taxable during the RNOR window — which is the same exposure you had as an NRI. The benefit lasts up to three years. After that, you transition to Resident and Ordinarily Resident (ROR) status, at which point your global income becomes taxable in India.

The planning consequence is direct. If you have foreign assets that will produce significant income — vested but unexercised RSUs, rental property, a 401(k) about to start paying out, a UK pension — the RNOR window is when those events are best timed. Sell the US house in year one or two of RNOR. Crystallise long-held capital gains while you are still RNOR. Restructure trailing host-country income to land inside the window, not outside it.

For most diaspora families, three years of RNOR is enough time to unwind the host-country financial life cleanly. For families that miss the window, the same unwind happens under full Indian tax exposure — at marginal rates of up to 30 per cent plus surcharge plus cess on global income. The difference is meaningful enough that engaging a chartered accountant six months before the move is not an extravagance.

## The Transfer of Residence — a once-in-a-lifetime customs entitlement

Indian customs has a specific regime for people who are physically relocating with their household goods, called the **Transfer of Residence (ToR)**. It is administered under the [Baggage Rules, 2026](https://www.referencer.in/Baggage_Rules/FAQ_Baggage_Rules_2026.aspx) and updated this year to substantially expand the duty-free allowance.

The headline numbers:

- **Duty-free allowance for personal and household effects: ₹7.5 lakh** (up from ₹5 lakh, effective 2026). Applies to returnees who have stayed abroad for two years or more.
- **For shorter stays:** the standard baggage allowance applies — ₹50,000 for general passengers, with reductions and category-specific entitlements depending on origin country and length of stay.
- **A named list of high-value items** — air conditioners, refrigerators, washing machines, deep freezers, computers, music systems, electric/microwave ovens, dishwashers, kitchen appliances — qualifies for **concessional 15 per cent customs duty** instead of the standard 38.5 per cent baggage rate, when imported as part of a Transfer of Residence shipment.

<figure>
<img src="https://images.unsplash.com/photo-1634638023542-ece6e86710ec?w=1400&q=80&auto=format&fit=crop" alt="A container ship in a harbour with stacked containers and a city skyline in the background." />
<figcaption>A container terminal. The diaspora's household — twenty-three years of one of them, in the typical case — clears customs at the cargo port, not at the passenger airport. Photo: Mika Baumeister / Unsplash.</figcaption>
</figure>

The ToR is a **one-shot lifetime entitlement** — you can use it once. The goods must be the passenger's bona fide used household items, not commercial stock. You must have stayed abroad for the qualifying period. The shipment must arrive within a 30-day pre-arrival or post-arrival window relative to your physical return.

The practical workflow most diaspora families learn the wrong way:

1. **Inventory the household before packing.** Customs wants a list. Some items (used clothing, books, ordinary kitchenware) are essentially never disputed. Others (high-end audio equipment, jewellery beyond personal limits, items under one year old) attract scrutiny.
2. **Ship to the port, not the airport.** Household shipments clear at the cargo Inland Container Depots — JNPT for Mumbai, Chennai Port, Kolkata Port, the ICDs at Delhi and Bangalore. Passenger airports do not handle ToR clearance.
3. **Use the Red Channel on arrival,** with the ToR form pre-filled. Going through Green and then trying to claim ToR for an arriving container is a process that pushes the clearance into weeks rather than days.
4. **Engage a customs clearing agent** unless you have done this before. The CHA fees are modest (typically ₹15,000–₹40,000 depending on shipment size); the cost of getting it wrong is far higher.

## The banking redesignation — on a clock

The day you become a resident of India under FEMA — which is generally the day you arrive with the intent to stay — your **NRE, NRO, and FCNR accounts must be redesignated.** This is not optional, and it is not slow.

The required moves, by account type:

- **NRE accounts** (rupee, repatriable, currently tax-free interest): must be **redesignated as Resident Rupee accounts** within a short window — typically interpreted as "immediately on change of status," with most banks allowing a grace period of 1 to 3 months. Interest becomes taxable as resident interest from that day.
- **NRO accounts** (rupee, partially repatriable): also **redesignated as Resident Rupee accounts** on the same timeline. Interest already was taxable; the change affects withholding and reporting.
- **FCNR(B) accounts** (foreign currency, repatriable, tax-free interest): can be **maintained until maturity** (so a five-year FCNR deposit opened a year before return can run its remaining four years) but cannot be renewed or rolled over. On maturity, proceeds go to a Resident Foreign Currency (RFC) account or to a rupee account.
- **RFC accounts**: a category specifically for returnees who want to hold foreign currency in India. NRE balances can be transferred to RFC on redesignation, preserving the foreign-currency exposure if that is desired. RFC interest is **taxable as resident income** but the currency exposure is preserved.

The clock matters because failure to redesignate is a FEMA violation. Banks have started, in the past two years, to be more proactive about flagging the residency change — many NRE/NRO accounts now require a status-confirmation update at the time of any large transaction. A returnee who continues to operate an NRE account after becoming resident is operating in technical breach.

## What the host country expects, before you go

The Indian return is half the problem. The host country has its own set of paperwork that, if mishandled, follows the family home for years.

The most consequential, by jurisdiction:

- **United States.** File a **departure return** for the partial year. If you have US citizenship or a green card, residency for US tax purposes does not end with departure — you remain subject to US tax on global income forever, unless you formally renounce or abandon. For green-card holders, abandonment via Form I-407 is a clean step many families forget. FBAR and FATCA reporting on Indian accounts continues for as long as the US tax connection continues.
- **United Kingdom.** File a **P85** (leaving the UK form) to HMRC. Get the **NT tax code** if you will continue to receive UK pension or other income post-departure. The UK does not pursue global income from non-residents, but the formal departure paperwork is what establishes non-residence for HMRC purposes.
- **Canada.** Notify the **Canada Revenue Agency** of your departure. Determine whether you are "factually" non-resident — for which the CRA looks at residential ties, not just physical presence. Deemed-disposition tax may apply on unrealised capital gains as of the departure date.
- **Australia.** Lodge a **final tax return** showing the cease-residence date. Capital gains tax issues apply to Australian property held post-departure (the foreign-resident CGT regime has tightened in the past two years).
- **Singapore, UAE, the Gulf.** Mostly clean — no income tax, no formal departure return — but employer-mandated steps for closing pension accumulation, tenancy contracts, and any local social security accounts.

Each jurisdiction has a window in which clean departure is straightforward and a longer window in which it becomes increasingly difficult to disentangle. Plan the host-country exit before the Indian-side paperwork begins.

## The five practical pitfalls

In order of how often they cost returning families serious money or time:

**1. Landing on the wrong side of the 182-day line.** The single biggest avoidable mistake. A family returning in October pays as if they were resident for the full year; a family returning the day before October pays as if non-resident. Plan the calendar. Six months of advance planning here is worth more than every other piece of advice in this article.

**2. Squandering the RNOR window.** Three years is enough time to unwind a US 401(k), sell a UK rental property, or crystallise vested but unexercised options. Most returnees discover RNOR in year two and lose a year of optimisation.

**3. Operating NRE accounts after becoming resident.** A technical FEMA violation, occasionally discovered years later in tax audits, always inconvenient when discovered. Redesignate within the bank's stated window — 30 days is a safe norm.

**4. Missing the Transfer of Residence window.** ToR is once-in-a-lifetime and the duty saving on a typical mid-range household relocation runs to ₹5–10 lakh. A family that arrives without claiming it or arrives with the wrong paperwork pays the full baggage rate.

**5. Underestimating reverse culture shock — and the cost of it.** The financial pitfalls have spreadsheet answers. The emotional one — a teenager who does not want to leave Sydney, a spouse who finds Pune's air difficult, a returnee who realises that the India in his head from 1998 is not the India of 2026 — has no spreadsheet. The families that plan for it (rental flat for the first year, school options before purchase, a one-year reversibility built into the financial plan) tend to make the return work. The ones who burn the boats on landing find the ones that do not work very hard to fix.

## The bottom line

The Indian return is, for an increasing number of diaspora families, the most consequential financial and personal decision of the second half of life. India is not the country they left. They are not the people they were when they left. The two have to be reconciled, in practice, on paperwork that runs through the Income Tax Department, the Reserve Bank, the customs office at Nhava Sheva, the local school, the local doctor, and the parents who have aged in their absence.

The financial part is manageable. The 182-day arithmetic plus three years of RNOR plus a properly claimed Transfer of Residence plus disciplined account redesignation — those are the four levers, and they can be planned six months out by anyone who reads carefully and engages a competent CA.

The rest of it — the move itself, the reversibility, the children, the marriage, the meaning — is the work of a family deciding what it wants the next quarter-century to look like. That is not paperwork. That is the diaspora's actual question, the one that runs underneath every visa rule and customs allowance.

The OCI's Guide to India ends here, with the five parts now complete: [property](/article/oci-property-rights-india-2026-guide), [premier institutes](/article/oci-students-indian-institutes-iit-aiims-ashoka-jgu-2026-guide), [tax](/article/oci-tax-india-2026-guide), [inheritance](/article/oci-inheritance-wills-india-2026-guide), and now this one. They are designed to be read together, by the family that is considering the move and the family that has just made it. Diaspora Dreams will keep updating them as the rules change.

For everything else — the part the law cannot answer — the publication continues. The next series begins shortly.

---

## Annexure — Sources

### Primary law and regulations

1. **Income Tax Act, 1961, Section 6** — residency rules for individuals; the 182-day, 60-day-plus-365-in-four-years, and 120-day tests.
2. [Income Tax Department — Non-Resident Individual for AY 2026-2027](https://www.incometax.gov.in/iec/foportal/help/individual/return-applicable-0). Official guidance on residency status determination.
3. **Foreign Exchange Management Act, 1999** — change of residential status and its consequences for NRE/NRO/FCNR accounts.
4. [Indian Customs — Baggage Rules, 2026](https://www.referencer.in/Baggage_Rules/FAQ_Baggage_Rules_2026.aspx). The official framework for personal and household goods on return, including Transfer of Residence.
5. **Reserve Bank of India — Master Direction on Deposits and Accounts** — operational rules for NRE, NRO, FCNR(B), and RFC accounts. [RBI portal](https://www.rbi.org.in/scripts/BS_ViewMasDirections.aspx).

### Practitioner guidance — RNOR and returning-NRI tax

6. [Cleartax — NRI Status and Taxation](https://cleartax.in/s/nri-status-and-taxation). Detailed walk-through of resident, RNOR, and non-resident categories, including practical examples.
7. [PolicyBazaar — RNOR Status in India: Meaning, Rules & Tax Benefits 2026](https://www.policybazaar.com/investment-plans/rnor/). Plain-English practitioner explainer.
8. [Tata AIA — RNOR In Income Tax: Navigating Tax Rules & Regulations](https://www.tataaia.com/blogs/tax-savings/taxability-of-income-for-rnor-citizens-in-india.html).
9. [Ushma & Associates — NRI Tax Residency Rules Changing: What to Know Before April 2026](https://ushmaassociates.com/nri-tax-residency-rules-changing-what-to-know-before-april-2026/).
10. [India Briefing — Understanding the New Tax Residency Rules for NRIs](https://www.india-briefing.com/news/understanding-the-new-tax-residency-rules-for-nris-36318.html/).

### Practitioner guidance — customs and Transfer of Residence

11. [VisaHQ — India's New Baggage Rules 2026 Raise Duty-Free Allowance for Returning Residents to ₹7.5 Lakh](https://www.visahq.com/news/2026-03-04/in/indias-new-baggage-rules-2026-raise-duty-free-allowance-for-returning-residents-to-75-lakh/).
12. [NRI Information — Transfer of Residence to India, 2026 guide for returning NRIs](https://nriinformation.com/nri-info/transfer-residence).
13. [Jio Worldwide — How to Claim Transfer of Residence (TR) for Duty-Free Moving to India](https://jioworldwide.com/blog/claim-transfer-of-residence-duty-free-moving-to-india/).

### Practitioner guidance — banking redesignation

14. [Arthgyaan — Returning to India? What to do with your NRE and NRO accounts and by when?](https://arthgyaan.com/blog/nre-nro-account-conversion-returning-nri.html).
15. [ICICI Bank — Decoding NRE, NRO and FCNR (B) accounts for NRIs](https://www.icici.bank.in/nri-banking/nriedge/nri-articles/decoding-nre-nro-and-fcnr-accounts-for-non-resident-indians).
16. [Belong — NRE/NRO to Resident Account Conversion Guide for NRIs](https://getbelong.com/blog/returning-nris/nre-account-conversion/).

### Host-country guidance

17. **US — IRS Publication 519**, US Tax Guide for Aliens; **Form 8854** for expatriation; **Form I-407** for green-card abandonment.
18. **UK — HMRC P85** form and the Statutory Residence Test.
19. **Canada — CRA T1161 / NR73** and the deemed-disposition rules under section 128.1 of the Income Tax Act (Canada).
20. **Australia — ATO** cease-residence guidance and the foreign-resident CGT regime.

### Related Diaspora Dreams reporting

21. [The OCI's Guide to India · Part 1 — Property rights for OCI cardholders](/article/oci-property-rights-india-2026-guide).
22. [The OCI's Guide to India · Part 2 — Premier Indian institutes](/article/oci-students-indian-institutes-iit-aiims-ashoka-jgu-2026-guide).
23. [The OCI's Guide to India · Part 3 — Tax for the OCI cardholder](/article/oci-tax-india-2026-guide).
24. [The OCI's Guide to India · Part 4 — Inheritance, wills, and the OCI estate](/article/oci-inheritance-wills-india-2026-guide).

---

*Editorial note: This article is journalism, not relocation advice. The decisions an individual family makes about returning to India turn on facts specific to them — the country of residence, citizenship status, employer arrangements, family situation, foreign-asset profile, and the specific six-month window in which the move falls. Readers should engage a chartered accountant with explicit returning-NRI experience and, where the host-country side involves complex assets, a host-country tax adviser, before acting on the framework summarised above.*`,
};

const authorId = await ensureAuthor();
console.log(`Author id: ${authorId}`);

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
            is_brief=excluded.is_brief, updated_at=excluded.updated_at`,
    args: [
      article.title, article.slug, article.desk, authorId,
      article.hero_image_url, article.hero_caption, article.excerpt,
      article.body_md, "published", 0, 0, 0, 0,
      now, now, now,
    ],
  });
  console.log(`✓ Published: ${article.title}`);
  console.log(`  https://diasporadream.com/article/${article.slug}`);
} catch (e) {
  console.error(`✗ FAILED: ${article.title}`);
  console.error(e);
  process.exit(1);
}
