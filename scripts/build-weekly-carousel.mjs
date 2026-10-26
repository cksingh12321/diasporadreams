/**
 * build-weekly-carousel.mjs — "This Week in the Diaspora" Instagram CAROUSEL.
 * Photo-first weekly recap, 8 slides that stand alone for a non-reader:
 * a 6-photo grid cover, one slide per story (real credited hero), a brand close.
 * Every headline/line traces to the published article. Week ending 25 Oct 2026.
 *   node scripts/build-weekly-carousel.mjs
 */
import fs from "node:fs";
import { execSync } from "node:child_process";
import os from "node:os";

const CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const ROOT='/Users/chandankumarsingh/diasporadream';
const OUT=`${os.homedir()}/Downloads/dd-weekly-2026-10-25/carousel`;
fs.mkdirSync(OUT,{recursive:true});
const b64=(p)=>"data:image/"+(p.endsWith('png')?'png':'jpeg')+";base64,"+fs.readFileSync(p).toString('base64');
const H=`${ROOT}/public/article-img/heroes`;
const seal=b64(`${ROOT}/public/brand/logo-seal.png`);
const img={
  navi:b64(`${H}/navi-pillay-girmitiya-nobel-peace-prize-2026.jpg`),
  rohit:b64(`${H}/rohit-prasad-portrait.jpg`),
  uday:b64(`${H}/uday-ruddarraju-portrait.jpg`),
  visa:b64(`${H}/green-card-reopen-october-2026.jpg`),
  robin:b64(`${H}/robin-aghori-v4.jpg`),
  noor:b64(`${H}/noor-inayat-khan.jpg`),
};

const css=`
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1350px;overflow:hidden}
body{background:#f6f1e7;color:#17130f;font-family:Georgia,'Times New Roman',serif;
  -webkit-font-smoothing:antialiased;position:relative}
/* photo slides */
.pstage{position:absolute;inset:0;width:1080px;height:1350px;overflow:hidden;font-family:Georgia,serif}
.pimg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 22%}
.pscrim-top{position:absolute;top:0;left:0;right:0;height:360px;background:linear-gradient(180deg,rgba(8,6,4,.82),rgba(8,6,4,0))}
.pscrim-bot{position:absolute;left:0;right:0;bottom:0;height:1040px;background:linear-gradient(180deg,rgba(8,6,4,0) 0%,rgba(8,6,4,.55) 42%,rgba(8,6,4,.97) 100%)}
.pbrand{position:absolute;top:70px;left:76px;right:76px;display:flex;align-items:center;justify-content:space-between}
.pbl{display:flex;align-items:center;gap:20px}
.pseal{width:78px;height:78px;border-radius:12px;box-shadow:0 4px 16px rgba(0,0,0,.45)}
.pwm{font-weight:700;font-size:35px;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.8)}
.pwm span{color:#f0d9a8}
.ptag{font-family:'Helvetica Neue',Arial,sans-serif;font-size:21px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.9)}
.pbot{position:absolute;left:76px;right:76px;bottom:92px}
.pchip{display:inline-block;font-family:'Helvetica Neue',Arial,sans-serif;font-size:23px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#fff;background:#b03a2e;padding:11px 19px;border-radius:5px;margin-bottom:26px}
.phead{font-weight:700;line-height:1.05;letter-spacing:-.01em;color:#f4c66a;text-shadow:0 3px 22px rgba(0,0,0,.9)}
.psub{margin-top:24px;font-size:38px;line-height:1.34;color:#fff;font-weight:400;text-shadow:0 2px 16px rgba(0,0,0,.95)}
.pcredit{margin-top:26px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:19px;color:#ece4d6;opacity:.8;text-shadow:0 1px 8px rgba(0,0,0,.9)}
/* cover grid */
.grid{position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr 1fr}
.grid img{width:100%;height:100%;object-fit:cover;object-position:center 20%}
.gscrim{position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,6,4,.72) 0%,rgba(8,6,4,.42) 34%,rgba(8,6,4,.55) 66%,rgba(8,6,4,.9) 100%)}
.cov{position:absolute;inset:0;padding:96px 84px;display:flex;flex-direction:column;justify-content:center;text-align:center;align-items:center}
.coveye{font-family:'Helvetica Neue',Arial,sans-serif;font-size:25px;font-weight:800;letter-spacing:.26em;text-transform:uppercase;color:#f4c66a;text-shadow:0 2px 14px rgba(0,0,0,.9)}
.covh{margin-top:30px;font-weight:700;font-size:104px;line-height:1.02;color:#fff;letter-spacing:-.015em;text-shadow:0 4px 26px rgba(0,0,0,.95)}
.covsub{margin-top:34px;font-size:37px;line-height:1.35;color:#f2ead9;font-weight:400;text-shadow:0 2px 16px rgba(0,0,0,.95)}
.covseal{position:absolute;top:70px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:18px}
.covseal img{width:70px;height:70px;border-radius:12px;box-shadow:0 4px 16px rgba(0,0,0,.5)}
.covseal span{font-weight:700;font-size:33px;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.85)}
.covseal span i{color:#f0d9a8;font-style:normal}
/* brand close */
.frame{position:absolute;inset:0;padding:96px 84px;display:flex;flex-direction:column}
.top{display:flex;align-items:center;gap:20px;font-weight:700;font-size:35px}
.top img{width:78px;height:78px;border-radius:12px}
.top span i{color:#b03a2e;font-style:normal}
.cmid{flex:1;display:flex;flex-direction:column;justify-content:center}
.ch{font-weight:700;font-size:92px;line-height:1.03;letter-spacing:-.015em}
.ch i{color:#b03a2e;font-style:normal}
.cbody{margin-top:38px;font-size:42px;line-height:1.4;color:#2a241c}
.cbtn{margin-top:50px;display:inline-block;align-self:flex-start;background:#b03a2e;color:#f6f1e7;font-family:'Helvetica Neue',Arial,sans-serif;font-weight:800;font-size:38px;padding:28px 44px;border-radius:16px}
.chandle{margin-top:40px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:28px;font-weight:700;color:#6f665a;letter-spacing:.02em}
`;

