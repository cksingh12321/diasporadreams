/**
 * Publish 'How OCI students apply to India's premier institutes' to prod Turso.
 *
 * Education desk. Hero from Wikimedia Commons (IIT Delhi Main building by
 * Deeptrivia, CC BY-SA 3.0). Anchor piece for Audience 2 — diaspora kids
 * coming to Indian institutions. Pairs with the OCI property article on the
 * Visas & Law desk as part of the OCI's-guide-to-India series.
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
    "How OCI students apply to India's premier institutes — a guide for diaspora families",
  slug: "oci-students-indian-institutes-iit-aiims-ashoka-jgu-2026-guide",
  desk: "education",
  excerpt:
    "Four pathways into India's best universities for diaspora children — JEE Advanced for IIT, the DASA scheme for NITs, NEET for medicine, and direct application for the private liberal arts schools. Plus the ICCR scholarship overlay, the 4 March 2021 OCI cut-off that splits the rules, and the practical pitfalls.",
  hero_image_url:
    "https://commons.wikimedia.org/wiki/Special:FilePath/IIT%20Delhi%20Main%20building.jpg?width=1600",
  hero_caption:
    "The main building, Indian Institute of Technology Delhi. IITs are the most-asked-about Indian institutions for diaspora children — and have their own admissions track for foreign and OCI applicants. Photo: Deeptrivia / Wikimedia Commons, CC BY-SA 3.0.",
  body_md: `For a diaspora family in Houston whose daughter has finished her A-Levels in Singapore and is wondering whether IIT Delhi will even consider her — or for one in Toronto whose son has just been waitlisted at three Ivy League schools and is suddenly thinking about Ashoka — the question of how an OCI cardholder actually applies to India's premier institutes is one the consultancy industry abroad has no incentive to answer, and the Indian government has no real interest in marketing.

The pathways exist. They are well-defined. They are spread across at least four different schemes, two different examination systems, several different ministries, and a critical distinction — based on when the OCI card was issued — that splits the rule book in two.

Here is what diaspora families actually need to know, in 2026, to send a child to an IIT, an NIT, AIIMS, an IIM, or one of the new wave of private liberal arts universities — Ashoka, Jindal Global, Krea, FLAME — that are quietly reshaping where Indian-origin students choose to be educated.

## The four pathways

Indian higher education for OCI students sits, broadly, on four pathways:

1. **JEE Advanced direct** — for the Indian Institutes of Technology (IITs)
2. **DASA — Direct Admission of Students Abroad** — for the National Institutes of Technology (NITs), the Indian Institutes of Information Technology (IIITs), the Schools of Planning and Architecture (SPAs), and other Centrally Funded Technical Institutions
3. **NEET-UG via MCC counselling** — for medical seats including the All India Institutes of Medical Sciences (AIIMS)
4. **Direct application** — for private universities like Ashoka, Jindal Global (JGU), Krea, and FLAME

Sitting on top of all four, like a separate overlay, is the **ICCR scholarship scheme** — full or partial scholarships for foreign-national and certain OCI/PIO students, administered by the Indian Council for Cultural Relations.

Each pathway has its own eligibility logic. We take them in order.

## Pathway 1 — JEE Advanced for IIT admission

The Indian Institutes of Technology, India's twenty-three flagship engineering and science institutions, **do not participate in the DASA scheme**. They run their own admissions process based on the Joint Entrance Examination (Advanced) — the same examination Indian-national students sit, with a different track for foreign candidates.

For [JEE Advanced 2026](https://jeeadv.ac.in/foreign.html):

- **Foreign nationals and OCI/PIO (F) candidates** apply directly for JEE Advanced. Critically, foreign-national candidates **are not required to write JEE Main** before JEE Advanced — they may register for JEE Advanced directly, subject to satisfying the eligibility conditions. This is a significant relaxation compared to the Indian-national route, which requires qualifying via JEE Main first.
- **The seats are supernumerary** — up to 10 per cent of the total seats of the respective IIT, programme-wise, are reserved for foreign and OCI/PIO (F) candidates. These are *in addition to* the standard 2,50,000 Indian-national candidates who qualify for JEE Advanced.
- A foreign or OCI/PIO (F) candidate is allotted a seat if their Common Rank List (CRL) rank is **at least as good as the closing rank of the OPEN gender-neutral pool** for that programme. The bar is the GEN-category cut-off, applied to a supernumerary seat.
- **Age and attempt rules differ.** Foreign/OCI candidates have **three attempts in three consecutive years** (compared with two for Indian nationals), and the age limit is the year-2001-born cohort for the 2026 cycle.
- Registration for foreign and OCI-F candidates for JEE Advanced 2026 ran from **6 April to 2 May 2026** — the dates are published annually on the JEE Advanced site.

The single most important detail for diaspora families is the **OCI date cut-off**, which we cover in detail later in this piece. In summary: an OCI cardholder whose card was issued **before 4 March 2021** may choose between applying as a foreign national or being treated at par with Indian nationals. An OCI cardholder whose card was issued **on or after 4 March 2021** is treated as a foreign national for JEE Advanced purposes.

## Pathway 2 — DASA for NITs, IIITs and SPAs

The Direct Admission of Students Abroad scheme is the entry route into the rest of India's centrally-funded technical institutions: the 31 NITs, the 25 IIITs (Indian Institutes of Information Technology), the Schools of Planning and Architecture (SPAs), the Indian Institute of Engineering Science and Technology (IIEST) at Shibpur, and other Centrally Funded Technical Institutions (CFTIs).

DASA 2026 is coordinated by **NIT Calicut**, with information published at the official portals [dasanit.org](https://www.dasanit.org/) and the [DASA UG admissions page](https://ugadmissions.iiit.ac.in/dasa/).

Key features:

- **Eligible applicants:** Foreign nationals, NRIs, OCIs, and PIOs are eligible, as are Indian nationals who completed Class 11 and Class 12 abroad. The schooling-abroad route matters — it opens the scheme to Indian-citizen kids who have grown up in the diaspora without OCI status.
- **JEE Main is compulsory** for DASA undergraduate admissions, unlike the JEE Advanced route for IITs which exempts foreign nationals.
- **Tuition fees** for the 2026 cycle for non-SAARC students sit at around **US$4,000 per semester**. Applicants under the **Children of Indian Workers in Gulf countries (CIWG)** sub-quota pay the same fees as Indian-national students — roughly ₹62,500 per semester. A non-refundable **registration fee of US$300** applies in all cases.
- The scheme typically caps DASA seats at **15 per cent of the sanctioned intake** of each participating institution, with the actual number varying programme by programme.

The DASA scheme is the largest single channel through which diaspora families place children in India's engineering institutes. The NITs in particular — Trichy, Warangal, Surathkal, Calicut, Allahabad, Rourkela — offer engineering education at fees substantially below comparable US or UK programmes, with degrees that carry real weight in Indian recruiting and reasonable acceptance in global postgraduate programmes.

## Pathway 3 — NEET-UG and the medical seats

Medicine is where the rules are tightest, and where the most diaspora-family confusion lives.

The headline reality, [as the All India Institutes of Medical Sciences confirms](https://www.testprepkart.com/neet/blog/aiims-nri-quota), is this: **AIIMS has no NRI quota, no state quota, no management quota.** Admission to AIIMS MBBS programmes is purely merit-based on NEET-UG ranks, with the Medical Counselling Committee (MCC) running centralised counselling for the 100 per cent All India Quota.

What this means for OCI families:

- **An OCI cardholder seeking admission to AIIMS MBBS must take NEET-UG**, qualify with a rank that competes with Indian-national candidates, and apply through MCC counselling for All India Quota seats.
- A small number of **Foreign National seats — seven, in total, across all AIIMS campuses, mostly at AIIMS New Delhi** — are reserved separately for foreign citizens. The fee for the entire AIIMS MBBS programme via the Foreign National route runs at approximately **US$75,000**, compared with the heavily subsidised ₹40,000–₹50,000 total fee for the All India Quota seats.
- The MCC has clarified that the **Foreign National seats are not for NRIs**. They are for foreign nationals and certain eligible OCI applicants only.

For diaspora families considering medical seats outside AIIMS — at state medical colleges, deemed universities, and private colleges — the rules diverge sharply by institution and by state. The **NRI / Management quota** that operates at many private medical colleges is a separate market entirely, with fees running to tens of crores across the five-year programme and with documentation requirements (proof of NRI sponsorship, NEET qualification, state-specific quotas) that vary case by case. Conservative legal and educational advice errs on the side of getting institution-specific written confirmation before committing.

The general rule remains: **NEET-UG is non-negotiable**, even for OCI applicants. There is no pathway into Indian medical education that bypasses it.

## Pathway 4 — direct application to private liberal arts universities

The fastest-growing pathway for diaspora-family applicants — and the one that requires the least exam preparation in India's gruelling competitive-exam culture — is direct application to the wave of private universities founded in the past fifteen years.

Three institutions, in particular, have become the diaspora-friendly default:

- **[Ashoka University](https://www.ashoka.edu.in/admissions/undergraduate-international-students/)** — Sonipat, Haryana. Multidisciplinary liberal arts, with a dedicated International Students application track. Ashoka explicitly encourages international applicants to apply in Rounds 1 and 2 to leave time for visa and travel logistics. The international student community draws from over 20 countries — including Bangladesh, Kenya, Bhutan, Nepal, UAE, Afghanistan, Brazil, and others — and the OCI/PIO application sits as a sub-category alongside Foreign National applications.
- **[O.P. Jindal Global University (JGU)](https://www.jgu.edu.in/)** — Sonipat, Haryana. Particularly active in international recruitment, with a dedicated International Admissions Office. JGU accepts **SAT scores** as part of its admissions process through the College Board's India Global Higher Education Alliance — a route that aligns well with diaspora applicants who have already prepared SATs for US college applications.
- **[Krea University](https://krea.edu.in/)** — Sri City, Andhra Pradesh. Multidisciplinary liberal arts under the School of Interwoven Arts and Sciences (SIAS) model, with a Double Major structure. Smaller cohort, careful curation.

Add **FLAME University** (Pune), **Symbiosis** (Pune), and increasingly **Plaksha** (Mohali, for technology-focused undergraduate degrees) to the broader landscape.

The application process at all of these is the kind of process diaspora families recognise from US college admissions: an application form, personal essays, letters of recommendation, academic transcripts, sometimes a personal interview, and a category declaration (Foreign National / OCI / PIO / NRI / Indian) for fee and quota purposes. SATs, ACTs, predicted A-Level results, and IB scores are commonly accepted in lieu of Indian national tests like CUET — though CUET is also an entry route at several of these institutions.

Tuition at these private universities runs higher than at the IITs and NITs — typically **₹8 lakh to ₹15 lakh per year** for the undergraduate programme — but remains substantially below comparable US or UK degree costs, particularly when factoring in living costs and currency considerations.

## The ICCR scholarship overlay

Independent of the four pathways, the **Indian Council for Cultural Relations (ICCR)** administers a portfolio of fully-funded and partially-funded scholarship schemes for foreign-national and certain OCI/PIO students.

For the [2026–27 academic year](https://a2ascholarships.iccr.gov.in/assets/site/docs/Policy_Guidelines.pdf), the headline ICCR rules for OCI/PIO applicants are:

- Applicants with PIO/OCI status **must have completed schooling (up to Class XII) abroad** — not in India.
- Applicants must **not have been studying in India for at least three years** before the application (for postgraduate courses) or **five years** (for PhD courses).
- **Minimum age 18, maximum age 40** for undergraduate, postgraduate and diploma courses; maximum age 50 for PhD.
- **Passport validity of at least two years** as of 1 July 2026.
- English fluency required; applicants submit a 500-word essay in English during the application.
- Applications are accepted online through the **[ICCR A2A Scholarship Portal](https://a2ascholarships.iccr.gov.in/)**, with the 2026–27 window opening 27 February 2026.
- Applicants can list **up to five universities or institutes and courses** in order of priority.
- Successful applicants must procure **medical insurance** with a minimum sum assured of ₹5 lakh per annum.

The ICCR scheme is the single largest source of diaspora-friendly scholarship funding for Indian higher education. The five-year-prior-non-residence rule, however, means that an OCI child who has spent the last several years in India — at a Doon, Mayo or Welham — is not eligible. The scheme is designed for diaspora children who have been raised abroad.

## The 4 March 2021 cut-off, again

Readers of our [previous piece on OCI property rights](/article/oci-property-rights-india-2026-guide) will recognise the date. **The 4 March 2021 Ministry of Home Affairs notification S.O. 1050(E)**, which redrew the OCI cardholder's rights across multiple categories, also produced the cut-off that now splits the Indian-institute admissions rule book in two.

For JEE Advanced 2026 — and by extension, IIT admissions — the position is:

- **OCI/PIO cardholders who obtained their cards before 4 March 2021** have the option of applying for JEE Advanced **either as foreign nationals or at par with Indian nationals**. If they choose the Indian-national route, they are governed by the Indian-national eligibility rules (including the requirement to qualify via JEE Main first), and are placed in the OPEN category in the Common Rank List.
- **OCI/PIO cardholders who obtained their cards on or after 4 March 2021** are treated as foreign nationals only. They apply directly to JEE Advanced, compete for supernumerary seats, and are subject to the foreign-national eligibility rules.

For DASA, ICCR, and the private universities, the date cut-off operates less starkly — but the underlying principle is the same: OCI cards issued after 4 March 2021 carry foreign-national status for admissions purposes, while pre-cut-off cards retain certain Indian-national options.

For diaspora families, the practical implication is that **the OCI card's issue date appears on every application document** — and the card-issue date should be checked early in the planning cycle, because it determines which examination, which application route, and which fee structure applies.

## Five practical pitfalls

In rough order of how often they cost diaspora families money, time, or a place:

**1. Assuming IIT participates in DASA.** It does not. An OCI family that prepares their child for JEE Main on the assumption that DASA covers IIT discovers, often too late, that the IIT route requires JEE Advanced through the foreign-national track, with a different examination, different dates, and different paperwork.

**2. Missing the ICCR five-year non-residence rule.** A child who has spent the last several years at a boarding school in India — at the Doon, Mayo, Welham, or any Indian school — is not eligible for ICCR scholarships, regardless of the family's overseas residence.

**3. Confusing the AIIMS Foreign National seat with the NRI seat.** AIIMS has **no NRI quota**. The seven Foreign National seats are merit-based and limited to specific eligible categories. Families who apply expecting an NRI route at AIIMS find none.

**4. Documentation surprises.** Indian institutional applications routinely require a passport, the OCI card itself (both pages), academic certificates, school-leaving certificates, Class X and XII marksheets, transcripts in a specific format, and — for foreign-school applicants — equivalence certificates from the **Association of Indian Universities (AIU)**. The AIU equivalence process alone can take 6 to 12 weeks and should be started months ahead of the application deadline.

**5. The fee-structure shock.** Even when the headline tuition fee at an Indian institute is modest — ₹62,500 per semester at a DASA-CIWG seat, or ₹40,000–₹50,000 for an entire AIIMS MBBS programme — the practical cost of education in India includes hostel fees, mess fees, books, transport, deposits, and (for non-Indian-resident parents) the cost of return visits, guardianship arrangements, and India-based bank account setup. Plan the all-in cost, not the headline cost.

## The bottom line

For diaspora families considering an Indian higher education for their children, the headline finding is unambiguous: **the pathways exist, they are well-documented, and they accommodate the OCI / PIO / NRI / foreign-national distinction at every stage**.

The work is in matching the child to the right pathway:

- **IITs** — JEE Advanced, foreign or OCI-F track, supernumerary 10 per cent of seats.
- **NITs, IIITs, SPAs, CFTIs** — JEE Main plus DASA, around 15 per cent of seats.
- **AIIMS MBBS** — NEET-UG, All India Quota via MCC. Seven Foreign National seats only, separately.
- **Ashoka, JGU, Krea, FLAME, Plaksha** — direct application, often with SAT acceptance.
- **ICCR scholarships** — overlaid across all the above, subject to schooling-abroad and prior-non-residence rules.

The fees are markedly lower than US or UK equivalents. The competition for seats is, in many cases, intense — but the supernumerary route and the schemes operating alongside it mean a diaspora child does not compete directly with the full Indian-national applicant pool.

That arithmetic, alongside the cultural, linguistic, and identity benefits that some diaspora families choose for their children, is why the reverse-flow stream — diaspora kids returning to India for higher education — is the quietly growing part of the Indian-origin migration story that nobody has been writing about.

We will be writing about it.

---

## Annexure — Sources

### Primary admissions portals and official documentation

1. [JEE (Advanced) 2026 — Information for Foreign / OCI-F candidates](https://jeeadv.ac.in/foreign.html), IIT Roorkee (organising institute).
2. [Direct Admission of Students Abroad (DASA) 2026 — official portal](https://www.dasanit.org/), NIT Calicut (coordinating institute).
3. [DASA UG Admissions information page](https://ugadmissions.iiit.ac.in/dasa/), IIIT Hyderabad.
4. [Indian Council for Cultural Relations — A2A Scholarship Portal](https://a2ascholarships.iccr.gov.in/) and the [ICCR Scholarship Guidelines / Rules for Foreign Students, 2026–27](https://a2ascholarships.iccr.gov.in/assets/site/docs/Policy_Guidelines.pdf).
5. [Medical Counselling Committee (MCC) — official portal](https://mcc.nic.in/), Directorate General of Health Services, Ministry of Health and Family Welfare.
6. [National Testing Agency (NTA) — JEE Main and NEET-UG official portals](https://nta.ac.in/).

### Institutional admissions pages

7. [Ashoka University — Undergraduate International Students Admissions](https://www.ashoka.edu.in/admissions/undergraduate-international-students/).
8. [O.P. Jindal Global University — Admissions](https://www.jgu.edu.in/admissions/).
9. [Krea University — Undergraduate Admissions](https://krea.edu.in/admissions/).
10. [Indian Institute of Technology Delhi — International Admissions](https://home.iitd.ac.in/admission-info.php).
11. [All India Institute of Medical Sciences, New Delhi](https://www.aiims.edu/) — institutional portal for foreign-national MBBS seats.

### Regulatory and policy notifications

12. **Ministry of Home Affairs Notification S.O. 1050(E), dated 4 March 2021** — specifies the rights of OCI cardholders, including the cut-off that splits admissions eligibility before and after the date. Referenced in the previous Diaspora Dreams piece on [OCI property rights](/article/oci-property-rights-india-2026-guide).
13. **National Medical Commission Act, 2019**, and subsequent NMC regulations on medical admissions and foreign medical degree equivalence.
14. **Association of Indian Universities (AIU)** — [Equivalence of Foreign Qualifications](https://www.aiu.ac.in/equivalence.php), the body issuing equivalence certificates required for foreign-school applicants to Indian universities.

### Practitioner guidance and secondary commentary

15. ["DASA Scheme Complete Guide — Direct Admission for Foreign Students"](https://satheejee.iitk.ac.in/article/engineering/dasa_scheme_complete_guide/) — practitioner explainer hosted at IIT Kanpur.
16. ["JEE for Foreign Nationals — Complete Admission Guide"](https://satheejee.iitk.ac.in/article/engineering/jee_for_foreign_nationals_complete_guide/) — practitioner explainer on the foreign-national IIT route.
17. ["PIO, OCI Card Holders Admission Options in IIT JEE Advanced"](https://www.askiitians.com/iit-jee/main/news/pio-and-oci-card-holders-admission-options-in-iit-jee-advanced.html) — commentary on the pre-and-post 4 March 2021 distinction.
18. ["AIIMS NRI Quota Admissions, Seats And Fee"](https://www.testprepkart.com/neet/blog/aiims-nri-quota) — clarification that AIIMS has no NRI quota.
19. ["NRI Quota DASA / CIWG Scheme Explained For NRI Students"](https://www.testprepkart.com/jee/blog/nri-quota-dasa-ciwg-scheme-explained-for-nri-students) — explainer on the Children of Indian Workers in Gulf countries sub-quota.

---

*Editorial note: This article is journalism, not admissions advice. Indian institutional admissions rules change frequently — fee structures are revised annually, eligibility provisions are amended by regulatory authorities, and individual institutions publish year-specific guidelines that vary from the headline framework summarised here. Diaspora families should consult the official admissions portal of the specific institution under consideration, and where in doubt, engage an Indian education-admissions consultant or the relevant institution's international admissions office directly, before acting on any of the framework set out above.*`,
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
