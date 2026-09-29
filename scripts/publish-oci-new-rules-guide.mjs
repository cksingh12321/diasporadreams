/**
 * Publish the consolidated evergreen guide "OCI new rules 2026: the e-OCI
 * digital card, explained" — merges 7 thin, cannibalising OCI-overhaul briefs
 * into one authoritative visas-law reference. Every fact is carried over from
 * those briefs' sourced reporting; competitor citations (Indian Eagle, New India
 * Abroad) were dropped in the merge. Reuses the oci-card.jpg hero (its old brief
 * is being set to draft). Idempotent on slug.
 */
import { createClient } from "@libsql/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));
const body_md = readFileSync(join(__dir, "drafts-sep2026", "oci-new-rules-2026-guide.md"), "utf8").trim();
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

const a = {
  title: "OCI new rules 2026: the e-OCI digital card, explained",
  slug: "oci-new-rules-2026-e-oci-digital-card-guide",
  desk: "visas-law",
  hero_image_url: "/article-img/heroes/oci-card.jpg",
  hero_caption: "The data page of an Overseas Citizen of India (OCI) card. In 2026 the physical booklet gave way to a digital e-OCI record. Photo: JK Nair / Wikimedia Commons (public domain).",
  excerpt: "India overhauled the OCI card in 2026 — a fully digital e-OCI record, online-only applications, revised fees, a new $25 fine and wider eligibility. Every change in one place: the e-OCI system, the removed six-month-stay and RC/RP rules, and what families must check before travelling.",
};

const authorId = await ensureAuthor();
const now = new Date().toISOString();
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
     updated_at=excluded.updated_at`,
  [
    a.title, a.slug, a.desk, authorId, a.hero_image_url, a.hero_caption, a.excerpt,
    body_md, "published", 0, 0, 0, 0,
    null, now, now, now,
  ]
);
console.log("✓ GUIDE", a.slug, "(" + body_md.split(/\s+/).length + " words)");
