/**
 * October batch: a COVER (Rohit Prasad -> CEO of Boston Dynamics), a NEWS piece
 * (Uday Ruddarraju -> OpenAI compute/data-centre chief), and a HISTORICAL piece
 * (Noor Inayat Khan, SOE agent executed at Dachau). All facts verified against
 * Bloomberg/Boston Globe/The Robot Report (Prasad), Bloomberg/DCD (Ruddarraju),
 * and Wikipedia/English Heritage/Britannica/The Gazette (Noor). Cover-flip off
 * the Navi Pillay cover. Idempotent on slug.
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
  file: "rohit-prasad-boston-dynamics-cover.md",
  title: "Rohit Prasad: the man who built Alexa now runs the world's most famous robots",
  slug: "rohit-prasad-boston-dynamics-ceo-physical-ai-2026",
  desk: "business",
  is_cover: true,
  hero: "/article-img/heroes/rohit-prasad-atlas.jpg",
  caption: "Boston Dynamics' humanoid Atlas robot. The company, now led by Rohit Prasad, is the world's best-known name in robotics. Photo: Damian B Oh / Wikimedia Commons (CC BY-SA 4.0).",
  excerpt: "The engineer from Ranchi who built Amazon's Alexa is now CEO of Boston Dynamics, the world's most famous robot-maker — a bet that the next chapter of AI happens in the physical world, and that one of the diaspora's own should lead it.",
  regions: ["United States"],
});

await upsert({
  file: "uday-ruddarraju-openai-compute.md",
  title: "Uday Ruddarraju: OpenAI hands its data centres to a Hyderabad engineer",
  slug: "uday-ruddarraju-openai-compute-data-centre-chief-2026",
  desk: "business",
  is_cover: false,
  hero: "/article-img/heroes/uday-ruddarraju-datacentre.jpg",
  caption: "The electrical substation feeding a Google data centre in The Dalles, Oregon — the power-hungry infrastructure the AI boom runs on. Photo: Visitor7 / Wikimedia Commons (CC BY-SA 3.0).",
  excerpt: "OpenAI has handed its compute and data-centre infrastructure — the power-hungry backbone of the AI boom — to Uday Ruddarraju, the Hyderabad-trained engineer who ran xAI's 100,000-GPU cluster. The invisible job that may decide the AI race.",
  regions: ["United States"],
});

await upsert({
  file: "noor-inayat-khan-soe-dachau.md",
  title: "Noor Inayat Khan: the princess, the wireless set, and the word she took to Dachau",
  slug: "noor-inayat-khan-soe-agent-dachau-george-cross",
  desk: "heritage",
  is_cover: false,
  hero: "/article-img/heroes/noor-inayat-khan.jpg",
  caption: "Noor Inayat Khan in WAAF uniform — the SOE wireless operator 'Madeleine', executed at Dachau in 1944. Photo: Public domain via Wikimedia Commons.",
  excerpt: "She was the great-great-granddaughter of Tipu Sultan and a children's author raised to non-violence — and Britain's first female wireless operator in occupied Paris. The forgotten story of SOE agent 'Madeleine', executed at Dachau.",
  regions: ["United Kingdom"],
});

console.log("https://diasporadreams.com/article/rohit-prasad-boston-dynamics-ceo-physical-ai-2026");
console.log("https://diasporadreams.com/article/uday-ruddarraju-openai-compute-data-centre-chief-2026");
console.log("https://diasporadreams.com/article/noor-inayat-khan-soe-agent-dachau-george-cross");
