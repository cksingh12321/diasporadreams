/**
 * build-remittance-reel.mjs — ~17s vertical (1080x1920) branded Reel for the
 * "West overtakes the Gulf" remittance cover. A data reel: 3 gold stat cards +
 * 3 HD US-skyline beats (Ken Burns). Brand bar + headlines stay pinned (layered
 * separately). Silent — add trending audio in-app. Every number is from the
 * published cover (RBI 6th Remittances Survey). Sources in /tmp/remit-reel-img/
 * (Manhattan CC BY-SA / Wikimedia; SF CC0). Output: ~/Downloads/dd-remittance-reel.mp4
 *   node scripts/build-remittance-reel.mjs
 */
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const FFMPEG = "/opt/homebrew/bin/ffmpeg";
const ROOT = process.cwd();
const IMG = "/tmp/remit-reel-img";
const SEAL = `file://${ROOT}/public/brand/logo-seal.png`;
const W = 1080, H = 1920, FPS = 30, XF = 0.5;
const OUT = path.join(os.homedir(), "Downloads", "dd-remittance-reel.mp4");

const SEGS = [
  { kind: "photo", src: "manhattan.jpg", dur: 3.0, kb: "in",
    copy: `<span class="chip">The Money Map &middot; 2026</span><h1 class="head">The West just overtook the Gulf.</h1><div class="sub">As India&rsquo;s biggest source of money sent home.</div>` },
  { kind: "card", dur: 2.7,
    copy: `<div class="eyebrow">For the first time</div><div class="bignum">51.2%</div><h1 class="chead">now comes from the West</h1><div class="csub">The US, UK, Canada, Australia &amp; Singapore now out-remit the Gulf.</div>` },
  { kind: "card", dur: 2.7,
    copy: `<div class="eyebrow">The single biggest source</div><div class="bignum">27.7%</div><h1 class="chead">from the United States alone</h1><div class="csub">Up from 23.4% just four years earlier.</div>` },
  { kind: "photo", src: "sf.jpg", dur: 3.0, kb: "out",
    copy: `<h1 class="head">Fewer people. Bigger cheques.</h1><div class="sub">The diaspora shifted from Gulf labourers to Western professionals.</div>` },
  { kind: "card", dur: 2.7,
    copy: `<div class="eyebrow">But the Gulf isn&rsquo;t finished</div><div class="bignum">+70%</div><h1 class="chead">Gulf remittances, April 2026</h1><div class="csub">A precautionary surge as tensions rose in West Asia.</div>` },
  { kind: "photo", src: "manhattan.jpg", dur: 3.1, kb: "out",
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
  .eyebrow{font-size:28px;font-weight:800;letter-spacing:.20em;text-transform:uppercase;color:#b8623a;margin-bottom:26px;}
  .bignum{font-family:'Playfair Display',serif;font-weight:900;font-size:290px;line-height:.86;color:#f4c66a;letter-spacing:-4px;}
  .chead{font-family:'Playfair Display',serif;font-weight:900;font-size:60px;color:#fff;margin:20px 0 0;}
  .csub{margin-top:22px;font-size:33px;line-height:1.3;font-weight:600;color:#cfc7ba;}`;
const TOPBAR = `<div class="brand"><img class="seal" src="${SEAL}">
  <div><div class="wordmark"><span>DIASPORA</span><span>DREAMS</span></div>
    <div class="credit">Photos: Wikimedia Commons (CC)</div></div></div>
  <div class="tag"><div class="yr">2026</div><div class="sec">Business</div></div>`;

function shot(html, out, transparent = true) {
  const tmp = `/tmp/rm-${path.basename(out)}.html`;
  fs.writeFileSync(tmp, `<!doctype html><html><head><meta charset="utf-8">${FONTS}<style>${CSS}</style></head><body><div class="stage">${html}</div></body></html>`);
  const bg = transparent ? "--default-background-color=00000000 " : "";
  execSync(`"${CHROME}" --headless=new --disable-gpu --hide-scrollbars --no-sandbox ${bg}--force-device-scale-factor=1 --virtual-time-budget=7000 --window-size=${W},${H} --screenshot="${out}" "file://${tmp}" 2>/dev/null`, { stdio: "ignore" });
  fs.unlinkSync(tmp);
}

const overlays = SEGS.map((s, i) => {
  const out = `/tmp/rm-ov${i}.png`;
  if (s.kind === "photo") shot(`<div class="topscrim"></div><div class="band"></div><div class="copy">${s.copy}</div>`, out);
  else shot(`<div class="cardbg"></div><div class="mid">${s.copy}</div>`, out, false);
  return out;
});
const topPng = "/tmp/rm-top.png"; shot(TOPBAR, topPng);
console.log("overlays + brand bar rendered");

const segFiles = SEGS.map((s, i) => {
  const seg = `/tmp/rm-seg${i}.mp4`;
  const d = Math.round(s.dur * FPS);
  if (s.kind === "photo") {
    const zExpr = s.kb === "in" ? `z='min(1+0.09*on/${d},1.09)'` : `z='max(1.09-0.09*on/${d},1.0)'`;
    execSync(
      `${FFMPEG} -y -loop 1 -t ${s.dur} -i "${path.join(IMG, s.src)}" -filter_complex ` +
      `"[0:v]scale=${W*2}:${H*2}:force_original_aspect_ratio=increase,crop=${W*2}:${H*2},` +
      `zoompan=${zExpr}:d=${d}:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=${W}x${H}:fps=${FPS},format=yuv420p[base];` +
      `[base][1:v]overlay=0:0:format=auto,format=yuv420p[v]" -i "${overlays[i]}" -map "[v]" ` +
      `-t ${s.dur} -r ${FPS} -c:v libx264 -pix_fmt yuv420p "${seg}" 2>/dev/null`, { stdio: "ignore" });
  } else {
    execSync(`${FFMPEG} -y -loop 1 -t ${s.dur} -i "${overlays[i]}" -vf "fps=${FPS},format=yuv420p" -r ${FPS} -c:v libx264 -pix_fmt yuv420p "${seg}" 2>/dev/null`, { stdio: "ignore" });
  }
  console.log(`segment ${i+1}/${SEGS.length} (${s.kind}${s.kb?", kb-"+s.kb:""}, ${s.dur}s)`);
  return seg;
});

const inputs = segFiles.map((f) => `-i "${f}"`).join(" ");
let fc = segFiles.map((_, i) => `[${i}:v]fps=${FPS},format=yuv420p,settb=AVTB[v${i}]`).join(";") + ";";
let prev = "[v0]", acc = SEGS[0].dur;
for (let k = 1; k < segFiles.length; k++) {
  const out = k === segFiles.length - 1 ? "[trk]" : `[x${k}]`;
  fc += `${prev}[v${k}]xfade=transition=fade:duration=${XF}:offset=${(acc-XF).toFixed(3)}${out};`;
  prev = `[x${k}]`; acc = acc + SEGS[k].dur - XF;
}
fc += `[trk][${segFiles.length}:v]overlay=0:0:format=auto[v]`;
execSync(`${FFMPEG} -y ${inputs} -i "${topPng}" -filter_complex "${fc}" -map "[v]" -c:v libx264 -profile:v high -pix_fmt yuv420p -r ${FPS} -movflags +faststart "${OUT}" 2>/dev/null`, { stdio: "ignore" });
console.log(`Reel done (${acc.toFixed(1)}s): ${OUT}`);
