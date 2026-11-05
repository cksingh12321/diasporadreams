/**
 * build-midterm-carousel.mjs — branded Instagram CAROUSEL for the 2026 US midterm
 * results cover ("Two firsts and two defeats"). 9 slides, self-sufficient digest.
 * Every photo credited. Dandiya is a small framed inset (only a tiny PD portrait
 * exists); everyone else is full-bleed. Facts verified vs mainstream/official.
 *   node scripts/build-midterm-carousel.mjs
 */
import fs from "node:fs";
import { execSync } from "node:child_process";
import os from "node:os";

const CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const ROOT='/Users/chandankumarsingh/diasporadream';
const PIC=`${os.homedir()}/Downloads/midterm-pics`;
const OUT=`${os.homedir()}/Downloads/dd-midterm-carousel`;
fs.mkdirSync(OUT,{recursive:true});
const b64=(p)=>"data:image/"+(p.endsWith('png')?'png':'jpeg')+";base64,"+fs.readFileSync(p).toString('base64');
const seal=b64(`${ROOT}/public/brand/logo-seal.png`);
const capitol=b64(`${PIC}/capitol.jpg`);
const dandiya=b64(`${PIC}/dandiya.png`);
const sethi=b64(`${PIC}/sethi_view.jpg`);
const khanna=b64(`${PIC}/khanna.jpg`);
const ramaswamy=b64(`${PIC}/ramaswamy.jpg`);
const sahu=b64(`${PIC}/sahu.jpg`);
const raman=b64(`${PIC}/raman.jpg`);

const css=`
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1350px;overflow:hidden}
body{background:#f6f1e7;color:#17130f;font-family:Georgia,'Times New Roman',serif;-webkit-font-smoothing:antialiased;position:relative}
.frame{position:absolute;inset:0;padding:84px 84px;display:flex;flex-direction:column}
.top{display:flex;align-items:center;justify-content:space-between;font-family:'Helvetica Neue',Arial,sans-serif;font-size:23px;letter-spacing:.26em;text-transform:uppercase;font-weight:700;color:#17130f}
.top .accentdot{color:#b03a2e}
.rule{height:3px;background:#17130f;margin:22px 0 0}
.eyebrow{font-family:'Helvetica Neue',Arial,sans-serif;font-size:29px;letter-spacing:.2em;text-transform:uppercase;font-weight:800;color:#b03a2e;margin-top:54px}
.grow{flex:1;display:flex;flex-direction:column;justify-content:center}
.h{font-weight:700;line-height:1.05;letter-spacing:-.01em}
.body{font-size:41px;line-height:1.44;color:#241f18;font-weight:400}
.foot{display:flex;align-items:center;justify-content:space-between;font-family:'Helvetica Neue',Arial,sans-serif;font-size:24px;color:#6f665a;letter-spacing:.02em}
.foot img{height:78px;width:auto;border-radius:12px}
.pstage{position:absolute;inset:0;width:1080px;height:1350px;overflow:hidden;font-family:Georgia,serif}
.pimg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.pscrim-top{position:absolute;top:0;left:0;right:0;height:360px;background:linear-gradient(180deg,rgba(8,6,4,.80),rgba(8,6,4,0))}
.pscrim-bot{position:absolute;left:0;right:0;bottom:0;height:1080px;background:linear-gradient(180deg,rgba(8,6,4,0) 0%,rgba(8,6,4,.60) 42%,rgba(8,6,4,.97) 100%)}
.pbrand{position:absolute;top:70px;left:76px;right:76px;display:flex;align-items:center;justify-content:space-between}
.pbl{display:flex;align-items:center;gap:20px}
.pseal{width:78px;height:78px;border-radius:12px;box-shadow:0 4px 16px rgba(0,0,0,.45)}
.pwm{font-weight:700;font-size:35px;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.8)}
.pwm span{color:#f0d9a8}
.ptag{font-family:'Helvetica Neue',Arial,sans-serif;font-size:21px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.9)}
.pbot{position:absolute;left:76px;right:76px;bottom:94px}
.pchip{display:inline-block;font-family:'Helvetica Neue',Arial,sans-serif;font-size:23px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#fff;background:#b03a2e;padding:11px 19px;border-radius:5px;margin-bottom:26px}
.pchip.win{background:#2f6d4f}.pchip.loss{background:#7a2a22}.pchip.count{background:#b8862a;color:#1a140a}
.phead{font-weight:700;line-height:1.06;letter-spacing:-.01em;color:#f4c66a;text-shadow:0 3px 22px rgba(0,0,0,.92)}
.psub{margin-top:24px;font-size:37px;line-height:1.38;color:#fff;font-weight:400;text-shadow:0 2px 16px rgba(0,0,0,.96)}
.pcredit{margin-top:26px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:19px;color:#ece4d6;opacity:.82;text-shadow:0 1px 8px rgba(0,0,0,.9)}
.pcta{margin-top:28px;background:#b03a2e;color:#f6f1e7;font-family:'Helvetica Neue',Arial,sans-serif;font-weight:800;font-size:35px;padding:24px 34px;border-radius:16px;text-align:center}
.phandle{margin-top:22px;font-size:29px;font-weight:700;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.95)}
.circ{width:300px;height:300px;border-radius:50%;object-fit:cover;object-position:center 28%;border:5px solid #17130f;box-shadow:0 10px 30px rgba(0,0,0,.2)}
`;

