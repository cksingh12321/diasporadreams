/**
 * Publish parts 2–5 of the "How Indian migration began" heritage series:
 * Canada (Komagata Maru), UK (Windrush→Uganda), Gulf (oil boom), Australia (cameleers).
 * Features (not covers/briefs). body_md from scripts/drafts-aug2026/. Idempotent (ON CONFLICT slug).
 */
import { createClient } from "@libsql/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));
const md = (f) => readFileSync(join(__dir, "drafts-aug2026", f), "utf8").trim();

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
    title: "The ship that was turned away: how Indians came to Canada",
    slug: "indian-migration-to-canada-komagata-maru-history",
    desk: "heritage",
    regions: ["north-america"],
    hero_image_url: "/article-img/heroes/indian-migration-canada-komagata-maru.jpg",
    hero_caption: "The Komagata Maru at anchor in Vancouver harbour, July 1914. Its 376 Punjabi passengers — British subjects — were refused entry and, after two months, forced to sail back to India. Photo: Vancouver Public Library archives / public domain.",
    excerpt: "In 1914 a shipload of 376 Punjabis sat for two months in Vancouver harbour, close enough to see the city that would not let them land. The Komagata Maru, the law built to keep Indians out, and the long road from the harbour to Canada's cabinet.",
    file: "feature-migration-canada-komagata-maru.md",
  },
  {
    title: "From the mills to Downing Street: how South Asians made Britain home",
    slug: "indian-migration-to-britain-history",
    desk: "heritage",
    regions: ["uk-europe"],
    hero_image_url: "/article-img/heroes/indian-migration-uk-golden-mile.jpg",
    hero_caption: "Belgrave Road, Leicester — the 'Golden Mile' of jewellers and sari shops built largely by Ugandan Asians who arrived in 1972. Photo: David Howard / Geograph (CC BY-SA 2.0).",
    excerpt: "From lascars in the London docks to a British Asian prime minister, in the span of a single lifetime. The 1948 law that opened the door, the mill towns and night shifts, and the ninety days that emptied Uganda's shops into Leicester.",
    file: "feature-migration-uk-windrush-uganda.md",
  },
  {
    title: "Cities from sand: how the oil boom took millions of Indians to the Gulf",
    slug: "indian-migration-to-the-gulf-history",
    desk: "heritage",
    regions: ["gulf"],
    hero_image_url: "/article-img/heroes/indian-migration-gulf-dubai.jpg",
    hero_caption: "Sheikh Zayed Road, Dubai — a skyline raised, within a single generation, in large part by South Asian labour. Photo: Imre Solt, 2007 (CC BY-SA 3.0).",
    excerpt: "It is the newest of India's great migrations and by the numbers the biggest: some nine million Indians in the Gulf. How a change in the price of oil in 1973 rebuilt Kerala, created a remittance economy — and left a harder story in the labour camps.",
    file: "feature-migration-gulf-oil-boom.md",
  },
  {
    title: "From the camel trains to the classroom: how Indians came to Australia",
    slug: "indian-migration-to-australia-history",
    desk: "heritage",
    regions: ["asia-pacific"],
    hero_image_url: "/article-img/heroes/indian-migration-australia-cameleers.jpg",
    hero_caption: "'Afghan' cameleers — many of them Punjabi Sikhs and Muslims — loading a camel string in the South Australian interior, c.1910. Photo: State Library of South Australia / public domain.",
    excerpt: "Indians opened the Australian outback on the backs of camels — and then a nation founded on keeping them out spent seventy years trying to shut the door. From the 'Ghans' and the dictation test to a country where India is now the fastest-growing source of migrants.",
    file: "feature-migration-australia-cameleers.md",
  },
];

const authorId = await ensureAuthor();
const now = new Date().toISOString();
for (const a of articles) {
  await run(
    `INSERT INTO articles
       (title, slug, desk, author_id, hero_image_url, hero_caption, excerpt,
        body_md, status, is_cover, is_in_conversation, is_sponsored, is_brief,
        regions, cover_at, published_at, created_at, updated_at)
     VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
     ON CONFLICT(slug) DO UPDATE SET
       title=excluded.title, desk=excluded.desk, author_id=excluded.author_id,
       hero_image_url=excluded.hero_image_url, hero_caption=excluded.hero_caption,
       excerpt=excluded.excerpt, body_md=excluded.body_md, status=excluded.status,
       is_brief=excluded.is_brief, regions=excluded.regions, updated_at=excluded.updated_at`,
    [
      a.title, a.slug, a.desk, authorId, a.hero_image_url, a.hero_caption, a.excerpt,
      md(a.file), "published", 0, 0, 0, 0,
      JSON.stringify(a.regions), null, now, now, now,
    ]
  );
  console.log("feature ✓", a.slug, "[" + a.desk + " · " + a.regions.join(",") + "]");
}
console.log("\nAll four published.");
articles.forEach(a => console.log("https://diasporadreams.com/article/" + a.slug));
