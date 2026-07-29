/**
 * Publish 3 immigration news briefs (28 Jul 2026) to prod Turso.
 *   - Canada pauses Parents & Grandparents sponsorship (visas-law, N. America)
 *   - India's consular services in Australia reopen after Delhi court (visas-law, Asia-Pacific)
 *   - H-1B visa stamping in India: the Dropbox door closing (visas-law, N. America)
 * All is_brief=1. body_md from scripts/drafts-jul2026/*. Heroes are committed CC files.
 * Idempotent: ON CONFLICT(slug) DO UPDATE.
 */
import { createClient } from "@libsql/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));
const draft = (f) => readFileSync(join(__dir, "drafts-jul2026", f), "utf8").trim();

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

const now = new Date().toISOString();
const briefs = [
  {
    title: "Canada pauses parent and grandparent sponsorship for 2026",
    slug: "canada-pauses-parents-grandparents-sponsorship-pgp-2026",
    desk: "visas-law", regions: ["north-america"],
    hero_image_url: "/article-img/heroes/canada-pgp-ottawa.jpg",
    hero_caption: "Parliament Hill, Ottawa. Canada has paused new intake to its Parents and Grandparents sponsorship program for 2026. Photo: Wladyslaw / Wikimedia Commons (CC BY-SA 3.0).",
    excerpt: "Canada has paused new intake to its Parents and Grandparents Program for the rest of 2026, IRCC said on 15 July — no new sponsors, though applications already filed continue. Indians are among the largest groups affected; the super visa remains the fallback.",
    body_md: draft("brief-canada-pgp.md"),
  },
  {
    title: "India's consular services in Australia reopen after Delhi court voids the tender",
    slug: "india-consular-services-australia-vfs-tender-2026",
    desk: "visas-law", regions: ["asia-pacific"],
    hero_image_url: "/article-img/heroes/australia-consular-sydney.jpg",
    hero_caption: "Sydney. Indian passport and visa services in Australia resumed on 23 July 2026 through six upgraded consular centres. Photo: Bernard Spragg. NZ / Wikimedia Commons (CC0).",
    excerpt: "A Delhi High Court ruling voided the tender for India's outsourced consular services in Australia, but let them keep running — and passport and visa services resumed on 23 July across six upgraded centres, from Sydney to Perth.",
    body_md: draft("brief-australia-consular.md"),
  },
  {
    title: "H-1B visa stamping in India in 2026: why the Dropbox door is closing",
    slug: "h1b-visa-stamping-india-dropbox-2026",
    desk: "visas-law", regions: ["north-america"],
    hero_image_url: "/article-img/heroes/h1b-stamping-us-embassy-delhi.jpg",
    hero_caption: "The US Embassy in New Delhi. Narrowed interview-waiver rules have pushed most H-1B applicants in India back into months-long consular queues. Photo: Soumya S Das / Wikimedia Commons (CC BY-SA 4.0).",
    excerpt: "The 'Dropbox' interview waiver that let Indians renew a US visa by courier has been sharply narrowed, pushing most H-1B applicants back into consular interviews — and appointment backlogs at Indian posts now stretch into months, or longer.",
    body_md: draft("brief-h1b-stamping.md"),
  },
];

const authorId = await ensureAuthor();
console.log("Author id:", authorId);
for (const a of briefs) {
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
       is_brief=excluded.is_brief, regions=excluded.regions, updated_at=excluded.updated_at`,
    [
      a.title, a.slug, a.desk, authorId, a.hero_image_url, a.hero_caption, a.excerpt,
      a.body_md, "published", 0, 0, 0, 1, JSON.stringify(a.regions), now, now, now,
    ]
  );
  console.log("brief ✓", a.slug);
}
console.log("\nDone.");
