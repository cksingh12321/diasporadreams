/**
 * build-kanishka-reel.mjs — a ~17s vertical (1080x1920) branded Reel for the
 * Kanishka Narayan cover. Two HD licensed photos (DSIT ministerial portrait +
 * Palace of Westminster) carry a subtle Ken Burns push; two gold stat cards
 * ("1st", "36") add information; brand bar + rotating gold headlines stay pinned.
 * Photo layer and text layers are composited separately so the type never drifts.
 * Silent — add trending audio in-app. Every line is sourced from the published cover.
 *
 *   cd /Users/chandankumarsingh/diasporadream && node scripts/build-kanishka-reel.mjs
 *
 * Photos: DSIT ministerial portrait (CC BY 4.0); Terry Ott / Wikimedia (CC BY 2.0).
 * Output: public/brand/social/kanishka-narayan-reel.mp4  (gitignored)
 */
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const FFMPEG = "/opt/homebrew/bin/ffmpeg";
const ROOT = process.cwd();
const OUT = path.join(ROOT, "public/brand/social");
const SEAL = `file://${ROOT}/public/brand/logo-seal.png`;
// Vertical (9:16) crop centred on his face — the landscape hero gets his face
// cut by the reel's centre crop, so the Reel uses a purpose-cut portrait.
const PORTRAIT = path.join(ROOT, "public/article-img/kanishka-reel/portrait-vertical.jpg");
const WEST = path.join(ROOT, "public/article-img/kanishka-reel/westminster.jpg");
const DOWNING = path.join(ROOT, "public/article-img/kanishka-reel/downing-street.jpg");
const W = 1080, H = 1920, FPS = 30, XF = 0.5;
fs.mkdirSync(OUT, { recursive: true });

// —— segments. kind: photo (Ken Burns) | card (static). ——
// One segment per carousel slide, in carousel order (+ the "1st" emphasis card).
// slide 1 → seg1 ; 1st card → seg2 ; slide 2 → seg3 ; slide 3 → seg4 ;
// slide 4 → seg5 ; slide 5 → seg6 ; slide 6 → seg7 card ; slide 7 → seg8.
const SEGS = [
  { kind: "photo", img: PORTRAIT, dur: 3.2, kb: "in",
    copy: `<span class="chip">UK &middot; 20 July 2026</span><h1 class="head">Britain's first Minister for AI.</h1><div class="sub">Kanishka Narayan &mdash; born in Muzaffarpur, Bihar.</div>` },
  { kind: "card", dur: 2.4,
    copy: `<div class="eyebrow">The Cover Story</div><div class="bignum">1st</div><h1 class="chead">Minister for Artificial Intelligence</h1><div class="csub">The first time Britain has held the brief at Cabinet level.</div>` },
  { kind: "photo", img: PORTRAIT, dur: 3.0, kb: "out",
    copy: `<h1 class="head">Muzaffarpur &rarr; Cardiff at 12.</h1><div class="sub">Eton, Oxford, Stanford &mdash; then Parliament in 2024, Wales' first ethnic-minority MP.</div>` },
  { kind: "photo", img: WEST, dur: 3.0, kb: "in",
    copy: `<h1 class="head">A Cabinet seat for the machines.</h1><div class="sub">His brief: AI policy, investment, safety and ethics &mdash; and a bid for a &ldquo;sovereign&rdquo; British AI model.</div>` },
  { kind: "photo", img: DOWNING, dur: 3.0, kb: "out",
    copy: `<h1 class="head">A new PM, a new brief.</h1><div class="sub">Andy Burnham &mdash; Britain's 7th PM in a decade &mdash; made the AI job Cabinet-level.</div>` },
  { kind: "photo", img: PORTRAIT, dur: 3.0, kb: "in",
    copy: `<h1 class="head">His first meeting? DeepMind.</h1><div class="sub">Demis Hassabis called it &ldquo;great news for the UK AI ecosystem.&rdquo;</div>` },
  { kind: "card", dur: 2.4,
    copy: `<div class="eyebrow">The Precedent</div><div class="bignum">2022</div><h1 class="chead">Rishi Sunak became PM</h1><div class="csub">Narayan &mdash; first-generation &mdash; shows a widening diaspora bench.</div>` },
  { kind: "photo", img: WEST, dur: 3.2, kb: "out",
    copy: `<h1 class="head">The full story &rarr;</h1><div class="cta">diasporadreams.com</div><div class="follow">Follow @diaspora_dreams_ for the diaspora&rsquo;s week.</div>` },
];

