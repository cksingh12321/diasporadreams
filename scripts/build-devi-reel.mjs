/**
 * build-devi-reel.mjs — a ~15s vertical (1080x1920) branded Reel for the
 * Rahul Mishra "Devi" cover story. Two runway clips + three press-kit stills,
 * crossfaded. A persistent TOP brand bar (DD seal logo + wordmark + Instagram
 * credit + section tag) sits over everything; the BOTTOM headline CHANGES per
 * segment. Silent by design — add trending audio in the app.
 *
 *   cd /Users/chandankumarsingh/diasporadream
 *   node scripts/build-devi-reel.mjs
 *
 * Sources (user downloads): /tmp/clipA.mp4, /tmp/clipB.mp4, ~/Downloads/devi-fall-26/*
 * Credit: Instagram @rahulmishra_7 · @giuliopanciera (burned in).
 * Output: public/brand/social/devi-reel.mp4  (gitignored working file)
 */
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const FFMPEG = "/opt/homebrew/bin/ffmpeg";
const ROOT = process.cwd();
const OUT = path.join(ROOT, "public/brand/social");
const DL = path.join(os.homedir(), "Downloads/devi-fall-26");
const SEAL = `file://${ROOT}/public/brand/logo-seal.png`;
const W = 1080, H = 1920, FPS = 30, XF = 0.5;
fs.mkdirSync(OUT, { recursive: true });

// —— segments: short static open, then motion. Each carries its own headline. ——
const SEGS = [
  { kind: "img", src: path.join(DL, "Artboard_6.png"), dur: 1.4,               // three-goddess walk (brief)
    copy: `<span class="kick">Paris Haute Couture Week</span><h1 class="head">Rahul Mishra&rsquo;s &lsquo;Devi&rsquo; walked Paris.</h1>` },
  { kind: "vid", src: "/tmp/clipA.mp4", dur: 2.0, ss: 0,                        // crown close-up
    copy: `<h1 class="head">Ancient temples, reimagined as couture.</h1>` },
  { kind: "img", src: path.join(DL, "8_b3d678a1-f360-42d5-a84f-2ca8aaaa1701.jpg"), dur: 2.6, // gold backstage
    copy: `<h1 class="head">Zardozi worked to look like carved stone.</h1>` },
  { kind: "vid", src: "/tmp/clipB.mp4", dur: 8.0, ss: 1.0,                      // finale procession
    copy: `<h1 class="head">Cardi B &amp; Isha Ambani, front row.</h1>` },
  { kind: "img", src: path.join(DL, "Artboard_38.png"), dur: 3.0,              // finale bow
    copy: `<h1 class="head">The full story &rarr;</h1><div class="cta">diasporadreams.com</div><div class="follow">Follow @diaspora_dreams_ for the diaspora&rsquo;s week.</div>` },
];

const FONTS = `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900&family=Inter:wght@500;600;700;800&display=swap" rel="stylesheet">`;

const IG = `<svg viewBox="0 0 24 24" width="30" height="30" fill="#fff" style="vertical-align:-6px"><path d="M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.06-.41-2.23C3.41 15.58 3.4 15.2 3.4 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.21 8.8 2.2 12 2.2zm0 1.98c-3.15 0-3.5.01-4.75.07-.9.04-1.4.2-1.72.32-.43.17-.74.37-1.06.69-.32.32-.52.63-.69 1.06-.12.32-.28.82-.32 1.72-.06 1.25-.07 1.6-.07 4.75s.01 3.5.07 4.75c.04.9.2 1.4.32 1.72.17.43.37.74.69 1.06.32.32.63.52 1.06.69.32.12.82.28 1.72.32 1.25.06 1.6.07 4.75.07s3.5-.01 4.75-.07c.9-.04 1.4-.2 1.72-.32.43-.17.74-.37 1.06-.69.32-.32.52-.63.69-1.06.12-.32.28-.82.32-1.72.06-1.25.07-1.6.07-4.75s-.01-3.5-.07-4.75c-.04-.9-.2-1.4-.32-1.72a2.86 2.86 0 00-.69-1.06 2.86 2.86 0 00-1.06-.69c-.32-.12-.82-.28-1.72-.32-1.25-.06-1.6-.07-4.75-.07zm0 3.37a4.45 4.45 0 110 8.9 4.45 4.45 0 010-8.9zm0 1.98a2.47 2.47 0 100 4.94 2.47 2.47 0 000-4.94zm5.66-2.2a1.04 1.04 0 110 2.08 1.04 1.04 0 010-2.08z"/></svg>`;

function renderPng(inner, extraCss, out) {
  const html = `<!doctype html><html><head><meta charset="utf-8">${FONTS}<style>
    html,body{margin:0;padding:0;width:${W}px;height:${H}px;background:transparent;font-family:'Inter',sans-serif;}
    .stage{position:relative;width:${W}px;height:${H}px;}
    ${extraCss}
  </style></head><body><div class="stage">${inner}</div></body></html>`;
  const tmp = `/tmp/ov-${path.basename(out)}.html`;
  fs.writeFileSync(tmp, html);
  execSync(`"${CHROME}" --headless=new --disable-gpu --hide-scrollbars --no-sandbox --default-background-color=00000000 --force-device-scale-factor=1 --virtual-time-budget=6000 --window-size=${W},${H} --screenshot="${out}" "file://${tmp}" 2>/dev/null`, { stdio: "ignore" });
  fs.unlinkSync(tmp);
}

