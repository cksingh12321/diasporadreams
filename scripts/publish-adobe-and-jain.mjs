/**
 * Two edits:
 *  1. UPDATE the existing Adobe article (shantanu-narayen-adobe-ceo-transition-2026)
 *     to the completed handover story — Anil Chakravarthy named CEO on 3 Sep 2026,
 *     effective 1 Dec — refreshing a stale, thinly-sourced page. Slug unchanged.
 *  2. INSERT Jainendra K. Jain into the Founders' Roll (hall_of_fame) — first
 *     person of Indian origin to win the Wolf Prize in Physics (2025). CC0
 *     portrait hotlinked from Commons (same pattern as Chandrasekhar). No deploy
 *     needed for the HoF row; the Adobe article surfaces on the next build.
 * All facts verified (Adobe newsroom / Business Standard / Wikipedia / Wolf Foundation).
 */
import { createClient } from "@libsql/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));
const read = (f) => readFileSync(join(__dir, "drafts-sep2026", f), "utf8").trim();
const db = createClient({ url: process.env.TURSO_DATABASE_URL, authToken: process.env.TURSO_AUTH_TOKEN });
async function run(sql, args) {
  for (let i = 0; i < 6; i++) {
    try { return await db.execute({ sql, args }); }
    catch (e) { if (i === 5) throw e; await new Promise(r => setTimeout(r, 3000)); }
  }
}
const wc = (s) => s.replace(/[#>*_`\-]/g, " ").replace(/\s+/g, " ").trim().split(" ").filter(Boolean).length;
const now = new Date().toISOString();

// 1) Adobe article update
const adobeBody = read("adobe-chakravarthy-update.md");
await run(
  `UPDATE articles SET title=?, excerpt=?, hero_caption=?, body_md=?, updated_at=? WHERE slug=?`,
  [
    "Anil Chakravarthy to succeed Shantanu Narayen as Adobe CEO",
    "Adobe has named Anil Chakravarthy — an IT-BHU and MIT-trained engineer and former Informatica CEO — to succeed Shantanu Narayen as chief executive from 1 December 2026. One Indian-origin leader hands the company to another, extending the diaspora's long run atop global tech.",
    "Shantanu Narayen, who becomes Adobe's executive chair. On 3 September 2026 Adobe named Anil Chakravarthy to succeed him as CEO. Photo: Brian Cummings Photography / Wikimedia Commons (CC BY-SA 4.0).",
    adobeBody, now, "shantanu-narayen-adobe-ceo-transition-2026",
  ]
);
console.log("✓ Adobe article updated (" + wc(adobeBody) + " words)");

// 2) Jain Founders' Roll insert (idempotent on slug)
const citation = read("jain-citation.md");
const bio = read("jain-bio.md");
await run(
  `INSERT INTO hall_of_fame
     (name, slug, honorific, country, field, birth_year, death_year, category,
      cohort_year, is_posthumous, photo_url, citation, bio, display_order,
      inducted_at, related_article_slugs)
   VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
   ON CONFLICT(slug) DO UPDATE SET
     honorific=excluded.honorific, country=excluded.country, field=excluded.field,
     birth_year=excluded.birth_year, category=excluded.category,
     photo_url=excluded.photo_url, citation=excluded.citation, bio=excluded.bio`,
  [
    "Jainendra K. Jain", "jainendra-k-jain", "Prof.", "United States",
    "Theoretical Physicist", 1960, null, "founders-roll",
    null, 0,
    "https://commons.wikimedia.org/wiki/Special:FilePath/Jainendra%20Jain.jpg?width=900",
    citation, bio, 25, now, null,
  ]
);
console.log("✓ Jain inducted to Founders' Roll — citation " + wc(citation) + " words, bio " + wc(bio) + " words");
console.log("  https://diasporadreams.com/hall-of-fame/jainendra-k-jain");
