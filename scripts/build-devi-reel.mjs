/**
 * build-devi-reel.mjs — a ~17.5s vertical (1080x1920) branded Reel for the
 * Rahul Mishra "Devi" cover story. Mixes two runway clips with three press-kit
 * stills, crossfaded, under ONE persistent branding + headline overlay (the
 * "brief india" treatment). Silent by design — add trending audio in the app.
 *
 *   cd /Users/chandankumarsingh/diasporadream
 *   node scripts/build-devi-reel.mjs
 *
 * Sources (all the user's own downloads):
 *   clips → /tmp/clipA.mp4 (crown close-up, 2s), /tmp/clipB.mp4 (finale walk)
 *   stills → ~/Downloads/devi-fall-26/*
 * Credit burned into the overlay: @rahulmishra_7 · @giuliopanciera.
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
const W = 1080, H = 1920, FPS = 30, XF = 0.5;
fs.mkdirSync(OUT, { recursive: true });

// —— segment list: {kind, src, dur, ss?} ——
const SEGS = [
  { kind: "img", src: path.join(DL, "Artboard_6.png"), dur: 3.0 },              // three-goddess walk
  { kind: "vid", src: "/tmp/clipA.mp4", dur: 2.0, ss: 0 },                       // crown close-up
  { kind: "img", src: path.join(DL, "8_b3d678a1-f360-42d5-a84f-2ca8aaaa1701.jpg"), dur: 2.5 }, // gold backstage
  { kind: "vid", src: "/tmp/clipB.mp4", dur: 9.0, ss: 1.0 },                     // finale procession
  { kind: "img", src: path.join(DL, "Artboard_38.png"), dur: 3.0 },             // finale bow
];

// —— persistent overlay (transparent PNG) ——
const OVERLAY_HTML = `<!doctype html><html><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900&family=Inter:wght@500;600;700;800&display=swap" rel="stylesheet">
<style>
  html,body{margin:0;padding:0;width:${W}px;height:${H}px;background:transparent;font-family:'Inter',sans-serif;}
  .stage{position:relative;width:${W}px;height:${H}px;}
  /* top-left brand + credit */
  .brand{position:absolute;top:70px;left:64px;}
  .wordmark{font-family:'Playfair Display',serif;font-weight:900;font-size:46px;line-height:.92;color:#fff;letter-spacing:-.5px;text-shadow:0 2px 14px rgba(0,0,0,.55);}
  .wordmark span{display:block;}
  .credit{margin-top:16px;font-size:26px;font-weight:600;color:#fff;opacity:.95;text-shadow:0 2px 10px rgba(0,0,0,.85);}
  /* top-right tag */
  .tag{position:absolute;top:74px;right:64px;text-align:right;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.6);}
  .tag .yr{font-family:'Playfair Display',serif;font-weight:700;font-size:44px;line-height:1;}
  .tag .sec{font-size:24px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;opacity:.9;margin-top:6px;}
  /* bottom band */
  .band{position:absolute;left:0;right:0;bottom:0;height:820px;
        background:linear-gradient(180deg,rgba(12,10,8,0) 0%,rgba(12,10,8,.55) 42%,rgba(12,10,8,.9) 78%,rgba(12,10,8,.96) 100%);}
  .copy{position:absolute;left:64px;right:64px;bottom:360px;}
  .kick{display:inline-block;font-size:27px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:#fff;background:#b03a2e;padding:9px 18px;border-radius:5px;margin-bottom:26px;}
  .head{font-family:'Playfair Display',serif;font-weight:900;font-size:82px;line-height:1.04;letter-spacing:-1px;color:#f4c66a;text-shadow:0 3px 20px rgba(0,0,0,.7);margin:0;}
  .read{margin-top:30px;font-size:30px;font-weight:700;color:#fff;opacity:.95;text-shadow:0 2px 12px rgba(0,0,0,.8);}
  .read b{color:#f4c66a;}
</style></head><body><div class="stage">
  <div class="brand"><div class="wordmark"><span>DIASPORA</span><span>DREAMS</span></div>
    <div class="credit">&#127909; @rahulmishra_7 &middot; @giuliopanciera</div></div>
  <div class="tag"><div class="yr">2026</div><div class="sec">Culture</div></div>
  <div class="band"></div>
  <div class="copy"><span class="kick">Paris Haute Couture Week</span>
    <h1 class="head">Rahul Mishra carved India&rsquo;s goddesses into couture.</h1>
    <div class="read">Read the story &middot; <b>diasporadreams.com</b></div></div>
</div></body></html>`;

const overlayHtmlPath = "/tmp/devi-overlay.html";
const overlayPng = "/tmp/devi-overlay.png";
fs.writeFileSync(overlayHtmlPath, OVERLAY_HTML);
execSync(`"${CHROME}" --headless=new --disable-gpu --hide-scrollbars --no-sandbox --default-background-color=00000000 --force-device-scale-factor=1 --virtual-time-budget=6000 --window-size=${W},${H} --screenshot="${overlayPng}" "file://${overlayHtmlPath}" 2>/dev/null`, { stdio: "ignore" });
console.log("overlay rendered:", overlayPng);

// —— normalize each segment to 1080x1920 30fps silent ——
const FILL = `scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},setsar=1,fps=${FPS},format=yuv420p`;
const segFiles = [];
SEGS.forEach((s, i) => {
  const out = `/tmp/devseg${i}.mp4`;
  if (s.kind === "img") {
    execSync(`${FFMPEG} -y -loop 1 -t ${s.dur} -i "${s.src}" -vf "${FILL}" -r ${FPS} -c:v libx264 -pix_fmt yuv420p "${out}" 2>/dev/null`, { stdio: "ignore" });
  } else {
    execSync(`${FFMPEG} -y -ss ${s.ss || 0} -i "${s.src}" -t ${s.dur} -vf "${FILL}" -an -c:v libx264 -pix_fmt yuv420p "${out}" 2>/dev/null`, { stdio: "ignore" });
  }
  segFiles.push(out);
  console.log(`segment ${i + 1}/${SEGS.length} (${s.kind}, ${s.dur}s)`);
});

// —— xfade chain ——
const inputs = segFiles.map((f) => `-i "${f}"`).join(" ");
let fc = segFiles.map((_, i) => `[${i}:v]fps=${FPS},format=yuv420p,settb=AVTB[v${i}]`).join(";") + ";";
let prev = "[v0]", acc = SEGS[0].dur;
for (let k = 1; k < segFiles.length; k++) {
  const off = (acc - XF).toFixed(3);
  const out = k === segFiles.length - 1 ? "[trk]" : `[x${k}]`;
  fc += `${prev}[v${k}]xfade=transition=fade:duration=${XF}:offset=${off}${out};`;
  prev = `[x${k}]`;
  acc = acc + SEGS[k].dur - XF;
}
// overlay the persistent branding on the finished track
fc += `[trk][${segFiles.length}:v]overlay=0:0:format=auto[v]`;

const outMp4 = path.join(OUT, "devi-reel.mp4");
execSync(
  `${FFMPEG} -y ${inputs} -i "${overlayPng}" -filter_complex "${fc}" -map "[v]" ` +
  `-c:v libx264 -profile:v high -pix_fmt yuv420p -r ${FPS} -movflags +faststart "${outMp4}" 2>/dev/null`,
  { stdio: "ignore" }
);
console.log(`Reel done (${acc.toFixed(1)}s): ${outMp4}`);