const TAG='This Week';
const photo=(src,chip,head,headSize,sub,credit)=>`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head>
<body><div class="pstage">
<img class="pimg" src="${src}" alt="">
<div class="pscrim-top"></div><div class="pscrim-bot"></div>
<div class="pbrand"><div class="pbl"><img class="pseal" src="${seal}"><span class="pwm">Diaspora <span>Dreams</span></span></div><span class="ptag">${TAG}</span></div>
<div class="pbot"><div class="pchip">${chip}</div><div class="phead" style="font-size:${headSize}px">${head}</div><div class="psub">${sub}</div><div class="pcredit">${credit}</div></div>
</div></body></html>`;

const slides=[
// 1 — COVER grid
`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head>
<body>
<div class="grid">
  <img src="${img.navi}"><img src="${img.rohit}">
  <img src="${img.uday}"><img src="${img.visa}">
  <img src="${img.robin}"><img src="${img.noor}">
</div>
<div class="gscrim"></div>
<div class="covseal"><img src="${seal}"><span>Diaspora <i>Dreams</i></span></div>
<div class="cov">
  <div class="coveye">This Week in the Diaspora</div>
  <div class="covh">Six from<br>the diaspora</div>
  <div class="covsub">Week ending 25 October 2026 — a Nobel, two AI power jobs,<br>a visa door reopening, and a word carried to Dachau.</div>
</div>
</body></html>`,

// 2 — Navi Pillay
photo(img.navi,'Politics','A Nobel, carried<br>from the cane fields',70,
  'Navi Pillay — granddaughter of Indians shipped to Natal&rsquo;s sugar estates in the 1890s — wins the 2026 Nobel Peace Prize.',
  'Photo: US Mission Geneva / Wikimedia Commons (public domain)'),

// 3 — Rohit Prasad
photo(img.rohit,'Business','He built Alexa.<br>Now he runs<br>the robots.',68,
  'Ranchi-born Rohit Prasad is the new CEO of Boston Dynamics — betting that AI&rsquo;s next chapter is physical.',
  'Photo: Boston Dynamics'),

// 4 — Uday Ruddarraju
photo(img.uday,'Tech','OpenAI&rsquo;s engine<br>room, handed to<br>a Hyderabad engineer',56,
  'Uday Ruddarraju, who wired xAI&rsquo;s 100,000-GPU cluster, now leads the compute behind ChatGPT.',
  'Photo: Uday Ruddarraju / LinkedIn'),

// 5 — Visa bulletin
photo(img.visa,'Visas &amp; Law','The green-card<br>wall comes down',72,
  'October&rsquo;s US visa bulletin reopens EB-2 and EB-5 for Indian applicants — real movement after years of backlog.',
  'Photo: Public domain / Wikimedia Commons'),

// 6 — Robin
photo(img.robin,'Culture','He went to Varanasi<br>to meet an Aghori',64,
  'Robin Leo Hoffmann on the week with a reformed cremation-ground ascetic that changed how he lives.',
  'Courtesy Robin Leo Hoffmann / Still Human'),

// 7 — Noor Inayat Khan
photo(img.noor,'History','The princess who took<br>a word to Dachau',60,
  'Tipu Sultan&rsquo;s descendant, raised to non-violence, became Britain&rsquo;s first woman wireless operator in occupied Paris — and never broke.',
  'Photo: Public domain / Wikimedia Commons'),

// 8 — brand close
`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head>
<body><div class="frame">
<div class="top"><img src="${seal}"><span>Diaspora <i>Dreams</i></span></div>
<div class="cmid">
  <div class="ch">Six stories.<br><i>One diaspora.</i></div>
  <div class="cbody">The full, sourced reports — a Nobel laureate, two of the people now running the AI build-out, a reopened green-card door, and two lives from history — are on the site.</div>
  <div class="cbtn">Read them all → link in bio</div>
  <div class="chandle">diasporadreams.com&nbsp;&nbsp;·&nbsp;&nbsp;@diaspora_dreams_</div>
</div>
</div></body></html>`,
];

slides.forEach((html,i)=>{
  const n=i+1;
  fs.writeFileSync(`/tmp/dd-wk-slide${n}.html`,html);
  execSync(`"${CHROME}" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=1080,1350 --screenshot="${OUT}/slide${n}.png" "file:///tmp/dd-wk-slide${n}.html"`,{stdio:'ignore'});
  console.log(`✓ slide${n}.png`);
});
console.log("\nOutput:",OUT);
