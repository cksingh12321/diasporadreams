/**
 * SEO money-desk link pass (Aug 2026).
 *  - Adds a contextual in-body link INTO the new FCNR cover from the 4 most
 *    relevant NRI-money guides (the new cover was an orphan: 0 inbound links).
 *    Guarded: only appends if the FCNR slug isn't already in the body.
 *  - Retitles the one clearly query-blind money page (us-remittance-tax) to a
 *    query-matched title + answer-first excerpt.
 * Public article pages render body_md live (renderMarkdown), so a DB write +
 * redeploy surfaces these; run IndexNow after. Idempotent.
 */
import { createClient } from "@libsql/client";
const db = createClient({ url: process.env.TURSO_DATABASE_URL, authToken: process.env.TURSO_AUTH_TOKEN });
async function run(sql, args) {
  for (let i = 0; i < 6; i++) {
    try { return await db.execute({ sql, args }); }
    catch (e) { if (i === 5) throw e; await new Promise(r => setTimeout(r, 3000)); }
  }
}
const now = new Date().toISOString();
const COVER = "rbi-fcnr-diaspora-deposit-window-september-2026";

const links = {
  "nri-money-guide-nre-nro-fcnr-accounts":
    "*Watching the rates? The RBI has opened a concessional [FCNR(B) deposit window that closes on 30 September](/article/rbi-fcnr-diaspora-deposit-window-september-2026).*",
  "gulf-nri-money-guide-fcnr-tax-return-2026":
    "*Timing matters: the RBI's [FCNR(B) deposit window paying up to 7% closes on 30 September](/article/rbi-fcnr-diaspora-deposit-window-september-2026).*",
  "remittances-west-overtakes-gulf-india-rbi-2026":
    "*Related: why NRIs are pouring billions into the RBI's [FCNR(B) deposit window before it shuts on 30 September](/article/rbi-fcnr-diaspora-deposit-window-september-2026).*",
  "nri-money-guide-repatriating-money-from-india":
    "*Parking dollars first? See the RBI's [FCNR(B) deposit window closing 30 September](/article/rbi-fcnr-diaspora-deposit-window-september-2026).*",
};

for (const [slug, line] of Object.entries(links)) {
  const cur = await run("SELECT body_md FROM articles WHERE slug=?", [slug]);
  if (!cur.rows.length) { console.log("MISSING", slug); continue; }
  const body = String(cur.rows[0].body_md || "");
  if (body.includes(COVER)) { console.log("skip (already linked)", slug); continue; }
  await run("UPDATE articles SET body_md = ?, updated_at=? WHERE slug=?", [body.trimEnd() + "\n\n" + line + "\n", now, slug]);
  console.log("linked ->", slug);
}

// Query-blind / query-blind-prefix retitles → query-matched, answer-first
const retitles = [
  {
    slug: "us-remittance-tax-2026-nri-india-who-pays",
    title: "US remittance tax 2026: what NRIs sending money to India actually pay",
    excerpt: "A 1% US tax on money sent abroad took effect on 1 January 2026 — but for most NRIs sending money to India, the bill is zero. Here's who the levy actually hits, who's exempt, and how to keep it that way.",
  },
  {
    slug: "nri-money-guide-investing-equities-mutual-funds",
    title: "How NRIs can invest in Indian stocks and mutual funds (2026 rules)",
    excerpt: "An overseas Indian who wants to invest in India's stock market can't just open an account like a cousin in Mumbai. Here's how NRIs actually buy Indian stocks and mutual funds — the accounts you need, the rules, and the tax.",
  },
];
for (const rt of retitles) {
  const r = await run("UPDATE articles SET title=?, excerpt=?, updated_at=? WHERE slug=? RETURNING slug", [rt.title, rt.excerpt, now, rt.slug]);
  console.log(r.rows.length ? "retitled -> " + rt.slug : "MISSING retitle target: " + rt.slug);
}
console.log("\nDone.");
