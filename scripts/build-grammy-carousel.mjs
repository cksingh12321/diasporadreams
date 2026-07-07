/**
 * build-grammy-carousel.mjs — a 7-slide Instagram carousel (1080×1350) for
 * "From Lara Raj to Charu Suri: the diaspora's loudest Grammy season yet".
 *
 *   cd /Users/chandankumarsingh/diasporadream
 *   node scripts/build-grammy-carousel.mjs
 *
 * Every claim is grounded in the published article — and they are NOMINATIONS,
 * not wins. Output: public/brand/social/grammy-carousel/slide-1..7.png (+ @2x).
 * No AI imagery — the cover reuses the article's own licensed hero photo.
 */
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const ROOT = process.cwd();
const OUT = path.join(ROOT, "public/brand/social/grammy-carousel");
const HERO =
  "https://kpxsemri9y0p3xxa.public.blob.vercel-storage.com/uploads/1781282277815-62457760ed5f544b.jpg";
const W = 1080, H = 1350;

const SLIDES = [
  {
    type: "cover",
    kicker: "The Culture Desk",
    hook: "Five Grammy<br>categories.<br>One throughline.",
  },
  {
    type: "statement",
    eyebrow: "The 2026 Grammys",
    big: "They weren't at the margins of this year's Grammy slate.",
    sub: "Across five categories, Indian-origin artists <em>were</em> the conversation.",
  },
  {
    type: "profile",
    eyebrow: "Pop",
    name: "Lara Raj",
    line: "Half-Indian, half-Mexican &mdash; a voice in the global girl group <b>KATSEYE</b>.",
    noms: "Nominated &middot; Best New Artist &middot; Best Pop Duo/Group Performance",
    photo: "lara-street.jpg", pos: "center 18%",
    credit: "Photo: TV10 / Wikimedia Commons / CC BY 3.0",
  },
  {
    type: "profile",
    eyebrow: "Sitar",
    name: "Anoushka Shankar",
    line: "Ravi Shankar's daughter &mdash; now with <b>13 career Grammy nominations</b>, the second-most of any Indian-origin artist.",
    noms: "Nominated &middot; Best Global Music Album &middot; Best Global Music Performance",
    photo: "anoushka.jpg", pos: "center 22%",
    credit: "Photo: Harald Krichel / Wikimedia Commons / CC BY-SA 4.0",
  },
  {
    type: "profile",
    eyebrow: "Jazz",
    name: "Charu Suri",
    line: "Raga-jazz at the piano &mdash; carrying Indian classical music into the instrumental field.",
    noms: "Nominated &middot; Best Contemporary Instrumental Album",
    photo: "charu.jpg", pos: "center 28%",
    credit: "AI-generated image",
  },
  {
    type: "throughline",
    big: "Pop. Sitar. Jazz.",
    sub: "Three completely different rooms &mdash; and the diaspora is standing in all of them at once.",
  },
  {
    type: "cta",
    label: "Read the full story",
    link: "diasporadreams.com/grammy",
    follow: "Follow for sharp, sourced takes on the Indian diaspora.",
  },
];

