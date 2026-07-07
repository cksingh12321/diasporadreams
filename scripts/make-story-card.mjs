/**
 * make-story-card.mjs — turn any published article into a branded
 * Instagram/Facebook **Stories** card (1080×1920, 9:16) in one step.
 *
 *   cd /Users/chandankumarsingh/diasporadream
 *   set -a; . ./.env.publish; set +a
 *   node scripts/make-story-card.mjs <article-slug> [short-link-path]
 *
 * Differs from make-social-card.mjs (which makes the 1080×1350 feed post):
 * this is the full-height vertical format for the Stories tray. Layout is
 * tuned for Instagram's safe zones — the top ~250px (where the profile name
 * sits) only ever overlaps the photo, and the headline/CTA stay clear of the
 * bottom ~220px reply bar. Leave room near the CTA for a tappable link
 * sticker. Output: public/brand/social/<slug>-story.png (+ @2x).
 *
 * No AI imagery — uses only the article's own licensed hero.
 */
import { createClient } from "@libsql/client";
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "public/brand/social");
const LOGO = "https://diasporadreams.com/brand/logo-masthead.png";

const DESK_NAMES = {
  politics: "Politics", business: "Business", "visas-law": "Visas & Law",
  culture: "Culture", heritage: "Heritage", opinion: "Opinion",
  "yoga-spiritualism": "Yoga & Spiritualism", education: "Education",
};

const esc = (s) =>
  String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// High-quality 2x→1x downscale. `sips -Z` softens text, so instead render the
// 2x PNG into an <img> sized to the 1x target and screenshot it at DSF 1 —
// Chrome's resampler keeps the type crisp.
function downscale(src2x, out1x, w, h) {
  const rs = path.join("/tmp", `rescale-${path.basename(out1x)}.html`);
  fs.writeFileSync(
    rs,
    `<!doctype html><html><head><style>html,body{margin:0;padding:0}img{display:block;width:${w}px;height:${h}px}</style></head><body><img src="file://${src2x}"></body></html>`
  );
  execSync(
    `"${CHROME}" --headless=new --disable-gpu --hide-scrollbars --no-sandbox ` +
      `--force-device-scale-factor=1 --virtual-time-budget=4000 --window-size=${w},${h} ` +
      `--screenshot="${out1x}" "file://${rs}" 2>/dev/null`,
    { stdio: "ignore" }
  );
  fs.unlinkSync(rs);
}

// Stories has generous vertical room, so headlines can run a touch larger
// than the feed card before they need stepping down.
function headlineSize(title) {
  const n = title.length;
  return n <= 34 ? 96 : n <= 52 ? 84 : n <= 72 ? 72 : n <= 95 ? 60 : 52;
}

