/**
 * Publish the late-Aug 2026 slate:
 *   COVER  — H-1B/L-1 biometric fee reaches renewals (flips is_cover)
 *   BRIEF  — OPT $100k fee under White House review
 *   BRIEF  — Forms 15CA/15CB renamed 145/146
 *   FEATURE— India–UK FTA (CETA) and the diaspora
 * Also appends a 145/146 update note + link to the repatriation guide body.
 * Idempotent (ON CONFLICT slug). body_md from scripts/drafts-aug2026/.
 */
import { createClient } from "@libsql/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));
const md = (f) => readFileSync(join(__dir, "drafts-aug2026", f), "utf8").trim();
const db = createClient({ url: process.env.TURSO_DATABASE_URL, authToken: process.env.TURSO_AUTH_TOKEN });
async function run(sql, args) {
  for (let i = 0; i < 6; i++) {
    try { return await db.execute({ sql, args }); }
    catch (e) { if (i === 5) throw e; await new Promise(r => setTimeout(r, 3000)); }
  }
}
async function ensureAuthor() {
  const ex = await run("SELECT id FROM authors WHERE slug=?", ["diasporadreams-newsroom"]);
  if (ex.rows.length) return Number(ex.rows[0].id);
  const r = await run("INSERT INTO authors (name, slug, bio) VALUES (?,?,?) RETURNING id",
    ["Diaspora Dreams Newsroom", "diasporadreams-newsroom", "The editorial collective at Diaspora Dreams."]);
  return Number(r.rows[0].id);
}

const items = [
  { cover:true, brief:false, file:"cover-h1b-renewal-fee.md",
    title:"H-1B renewals get costlier: the new US fee that hits Indians from September 2026",
    slug:"h1b-l1-biometric-fee-renewals-september-2026-indians",
    desk:"visas-law", regions:["north-america"],
    hero:"/article-img/heroes/h1b-l1-renewal-fee-eisenhower-eob.jpg",
    hero_caption:"The Dwight D. Eisenhower Executive Office Building in Washington, which houses the Office of Management and Budget, where the administration's new H-1B and OPT fee proposals are under review. Photo: Almonroth / Wikimedia Commons (CC BY-SA 3.0).",
    excerpt:"A new US rule adds about $4,000 to the cost of extending an H-1B visa from 9 September 2026 — hitting renewals, not just new hires. With fresh petition and OPT fees under White House review, the squeeze on Indian professionals is moving to the cost of staying." },
  { cover:false, brief:true, file:"brief-opt-100k-fee.md",
    title:"US weighs a $100,000 OPT fee: what it means for Indian students",
    slug:"opt-100000-dollar-fee-proposal-students-2026",
    desk:"visas-law", regions:["north-america"],
    hero:"/article-img/heroes/opt-fee-graduation-students.jpg",
    hero_caption:"Graduates at a US university commencement. For many Indian students, Optional Practical Training is the bridge from an American degree to a first job. Photo: public domain / Wikimedia Commons.",
    excerpt:"Washington has sent a proposed fee on Optional Practical Training — reportedly as high as $100,000 — to the White House for review. OPT is the bridge from a US degree to a first job for hundreds of thousands of Indian students. What it would mean." },
  { cover:false, brief:true, file:"brief-form-145-146.md",
    title:"Form 15CA/15CB is now Form 145/146: what NRIs need to know in 2026",
    slug:"form-145-146-replaces-15ca-15cb-2026-nri",
    desk:"business", regions:["north-america","uk-europe","gulf","asia-pacific"],
    hero:"/article-img/heroes/form-145-146-income-tax-aaykar-bhavan.jpg",
    hero_caption:"The Income Tax Department's Aaykar Bhavan. From 1 April 2026, Forms 15CA and 15CB — filed before sending money abroad — were renumbered 145 and 146. Photo: DesiBoy101 / Wikimedia Commons (CC BY 4.0).",
    excerpt:"From 1 April 2026, Form 15CA became Form 145 and Form 15CB became Form 146 under the Income-tax Act, 2025. For NRIs and OCIs sending money out of India, the process is unchanged — only the form numbers are new. What to file now." },
  { cover:false, brief:false, file:"feature-india-uk-fta.md",
    title:"India–UK trade deal (CETA): what it changes for the diaspora in 2026",
    slug:"india-uk-free-trade-agreement-diaspora-2026",
    desk:"business", regions:["uk-europe"],
    hero:"/article-img/heroes/india-uk-fta-container-port.jpg",
    hero_caption:"A container port. Under the India–UK trade agreement in force since July 2026, 99% of Indian goods enter Britain duty-free. Photo: James R. Tourtellotte / U.S. CBP (public domain) / Wikimedia Commons.",
    excerpt:"The India–UK trade agreement, in force since 15 July 2026, cuts tariffs on 99% of Indian goods — but its biggest effect on the diaspora is a deal that spares Indian professionals in Britain years of double National Insurance. What CETA means." },
];

const authorId = await ensureAuthor();
const now = new Date().toISOString();

// 1) demote the current cover
const flip = await run("UPDATE articles SET is_cover=0, updated_at=? WHERE is_cover=1", [now]);
console.log("demoted previous cover(s):", flip.rowsAffected);

// 2) upsert the four
for (const a of items) {
  await run(
    `INSERT INTO articles
       (title, slug, desk, author_id, hero_image_url, hero_caption, excerpt,
        body_md, status, is_cover, is_in_conversation, is_sponsored, is_brief,
        regions, cover_at, published_at, created_at, updated_at)
     VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
     ON CONFLICT(slug) DO UPDATE SET
       title=excluded.title, desk=excluded.desk, author_id=excluded.author_id,
       hero_image_url=excluded.hero_image_url, hero_caption=excluded.hero_caption,
       excerpt=excluded.excerpt, body_md=excluded.body_md, status=excluded.status,
       is_cover=excluded.is_cover, is_brief=excluded.is_brief, regions=excluded.regions,
       cover_at=excluded.cover_at, updated_at=excluded.updated_at`,
    [
      a.title, a.slug, a.desk, authorId, a.hero, a.hero_caption, a.excerpt,
      md(a.file), "published", a.cover?1:0, 0, 0, a.brief?1:0,
      JSON.stringify(a.regions), a.cover?now:null, now, now, now,
    ]
  );
  console.log(`${a.cover?"COVER":a.brief?"brief":"feat "} ✓ ${a.slug}`);
}

// 3) append a 145/146 update note to the repatriation guide (once)
const repSlug = "nri-money-guide-repatriating-money-from-india";
const rep = await run("SELECT body_md FROM articles WHERE slug=?", [repSlug]);
if (rep.rows.length) {
  let body = String(rep.rows[0].body_md || "");
  if (!/Form 145/.test(body)) {
    const note = "\n\n> **Update (2026):** From 1 April 2026, Forms 15CA and 15CB were renumbered as **Form 145** and **Form 146** under the Income-tax Act, 2025. The process below is unchanged — only the form numbers are new. See our brief on the [renamed remittance forms](/article/form-145-146-replaces-15ca-15cb-2026-nri).";
    body = body + note;
    await run("UPDATE articles SET body_md=?, updated_at=? WHERE slug=?", [body, now, repSlug]);
    console.log("repatriation guide: appended 145/146 update note");
  } else {
    console.log("repatriation guide: note already present, skipped");
  }
}

console.log("\nDone.");
items.forEach(a => console.log(`  https://diasporadreams.com/article/${a.slug}${a.cover?"  [COVER]":""}`));
