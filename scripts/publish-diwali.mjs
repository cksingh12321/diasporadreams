/**
 * Publish the Trump White House Diwali piece. Newsroom byline, politics desk.
 * Facts verified vs ANI / Deccan Herald / ETV Bharat / Oneindia (no NRI-rival
 * sourcing). Hero is a PUBLIC-DOMAIN White House photo from a PREVIOUS Diwali
 * (2017), captioned honestly as a file photo. Wires an inbound link from the
 * Patel soft-power piece so it isn't orphaned. Idempotent.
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
async function ensureAuthor() {
  const ex = await run("SELECT id FROM authors WHERE slug=?", ["diasporadreams-newsroom"]);
  if (ex.rows.length) return Number(ex.rows[0].id);
  const r = await run("INSERT INTO authors (name, slug, bio) VALUES (?,?,?) RETURNING id",
    ["Diaspora Dreams Newsroom", "diasporadreams-newsroom", "The editorial collective at Diaspora Dreams."]);
  return Number(r.rows[0].id);
}
const authorId = await ensureAuthor();
const now = new Date().toISOString();

const SLUG = "trump-white-house-diwali-2026-indian-diaspora";
const a = {
  file: "trump-white-house-diwali-2026.md",
  title: "A Hanuman Chalisa in the Oval Office: the diaspora at Trump's White House Diwali",
  slug: SLUG,
  desk: "politics",
  hero: "/article-img/heroes/trump-white-house-diwali-2017-v2.jpg",
  caption: "A ceremonial diya is lit at a White House Diwali celebration — a file photo from an earlier observance (2017). Photo: The White House / D. Myles Cullen (public domain).",
  excerpt: "Trump marked Diwali at the White House this week with a diya-lighting and a Hanuman Chalisa pressed into his hands in the Oval Office — and a guest list, from an IBM chief executive to the FBI director, that maps just how far the Indian diaspora has climbed in American life.",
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

// inbound link so it isn't orphaned — from the Patel soft-power piece
const linker = "sardar-patel-atlanta-bust-national-unity-day-diaspora-2026";
const line = "*The same diplomacy plays out on softer evenings, too — this month the diaspora's elite gathered as [Trump marked Diwali at the White House](/article/" + SLUG + ").*";
const r = await run("SELECT body_md FROM articles WHERE slug=? AND status='published'", [linker]);
if (!r.rows.length) { console.log("  skip (missing):", linker); }
else if (r.rows[0].body_md.includes("/article/" + SLUG)) { console.log("  already links:", linker); }
else {
  let body = r.rows[0].body_md;
  const m = body.match(/\n\n\*Sources?:[\s\S]*$/);
  body = m ? body.slice(0, m.index) + "\n\n" + line + body.slice(m.index) : body.trimEnd() + "\n\n" + line + "\n";
  await run("UPDATE articles SET body_md=?, updated_at=? WHERE slug=?", [body, now, linker]);
  console.log("  inbound link added from:", linker);
}
console.log("https://diasporadreams.com/article/" + SLUG);
