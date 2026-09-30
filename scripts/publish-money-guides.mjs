/**
 * Publish the two study-abroad MONEY deep-dive spokes off the existing overview
 * (the-crossing-money-financing-study-abroad), and wire the overview to defer to
 * them (hub-and-spoke, no cannibalisation). Slugs chosen so the affiliate boxes
 * auto-attach: loan guide -> study-funding (Prodigy/MPOWER), forex guide -> the
 * live money-transfer box (Wise). Idempotent on slug.
 */
import { createClient } from "@libsql/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));
const db = createClient({ url: process.env.TURSO_DATABASE_URL, authToken: process.env.TURSO_AUTH_TOKEN });
async function run(sql, args = []) {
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
const authorId = await ensureAuthor();
const now = new Date().toISOString();

async function publish(a) {
  const body = readFileSync(join(__dir, "drafts-sep2026", a.file), "utf8").trim();
  await run(
    `INSERT INTO articles
       (title, slug, desk, author_id, hero_image_url, hero_caption, excerpt,
        body_md, status, is_cover, is_in_conversation, is_sponsored, is_brief,
        regions, published_at, created_at, updated_at)
     VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
     ON CONFLICT(slug) DO UPDATE SET
       title=excluded.title, desk=excluded.desk, hero_image_url=excluded.hero_image_url,
       hero_caption=excluded.hero_caption, excerpt=excluded.excerpt, body_md=excluded.body_md,
       status=excluded.status, updated_at=excluded.updated_at`,
    [a.title, a.slug, "education", authorId, a.hero, a.caption, a.excerpt,
     body, "published", 0, 0, 0, 0, null, now, now, now]
  );
  console.log("✓", a.slug, "(" + body.split(/\s+/).length + " words)");
}

await publish({
  file: "education-loan-guide.md",
  title: "Education loans for studying abroad from India, 2026",
  slug: "education-loan-study-abroad-india-2026-guide",
  hero: "/article-img/heroes/education-loan-study-abroad-graduation.jpg",
  caption: "Graduating students at Massey University, New Zealand. For most Indian families a foreign degree is bought on credit — and the lender chosen shapes the cost most. Photo: Panamitsu / Wikimedia Commons (CC BY-SA 4.0).",
  excerpt: "A study-abroad education loan can cover the whole cost of a degree — but the lender you pick moves the rate by five points and the collateral by a crore. SBI's Global Ed-Vantage, the NBFCs, and collateral-free international lenders like Prodigy and MPOWER, compared for 2026 — plus the Section 80E break and the loan's hidden zero-TCS advantage.",
});
await publish({
  file: "foreign-remittance-education-guide.md",
  title: "Sending money abroad for education in 2026: LRS, TCS and forex",
  slug: "foreign-remittance-education-tcs-lrs-forex-2026-guide",
  hero: "/article-img/heroes/foreign-remittance-currency-exchange.jpg",
  caption: "A currency-exchange sign. Every rupee sent abroad for a degree passes the LRS limit, a TCS charge and the exchange-rate spread. Photo: Eric Jones / Wikimedia Commons (CC BY-SA 2.0).",
  excerpt: "Every rupee you send abroad for a degree passes two gates: the RBI's USD 250,000-a-year LRS limit and a TCS charge — nil if the money is loan-funded, 2% above ₹10 lakh if it isn't. How to move tuition abroad in 2026 for the least cost, and claim the TCS back.",
});

// hub -> spoke links on the overview (guarded)
async function link(marker, from, to) {
  const r = await run("SELECT body_md FROM articles WHERE slug='the-crossing-money-financing-study-abroad'");
  let b = r.rows[0].body_md;
  if (b.includes(marker)) { console.log("  = overview already links", marker); return; }
  if (!b.includes(from)) { console.log("  !! overview anchor NOT found:", marker); return; }
  await run("UPDATE articles SET body_md=?, updated_at=? WHERE slug='the-crossing-money-financing-study-abroad'",
    [b.replace(from, to), now]);
  console.log("  + overview now links", marker);
}
await link("education-loan-study-abroad-india-2026-guide",
  "which materially lowers the real cost of borrowing.",
  "which materially lowers the real cost of borrowing. *(The full lender-by-lender comparison: our [education-loan guide](/article/education-loan-study-abroad-india-2026-guide).)*");
await link("foreign-remittance-education-tcs-lrs-forex-2026-guide",
  "Many families pay it without realising they can claim it back.",
  "Many families pay it without realising they can claim it back. *(How to move the money at the best rate and reclaim the TCS: [sending fees abroad — LRS, TCS and forex](/article/foreign-remittance-education-tcs-lrs-forex-2026-guide).)*");
