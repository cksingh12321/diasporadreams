/**
 * build-grammy-reel.mjs — a ~15s vertical (1080×1920) text-Reel MP4 for the
 * Grammy story. Six branded frames crossfaded together with ffmpeg. Silent by
 * design — add a trending audio track inside the Instagram app on upload.
 *
 *   cd /Users/chandankumarsingh/diasporadream
 *   node scripts/build-grammy-reel.mjs
 *
 * Every claim is grounded in the published article (all NOMINATIONS, not wins).
 * The opening frame reuses the article's own licensed hero photo — no AI imagery.
 * Output: public/brand/social/grammy-reel.mp4
 */
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const FFMPEG = "/opt/homebrew/bin/ffmpeg";
const ROOT = process.cwd();
const OUT = path.join(ROOT, "public/brand/social");
const FRAMES = path.join(OUT, "grammy-reel-frames");
const HERO =
  "https://kpxsemri9y0p3xxa.public.blob.vercel-storage.com/uploads/1781282277815-62457760ed5f544b.jpg";
const W = 1080, H = 1920;
const DUR = 3.0;   // seconds each frame is on screen
const XF = 0.5;    // crossfade duration

const HEAD = `<meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,500&family=Inter:wght@600;700&display=swap" rel="stylesheet">
<style>
  html,body{margin:0;padding:0;}
  .f{width:${W}px;height:${H}px;box-sizing:border-box;position:relative;overflow:hidden;
     font-family:'Inter',sans-serif;background:#fbf9f5;color:#1a1a1a;}
  /* text frame: centred, inside the Reel safe zone */
  .mid{height:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;
       text-align:center;padding:0 96px;}
  .portrait{width:380px;height:380px;border-radius:50%;object-fit:cover;display:block;margin:0 auto 52px;
    border:7px solid #fff;box-shadow:0 12px 40px rgba(26,26,26,.18);}
  .credit{margin-top:44px;font-size:24px;font-weight:600;color:#a39c90;}
  .eyebrow{font-size:32px;font-weight:700;letter-spacing:.26em;text-transform:uppercase;color:#b03a2e;margin-bottom:34px;}
  .name{font-family:'Playfair Display',serif;font-weight:900;font-size:118px;line-height:.98;letter-spacing:-2px;margin:0;}
  .line{font-family:'Source Serif 4',serif;font-size:50px;line-height:1.34;color:#333;margin-top:40px;max-width:840px;}
  .big{font-family:'Playfair Display',serif;font-weight:900;font-size:132px;line-height:1.0;letter-spacing:-2px;}
  b{font-weight:700;color:#1a1a1a;}
  em{font-style:italic;color:#b03a2e;}
  /* hook frame: photo + scrim + text low */
  .bg{position:absolute;inset:0;}
  .bg img{width:100%;height:100%;object-fit:cover;object-position:center 42%;}
  .scrim{position:absolute;inset:0;background:linear-gradient(180deg,rgba(16,10,8,.24) 0%,rgba(16,10,8,.05) 22%,rgba(16,10,8,.46) 46%,rgba(16,10,8,.90) 66%,rgba(16,10,8,.99) 100%);}
  .hook{position:absolute;left:90px;right:90px;bottom:430px;color:#fff;}
  .hook .kick{font-size:30px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;color:#fff;opacity:.92;margin-bottom:24px;}
  .hook .big{font-family:'Playfair Display',serif;font-weight:900;font-size:104px;line-height:1.02;letter-spacing:-2px;color:#fff;}
  /* artist frame: full-bleed photo + scrim + overlaid caption */
  .a-wrap{position:absolute;left:90px;right:90px;bottom:300px;color:#fff;}
  .a-genre{display:inline-block;font-size:28px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:#fff;background:#b03a2e;padding:9px 20px;border-radius:5px;margin-bottom:30px;}
  .a-name{font-family:'Playfair Display',serif;font-weight:900;font-size:112px;line-height:.98;letter-spacing:-2px;color:#fff;margin:0 0 26px;text-shadow:0 2px 22px rgba(0,0,0,.5);}
  .a-sub{font-family:'Source Serif 4',serif;font-size:46px;line-height:1.3;color:#fff;max-width:880px;text-shadow:0 2px 16px rgba(0,0,0,.85),0 0 3px rgba(0,0,0,.7);}
  .a-sub b{font-weight:700;color:#fff;}
  .hook .big b,.a-name b{color:#fff;}
  .a-credit{margin-top:30px;font-size:23px;font-weight:600;color:#fff;opacity:.72;}
  /* cta frame */
  .logo{width:560px;height:auto;display:block;margin:0 auto 60px;}
  .cta-label{font-family:'Source Serif 4',serif;font-size:46px;color:#3a3a3a;}
  .cta-link{font-weight:700;font-size:54px;color:#1a1a1a;margin-top:20px;letter-spacing:-1px;}
  .cta-rule{width:96px;height:5px;background:#b03a2e;margin:54px auto;}
  .handle{font-size:38px;font-weight:700;color:#b03a2e;}
  .follow{font-size:30px;font-weight:600;color:#8a8a8a;margin-top:18px;}
</style>`;