// persistent TOP brand bar
const TOP_CSS = `
  .brand{position:absolute;top:150px;left:60px;display:flex;align-items:center;gap:22px;}
  .seal{width:96px;height:96px;border-radius:16px;box-shadow:0 4px 18px rgba(0,0,0,.45);}
  .wordmark{font-family:'Playfair Display',serif;font-weight:900;font-size:40px;line-height:.92;color:#fff;letter-spacing:-.5px;text-shadow:0 2px 12px rgba(0,0,0,.6);}
  .wordmark span{display:block;}
  .credit{margin-top:12px;font-size:25px;font-weight:600;color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.9);}
  .credit svg{filter:drop-shadow(0 1px 5px rgba(0,0,0,.7));margin-right:8px;}
  .tag{position:absolute;top:156px;right:60px;text-align:right;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.6);}
  .tag .yr{font-family:'Playfair Display',serif;font-weight:700;font-size:44px;line-height:1;}
  .tag .sec{font-size:24px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;opacity:.9;margin-top:6px;}`;
const TOP_HTML = `<div class="brand"><img class="seal" src="${SEAL}">
  <div><div class="wordmark"><span>DIASPORA</span><span>DREAMS</span></div>
    <div class="credit">${IG} @rahulmishra_7 &middot; @giuliopanciera</div></div></div>
  <div class="tag"><div class="yr">2026</div><div class="sec">Culture</div></div>`;
const topPng = "/tmp/devi-top.png";
renderPng(TOP_HTML, TOP_CSS, topPng);
console.log("top brand bar rendered");

// per-segment BOTTOM headline overlays
const BOT_CSS = `
  .band{position:absolute;left:0;right:0;bottom:0;height:840px;
        background:linear-gradient(180deg,rgba(12,10,8,0) 0%,rgba(12,10,8,.5) 40%,rgba(12,10,8,.9) 78%,rgba(12,10,8,.97) 100%);}
  .copy{position:absolute;left:60px;right:60px;bottom:360px;}
  .kick{display:inline-block;font-size:27px;font-weight:800;letter-spacing:.15em;text-transform:uppercase;color:#fff;background:#b03a2e;padding:9px 18px;border-radius:5px;margin-bottom:24px;}
  .head{font-family:'Playfair Display',serif;font-weight:900;font-size:78px;line-height:1.05;letter-spacing:-1px;color:#f4c66a;text-shadow:0 3px 20px rgba(0,0,0,.7);margin:0;}
  .cta{margin-top:20px;font-size:44px;font-weight:800;color:#fff;text-shadow:0 2px 14px rgba(0,0,0,.8);}
  .follow{margin-top:18px;font-size:28px;font-weight:600;color:#fff;opacity:.85;text-shadow:0 2px 10px rgba(0,0,0,.85);}`;
const botPngs = SEGS.map((s, i) => {
  const out = `/tmp/devi-bot${i}.png`;
  renderPng(`<div class="band"></div><div class="copy">${s.copy}</div>`, BOT_CSS, out);
  return out;
});
console.log("bottom headlines rendered:", botPngs.length);

// normalize each segment, then burn in its bottom headline
const FILL = `scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},setsar=1,fps=${FPS},format=yuv420p`;
const segFiles = SEGS.map((s, i) => {
  const norm = `/tmp/devseg${i}.mp4`, withText = `/tmp/devsegT${i}.mp4`;
  if (s.kind === "img")
    execSync(`${FFMPEG} -y -loop 1 -t ${s.dur} -i "${s.src}" -vf "${FILL}" -r ${FPS} -c:v libx264 -pix_fmt yuv420p "${norm}" 2>/dev/null`, { stdio: "ignore" });
  else
    execSync(`${FFMPEG} -y -ss ${s.ss || 0} -i "${s.src}" -t ${s.dur} -vf "${FILL}" -an -c:v libx264 -pix_fmt yuv420p "${norm}" 2>/dev/null`, { stdio: "ignore" });
  execSync(`${FFMPEG} -y -i "${norm}" -i "${botPngs[i]}" -filter_complex "[0:v][1:v]overlay=0:0:format=auto,format=yuv420p[v]" -map "[v]" -r ${FPS} -c:v libx264 -pix_fmt yuv420p "${withText}" 2>/dev/null`, { stdio: "ignore" });
  console.log(`segment ${i + 1}/${SEGS.length} (${s.kind}, ${s.dur}s)`);
  return withText;
});

// xfade chain, then overlay persistent top bar
const inputs = segFiles.map((f) => `-i "${f}"`).join(" ");
let fc = segFiles.map((_, i) => `[${i}:v]fps=${FPS},format=yuv420p,settb=AVTB[v${i}]`).join(";") + ";";
let prev = "[v0]", acc = SEGS[0].dur;
for (let k = 1; k < segFiles.length; k++) {
  const out = k === segFiles.length - 1 ? "[trk]" : `[x${k}]`;
  fc += `${prev}[v${k}]xfade=transition=fade:duration=${XF}:offset=${(acc - XF).toFixed(3)}${out};`;
  prev = `[x${k}]`; acc = acc + SEGS[k].dur - XF;
}
fc += `[trk][${segFiles.length}:v]overlay=0:0:format=auto[v]`;

const outMp4 = path.join(OUT, "devi-reel.mp4");
execSync(`${FFMPEG} -y ${inputs} -i "${topPng}" -filter_complex "${fc}" -map "[v]" -c:v libx264 -profile:v high -pix_fmt yuv420p -r ${FPS} -movflags +faststart "${outMp4}" 2>/dev/null`, { stdio: "ignore" });
console.log(`Reel done (${acc.toFixed(1)}s): ${outMp4}`);
