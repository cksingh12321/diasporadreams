/**
 * Education-beat consolidation: fold 5 thin, cannibalising student-visa news
 * briefs into 2 strong evergreen anchors, then 301-redirect + draft them.
 *   US anchor  = us-four-year-student-visa-rule-2026-indian-students
 *   Global anchor = indian-students-study-abroad-2026-four-doors
 * Every folded fact is carried from the briefs' own sourced reporting. Also fixes
 * the opt-fee inbound link and the orphaned "beyond the big four" guide. Idempotent.
 */
import { createClient } from "@libsql/client";
const db = createClient({ url: process.env.TURSO_DATABASE_URL, authToken: process.env.TURSO_AUTH_TOKEN });
async function run(sql, args = []) {
  for (let i = 0; i < 6; i++) {
    try { return await db.execute({ sql, args }); }
    catch (e) { if (i === 5) throw e; await new Promise(r => setTimeout(r, 3000)); }
  }
}
const now = new Date().toISOString();
async function edit(slug, marker, from, to) {
  const r = await run("SELECT body_md FROM articles WHERE slug=?", [slug]);
  if (!r.rows.length) { console.log("  ! missing:", slug); return; }
  let b = r.rows[0].body_md;
  if (b.includes(marker)) { console.log("  = already folded:", slug, "/", marker.slice(0, 24)); return; }
  if (!b.includes(from)) { console.log("  !! anchor text NOT FOUND in", slug, "for", marker.slice(0, 24)); return; }
  b = b.replace(from, to);
  await run("UPDATE articles SET body_md=?, updated_at=? WHERE slug=?", [b, now, slug]);
  console.log("  + folded into", slug, ":", marker.slice(0, 30));
}

const US = "us-four-year-student-visa-rule-2026-indian-students";
const FOUR = "indian-students-study-abroad-2026-four-doors";

// ---- fold into US anchor ----
await edit(US, "352,644",
  "according to the Institute of International Education's [Open Doors report](https://opendoorsdata.org/). And Indian students are concentrated precisely where the four-year cap bites",
  "according to the Institute of International Education's [Open Doors report](https://opendoorsdata.org/). Even so, the intake has begun to slip: the number of Indian students in the US fell to 352,644 by February 2026, down 6.9% from a year earlier, per US enrolment data reported by *Business Standard* — the first such decline in years. And Indian students are concentrated precisely where the four-year cap bites");
await edit(US, "visa integrity fee",
  "- **Budget for it.** Extension fees and, potentially, legal help are now part of the true cost of a multi-year American degree.",
  "- **Budget for it.** A new **$250 “visa integrity fee”** now applies to the F-1 visa itself, and extension fees and, potentially, legal help are part of the true cost of a multi-year American degree, [advisers tracking the change note](https://www.selectyouruniversity.com/blog/study-abroad-2026-visa-changes-indian-students).");

// ---- fold into Four Doors anchor ----
await edit(FOUR, "roughly 61% in 2025",
  "For America, the squeeze sits after the degree, not before it. Getting in to study is still the easy part; building a life afterwards is where the wall has gone up.",
  "For America, the squeeze is now at both ends. Getting the visa has grown markedly harder — F-1 refusals for Indian applicants have climbed to roughly 61% in 2025, up from 36% in 2023 and against about 9% for Europeans, [State Department data compiled by Shorelight shows](https://www.imfs.co.in/study-abroad-in-2026-is-america-losing-its-edge/). But the deeper wall sits after the degree.");
await edit(FOUR, "31% in three years",
  "outbound university enrolment [fell 5.7% in 2025](https://monitor.icef.com/2025/12/the-number-of-indian-students-abroad-fell-in-2025/), the first decline after three straight years of growth.",
  "outbound university enrolment [fell 5.7% in 2025](https://monitor.icef.com/2025/12/the-number-of-indian-students-abroad-fell-in-2025/), the first decline after three straight years of growth. By a broader count the fall is steeper still: the number leaving India each year dropped from 9.08 lakh in 2023 to 6.26 lakh in 2025 — about 31% in three years — [Business Standard reported](https://www.business-standard.com/immigration/indian-students-going-abroad-fall-31-in-3-years-as-visa-rules-tighten-126021200374_1.html), with study-abroad remittances sinking to an eight-year low, even as India clears foreign universities to open campuses at home in GIFT City and beyond.");
await edit(FOUR, "highest visa-risk tier",
  "Australia is not waiting for skilled young Indians to find the form. It is going looking for them.",
  "Australia is not waiting for skilled young Indians to find the form. It is going looking for them. The welcome is not unconditional, though: it has moved India into its highest visa-risk tier and lifted the Subclass 500 student-visa fee to AUD 2,000.");
await edit(FOUR, "Student Direct Stream",
  "Diploma and certificate students took the damage; degree students were largely spared.",
  "Diploma and certificate students took the damage; degree students were largely spared, though the fast-track Student Direct Stream that once sped Indian applications was scrapped.");

// ---- repoint the opt-fee inbound link ----
const rep = await run(
  "UPDATE articles SET body_md=REPLACE(body_md, ?, ?), updated_at=? WHERE slug='opt-100000-dollar-fee-proposal-students-2026' AND body_md LIKE ?",
  ["/article/indian-students-us-decline-2026-four-year-rule", "/article/" + US, now, "%indian-students-us-decline-2026-four-year-rule%"]);
console.log("repointed opt-fee inbound link, rows:", rep.rowsAffected);

// ---- fix the orphaned "beyond the big four" guide ----
const beyond = "/article/indian-students-beyond-big-four-germany-ireland-france-2026";
const wr = await run("SELECT body_md FROM articles WHERE slug='the-crossing-where-to-study-abroad-2026'");
if (wr.rows.length && !wr.rows[0].body_md.includes(beyond)) {
  const nb = wr.rows[0].body_md.trimEnd() + "\n\n*Where they're actually going now: [beyond the Big Four — Germany, Ireland and France](" + beyond + ").*";
  await run("UPDATE articles SET body_md=?, updated_at=? WHERE slug='the-crossing-where-to-study-abroad-2026'", [nb, now]);
  console.log("linked orphan 'beyond the big four' from where-to-study");
}

// ---- draft the 5 merged briefs ----
const merged = [
  "indian-students-us-decline-2026-four-year-rule",
  "us-250-visa-integrity-fee-students-2026",
  "f1-visa-refusal-rate-indian-students-2026-study-abroad-shift",
  "indian-students-abroad-fall-31-percent-2026",
  "australia-canada-uk-student-visa-tighten-2026",
];
let drafted = 0;
for (const s of merged) {
  const r = await run("UPDATE articles SET status='draft', updated_at=? WHERE slug=? AND status='published'", [now, s]);
  drafted += r.rowsAffected;
}
console.log("briefs set to draft:", drafted, "/ 5");