const FRAMESET = [
  // 1 — hook over the hero
  `<div class="f"><div class="bg"><img src="${HERO}" alt=""></div><div class="scrim"></div>
     <div class="hook"><div class="kick">The 2026 Grammys</div>
       <div class="big">The diaspora's loudest Grammy season yet.</div></div></div>`,
  // 2 — Lara Raj (full-bleed)
  `<div class="f"><div class="bg"><img src="file://${ROOT}/public/brand/social/grammy-photos/lara-street.jpg" style="object-position:center 20%" alt=""></div><div class="scrim"></div>
     <div class="a-wrap"><span class="a-genre">Pop</span>
       <div class="a-name">Lara Raj</div>
       <div class="a-sub">KATSEYE's half-Indian voice &mdash; up for <b>Best New Artist</b> &amp; <b>Best Pop Duo/Group</b>.</div>
       <div class="a-credit">Photo: TV10 &middot; CC BY 3.0</div></div></div>`,
  // 3 — Anoushka Shankar (full-bleed)
  `<div class="f"><div class="bg"><img src="file://${ROOT}/public/brand/social/grammy-photos/anoushka.jpg" style="object-position:center 30%" alt=""></div><div class="scrim"></div>
     <div class="a-wrap"><span class="a-genre">Sitar</span>
       <div class="a-name">Anoushka<br>Shankar</div>
       <div class="a-sub"><b>13 career Grammy nominations</b> &mdash; the second-most of any Indian-origin artist.</div>
       <div class="a-credit">Photo: Harald Krichel &middot; CC BY-SA 4.0</div></div></div>`,
  // 4 — Charu Suri (full-bleed)
  `<div class="f"><div class="bg"><img src="file://${ROOT}/public/brand/social/grammy-photos/charu.jpg" style="object-position:center 38%" alt=""></div><div class="scrim"></div>
     <div class="a-wrap"><span class="a-genre">Jazz</span>
       <div class="a-name">Charu Suri</div>
       <div class="a-sub">Raga-jazz at the piano &mdash; in the <b>Best Contemporary Instrumental</b> field.</div>
       <div class="a-credit">AI-generated image</div></div></div>`,
  // 5 — throughline
  `<div class="f"><div class="mid"><div class="big">Pop. Sitar.<br>Jazz.</div>
     <div class="line" style="margin-top:54px;">All at once &mdash; the diaspora is in every room.</div></div></div>`,
  // 6 — CTA
  `<div class="f"><div class="mid">
     <img class="logo" src="https://diasporadreams.com/brand/logo-masthead.png" alt="">
     <div class="cta-label">Full story</div>
     <div class="cta-link">diasporadreams.com/grammy</div>
     <div class="cta-rule"></div>
     <div class="handle">@diaspora_dreams_</div>
     <div class="follow">Follow for sourced takes on the diaspora.</div></div></div>`,
];

function render(html, out2x, out1x) {
  const tmp = path.join("/tmp", `rf-${path.basename(out1x)}.html`);
  fs.writeFileSync(tmp, `<!doctype html><html><head>${HEAD}</head><body>${html}</body></html>`);
  execSync(`"${CHROME}" --headless=new --disable-gpu --hide-scrollbars --no-sandbox --force-device-scale-factor=2 --virtual-time-budget=6000 --window-size=${W},${H} --screenshot="${out2x}" "file://${tmp}" 2>/dev/null`, { stdio: "ignore" });
  // crisp downscale to 1x via Chrome
  const rs = path.join("/tmp", `rs-${path.basename(out1x)}.html`);
  fs.writeFileSync(rs, `<!doctype html><html><head><style>html,body{margin:0;padding:0}img{display:block;width:${W}px;height:${H}px}</style></head><body><img src="file://${out2x}"></body></html>`);
  execSync(`"${CHROME}" --headless=new --disable-gpu --hide-scrollbars --no-sandbox --force-device-scale-factor=1 --virtual-time-budget=3500 --window-size=${W},${H} --screenshot="${out1x}" "file://${rs}" 2>/dev/null`, { stdio: "ignore" });
  fs.unlinkSync(tmp); fs.unlinkSync(rs);
}

fs.mkdirSync(FRAMES, { recursive: true });
const pngs = [];
FRAMESET.forEach((html, i) => {
  const out1x = path.join(FRAMES, `f${i + 1}.png`);
  render(html, path.join(FRAMES, `f${i + 1}@2x.png`), out1x);
  pngs.push(out1x);
  console.log(`frame ${i + 1}/${FRAMESET.length}`);
});

// Assemble with ffmpeg: crossfade the frames in sequence.
const N = pngs.length;
const inputs = pngs.map((p) => `-loop 1 -t ${DUR} -i "${p}"`).join(" ");
let fc = pngs.map((_, i) => `[${i}:v]fps=30,format=yuv420p,settb=AVTB[v${i}]`).join(";") + ";";
let prev = "[v0]";
for (let k = 1; k < N; k++) {
  const off = (k * (DUR - XF)).toFixed(3);
  const out = k === N - 1 ? "[v]" : `[x${k}]`;
  fc += `${prev}[v${k}]xfade=transition=fade:duration=${XF}:offset=${off}${out};`;
  prev = `[x${k}]`;
}
fc = fc.replace(/;$/, "");
const outMp4 = path.join(OUT, "grammy-reel.mp4");
execSync(
  `${FFMPEG} -y ${inputs} -filter_complex "${fc}" -map "[v]" ` +
    `-c:v libx264 -profile:v high -pix_fmt yuv420p -r 30 -movflags +faststart "${outMp4}"`,
  { stdio: "ignore" }
);
const secs = (N * DUR - (N - 1) * XF).toFixed(1);
console.log(`Reel done (${secs}s): ${outMp4}`);
