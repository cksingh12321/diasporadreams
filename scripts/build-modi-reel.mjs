/**
 * build-modi-reel.mjs — a ~19s vertical (1080x1920) branded Reel for the
 * "Modi in Melbourne" brief. Three official event photos + two gold stat cards,
 * crossfaded, each frame carrying the persistent DD brand bar (lowered ~150px)
 * and a rotating gold headline. Silent — add trending audio in the app.
 *
 *   cd /Users/chandankumarsingh/diasporadream && node scripts/build-modi-reel.mjs
 *
 * Photos: public/article-img/modi-melbourne/{stadium,redcarpet,albanese}.jpg
 * (official PMO / @narendramodi handout images — credit burned in.)
 * Output: public/brand/social/modi-melbourne-reel.mp4  (gitignored)
 * Every line is sourced from the published brief — no fabrication.
 */
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const FFMPEG = "/opt/homebrew/bin/ffmpeg";
const ROOT = process.cwd();
const OUT = path.join(ROOT, "public/brand/social");
const FRAMES = path.join(OUT, "modi-reel-frames");
const IMG = `file://${ROOT}/public/article-img/modi-melbourne`;
const SEAL = `file://${ROOT}/public/brand/logo-seal.png`;
const W = 1080, H = 1920, XF = 0.5;
fs.mkdirSync(FRAMES, { recursive: true });

const HEAD = `<meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900&family=Inter:wght@500;600;700;800&display=swap" rel="stylesheet">
<style>
  html,body{margin:0;padding:0;}
  .f{width:${W}px;height:${H}px;position:relative;overflow:hidden;font-family:'Inter',sans-serif;background:#141210;}
  .photo{background-size:cover;background-position:center;}
  .veil{position:absolute;inset:0;background:rgba(10,8,6,.34);}
  .topscrim{position:absolute;top:0;left:0;right:0;height:360px;background:linear-gradient(180deg,rgba(8,6,4,.62),rgba(8,6,4,0));}
  .band{position:absolute;left:0;right:0;bottom:0;height:900px;background:linear-gradient(180deg,rgba(10,8,6,0) 0%,rgba(10,8,6,.5) 40%,rgba(10,8,6,.9) 78%,rgba(10,8,6,.97) 100%);}
  /* brand bar — lowered ~150px to clear the notch / IG header */
  .brand{position:absolute;top:150px;left:60px;display:flex;align-items:center;gap:22px;z-index:3;}
  .seal{width:96px;height:96px;border-radius:16px;box-shadow:0 4px 18px rgba(0,0,0,.45);}
  .wordmark{font-family:'Playfair Display',serif;font-weight:900;font-size:40px;line-height:.92;color:#fff;letter-spacing:-.5px;text-shadow:0 2px 12px rgba(0,0,0,.6);}
  .wordmark span{display:block;}
  .credit{margin-top:12px;font-size:24px;font-weight:600;color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.9);}
  .tag{position:absolute;top:156px;right:60px;text-align:right;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.6);z-index:3;}
  .tag .yr{font-family:'Playfair Display',serif;font-weight:700;font-size:44px;line-height:1;}
  .tag .sec{font-size:24px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;opacity:.9;margin-top:6px;}
  /* bottom copy */
  .copy{position:absolute;left:60px;right:60px;bottom:360px;z-index:3;}
  .chip{display:inline-block;font-size:27px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#fff;background:#b03a2e;padding:9px 18px;border-radius:5px;margin-bottom:24px;}
  .head{font-family:'Playfair Display',serif;font-weight:900;font-size:78px;line-height:1.05;letter-spacing:-1px;color:#f4c66a;text-shadow:0 3px 20px rgba(0,0,0,.7);margin:0;}
  .sub{margin-top:22px;font-size:34px;line-height:1.28;font-weight:600;color:#fff;opacity:.95;text-shadow:0 2px 12px rgba(0,0,0,.85);}
  .cta{margin-top:20px;font-size:46px;font-weight:800;color:#fff;text-shadow:0 2px 14px rgba(0,0,0,.8);}
  /* stat card */
  .card{background:radial-gradient(120% 90% at 50% 18%,#20180f 0%,#141210 70%);}
  .mid{position:absolute;left:70px;right:70px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;text-align:center;}
  .eyebrow{font-size:28px;font-weight:800;letter-spacing:.22em;text-transform:uppercase;color:#b8623a;margin-bottom:26px;}
  .bignum{font-family:'Playfair Display',serif;font-weight:900;font-size:300px;line-height:.86;color:#f4c66a;letter-spacing:-4px;}
  .card .head{font-size:64px;color:#fff;margin-top:20px;text-shadow:none;}
  .card .sub{color:#cfc7ba;opacity:1;}
</style>`;