const HEAD = `<meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,700;0,900;1,500;1,700&family=Inter:wght@500;600;700&display=swap" rel="stylesheet">
<style>
  html,body{margin:0;padding:0;}
  .slide{width:${W}px;height:${H}px;background:#fbf9f5;color:#1a1a1a;box-sizing:border-box;
    position:relative;font-family:'Inter',sans-serif;display:flex;flex-direction:column;overflow:hidden;}
  .topbar{display:flex;justify-content:space-between;align-items:center;padding:50px 70px 0;
    font-size:21px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;}
  .brand{color:#b03a2e;display:flex;align-items:center;gap:11px;}
  .brand .dot{width:13px;height:13px;border-radius:50%;background:#b03a2e;display:inline-block;}
  .num{color:#c9c2b5;}
  .content{flex:1;display:flex;flex-direction:column;justify-content:center;padding:0 78px;}
  .content.profile{text-align:center;align-items:center;}
  .portrait{width:300px;height:300px;border-radius:50%;object-fit:cover;display:block;margin:0 auto 40px;
    border:6px solid #fff;box-shadow:0 10px 34px rgba(26,26,26,.16);}
  .content.profile .line{margin-left:auto;margin-right:auto;}
  .noms-rule{width:90px;height:3px;background:#b03a2e;margin:38px auto 24px;}
  .content.profile .noms{border:0;padding:0;margin:0;}
  .credit{margin-top:30px;font-size:18px;font-weight:600;letter-spacing:.02em;color:#a39c90;}
  /* full-bleed profile slide (photo fills the card, caption overlaid) */
  .fb-bg{position:absolute;inset:0;}
  .fb-bg img{width:100%;height:100%;object-fit:cover;}
  .fb-scrim{position:absolute;inset:0;background:linear-gradient(180deg,rgba(16,10,8,.5) 0%,rgba(16,10,8,.1) 15%,rgba(16,10,8,0) 34%,rgba(16,10,8,.5) 56%,rgba(16,10,8,.97) 100%);}
  .fb-top{position:absolute;top:0;left:0;right:0;z-index:3;display:flex;justify-content:space-between;align-items:center;padding:50px 70px 0;font-size:21px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;}
  .fb-top .brand{color:#fff;}
  .fb-top .dot{background:#fff;}
  .fb-top .num{color:rgba(255,255,255,.72);}
  .fb-wrap{position:absolute;left:78px;right:78px;bottom:88px;z-index:3;color:#fff;}
  .fb-genre{display:inline-block;font-size:23px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:#fff;background:#b03a2e;padding:9px 19px;border-radius:5px;margin-bottom:26px;}
  .fb-name{font-family:'Playfair Display',serif;font-weight:900;font-size:94px;line-height:.97;letter-spacing:-1.5px;color:#fff;margin:0 0 22px;text-shadow:0 2px 22px rgba(0,0,0,.6);}
  .fb-line{font-family:'Source Serif 4',serif;font-size:38px;line-height:1.32;color:#fff;max-width:900px;text-shadow:0 2px 14px rgba(0,0,0,.85),0 0 3px rgba(0,0,0,.6);}
  .fb-line b{color:#fff;font-weight:700;}
  .fb-noms{margin-top:28px;font-size:23px;font-weight:700;color:#fff;text-shadow:0 1px 10px rgba(0,0,0,.85);}
  .fb-credit{margin-top:20px;font-size:17px;font-weight:600;color:#fff;opacity:.72;}
  .swipe-light{position:absolute;bottom:48px;right:70px;z-index:3;font-size:22px;font-weight:700;color:#fff;}
  .swipe-light .ar{color:#fff;margin-left:8px;}
  .eyebrow{font-size:24px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;color:#b03a2e;margin:0 0 26px;}
  .display{font-family:'Playfair Display',serif;font-weight:900;line-height:1.04;letter-spacing:-1px;color:#1a1a1a;}
  .serif{font-family:'Source Serif 4','Playfair Display',serif;}
  em{font-style:italic;color:#b03a2e;font-weight:inherit;}
  b{font-weight:700;}
  .swipe{position:absolute;bottom:48px;right:70px;font-size:22px;font-weight:700;letter-spacing:.04em;color:#1a1a1a;}
  .swipe .ar{color:#b03a2e;margin-left:8px;}
  .footline{position:absolute;bottom:48px;left:78px;font-size:21px;font-weight:600;color:#8a8a8a;}
  /* cover */
  .hero{width:100%;height:660px;object-fit:cover;object-position:center 48%;display:block;}
  .band{height:9px;background:#b03a2e;}
  .cover-body{flex:1;display:flex;flex-direction:column;justify-content:center;padding:0 78px;}
  .cover-kicker{font-size:23px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;color:#b03a2e;margin-bottom:22px;}
  /* profile */
  .name{font-family:'Playfair Display',serif;font-weight:900;font-size:96px;line-height:1;letter-spacing:-1.5px;margin:0 0 30px;}
  .line{font-family:'Source Serif 4',serif;font-size:42px;line-height:1.4;color:#333;max-width:880px;}
  .noms{margin-top:46px;padding-top:30px;border-top:2px solid #e3ddd1;font-size:25px;font-weight:700;
    letter-spacing:.02em;color:#1a1a1a;line-height:1.4;}
  /* cta */
  .logo{width:520px;height:auto;display:block;margin:0 auto 8px;}
  .cta-label{font-family:'Source Serif 4',serif;font-size:40px;color:#3a3a3a;text-align:center;margin-top:54px;}
  .cta-link{display:block;text-align:center;font-weight:700;font-size:46px;color:#1a1a1a;margin-top:18px;letter-spacing:-.5px;}
  .cta-link .ar{color:#b03a2e;margin-left:10px;}
  .cta-rule{width:90px;height:4px;background:#b03a2e;margin:50px auto;}
  .handle{text-align:center;font-size:30px;font-weight:700;color:#b03a2e;}
  .follow{text-align:center;font-size:25px;font-weight:600;color:#8a8a8a;margin-top:16px;max-width:640px;margin-left:auto;margin-right:auto;}
</style>`;

function topbar(n) {
  return `<div class="topbar"><span class="brand"><span class="dot"></span>Diaspora Dreams</span>
    <span class="num">${String(n).padStart(2, "0")} / 0${SLIDES.length}</span></div>`;
}

