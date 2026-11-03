/**
 * Publish the commercial reference guide: "Do you need to re-issue your OCI card?
 * The 2026 rules." NOT a cover. visas-law desk. Facts sourced to CGI Chicago /
 * MHA (2021 re-issue relaxation) + the 2026 e-OCI rules. Also wires two inbound
 * links to it (from the e-OCI piece + the how-to-apply guide) so it isn't orphaned.
 */
import { createClient } from "@libsql/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));
const read = (f) => readFileSync(join(__dir, "drafts-oct2026", f), "utf8").trim();
const db = createClient({ url: process.env.TURSO_DATABASE_URL, authToken: process.env.TURSO_AUTH_TOKEN });
async function run(sql, args) {
  for (let i = 0; i < 6; i++) { try { return await db.execute({ sql, args }); } catch (e) { if (i === 5) throw e; await new Promise(r => setTimeout(r, 3000)); } }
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

const SLUG = "oci-re-issue-rules-2026-new-passport-guide";
const a = {
  file: "oci-re-issue-rules-2026.md",
  title: "Do you need to re-issue your OCI card? The 2026 rules",
  slug: SLUG,
  desk: "visas-law",
  hero: "/article-img/heroes/oci-reissue-indian-passport.jpg",
  caption: "An Indian passport. Renewing it no longer means re-issuing your OCI card for most holders — but it does start a 90-day online-update clock. Photo: Gpkp / Wikimedia Commons (CC BY-SA 4.0).",
  excerpt: "Mostly no — India scrapped the old 20-and-50 re-issue rule in 2021, and the 2026 e-OCI is digital. But a new passport still starts a 90-day clock to update your details online, or a US$25 fine. The 2026 rules, untangled.",
  regions: ["United States"],
};

await run(
  `INSERT INTO articles
     (title, slug, desk, author_id, hero_image_url, hero_caption, excerpt,
      body_md, status, is_cover, is_in_conversation, is_sponsored, is_brief,
      regions, published_at, created_at, updated_at)
   VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
   ON CONFLICT(slug) DO UPDATE SET
     title=excluded.title, desk=excluded.desk, author_id=excluded.author_id,
     hero_image_url=excluded.hero_image_url, hero_caption=excluded.hero_caption,
     excerpt=excluded.excerpt, body_md=excluded.body_md, status=excluded.status,
     regions=excluded.regions, updated_at=excluded.updated_at`,
  [a.title, a.slug, a.desk, authorId, a.hero, a.caption, a.excerpt, read(a.file),
   "published", 0, 0, 0, 0, JSON.stringify(a.regions), now, now, now]
);
console.log("✓ " + a.slug + " (" + read(a.file).split(/\s+/).length + "w)");

// inbound links so the guide isn't orphaned
const links = [
  ["oci-new-rules-2026-e-oci-digital-card-guide",
   "*Unsure when a new passport means a new card? See our full guide to [when you must re-issue your OCI — the 2026 rules](/article/" + SLUG + ").*"],
  ["how-to-apply-for-oci-card-2026-documents-fees-guide",
   "*Already have a card and just renewed your passport? Here's [when an OCI re-issue is actually required in 2026](/article/" + SLUG + ").*"],
];
for (const [linker, line] of links) {
  const r = await run("SELECT body_md FROM articles WHERE slug=? AND status='published'", [linker]);
  if (!r.rows.length) { console.log("  skip (missing):", linker); continue; }
  let body = r.rows[0].body_md;
  if (body.includes("/article/" + SLUG)) { console.log("  already links:", linker); continue; }
  const m = body.match(/\n\n\*Sources?:[\s\S]*$/);
  body = m ? body.slice(0, m.index) + "\n\n" + line + body.slice(m.index) : body.trimEnd() + "\n\n" + line + "\n";
  await run("UPDATE articles SET body_md=?, updated_at=? WHERE slug=?", [body, now, linker]);
  console.log("  inbound link added from:", linker);
}
console.log("https://diasporadreams.com/article/" + SLUG);
