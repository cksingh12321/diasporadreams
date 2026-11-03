/**
 * build-priya-carousel.mjs — branded Instagram CAROUSEL for the Priya Mani
 * "In Conversation" interview (Spiced / Phaidon). 8 slides, self-sufficient digest.
 * Slide 1 portrait, slide 2 the Spiced cover, spice photos on 4/6/8, a spice-market
 * CTA (no portrait repeat). Spice photos carry NO burned-in credit (user call;
 * CC BY-SA attributions go in the caption instead). Every line from the interview.
 *   node scripts/build-priya-carousel.mjs
 */
import fs from "node:fs";
import { execSync } from "node:child_process";
import os from "node:os";

const CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const ROOT='/Users/chandankumarsingh/diasporadream';
const OUT=`${os.homedir()}/Downloads/dd-priya-carousel`;
fs.mkdirSync(OUT,{recursive:true});
const b64=(p)=>"data:image/"+(p.endsWith('png')?'png':'jpeg')+";base64,"+fs.readFileSync(p).toString('base64');
const seal=b64(`${ROOT}/public/brand/logo-seal.png`);
const portrait=b64(`${os.homedir()}/Downloads/874590544_18452824675122302_128030165296299352_n.jpg`);
const book=b64(`${ROOT}/public/article-img/spiced-book-cover.jpg`);
const cloves=b64('/tmp/spice-cloves.jpg');
const dabba=b64('/tmp/spice-dabba.jpg');
const market=b64('/tmp/spice-market.jpg');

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
.pimg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 42%}
.pfit{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#efe9df}
.pscrim-top{position:absolute;top:0;left:0;right:0;height:360px;background:linear-gradient(180deg,rgba(8,6,4,.80),rgba(8,6,4,0))}
.pscrim-bot{position:absolute;left:0;right:0;bottom:0;height:1060px;background:linear-gradient(180deg,rgba(8,6,4,0) 0%,rgba(8,6,4,.58) 40%,rgba(8,6,4,.97) 100%)}
.pbrand{position:absolute;top:70px;left:76px;right:76px;display:flex;align-items:center;justify-content:space-between}
.pbl{display:flex;align-items:center;gap:20px}
.pseal{width:78px;height:78px;border-radius:12px;box-shadow:0 4px 16px rgba(0,0,0,.45)}
.pwm{font-weight:700;font-size:35px;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.8)}
.pwm span{color:#f0d9a8}
.ptag{font-family:'Helvetica Neue',Arial,sans-serif;font-size:21px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.9)}
.pbot{position:absolute;left:76px;right:76px;bottom:94px}
.pchip{display:inline-block;font-family:'Helvetica Neue',Arial,sans-serif;font-size:23px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#fff;background:#b03a2e;padding:11px 19px;border-radius:5px;margin-bottom:26px}
.phead{font-weight:700;line-height:1.06;letter-spacing:-.01em;color:#f4c66a;text-shadow:0 3px 22px rgba(0,0,0,.92)}
.psub{margin-top:24px;font-size:38px;line-height:1.36;color:#fff;font-weight:400;text-shadow:0 2px 16px rgba(0,0,0,.96)}
.pcredit{margin-top:26px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:19px;color:#ece4d6;opacity:.82;text-shadow:0 1px 8px rgba(0,0,0,.9)}
.pcta{margin-top:28px;background:#b03a2e;color:#f6f1e7;font-family:'Helvetica Neue',Arial,sans-serif;font-weight:800;font-size:35px;padding:24px 34px;border-radius:16px;text-align:center}
.phandle{margin-top:22px;font-size:29px;font-weight:700;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.95)}
`;

const TAG='In Conversation';
const photo=(img,cls,inner,credit)=>`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head>
<body><div class="pstage">
<img class="${cls}" src="${img}" alt="">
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
// 1 — PHOTO cover (portrait)
photo(portrait,'pimg',`
<div class="pchip">In Conversation · Culture</div>
<div class="phead" style="font-size:62px">&ldquo;A spice box is<br>absolutely a<br>portable homeland.&rdquo;</div>
<div class="psub">Priya Mani, the food historian whose<br>new book traces the world in India&rsquo;s kitchen.</div>
`,`Courtesy Priya Mani`),

// 2 — PHOTO the book
photo(book,'pfit',`
<div class="pchip">The book · Phaidon</div>
<div class="phead" style="font-size:56px">Spiced</div>
<div class="psub">By Priya Mani, the Copenhagen food historian &mdash; 50 spices and hundreds of recipes from more than 100 countries, with a foreword by Harold McGee.</div>
`,`Photo: Phaidon`),

// 3 — the through-line (type)
shell('The through-line',`
<div class="h" style="font-size:50px">&ldquo;So much of the world in India, and <span style="color:#b03a2e">India in the world.&rdquo;</span></div>
<div class="body" style="margin-top:38px">Take cumin: its reach runs from Latin America through West and South Asia to Mongolia. Cooks use it whole, cracked or ground &mdash; raw, gently warmed, or &ldquo;roasted until dark, as in Trinidadian cooking.&rdquo; One botanical, an extraordinary repertoire.</div>
`,'diasporadreams.com'),

// 4 — PHOTO cloves (no credit)
photo(cloves,'pimg',`
<div class="pchip">How a cuisine forms</div>
<div class="phead" style="font-size:54px">The clove in your<br>rice is Indonesian.</div>
<div class="psub">It feels at home in Indian cooking, yet the tree is native to Indonesia&rsquo;s Maluku Islands. A clove found at Mantai in Sri Lanka dates to AD 900&ndash;1100. &ldquo;What was once foreign becomes essential.&rdquo;</div>
`,``),

// 5 — the harder history (type)
shell('The harder history',`
<div class="h" style="font-size:52px">The original<br>globalisation &mdash; <span style="color:#b03a2e">and its shadows.</span></div>
<div class="body" style="margin-top:38px">Spices were traded, fought over, colonised. Europeans named asafoetida &ldquo;devil&rsquo;s dung&rdquo;; <em>coriander</em> is linked to the Greek word for a bedbug. Mani celebrates the exchange while naming &ldquo;the shadows of inequality and violence that travelled with them.&rdquo;</div>
`,'diasporadreams.com'),

// 6 — PHOTO masala dabba (no credit)
photo(dabba,'pimg',`
<div class="pchip">For the diaspora</div>
<div class="phead" style="font-size:56px">A spice box is a<br>portable homeland.</div>
<div class="psub">&ldquo;Many of us who live away from where we grew up have an intimate relationship with certain flavours. A familiar spice can make a kitchen feel like home, wherever it is.&rdquo;</div>
`,``),

// 7 — the single idea (type)
shell('The single idea',`
<div class="h" style="font-size:48px">Our traditions are more intertwined <span style="color:#b03a2e">than we realise.</span></div>
<div class="body" style="margin-top:38px">&ldquo;A spice can travel thousands of kilometres, but a cook still has to decide whether it belongs in something sweet or savoury, whether to toast it or pound it.&rdquo; Culinary heritage, shaped by that ordinary judgment, generation after generation.</div>
`,'diasporadreams.com'),

// 8 — PHOTO CTA (spice market, no credit)
photo(market,'pimg',`
<div class="phead" style="font-size:56px">The full<br>conversation.</div>
<div class="psub">On spice routes, migration, and why belonging<br>might fit inside a spice tin.</div>
<div class="pcta">Read the In Conversation &rarr; link in bio</div>
<div class="phandle">Diaspora Dreams &nbsp;·&nbsp; @diaspora_dreams_</div>
`,``),
];

slides.forEach((html,i)=>{
  const n=i+1;
  fs.writeFileSync(`/tmp/dd-priya-slide${n}.html`,html);
  execSync(`"${CHROME}" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=1080,1350 --screenshot="${OUT}/slide${n}.png" "file:///tmp/dd-priya-slide${n}.html"`,{stdio:'ignore'});
  console.log(`✓ slide${n}.png`);
});
console.log("\nOutput:",OUT);
