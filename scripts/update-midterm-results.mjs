/**
 * Post-election update. Flips the midterm COVER (same slug, so the freshness lands
 * on the page we just indexed) from a preview into a results piece, and prepends a
 * dated update note to the Santosh Sahu piece with his result. Newsroom byline.
 * Facts verified vs mainstream/official results (NBC, CBS, Ballotpedia, county
 * results, AP via KTLA, WION/India TV) — NO NRI-rival-site sourcing. LA mayor left
 * as "leading, not yet called." Idempotent.
 */
import { createClient } from "@libsql/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));
const read = (f) => readFileSync(join(__dir, "drafts-nov2026", f), "utf8").trim();
const db = createClient({ url: process.env.TURSO_DATABASE_URL, authToken: process.env.TURSO_AUTH_TOKEN });
async function run(sql, args) {
  for (let i = 0; i < 6; i++) { try { return await db.execute({ sql, args }); } catch (e) { if (i === 5) throw e; await new Promise(r => setTimeout(r, 3000)); } }
}
const now = new Date().toISOString();

// --- 1) the cover, updated in place -----------------------------------------
const COVER = "indian-origin-candidates-2026-us-midterm-elections";
const body = read("midterm-results-2026.md");
const title = "Two firsts and two defeats: the Indian diaspora's 2026 US midterm";
const excerpt = "The results are in. The four Indian-American incumbents in the US House held their seats; Pia Dandiya (Florida) and Pooja Sethi (Texas) made history; Vivek Ramaswamy lost the Ohio governor's race and a diaspora mayoral bid fell in Silicon Valley — and in the biggest result of all, Nithya Raman was projected to become the first Indian-origin, first Asian-American mayor of Los Angeles.";
const hero = "/article-img/heroes/midterm-pooja-sethi-hero-v2.jpg";
const caption = "Pooja Sethi outside the Texas State Capitol. In the 2026 midterms she became the first Hindu and first Indian-American woman elected to the Texas Legislature — one of two historic firsts for the diaspora, even as its biggest statewide and local bids fell short. Photo: Pooja Sethi campaign.";

const r = await run(
  "UPDATE articles SET title=?, excerpt=?, hero_image_url=?, hero_caption=?, body_md=?, is_cover=1, cover_at=?, updated_at=? WHERE slug=? AND status='published'",
  [title, excerpt, hero, caption, body, now, now, COVER]
);
console.log("✓ cover updated:", COVER, "(rows:", r.rowsAffected + ",", body.split(/\s+/).length + "w)");

// --- 2) the Sahu piece: prepend a dated result note -------------------------
const SAHU = "santosh-sahu-milpitas-mayor-odisha-silicon-valley-2026";
const note = "*Update, 5 November 2026: Milpitas has chosen, and Santosh Sahu was not its pick. In the 3 November vote he finished third; the mayoralty came down to a narrow two-way finish between other candidates as counting concluded. The account below was published on election day, before the result was known.*";
const sr = await run("SELECT body_md FROM articles WHERE slug=? AND status='published'", [SAHU]);
if (!sr.rows.length) {
  console.log("  skip (missing):", SAHU);
} else if (sr.rows[0].body_md.includes("Update, 5 November 2026")) {
  console.log("  already has update note:", SAHU);
} else {
  await run("UPDATE articles SET body_md=?, updated_at=? WHERE slug=?", [note + "\n\n" + sr.rows[0].body_md, now, SAHU]);
  console.log("  ✓ update note prepended:", SAHU);
}

console.log("https://diasporadreams.com/article/" + COVER);
console.log("https://diasporadreams.com/article/" + SAHU);