const TAG='US Midterms 2026';
const photo=(img,pos,inner,credit)=>`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head>
<body><div class="pstage">
<img class="pimg" style="object-position:center ${pos}" src="${img}" alt="">
<div class="pscrim-top"></div><div class="pscrim-bot"></div>
<div class="pbrand"><div class="pbl"><img class="pseal" src="${seal}"><span class="pwm">Diaspora <span>Dreams</span></span></div><span class="ptag">${TAG}</span></div>
<div class="pbot">${inner}${credit?`<div class="pcredit">${credit}</div>`:''}</div>
</div></body></html>`;
const shell=(eyebrow,inner,right)=>`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head>
<body><div class="frame">
<div class="top"><span>Diaspora <span class="accentdot">Dreams</span></span><span>${TAG}</span></div>
<div class="rule"></div>
<div class="eyebrow">${eyebrow}</div>
<div class="grow">${inner}</div>
<div class="foot"><img src="${seal}" alt=""/><span>${right}</span></div>
</div></body></html>`;

const slides=[
// 1 — COVER (Capitol)
photo(capitol,'42%',`
<div class="pchip">US Midterms 2026</div>
<div class="phead" style="font-size:72px">Two firsts.<br>Two defeats.<br>One still counting.</div>
<div class="psub">How the Indian diaspora fared on the 2026 US ballot.</div>
`,`Photo: Martin Falbisoner / Wikimedia (CC BY-SA 3.0)`),

// 2 — FIRST: Pia Dandiya (framed inset, type slide)
shell('The firsts · Florida',`
<div style="display:flex;align-items:center;gap:40px">
  <img class="circ" src="${dandiya}" alt="">
  <div>
    <div class="h" style="font-size:58px">Pia Dandiya</div>
    <div style="font-family:'Helvetica Neue',Arial,sans-serif;font-size:24px;font-weight:700;letter-spacing:.06em;color:#2f6d4f;margin-top:10px;text-transform:uppercase">Won · Florida&rsquo;s 22nd</div>
  </div>
</div>
<div class="body" style="margin-top:44px">The former high-school principal becomes the <strong>first Indian American elected to the US House from Florida</strong> &mdash; and the 10th to serve in Congress &mdash; beating Republican Casey Askar.</div>
`,'Photo: White House Fellows (public domain)'),

// 3 — FIRST: Pooja Sethi (full-bleed, Texas Capitol)
photo(sethi,'30%',`
<div class="pchip win">Won · Texas House 47</div>
<div class="phead" style="font-size:60px">Pooja Sethi</div>
<div class="psub">The first Hindu &mdash; and the first Indian-American woman &mdash; elected to the Texas Legislature, defeating Republican Jennifer Mushtaler.</div>
`,'Photo: Pooja Sethi campaign'),

// 4 — INCUMBENTS HOLD (Khanna)
photo(khanna,'24%',`
<div class="pchip">The incumbents hold</div>
<div class="phead" style="font-size:56px">The caucus<br>holds.</div>
<div class="psub">Ro Khanna &mdash; beating a fellow Indian-origin challenger &mdash; with Pramila Jayapal, Ami Bera and Suhas Subramanyam, all re-elected to the US House.</div>
`,'Photo: U.S. House (public domain)'),

// 5 — DEFEAT: Ramaswamy
photo(ramaswamy,'28%',`
<div class="pchip loss">Lost · Ohio governor</div>
<div class="phead" style="font-size:60px">Vivek<br>Ramaswamy.</div>
<div class="psub">The former presidential contender lost the Ohio governor&rsquo;s race to Democrat Amy Acton &mdash; the diaspora&rsquo;s highest-profile statewide bid of the cycle.</div>
`,'Photo: Gage Skidmore (CC BY-SA 3.0)'),

// 6 — DEFEAT: Sahu
photo(sahu,'36%',`
<div class="pchip loss">Lost · Milpitas mayor</div>
<div class="phead" style="font-size:58px">Santosh Sahu,<br>third.</div>
<div class="psub">The Odia-origin techie came up short for mayor of a Silicon Valley city &mdash; the quieter, down-ballot frontier of diaspora politics.</div>
`,'Photo: Sahu campaign'),

// 7 — STILL COUNTING: Raman
photo(raman,'26%',`
<div class="pchip count">Still counting · Los Angeles</div>
<div class="phead" style="font-size:58px">Nithya Raman,<br>ahead.</div>
<div class="psub">Narrowly leading incumbent mayor Karen Bass as LA keeps counting. If it holds, an Indian-origin official unseats the mayor of America&rsquo;s second-largest city. Not yet called.</div>
`,'Photo: L.A. City Council (public domain)'),

// 8 — THE TAKEAWAY (type)
shell('What it means',`
<div class="h" style="font-size:52px">The bloc grew.<br>The big swings <span style="color:#b03a2e">fell.</span></div>
<div class="body" style="margin-top:38px">The Democratic names held and advanced &mdash; two historic firsts among them &mdash; while the most prominent Republican-aligned bids came up short, in line with a community that broke heavily Democratic. The deeper story isn&rsquo;t any single office: it&rsquo;s how far down the ballot the diaspora now reaches.</div>
`,'diasporadreams.com'),

// 9 — CTA (type)
shell('The full story',`
<div class="h" style="font-size:58px">Read the whole<br>midterm map.</div>
<div class="body" style="margin-top:34px">Every name, every result, and the LA race we&rsquo;ll update the moment it&rsquo;s called &mdash; on Diaspora Dreams.</div>
<div style="margin-top:40px;background:#b03a2e;color:#f6f1e7;font-family:'Helvetica Neue',Arial,sans-serif;font-weight:800;font-size:33px;padding:22px 32px;border-radius:14px;text-align:center">Read the full story &rarr; link in bio</div>
<div style="margin-top:24px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:27px;font-weight:700;color:#17130f">@diaspora_dreams_ &nbsp;·&nbsp; #DiasporaDreams</div>
`,'diasporadreams.com'),
];

slides.forEach((html,i)=>{
  const n=i+1;
  fs.writeFileSync(`/tmp/dd-mid-slide${n}.html`,html);
  execSync(`"${CHROME}" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=1080,1350 --screenshot="${OUT}/slide${n}.png" "file:///tmp/dd-mid-slide${n}.html"`,{stdio:'ignore'});
  console.log(`✓ slide${n}.png`);
});
console.log("\nOutput:",OUT);
