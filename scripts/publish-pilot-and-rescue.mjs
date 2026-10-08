/**
 * New COVER (Capt. Smit Machchhar — the Indian pilot who saved Flydubai FZ1073,
 * 30 Sep 2026) + a heritage feature companion (Kundanlal Gupta, the Ludhiana
 * businessman who saved ~15 Austrian Jews in 1938). Cover-flip off the Goyal cover.
 * Facts sourced to CNN/NBC/CBC/The National + PMO/PMO-Israel statements (pilot) and
 * Vinay Gupta's "A Rescue in Vienna" + Jewish Chronicle/Aish (Kundanlal). Idempotent.
 */
import { createClient } from "@libsql/client";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));
const read = (f) => readFileSync(join(__dir, "drafts-sep2026", f), "utf8").trim();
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

async function upsert(a) {
  await run(
    `INSERT INTO articles
       (title, slug, desk, author_id, hero_image_url, hero_caption, excerpt,
        body_md, status, is_cover, is_in_conversation, is_sponsored, is_brief,
        regions, cover_at, published_at, created_at, updated_at)
     VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
     ON CONFLICT(slug) DO UPDATE SET
       title=excluded.title, desk=excluded.desk, hero_image_url=excluded.hero_image_url,
       hero_caption=excluded.hero_caption, excerpt=excluded.excerpt, body_md=excluded.body_md,
       status=excluded.status, is_cover=excluded.is_cover, regions=excluded.regions,
       cover_at=excluded.cover_at, updated_at=excluded.updated_at`,
    [a.title, a.slug, a.desk, authorId, a.hero, a.caption, a.excerpt, read(a.file),
     "published", a.is_cover ? 1 : 0, 0, 0, 0,
     JSON.stringify(a.regions), a.is_cover ? now : null, now, now, now]
  );
  console.log((a.is_cover ? "✓ COVER " : "✓ ") + a.slug + " (" + read(a.file).split(/\s+/).length + "w)");
}

// flip the current cover off
const flip = await run("UPDATE articles SET is_cover=0, updated_at=? WHERE is_cover=1", [now]);
console.log("demoted previous cover(s):", flip.rowsAffected);

await upsert({
  file: "machchhar-flydubai-cover.md",
  title: "Captain Smit Machchhar: the Mumbai pilot who saved 174 on a Tel Aviv flight",
  slug: "machchhar-flydubai-174-lives-cover",
  desk: "culture",
  is_cover: true,
  hero: "/article-img/heroes/machchhar-flydubai-hero.jpg",
  caption: "Captain Smit Machchhar, the Mumbai-born Flydubai pilot hailed by both Narendra Modi and Benjamin Netanyahu for saving 174 people aboard a Tel Aviv-bound flight. Image source: Facebook / Supriya Shrinate.",
  excerpt: "On 30 September 2026, a first officer stabbed Captain Smit Machchhar and tried to crash Flydubai flight FZ1073 to Tel Aviv. Bleeding, the Mumbai-born pilot got the cockpit door open — and 174 people lived. How an Indian captain became a hero to two prime ministers at once, and what it says about the diaspora in the Gulf.",
  regions: ["United Arab Emirates"],
});

await upsert({
  file: "kundanlal-vienna-rescue.md",
  title: "Kundanlal Gupta: the Indian who saved Jewish families from the Nazis",
  slug: "kundanlal-gupta-indian-saved-jews-nazis-1938",
  desk: "heritage",
  is_cover: false,
  hero: "/article-img/heroes/kundanlal-vienna-1938.jpg",
  caption: "Crowds at a Nazi rally in Vienna's Heldenplatz, March 1938 — the Austria from which Kundanlal Gupta's invented companies gave Jewish families an escape to India. Photo: Heinrich Hoffmann / Wikimedia Commons (public domain).",
  excerpt: "In 1938 Vienna, a Ludhiana businessman invented companies that didn't exist — to forge the job offers that got Jewish families out of Nazi Austria and into India. The forgotten story of Kundanlal Gupta, who saved about fifteen people, built them houses in Punjab, and never spoke of it.",
  regions: ["UK & Europe"],
});

console.log("https://diasporadreams.com/article/machchhar-flydubai-174-lives-cover");
console.log("https://diasporadreams.com/article/kundanlal-gupta-indian-saved-jews-nazis-1938");