function slideHtml(s, i) {
  const n = i + 1;
  let inner = "";
  if (s.type === "cover") {
    return `<!doctype html><html><head>${HEAD}</head><body><div class="slide">
      <img class="hero" src="${HERO}" alt=""><div class="band"></div>
      ${topbar(n)}
      <div class="cover-body">
        <div class="cover-kicker">${s.kicker}</div>
        <div class="display" style="font-size:78px;">${s.hook}</div>
      </div>
      <div class="swipe">Swipe<span class="ar">&rarr;</span></div>
    </div></body></html>`;
  }
  if (s.type === "statement") {
    inner = `<div class="eyebrow">${s.eyebrow}</div>
      <div class="display" style="font-size:84px;">${s.big}</div>
      <div class="serif" style="font-size:42px;line-height:1.4;color:#444;margin-top:40px;max-width:880px;">${s.sub}</div>`;
  } else if (s.type === "profile") {
    const pad = String(n).padStart(2, "0");
    return `<!doctype html><html><head>${HEAD}</head><body><div class="slide">
      <div class="fb-bg"><img src="file://${ROOT}/public/brand/social/grammy-photos/${s.photo}" style="object-position:${s.pos}" alt=""></div>
      <div class="fb-scrim"></div>
      <div class="fb-top"><span class="brand"><span class="dot"></span>Diaspora Dreams</span><span class="num">${pad} / 0${SLIDES.length}</span></div>
      <div class="fb-wrap">
        <span class="fb-genre">${s.eyebrow}</span>
        <div class="fb-name">${s.name}</div>
        <div class="fb-line">${s.line}</div>
        <div class="fb-noms">${s.noms}</div>
        <div class="fb-credit">${s.credit}</div>
      </div>
      <div class="swipe-light">Swipe<span class="ar">&rarr;</span></div>
    </div></body></html>`;
  } else if (s.type === "throughline") {
    inner = `<div class="display" style="font-size:128px;">${s.big}</div>
      <div class="serif" style="font-size:46px;line-height:1.38;color:#333;margin-top:44px;max-width:880px;">${s.sub}</div>`;
  } else if (s.type === "cta") {
    return `<!doctype html><html><head>${HEAD}</head><body><div class="slide">
      ${topbar(n)}
      <div class="content">
        <img class="logo" src="https://diasporadreams.com/brand/logo-masthead.png" alt="">
        <div class="cta-label">${s.label}</div>
        <div class="cta-link">${s.link}<span class="ar">&rarr;</span></div>
        <div class="cta-rule"></div>
        <div class="handle">@diaspora_dreams_</div>
        <div class="follow">${s.follow}</div>
      </div>
    </div></body></html>`;
  }
  const swipe = n < SLIDES.length ? `<div class="swipe">Swipe<span class="ar">&rarr;</span></div>` : "";
  return `<!doctype html><html><head>${HEAD}</head><body><div class="slide">
    ${topbar(n)}<div class="content ${s.type}">${inner}</div>${swipe}
  </div></body></html>`;
}

function downscale(src2x, out1x) {
  const rs = path.join("/tmp", `rs-${path.basename(out1x)}.html`);
  fs.writeFileSync(rs, `<!doctype html><html><head><style>html,body{margin:0;padding:0}img{display:block;width:${W}px;height:${H}px}</style></head><body><img src="file://${src2x}"></body></html>`);
  execSync(`"${CHROME}" --headless=new --disable-gpu --hide-scrollbars --no-sandbox --force-device-scale-factor=1 --virtual-time-budget=3500 --window-size=${W},${H} --screenshot="${out1x}" "file://${rs}" 2>/dev/null`, { stdio: "ignore" });
  fs.unlinkSync(rs);
}

fs.mkdirSync(OUT, { recursive: true });
SLIDES.forEach((s, i) => {
  const n = i + 1;
  const tmp = path.join("/tmp", `gc-${n}.html`);
  fs.writeFileSync(tmp, slideHtml(s, i));
  const out2x = path.join(OUT, `slide-${n}@2x.png`);
  const out1x = path.join(OUT, `slide-${n}.png`);
  execSync(`"${CHROME}" --headless=new --disable-gpu --hide-scrollbars --no-sandbox --force-device-scale-factor=2 --virtual-time-budget=6000 --window-size=${W},${H} --screenshot="${out2x}" "file://${tmp}" 2>/dev/null`, { stdio: "ignore" });
  downscale(out2x, out1x);
  console.log(`slide ${n}/${SLIDES.length}  ${out1x}`);
});
console.log("Carousel done:", OUT);