const TOPBAR = `<div class="brand"><img class="seal" src="${SEAL}">
  <div><div class="wordmark"><span>DIASPORA</span><span>DREAMS</span></div>
    <div class="credit">Photos: PMO &middot; @narendramodi</div></div></div>
  <div class="tag"><div class="yr">2026</div><div class="sec">Politics</div></div>`;

const photo = (file, inner, veil = false) =>
  `<div class="f photo" style="background-image:url('${IMG}/${file}')">${veil ? '<div class="veil"></div>' : ""}<div class="topscrim"></div><div class="band"></div>${TOPBAR}<div class="copy">${inner}</div></div>`;
const card = (inner) => `<div class="f card">${TOPBAR}<div class="mid">${inner}</div></div>`;

const FRAMES_HTML = [
  { dur: 2.8, html: photo("stadium.jpg", `<span class="chip">Melbourne &middot; 9 July 2026</span><h1 class="head">The diaspora filled a stadium for Modi.</h1><div class="sub">Among the biggest crowds for any world leader in Australia.</div>`) },
  { dur: 2.6, html: card(`<div class="eyebrow">Melbourne Meets Modi</div><div class="bignum">30,000</div><h1 class="head">at Marvel Stadium</h1><div class="sub">His third Australia visit in 12 years.</div>`) },
  { dur: 3.1, html: photo("redcarpet.jpg", `<h1 class="head">&ldquo;It wasn&rsquo;t Modi. It was all of you.&rdquo;</h1><div class="sub">&mdash; PM Modi, crediting the diaspora for India&ndash;Australia ties.</div>`) },
  { dur: 3.0, html: photo("stadium.jpg", `<h1 class="head">&ldquo;The warmth of the welcome was unforgettable.&rdquo;</h1><div class="sub">&ldquo;Little India, Mini India &mdash; steeped in Indian culture.&rdquo;</div>`, true) },
  { dur: 2.7, html: photo("albanese.jpg", `<h1 class="head">A summit before the stadium.</h1><div class="sub">With Australian PM Anthony Albanese.</div>`) },
  { dur: 2.8, html: card(`<div class="eyebrow">The Albanese summit</div><div class="bignum">18</div><h1 class="head">outcomes: defence &middot; energy &middot; trade</h1><div class="sub">A trade pact accelerated; the Strategic Partnership expanded.</div>`) },
  { dur: 2.9, html: photo("redcarpet.jpg", `<h1 class="head">A stadium full, for a visiting Indian PM.</h1><div class="sub">Indians are now among Australia&rsquo;s fastest-growing communities.</div>`, true) },
  { dur: 2.8, html: photo("stadium.jpg", `<h1 class="head">The full story &rarr;</h1><div class="cta">diasporadreams.com</div>`) },
];

const pngs = [];
FRAMES_HTML.forEach((fr, i) => {
  const tmp = `/tmp/mr-${i}.html`, out = path.join(FRAMES, `f${i}.png`);
  fs.writeFileSync(tmp, `<!doctype html><html><head>${HEAD}</head><body>${fr.html}</body></html>`);
  execSync(`"${CHROME}" --headless=new --disable-gpu --hide-scrollbars --no-sandbox --force-device-scale-factor=1 --virtual-time-budget=7000 --window-size=${W},${H} --screenshot="${out}" "file://${tmp}" 2>/dev/null`, { stdio: "ignore" });
  fs.unlinkSync(tmp); pngs.push(out);
  console.log(`frame ${i + 1}/${FRAMES_HTML.length}`);
});

// xfade the frames (variable durations)
const inputs = FRAMES_HTML.map((fr, i) => `-loop 1 -t ${fr.dur} -i "${pngs[i]}"`).join(" ");
let fc = pngs.map((_, i) => `[${i}:v]fps=30,format=yuv420p,settb=AVTB[v${i}]`).join(";") + ";";
let prev = "[v0]", acc = FRAMES_HTML[0].dur;
for (let k = 1; k < pngs.length; k++) {
  const out = k === pngs.length - 1 ? "[v]" : `[x${k}]`;
  fc += `${prev}[v${k}]xfade=transition=fade:duration=${XF}:offset=${(acc - XF).toFixed(3)}${out};`;
  prev = `[x${k}]`; acc = acc + FRAMES_HTML[k].dur - XF;
}
fc = fc.replace(/;$/, "");
const outMp4 = path.join(OUT, "modi-melbourne-reel.mp4");
execSync(`${FFMPEG} -y ${inputs} -filter_complex "${fc}" -map "[v]" -c:v libx264 -profile:v high -pix_fmt yuv420p -r 30 -movflags +faststart "${outMp4}" 2>/dev/null`, { stdio: "ignore" });
console.log(`Reel done (${acc.toFixed(1)}s): ${outMp4}`);