const FONTS = `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900&family=Inter:wght@500;600;700;800&display=swap" rel="stylesheet">`;

const CSS = `
  html,body{margin:0;padding:0;width:${W}px;height:${H}px;background:transparent;font-family:'Inter',sans-serif;}
  .stage{position:relative;width:${W}px;height:${H}px;}
  .topscrim{position:absolute;top:0;left:0;right:0;height:420px;background:linear-gradient(180deg,rgba(8,6,4,.6),rgba(8,6,4,0));}
  .band{position:absolute;left:0;right:0;bottom:0;height:900px;background:linear-gradient(180deg,rgba(10,8,6,0) 0%,rgba(10,8,6,.5) 40%,rgba(10,8,6,.9) 78%,rgba(10,8,6,.97) 100%);}
  .brand{position:absolute;top:150px;left:60px;display:flex;align-items:center;gap:22px;}
  .seal{width:96px;height:96px;border-radius:16px;box-shadow:0 4px 18px rgba(0,0,0,.45);}
  .wordmark{font-family:'Playfair Display',serif;font-weight:900;font-size:40px;line-height:.92;color:#fff;letter-spacing:-.5px;text-shadow:0 2px 12px rgba(0,0,0,.6);}
  .wordmark span{display:block;}
  .credit{margin-top:12px;font-size:24px;font-weight:600;color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.9);}
  .tag{position:absolute;top:156px;right:60px;text-align:right;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.6);}
  .tag .yr{font-family:'Playfair Display',serif;font-weight:700;font-size:44px;line-height:1;}
  .tag .sec{font-size:24px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;opacity:.9;margin-top:6px;}
  .copy{position:absolute;left:60px;right:60px;bottom:360px;}
  .chip{display:inline-block;font-size:27px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#fff;background:#b03a2e;padding:9px 18px;border-radius:5px;margin-bottom:24px;}
  .head{font-family:'Playfair Display',serif;font-weight:900;font-size:76px;line-height:1.05;letter-spacing:-1px;color:#f4c66a;text-shadow:0 3px 20px rgba(0,0,0,.7);margin:0;}
  .sub{margin-top:22px;font-size:34px;line-height:1.28;font-weight:600;color:#fff;opacity:.95;text-shadow:0 2px 12px rgba(0,0,0,.85);}
  .cta{margin-top:20px;font-size:46px;font-weight:800;color:#fff;text-shadow:0 2px 14px rgba(0,0,0,.8);}
  .follow{margin-top:18px;font-size:28px;font-weight:600;color:#fff;opacity:.85;text-shadow:0 2px 10px rgba(0,0,0,.85);}
  .cardbg{position:absolute;inset:0;background:radial-gradient(120% 90% at 50% 18%,#20180f 0%,#141210 70%);}
  .mid{position:absolute;left:70px;right:70px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;text-align:center;}
  .eyebrow{font-size:28px;font-weight:800;letter-spacing:.22em;text-transform:uppercase;color:#b8623a;margin-bottom:26px;}
  .bignum{font-family:'Playfair Display',serif;font-weight:900;font-size:300px;line-height:.86;color:#f4c66a;letter-spacing:-4px;}
  .chead{font-family:'Playfair Display',serif;font-weight:900;font-size:64px;color:#fff;margin:20px 0 0;}
  .csub{margin-top:22px;font-size:34px;line-height:1.3;font-weight:600;color:#cfc7ba;}`;

const TOPBAR = `<div class="brand"><img class="seal" src="${SEAL}">
  <div><div class="wordmark"><span>DIASPORA</span><span>DREAMS</span></div>
    <div class="credit">Photos: DSIT &middot; Wikimedia &middot; UK MOD</div></div></div>
  <div class="tag"><div class="yr">2026</div><div class="sec">Politics</div></div>`;

