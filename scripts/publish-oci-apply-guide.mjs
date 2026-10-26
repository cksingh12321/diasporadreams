/**
 * Publish the commercial reference guide: "How to apply for an OCI card in 2026".
 * NOT a cover (is_cover=0) — the NAM piece stays the cover. Facts sourced to the
 * Consulate General of India (Seattle) official OCI guidance + India's 2026
 * e-OCI rules / Bureau of Immigration. Idempotent on slug.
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

const a = {
  file: "how-to-apply-oci-2026.md",
  title: "How to apply for an OCI card in 2026: documents, fees and the steps",
  slug: "how-to-apply-for-oci-card-2026-documents-fees-guide",
  desk: "visas-law",
  hero: "/article-img/heroes/how-to-apply-oci-embassy-2026.jpg",
  caption: "The Embassy of India in Washington, D.C. Indian missions and their VFS centres process OCI applications overseas. Photo: ajay_suresh / Wikimedia Commons (CC BY 2.0).",
  excerpt: "Applying for an OCI card is now an online process at ociservices.gov.in: prove your Indian origin, submit through VFS, and pay about US$297 in fees. The 2026 step-by-step — who qualifies, the documents, the costs and the timeline.",
  regions: ["United States"],
};

await run(
  `INSERT INTO articles
     (title, slug, desk, author_id, hero_image_url, hero_caption, excerpt,
      body_md, status, is_cover, is_in_conversation, is_sponsored, is_brief,
      regions, published_at, created_at, updated_at)
   VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
   ON CONFLICT(slug) DO UPDATE SET
     title=excluded.title, desk=excluded.desk, hero_image_url=excluded.hero_image_url,
     hero_caption=excluded.hero_caption, excerpt=excluded.excerpt, body_md=excluded.body_md,
     status=excluded.status, regions=excluded.regions, updated_at=excluded.updated_at`,
  [a.title, a.slug, a.desk, authorId, a.hero, a.caption, a.excerpt, read(a.file),
   "published", 0, 0, 0, 0, JSON.stringify(a.regions), now, now, now]
);
console.log("✓ " + a.slug + " (" + read(a.file).split(/\s+/).length + "w)");
console.log("https://diasporadreams.com/article/" + a.slug);