function storyHtml({ title, deskName, heroUrl, ctaLink }) {
  const hsize = headlineSize(title);
  return `<!doctype html><html><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,900;1,500&family=Inter:wght@600;700&display=swap" rel="stylesheet">
<style>
  html,body{margin:0;padding:0;}
  .card{width:1080px;height:1920px;background:#fbf9f5;box-sizing:border-box;display:flex;flex-direction:column;overflow:hidden;}
  .hero{position:relative;width:100%;height:1000px;}
  .hero img{width:100%;height:100%;object-fit:cover;object-position:center 48%;display:block;}
  /* Soft fade from photo into the cream panel so the headline sits cleanly. */
  .hero .fade{position:absolute;left:0;right:0;bottom:0;height:220px;background:linear-gradient(to bottom, rgba(251,249,245,0), #fbf9f5);}
  .band{height:10px;background:#b03a2e;}
  .body{flex:1;display:flex;flex-direction:column;align-items:center;box-sizing:border-box;padding:46px 96px 210px;}
  .logo{width:470px;height:auto;display:block;margin:0 auto;}
  .kicker{font-family:'Inter',sans-serif;font-weight:700;font-size:23px;letter-spacing:.26em;text-transform:uppercase;color:#b03a2e;margin:44px 0 0;text-align:center;}
  .headline{font-family:'Playfair Display',serif;font-weight:900;color:#1a1a1a;font-size:${hsize}px;line-height:1.05;letter-spacing:-1px;text-align:center;margin:26px 0 0;max-width:900px;}
  .spacer{flex:1;}
  .cta{display:flex;flex-direction:column;align-items:center;}
  .cta-arrow{font-size:40px;color:#b03a2e;line-height:1;margin-bottom:14px;}
  .cta-label{font-family:'Inter',sans-serif;font-weight:700;font-size:22px;letter-spacing:.22em;text-transform:uppercase;color:#8a8a8a;margin-bottom:16px;}
  .cta-link{display:inline-block;font-family:'Inter',sans-serif;font-weight:700;font-size:40px;color:#1a1a1a;border-bottom:5px solid #b03a2e;padding-bottom:8px;letter-spacing:-.5px;}
  .foot{font-family:'Inter',sans-serif;font-weight:600;font-size:26px;color:#6b6b6b;text-align:center;margin-top:40px;}
  .foot .dot{color:#b03a2e;margin:0 14px;}
</style></head>
<body><div class="card">
  <div class="hero"><img src="${heroUrl}" alt=""><div class="fade"></div></div>
  <div class="band"></div>
  <div class="body">
    <img class="logo" src="${LOGO}" alt="">
    <div class="kicker">The ${esc(deskName)} Desk</div>
    <div class="headline">${esc(title)}</div>
    <div class="spacer"></div>
    <div class="cta">
      <div class="cta-arrow">&uarr;</div>
      <div class="cta-label">Tap the link to read</div>
      <span class="cta-link">${esc(ctaLink)}</span>
    </div>
    <div class="foot">Diaspora Dreams<span class="dot">&bull;</span>@diaspora_dreams_</div>
  </div>
</div></body></html>`;
}

async function main() {
  const slug = process.argv[2];
  const shortPath = process.argv[3];
  if (!slug) {
    console.error("Usage: node scripts/make-story-card.mjs <article-slug> [short-link-path]");
    process.exit(1);
  }

  const db = createClient({
    url: process.env.TURSO_DATABASE_URL,
    authToken: process.env.TURSO_AUTH_TOKEN,
  });
  const r = await db.execute({
    sql: "SELECT title, desk, hero_image_url FROM articles WHERE slug=? AND status='published'",
    args: [slug],
  });
  if (!r.rows.length) {
    console.error(`No published article with slug "${slug}"`);
    process.exit(1);
  }
  const a = r.rows[0];
  if (!a.hero_image_url) {
    console.error("This article has no hero image; a Stories card needs one.");
    process.exit(1);
  }
  const deskName = DESK_NAMES[a.desk] || a.desk;
  const ctaLink = shortPath ? `diasporadreams.com/${shortPath}` : "diasporadreams.com";

  const html = storyHtml({ title: a.title, deskName, heroUrl: a.hero_image_url, ctaLink });

  fs.mkdirSync(OUT_DIR, { recursive: true });
  const tmp = path.join("/tmp", `story-${slug}.html`);
  fs.writeFileSync(tmp, html);

  const out2x = path.join(OUT_DIR, `${slug}-story@2x.png`);
  const out1x = path.join(OUT_DIR, `${slug}-story.png`);
  execSync(
    `"${CHROME}" --headless=new --disable-gpu --hide-scrollbars --no-sandbox ` +
      `--force-device-scale-factor=2 --virtual-time-budget=6000 --window-size=1080,1920 ` +
      `--screenshot="${out2x}" "file://${tmp}" 2>/dev/null`,
    { stdio: "ignore" }
  );
  // Crisp 2x→1x downscale via Chrome's resampler (sips softens text).
  downscale(out2x, out1x, 1080, 1920);

  console.log(`Story card for "${a.title}"`);
  console.log(`  ${out1x}  (1080×1920)`);
  console.log(`  ${out2x}  (2160×3840)`);
}

main();
