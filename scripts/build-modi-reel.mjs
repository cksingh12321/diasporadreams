/**
 * build-modi-reel.mjs — a ~21s vertical (1080x1920) branded Reel for the
 * "Modi in Melbourne" brief. Six HD official event photos + two gold stat
 * cards. Photos carry a subtle Ken Burns push (zoompan) while the brand bar
 * and headlines stay pinned — photo layer and text layers are composited
 * separately so the type never drifts. Silent — add trending audio in-app.
 *
 *   cd /Users/chandankumarsingh/diasporadream && node scripts/build-modi-reel.mjs
 *
 * Photos: public/article-img/modi-melbourne/*  (PMO / @narendramodi handouts)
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
const IMG = path.join(ROOT, "public/article-img/modi-melbourne");
const SEAL = `file://${ROOT}/public/brand/logo-seal.png`;
const W = 1080, H = 1920, FPS = 30, XF = 0.5;
fs.mkdirSync(OUT, { recursive: true });

// —— segments. kind: photo (Ken Burns) | card (static). ——
const SEGS = [
  { kind: "photo", src: "rangoli-stadium.jpg", dur: 3.0, kb: "in",
    copy: `<span class="chip">Melbourne &middot; 9 July 2026</span><h1 class="head">The diaspora filled a stadium for Modi.</h1><div class="sub">Among the biggest crowds for any world leader in Australia.</div>` },
  { kind: "card", dur: 2.6,
    copy: `<div class="eyebrow">Melbourne Meets Modi</div><div class="bignum">30,000</div><h1 class="chead">at Marvel Stadium</h1><div class="csub">His third Australia visit in 12 years.</div>` },
  { kind: "photo", src: "redcarpet.jpg", dur: 3.1, kb: "out",
    copy: `<h1 class="head">&ldquo;It wasn&rsquo;t Modi. It was all of you.&rdquo;</h1><div class="sub">&mdash; PM Modi, crediting the diaspora for India&ndash;Australia ties.</div>` },
  { kind: "photo", src: "dancers.jpg", dur: 2.9, kb: "in",
    copy: `<h1 class="head">The night opened with the community&rsquo;s own artists.</h1><div class="sub">Cultural performances before the address.</div>` },
  { kind: "photo", src: "stage.jpg", dur: 2.8, kb: "out",
    copy: `<h1 class="head">A summit before the stadium.</h1><div class="sub">With Australian PM Anthony Albanese.</div>` },
  { kind: "card", dur: 2.8,
    copy: `<div class="eyebrow">The Albanese summit</div><div class="bignum">18</div><h1 class="chead">outcomes: defence &middot; energy &middot; trade</h1><div class="csub">A trade pact accelerated; the Strategic Partnership expanded.</div>` },
  { kind: "photo", src: "albanese.jpg", dur: 2.9, kb: "in",
    copy: `<h1 class="head">A stadium full, for a visiting Indian PM.</h1><div class="sub">Indians are among Australia&rsquo;s fastest-growing communities.</div>` },
  { kind: "photo", src: "rangoli-stadium.jpg", dur: 3.0, kb: "out",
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
  /* follow ask — deliberately smaller than the site CTA (site stays the star) */
  .follow{margin-top:18px;font-size:28px;font-weight:600;color:#fff;opacity:.85;text-shadow:0 2px 10px rgba(0,0,0,.85);}
  /* stat card (opaque frame) */
  .cardbg{position:absolute;inset:0;background:radial-gradient(120% 90% at 50% 18%,#20180f 0%,#141210 70%);}
  .mid{position:absolute;left:70px;right:70px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;text-align:center;}
  .eyebrow{font-size:28px;font-weight:800;letter-spacing:.22em;text-transform:uppercase;color:#b8623a;margin-bottom:26px;}
  .bignum{font-family:'Playfair Display',serif;font-weight:900;font-size:300px;line-height:.86;color:#f4c66a;letter-spacing:-4px;}
  .chead{font-family:'Playfair Display',serif;font-weight:900;font-size:64px;color:#fff;margin:20px 0 0;}
  .csub{margin-top:22px;font-size:34px;line-height:1.3;font-weight:600;color:#cfc7ba;}`;

const TOPBAR = `<div class="brand"><img class="seal" src="${SEAL}">
  <div><div class="wordmark"><span>DIASPORA</span><span>DREAMS</span></div>
    <div class="credit">Photos: PMO &middot; @narendramodi</div></div></div>
  <div class="tag"><div class="yr">2026</div><div class="sec">Politics</div></div>`;

function shot(html, out, transparent = true) {
  const tmp = `/tmp/mo-${path.basename(out)}.html`;
  fs.writeFileSync(tmp, `<!doctype html><html><head><meta charset="utf-8">${FONTS}<style>${CSS}</style></head><body><div class="stage">${html}</div></body></html>`);
  const bg = transparent ? "--default-background-color=00000000 " : "";
  execSync(`"${CHROME}" --headless=new --disable-gpu --hide-scrollbars --no-sandbox ${bg}--force-device-scale-factor=1 --virtual-time-budget=7000 --window-size=${W},${H} --screenshot="${out}" "file://${tmp}" 2>/dev/null`, { stdio: "ignore" });
  fs.unlinkSync(tmp);
}

// 1) per-segment TEXT overlays (transparent: scrims + copy; cards are opaque full frames)
const overlays = SEGS.map((s, i) => {
  const out = `/tmp/mo-ov${i}.png`;
  if (s.kind === "photo") shot(`<div class="topscrim"></div><div class="band"></div><div class="copy">${s.copy}</div>`, out);
  else shot(`<div class="cardbg"></div><div class="mid">${s.copy}</div>`, out, false);
  return out;
});
console.log("overlays rendered:", overlays.length);

// 2) persistent top brand bar
const topPng = "/tmp/mo-top.png";
shot(TOPBAR, topPng);
console.log("brand bar rendered");

// 3) build segments: photos get Ken Burns (zoompan on a 2x-upscaled still), cards are static
const segFiles = SEGS.map((s, i) => {
  const seg = `/tmp/mo-seg${i}.mp4`;
  const d = Math.round(s.dur * FPS);
  if (s.kind === "photo") {
    const zExpr = s.kb === "in"
      ? `z='min(1+0.09*on/${d},1.09)'`
      : `z='max(1.09-0.09*on/${d},1.0)'`;
    execSync(
      `${FFMPEG} -y -loop 1 -t ${s.dur} -i "${path.join(IMG, s.src)}" -filter_complex ` +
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

const outMp4 = path.join(OUT, "modi-melbourne-reel.mp4");
execSync(`${FFMPEG} -y ${inputs} -i "${topPng}" -filter_complex "${fc}" -map "[v]" -c:v libx264 -profile:v high -pix_fmt yuv420p -r ${FPS} -movflags +faststart "${outMp4}" 2>/dev/null`, { stdio: "ignore" });
console.log(`Reel done (${acc.toFixed(1)}s, Ken Burns): ${outMp4}`);
