/**
 * November batch: a COVER (Indian-origin candidates in the 2026 US midterms) + two
 * regular pieces (Sardar Patel bust in Atlanta on National Unity Day; Santosh Sahu
 * for Milpitas mayor). Newsroom byline. Facts verified vs mainstream reporting +
 * the public record. Cover-flip off the current cover. Idempotent. Also wires
 * inbound links so none is born an orphan.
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

async function upsert(a) {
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
       is_cover=excluded.is_cover, regions=excluded.regions, cover_at=excluded.cover_at,
       updated_at=excluded.updated_at`,
    [a.title, a.slug, a.desk, authorId, a.hero, a.caption, a.excerpt, read(a.file),
     "published", a.is_cover ? 1 : 0, 0, 0, 0, JSON.stringify(a.regions),
     a.is_cover ? now : null, now, now, now]
  );
  console.log((a.is_cover ? "✓ COVER " : "✓ ") + a.slug + " (" + read(a.file).split(/\s+/).length + "w)");
}

const flip = await run("UPDATE articles SET is_cover=0, updated_at=? WHERE is_cover=1", [now]);
console.log("demoted previous cover(s):", flip.rowsAffected);

await upsert({
  file: "midterm-indian-origin-candidates-2026.md",
  title: "The Indian-origin names on the 2026 US midterm ballot",
  slug: "indian-origin-candidates-2026-us-midterm-elections",
  desk: "politics",
  is_cover: true,
  hero: "/article-img/heroes/midterm-us-capitol.jpg",
  caption: "The US Capitol. In the 2026 midterms, Indian-origin candidates are on ballots from Congress to the governor's race in Ohio. Photo: Martin Falbisoner / Wikimedia Commons (CC BY-SA 3.0).",
  excerpt: "As America votes in the 2026 midterms, a striking number of names on the ballot are Indian — four House incumbents, first-time candidates in Texas and Florida, a governor's race in Ohio, and one district where two candidates of Indian origin face off.",
  regions: ["United States"],
});

await upsert({
  file: "sardar-patel-atlanta-bust-national-unity-day-2026.md",
  title: "Patel at 150: the diaspora, a bust in Atlanta, and the hero of unity",
  slug: "sardar-patel-atlanta-bust-national-unity-day-diaspora-2026",
  desk: "heritage",
  is_cover: false,
  hero: "/article-img/heroes/patel-statue-of-unity.jpg",
  caption: "The Statue of Unity in Gujarat — at 182 metres the world's tallest statue — depicts Sardar Vallabhbhai Patel, the 'Iron Man' who unified India. Photo: Wikimedia Commons (CC0).",
  excerpt: "On National Unity Day, India's foreign minister unveiled a bust of Sardar Patel in Atlanta — a symbol of unity installed thousands of miles from the country he built, before the diaspora that keeps his memory. Patel at 150, and why the Iron Man travels.",
  regions: ["United States"],
});

await upsert({
  file: "santosh-sahu-milpitas-mayor-2026.md",
  title: "From Odisha to Silicon Valley: the techie running for mayor of Milpitas",
  slug: "santosh-sahu-milpitas-mayor-odisha-silicon-valley-2026",
  desk: "politics",
  is_cover: false,
  hero: "/article-img/heroes/santosh-sahu-milpitas.jpg",
  caption: "Santosh Sahu, the Odia-origin technology professional standing for mayor of Milpitas, California, in the 2026 election. Photo: Sahoo for Milpitas campaign.",
  excerpt: "On today's ballot in Milpitas, a Silicon Valley city, is Santosh Sahu — an Odia-origin techie running for mayor on data-centre power, surveillance and privacy. The quieter frontier of the diaspora's rise in American politics.",
  regions: ["United States"],
});

// inbound links so none is born an orphan
const MID = "indian-origin-candidates-2026-us-midterm-elections";
const links = [
  ["indian-american-lawmakers-urge-diaspora-politics-2026",
   "*The diaspora's political presence is being tested at the ballot box — see [the Indian-origin names on the 2026 US midterm ballot](/article/" + MID + ").*"],
  ["indian-origin-candidates-2026-us-midterm-elections",
   "*Further down the ballot, the same rise plays out in local races — [an Odia techie running for mayor of a Silicon Valley city](/article/santosh-sahu-milpitas-mayor-odisha-silicon-valley-2026).*"],
  ["indian-south-africans-natal-indenture-gandhi-apartheid",
   "*The diaspora still gathers around the freedom struggle's heroes — this National Unity Day it [honoured Sardar Patel with a bust in Atlanta](/article/sardar-patel-atlanta-bust-national-unity-day-diaspora-2026).*"],
];
for (const [linker, line] of links) {
  const r = await run("SELECT body_md FROM articles WHERE slug=? AND status='published'", [linker]);
  if (!r.rows.length) { console.log("  skip (missing):", linker); continue; }
  let body = r.rows[0].body_md;
  const target = line.match(/\/article\/([a-z0-9-]+)/)[1];
  if (body.includes("/article/" + target)) { console.log("  already links:", linker); continue; }
  const m = body.match(/\n\n\*Sources?:[\s\S]*$/);
  body = m ? body.slice(0, m.index) + "\n\n" + line + body.slice(m.index) : body.trimEnd() + "\n\n" + line + "\n";
  await run("UPDATE articles SET body_md=?, updated_at=? WHERE slug=?", [body, now, linker]);
  console.log("  inbound link added from:", linker);
}
for (const s of [MID, "sardar-patel-atlanta-bust-national-unity-day-diaspora-2026", "santosh-sahu-milpitas-mayor-odisha-silicon-valley-2026"])
  console.log("https://diasporadreams.com/article/" + s);