function shot(html, out, transparent = true) {
  const tmp = `/tmp/kn-${path.basename(out)}.html`;
  fs.writeFileSync(tmp, `<!doctype html><html><head><meta charset="utf-8">${FONTS}<style>${CSS}</style></head><body><div class="stage">${html}</div></body></html>`);
  const bg = transparent ? "--default-background-color=00000000 " : "";
  execSync(`"${CHROME}" --headless=new --disable-gpu --hide-scrollbars --no-sandbox ${bg}--force-device-scale-factor=1 --virtual-time-budget=7000 --window-size=${W},${H} --screenshot="${out}" "file://${tmp}" 2>/dev/null`, { stdio: "ignore" });
  fs.unlinkSync(tmp);
}

// 1) per-segment TEXT overlays (transparent scrims + copy; cards are opaque frames)
const overlays = SEGS.map((s, i) => {
  const out = `/tmp/kn-ov${i}.png`;
  if (s.kind === "photo") shot(`<div class="topscrim"></div><div class="band"></div><div class="copy">${s.copy}</div>`, out);
  else shot(`<div class="cardbg"></div><div class="mid">${s.copy}</div>`, out, false);
  return out;
});
console.log("overlays rendered:", overlays.length);

// 2) persistent top brand bar
const topPng = "/tmp/kn-top.png";
shot(TOPBAR, topPng);
console.log("brand bar rendered");

// 3) segments: photos get Ken Burns (zoompan on a 2x-upscaled still), cards static
const segFiles = SEGS.map((s, i) => {
  const seg = `/tmp/kn-seg${i}.mp4`;
  const d = Math.round(s.dur * FPS);
  if (s.kind === "photo") {
    const zExpr = s.kb === "in" ? `z='min(1+0.09*on/${d},1.09)'` : `z='max(1.09-0.09*on/${d},1.0)'`;
    execSync(
      `${FFMPEG} -y -loop 1 -t ${s.dur} -i "${s.img}" -filter_complex ` +
      `"[0:v]scale=${W * 2}:${H * 2}:force_original_aspect_ratio=increase,crop=${W * 2}:${H * 2},` +
      `zoompan=${zExpr}:d=${d}:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=${W}x${H}:fps=${FPS},format=yuv420p[base];` +
      `[base][1:v]overlay=0:0:format=auto,format=yuv420p[v]" -i "${overlays[i]}" -map "[v]" ` +
      `-t ${s.dur} -r ${FPS} -c:v libx264 -pix_fmt yuv420p "${seg}" 2>/dev/null`,
      { stdio: "ignore" }
    );
  } else {
    execSync(`${FFMPEG} -y -loop 1 -t ${s.dur} -i "${overlays[i]}" -vf "fps=${FPS},format=yuv420p" -r ${FPS} -c:v libx264 -pix_fmt yuv420p "${seg}" 2>/dev/null`, { stdio: "ignore" });
  }
  console.log(`segment ${i + 1}/${SEGS.length} (${s.kind}${s.kb ? ", kb-" + s.kb : ""}, ${s.dur}s)`);
  return seg;
});

// 4) xfade chain, then the persistent top bar over everything
const inputs = segFiles.map((f) => `-i "${f}"`).join(" ");
let fc = segFiles.map((_, i) => `[${i}:v]fps=${FPS},format=yuv420p,settb=AVTB[v${i}]`).join(";") + ";";
let prev = "[v0]", acc = SEGS[0].dur;
for (let k = 1; k < segFiles.length; k++) {
  const out = k === segFiles.length - 1 ? "[trk]" : `[x${k}]`;
  fc += `${prev}[v${k}]xfade=transition=fade:duration=${XF}:offset=${(acc - XF).toFixed(3)}${out};`;
  prev = `[x${k}]`; acc = acc + SEGS[k].dur - XF;
}
fc += `[trk][${segFiles.length}:v]overlay=0:0:format=auto[v]`;

const outMp4 = path.join(OUT, "kanishka-narayan-reel.mp4");
execSync(`${FFMPEG} -y ${inputs} -i "${topPng}" -filter_complex "${fc}" -map "[v]" -c:v libx264 -profile:v high -pix_fmt yuv420p -r ${FPS} -movflags +faststart "${outMp4}" 2>/dev/null`, { stdio: "ignore" });
console.log(`Reel done (${acc.toFixed(1)}s, Ken Burns): ${outMp4}`);
