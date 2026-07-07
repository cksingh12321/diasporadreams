/**
 * make-social-card.mjs — turn any published article into a branded
 * Instagram/LinkedIn share card (1080×1350) in one step.
 *
 *   cd /Users/chandankumarsingh/diasporadream
 *   set -a; . ./.env.publish; set +a
 *   node scripts/make-social-card.mjs <article-slug> [short-link-path]
 *
 * Rule: if the article has a hero image, render the photo-top layout;
 * otherwise fall back to the clean text-only layout. Output is written to
 * public/brand/social/<slug>.png (1080×1350) and <slug>@2x.png (2160×2700).
 *
 * Requires: Google Chrome (headless render), sips (downscale), .env.publish
 * (TURSO creds). No AI imagery — uses only the article's own licensed hero.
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

// Headline size tiers — keep long titles from overflowing the card.
function headlineSize(title, hasPhoto) {
  const n = title.length;
  const base = hasPhoto ? 0.88 : 1; // photo layout has less vertical room
  const px = n <= 34 ? 92 : n <= 52 ? 78 : n <= 72 ? 64 : n <= 95 ? 54 : 46;
  return Math.round(px * base);
}

function cardHtml({ title, deskName, heroUrl, ctaLink, excerpt }) {
  const hasPhoto = !!heroUrl;
  const hsize = headlineSize(title, hasPhoto);
  const sub =
    !hasPhoto && excerpt
      ? `<div class="sub">${esc(excerpt.length > 150 ? excerpt.slice(0, 147) + "…" : excerpt)}</div>`
      : "";
  const photo = hasPhoto
    ? `<img class="photo" src="${heroUrl}" alt=""><div class="band"></div>`
    : "";
  const bodyPad = hasPhoto ? "54px 84px 64px" : "92px 92px 72px";
  const logoTop = hasPhoto ? "0" : "0";
  return `<!doctype html><html><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,900;1,500&family=Inter:wght@600;700&display=swap" rel="stylesheet">
<style>
  html,body{margin:0;padding:0;}
  .card{width:1080px;height:1350px;background:#fbf9f5;box-sizing:border-box;display:flex;flex-direction:column;}
  .photo{width:100%;height:560px;object-fit:cover;object-position:center 55%;display:block;}
  .band{height:8px;background:#b03a2e;}
  .body{flex:1;display:flex;flex-direction:column;align-items:center;box-sizing:border-box;padding:${bodyPad};}
  .logo{width:${hasPhoto ? 430 : 500}px;height:auto;display:block;margin:${logoTop} auto 0;}
  .kicker{font-family:'Inter',sans-serif;font-weight:700;font-size:21px;letter-spacing:.24em;text-transform:uppercase;color:#b03a2e;margin:${hasPhoto ? 40 : 56}px 0 0;text-align:center;}
  .headline{font-family:'Playfair Display',serif;font-weight:900;color:#1a1a1a;font-size:${hsize}px;line-height:1.05;letter-spacing:-1px;text-align:center;margin:24px 0 0;max-width:900px;}
  .sub{font-family:'Playfair Display',serif;font-weight:500;font-style:italic;font-size:36px;line-height:1.34;color:#3a3a3a;text-align:center;margin:34px 0 0;max-width:820px;}
  .spacer{flex:1;}
  .cta{text-align:center;margin-bottom:34px;}
  .cta-label{font-family:'Inter',sans-serif;font-weight:700;font-size:20px;letter-spacing:.22em;text-transform:uppercase;color:#8a8a8a;margin-bottom:13px;}
  .cta-link{display:inline-block;font-family:'Inter',sans-serif;font-weight:700;font-size:37px;color:#1a1a1a;border-bottom:4px solid #b03a2e;padding-bottom:7px;letter-spacing:-.5px;}
  .cta-link .arrow{color:#b03a2e;margin-left:11px;}
  .foot{font-family:'Inter',sans-serif;font-weight:600;font-size:24px;color:#6b6b6b;text-align:center;border-top:1px solid #e3ddd1;padding-top:28px;width:100%;}
  .foot .dot{color:#b03a2e;margin:0 13px;}
</style></head>
<body><div class="card">
  ${photo}
  <div class="body">
    <img class="logo" src="${LOGO}" alt="">
    <div class="kicker">The ${esc(deskName)} Desk</div>
    <div class="headline">${esc(title)}</div>
    ${sub}
    <div class="spacer"></div>
    <div class="cta">
      <div class="cta-label">Read the full report</div>
      <span class="cta-link">${esc(ctaLink)}<span class="arrow">&rarr;</span></span>
    </div>
    <div class="foot">Diaspora Dreams<span class="dot">&bull;</span>@diaspora_dreams_</div>
  </div>
</div></body></html>`;
}

async function main() {
  const slug = process.argv[2];
  const shortPath = process.argv[3]; // optional, e.g. "greencard"
  if (!slug) {
    console.error("Usage: node scripts/make-social-card.mjs <article-slug> [short-link-path]");
    process.exit(1);
  }

  const db = createClient({
    url: process.env.TURSO_DATABASE_URL,
    authToken: process.env.TURSO_AUTH_TOKEN,
  });
  const r = await db.execute({
    sql: "SELECT title, desk, hero_image_url, excerpt FROM articles WHERE slug=? AND status='published'",
    args: [slug],
  });
  if (!r.rows.length) {
    console.error(`No published article with slug "${slug}"`);
    process.exit(1);
  }
  const a = r.rows[0];
  const deskName = DESK_NAMES[a.desk] || a.desk;
  const ctaLink = shortPath ? `diasporadreams.com/${shortPath}` : "diasporadreams.com";

  const html = cardHtml({
    title: a.title,
    deskName,
    heroUrl: a.hero_image_url || "",
    ctaLink,
    excerpt: a.excerpt,
  });

  fs.mkdirSync(OUT_DIR, { recursive: true });
  const tmp = path.join("/tmp", `card-${slug}.html`);
  fs.writeFileSync(tmp, html);

  const out2x = path.join(OUT_DIR, `${slug}@2x.png`);
  const out1x = path.join(OUT_DIR, `${slug}.png`);
  execSync(
    `"${CHROME}" --headless=new --disable-gpu --hide-scrollbars --no-sandbox ` +
      `--force-device-scale-factor=2 --virtual-time-budget=6000 --window-size=1080,1350 ` +
      `--screenshot="${out2x}" "file://${tmp}" 2>/dev/null`,
    { stdio: "ignore" }
  );
  // Downscale the 2x master to 1x by letting Chrome resample it — its filter
  // keeps text edges crisp, whereas `sips -Z` visibly softens them.
  downscale(out2x, out1x, 1080, 1350);

  console.log(`Card (${a.hero_image_url ? "photo-top" : "text-only"}) for "${a.title}"`);
  console.log(`  ${out1x}  (1080×1350)`);
  console.log(`  ${out2x}  (2160×2700)`);
}

main();
