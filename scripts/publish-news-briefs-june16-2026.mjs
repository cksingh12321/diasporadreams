/**
 * Fresh In-Brief batch — 16 June 2026 (first batch on the new diasporadreams.com domain).
 * 3 source-verified briefs. is_brief = 1. Free/licensed photos.
 * Idempotent: ON CONFLICT(slug) DO UPDATE.
 */
import { createClient } from "@libsql/client";
const db = createClient({ url: process.env.TURSO_DATABASE_URL, authToken: process.env.TURSO_AUTH_TOKEN });

async function ensureAuthor() {
  const r = await db.execute({ sql: "SELECT id FROM authors WHERE slug = ?", args: ["diasporadreams-newsroom"] });
  if (r.rows.length > 0) return Number(r.rows[0].id);
  const ins = await db.execute({ sql: "INSERT INTO authors (name, slug, bio) VALUES (?, ?, ?) RETURNING id",
    args: ["Diaspora Dreams Newsroom", "diasporadreams-newsroom", "The editorial collective at Diaspora Dreams."] });
  return Number(ins.rows[0].id);
}

const u = (id) => `https://images.unsplash.com/${id}?w=1600&q=80&auto=format&fit=crop`;

const articles = [
  {
    title: "India extends OCI eligibility to 5th- and 6th-generation Tamils in Sri Lanka",
    slug: "oci-eligibility-sri-lanka-tamils-fifth-sixth-generation-2026",
    desk: "heritage",
    hero: u("photo-1756286477454-258a405f19fe"),
    hero_caption: "Tea pickers in the hill country. Sri Lanka's Indian-origin Tamils are largely descendants of labourers brought to work the island's tea estates. Photo: Nuno Alves / Unsplash.",
    excerpt: "Part of a long-sought reform: India has widened Overseas Citizen of India eligibility past the old fourth-generation limit, opening lifelong, visa-free ties to India for the descendants of Sri Lanka's plantation labourers.",
    body_md: `India has expanded **Overseas Citizen of India (OCI)** eligibility to the **fifth and sixth generations** of Indian-origin Tamils in Sri Lanka, [announced on 20 April 2026](https://www.envoyglobal.com/news-alert/india-expands-oci-eligibility-for-5th-and-6th-generation-indian-origin-tamils-in-sri-lanka/), lifting a cap that had stood at the fourth generation.

The beneficiaries are Sri Lanka's **"Hill Country" or estate Tamils** — descendants of labourers carried from southern India in the nineteenth and early twentieth centuries to work the island's tea and coffee plantations, a community long shadowed by statelessness and thin paperwork. OCI status grants lifelong, visa-free entry to India and the right to live and work there.

Recognising that many lack documents to prove descent, India has also **simplified the evidence required**: applicants may now rely on Sri Lankan government lineage certificates, old India–Sri Lanka passports issued to ancestors, or records held by the Indian High Commission in Colombo and the Assistant High Commission in Kandy.

It is a quiet but significant act of diaspora policy — extending India's modern citizenship-adjacent status to one of the oldest and most overlooked branches of its emigrant family.

---

*Sources: [Envoy Global](https://www.envoyglobal.com/news-alert/india-expands-oci-eligibility-for-5th-and-6th-generation-indian-origin-tamils-in-sri-lanka/) · [VisaHQ](https://www.visahq.com/news/2026-05-07/in/oci-eligibility-widened-to-5th-6th-generation-indian-origin-tamils-in-sri-lanka/).*`,
  },
  {
    title: "H-1B interview slots in India are booked into 2027",
    slug: "h1b-visa-appointment-backlog-india-2026",
    desk: "visas-law",
    hero: u("photo-1586441133374-ed1cb4007a47"),
    hero_caption: "A passport with a boarding pass. H-1B interview appointments in India are now booked out into 2027. Photo: CardMapr.nl / Unsplash.",
    excerpt: "The squeeze on H-1B visa stamping has deepened: appointment inventory at US consulates in India is full through 2026, the interview-waiver 'dropbox' is gone, and lawyers are warning workers not to leave the US just to get stamped.",
    body_md: `The bottleneck in **H-1B visa stamping** for Indian workers has tightened sharply. As of early 2026, regular H-1B appointment inventory at US consulates in India was [effectively booked through the rest of the year](https://www.visaverge.com/h1b/h-1b-visa-stamping-dates-open-in-india-immigration-expert-advises-against-us-travel/), with the earliest fresh dates pushed out to **May 2027**.

Two changes drove the jam. The interview-waiver **"dropbox" route ended** (effective 2 September 2025), pushing nearly all applicants back into **in-person consular interviews**, and added security and social-media vetting has slowed each case further. Indians, who hold the large majority of H-1B visas, feel it most.

Immigration lawyers are issuing an unusual warning: **do not leave the United States solely to get stamped.** A valid I-797 approval lets an H-1B holder *work* inside the US, but it does not guarantee **re-entry** if a stamping appointment slips or a security check drags on — risking weeks stranded abroad.

For the Indian-American tech workforce, the message for 2026 is blunt: if you don't have to leave the country, don't.

---

*Sources: [VisaVerge](https://www.visaverge.com/h1b/h-1b-visa-stamping-dates-open-in-india-immigration-expert-advises-against-us-travel/).*`,
  },
  {
    title: "Four Indian-American researchers named 2026 Sloan Fellows",
    slug: "indian-american-researchers-2026-sloan-fellows",
    desk: "education",
    hero: u("photo-1576670262660-05cf76d53da3"),
    hero_caption: "A researcher at a microscope. Four scientists of Indian origin were named 2026 Sloan Research Fellows. Photo: National Cancer Institute / Unsplash.",
    excerpt: "The Indian-American presence in American science was underscored again as four researchers of Indian origin made the 2026 class of Sloan Research Fellows — one of the most coveted early-career honours in the field.",
    body_md: `Four Indian-American researchers are among the **126 recipients of the 2026 Sloan Research Fellowships**, [one of the most prestigious early-career awards in North American science](https://americanbazaaronline.com/2026/02/25/4-indian-american-researchers-named-2026-sloan-research-fellows-475804/). They are **Aayush Jain, Arun Kumar Kuchibhotla and Aditi Raghunathan** of Carnegie Mellon University, and **Anand Natarajan** of MIT — working across computer science, statistics and quantum computing.

Awarded by the Alfred P. Sloan Foundation to outstanding researchers in the first years of their careers, the fellowships are widely read as a marker of future scientific leadership, and carry a research grant. The strong Indian-origin presence in the class fits a now-familiar pattern across American academia.

It was not the year's only recognition: the bioengineer **Tejal Desai** was elected a Fellow of the American Association for the Advancement of Science (AAAS), a lifetime distinction. Together the honours are another data point in the outsized role the Indian diaspora plays in the laboratories and lecture halls of the United States.

---

*Sources: [American Bazaar — Sloan Fellows](https://americanbazaaronline.com/2026/02/25/4-indian-american-researchers-named-2026-sloan-research-fellows-475804/) · [American Bazaar — Tejal Desai, AAAS](https://americanbazaaronline.com/2026/04/06/indian-american-researcher-tejal-desai-elected-aaas-fellow-478301/).*`,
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
      sql: `INSERT INTO articles (title, slug, desk, author_id, hero_image_url, hero_caption, excerpt, body_md, status, is_cover, is_in_conversation, is_sponsored, is_brief, published_at, created_at, updated_at)
            VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
            ON CONFLICT(slug) DO UPDATE SET title=excluded.title, desk=excluded.desk, author_id=excluded.author_id, hero_image_url=excluded.hero_image_url, hero_caption=excluded.hero_caption, excerpt=excluded.excerpt, body_md=excluded.body_md, status=excluded.status, is_brief=excluded.is_brief, updated_at=excluded.updated_at`,
      args: [a.title, a.slug, a.desk, authorId, a.hero, a.hero_caption, a.excerpt, a.body_md, "published", 0, 0, 0, 1, ts, ts, ts],
    });
    ok++; console.log(`✓ ${a.desk.padEnd(12)} ${a.title.slice(0, 55)}`);
  } catch (e) { console.error(`✗ ${a.slug}: ${e.message}`); }
}
console.log(`\n${ok}/${articles.length} briefs published.`);
