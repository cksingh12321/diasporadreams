/**
 * Publish three diaspora articles for 15 Nov 2026 (all standard features, not covers):
 *  1. Pravasi Bharatiya Divas 2027 / Kolkata launch (politics) — Jaishankar hero (CC BY 2.0)
 *  2. Abhishek Awasthi, first Indian-origin mayor of Greater Bendigo (politics)
 *     — NO free-licensed portrait exists, so the hero is a Bendigo landmark
 *       (Alexandra Fountain, CC BY-SA 4.0), per the Nila Vikhe Patil precedent.
 *  3. Diwali's official recognition / the indentured diaspora (culture) — diya hero (CC BY-SA 4.0)
 * Facts verified against official (gov.in, governor.ny.gov) + mainstream press. No fabrication.
 * Newsroom byline. Run: node scripts/publish-articles-nov15-2026.mjs
 */
import { createClient } from "@libsql/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));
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

const articles = [
  {
    file: "pbd-kolkata.md",
    title: "India opens the road to its biggest diaspora homecoming — and it runs through Kolkata",
    slug: "pravasi-bharatiya-divas-2027-kolkata",
    desk: "politics",
    regions: ["India"],
    hero_image_url: "/article-img/heroes/pravasi-bharatiya-divas-2027-kolkata.jpg",
    hero_caption: "External Affairs Minister S. Jaishankar, who launched the 19th Pravasi Bharatiya Divas website on 11 November 2026. Photo: IAEA Imagebank / Wikimedia Commons (CC BY 2.0).",
    excerpt: "On 11 November, S. Jaishankar and West Bengal's new chief minister launched registration for the 19th Pravasi Bharatiya Divas. In January, the diaspora is being invited back to the very city many of its ancestors once sailed from.",
  },
  {
    file: "awasthi-bendigo.md",
    title: "From a Mandi classroom to the mayor's chair: the student who came to Bendigo and stayed to lead it",
    slug: "abhishek-awasthi-bendigo-first-indian-origin-mayor",
    desk: "politics",
    regions: ["asia-pacific"],
    hero_image_url: "/article-img/heroes/abhishek-awasthi-bendigo-mayor.jpg",
    hero_caption: "The Alexandra Fountain in central Bendigo, Victoria. Photo: DenisFrolow / Wikimedia Commons (CC BY-SA 4.0).",
    excerpt: "Abhishek Awasthi arrived in regional Australia in 2008 as an international student from Himachal Pradesh. This month his fellow councillors made him mayor of Greater Bendigo — the first person of Indian origin to hold the city's top office.",
  },
  {
    file: "diwali-official.md",
    title: "The light got there first: how the indentured diaspora made Diwali official long before the West",
    slug: "diwali-official-holiday-indentured-diaspora-2026",
    desk: "culture",
    regions: null,
    hero_image_url: "/article-img/heroes/diwali-official-holiday-2026.jpg",
    hero_caption: "A single diya burns on Diwali, which this year was an official holiday in countries from Fiji to California. Photo: Phadke09 / Wikimedia Commons (CC BY-SA 4.0).",
    excerpt: "California marked its first Diwali as a state holiday this year, and New York's schools closed for it. But the countries that wrote the festival into national law did so half a century ago — and they were the old sugar colonies.",
  },
];

const authorId = await ensureAuthor();
const now = new Date().toISOString();

for (const a of articles) {
  const body_md = readFileSync(join(__dir, "drafts-nov2026", a.file), "utf8").trim();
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
    [
      a.title, a.slug, a.desk, authorId, a.hero_image_url, a.hero_caption, a.excerpt,
      body_md, "published", 0, 0, 0, 0,
      a.regions ? JSON.stringify(a.regions) : null, now, now, now,
    ]
  );
  console.log("✓", a.slug, "(" + body_md.split(/\s+/).length + " words) · desk=" + a.desk);
  console.log("  https://diasporadreams.com/article/" + a.slug);
}
console.log("\nAll 3 published to Turso. Now commit+push heroes so the deploy serves them.");
