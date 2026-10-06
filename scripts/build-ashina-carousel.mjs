/**
 * build-ashina-carousel.mjs — branded Instagram CAROUSEL for the Ashina Singh
 * "In Conversation" profile (Mrs Indian Ocean Globe 2026/27). Photo-first, punchy
 * (big, high-contrast type, few words per slide — user note 2026-10). 7 slides.
 * Titles attributed to Ashina; Mrs Globe / W.I.N. Foundation facts via mrsglobe.com.
 * Photos: Courtesy of Ashina Singh.
 *   node scripts/build-ashina-carousel.mjs
 */
import fs from "node:fs";
import { execSync } from "node:child_process";
import os from "node:os";

const CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const ROOT='/Users/chandankumarsingh/diasporadream';
const OUT=`${os.homedir()}/Downloads/dd-ashina-carousel`;
fs.mkdirSync(OUT,{recursive:true});
const b64=(p)=>"data:image/"+(p.endsWith('png')?'png':'jpeg')+";base64,"+fs.readFileSync(p).toString('base64');
const seal=b64(`${ROOT}/public/brand/logo-seal.png`);
const cover=b64(`${ROOT}/public/article-img/ashina-social/cover.jpg`);
const seated=b64(`${ROOT}/public/article-img/ashina-social/seated.jpg`);
const event=b64(`${ROOT}/public/article-img/ashina-social/event.jpg`);

const css=`
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1350px;overflow:hidden}
body{background:#f6f1e7;color:#17130f;font-family:Georgia,'Times New Roman',serif;
  -webkit-font-smoothing:antialiased;position:relative}
.frame{position:absolute;inset:0;padding:84px 84px;display:flex;flex-direction:column}
.top{display:flex;align-items:center;justify-content:space-between;
  font-family:'Helvetica Neue',Arial,sans-serif;font-size:23px;letter-spacing:.26em;
  text-transform:uppercase;font-weight:700;color:#17130f}
.top .accentdot{color:#b03a2e}
.rule{height:3px;background:#17130f;margin:22px 0 0}
.eyebrow{font-family:'Helvetica Neue',Arial,sans-serif;font-size:30px;letter-spacing:.2em;
  text-transform:uppercase;font-weight:800;color:#b03a2e;margin-top:56px}
.grow{flex:1}
.h{font-weight:700;line-height:1.04;letter-spacing:-.01em}
.body{font-size:46px;line-height:1.4;color:#241f18;font-weight:400}
.foot{display:flex;align-items:center;justify-content:space-between;
  font-family:'Helvetica Neue',Arial,sans-serif;font-size:24px;color:#6f665a;letter-spacing:.02em}
.foot img{height:78px;width:auto;border-radius:12px}
.statrow{display:flex;align-items:baseline;justify-content:space-between;
  border-bottom:2px solid #ddd3c2;padding:30px 0;gap:30px}
.statrow .name{font-size:34px;font-weight:800;font-family:'Helvetica Neue',Arial,sans-serif;
  text-transform:uppercase;letter-spacing:.03em;color:#6f665a;white-space:nowrap}
.statrow .val{font-size:40px;font-weight:700;text-align:right}

/* ---- photo slides ---- */
.pstage{position:absolute;inset:0;width:1080px;height:1350px;overflow:hidden;font-family:Georgia,serif}
.pimg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.pscrim-top{position:absolute;top:0;left:0;right:0;height:360px;
  background:linear-gradient(180deg,rgba(8,6,4,.82),rgba(8,6,4,0))}
.pscrim-bot{position:absolute;left:0;right:0;bottom:0;height:1000px;
  background:linear-gradient(180deg,rgba(8,6,4,0) 0%,rgba(8,6,4,.55) 42%,rgba(8,6,4,.97) 100%)}
.pbrand{position:absolute;top:70px;left:76px;right:76px;display:flex;align-items:center;justify-content:space-between}
.pbl{display:flex;align-items:center;gap:20px}
.pseal{width:78px;height:78px;border-radius:12px;box-shadow:0 4px 16px rgba(0,0,0,.45)}
.pwm{font-weight:700;font-size:35px;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.8)}
.pwm span{color:#f0d9a8}
.ptag{font-family:'Helvetica Neue',Arial,sans-serif;font-size:21px;font-weight:800;
  letter-spacing:.2em;text-transform:uppercase;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.9)}
.pbot{position:absolute;left:76px;right:76px;bottom:96px}
.pchip{display:inline-block;font-family:'Helvetica Neue',Arial,sans-serif;font-size:23px;font-weight:800;
  letter-spacing:.14em;text-transform:uppercase;color:#fff;background:#b03a2e;padding:11px 19px;border-radius:5px;margin-bottom:28px}
.phead{font-weight:700;line-height:1.06;letter-spacing:-.01em;color:#f4c66a;text-shadow:0 3px 22px rgba(0,0,0,.85)}
.psub{margin-top:26px;font-size:40px;line-height:1.32;color:#fff;font-weight:400;text-shadow:0 2px 16px rgba(0,0,0,.95)}
.pcredit{margin-top:30px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:20px;color:#ece4d6;opacity:.8;text-shadow:0 1px 8px rgba(0,0,0,.9)}
.pcta{margin-top:30px;background:#b03a2e;color:#f6f1e7;font-family:'Helvetica Neue',Arial,sans-serif;
  font-weight:800;font-size:36px;padding:26px 36px;border-radius:16px;text-align:center}
.phandle{margin-top:22px;font-size:30px;font-weight:700;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.95)}
`;

const TAG='In Conversation';
const shell=(inner)=>`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head>
<body><div class="frame">
<div class="top"><span>Diaspora <span class="accentdot">Dreams</span></span><span>${TAG}</span></div>
<div class="rule"></div>
${inner}
</div></body></html>`;

const photo=(img,inner,credit)=>`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head>
<body><div class="pstage">
<img class="pimg" src="${img}" alt="">
<div class="pscrim-top"></div><div class="pscrim-bot"></div>
<div class="pbrand"><div class="pbl"><img class="pseal" src="${seal}"><span class="pwm">Diaspora <span>Dreams</span></span></div><span class="ptag">${TAG}</span></div>
<div class="pbot">${inner}<div class="pcredit">${credit}</div></div>
</div></body></html>`;

const foot=(right)=>`<div class="foot"><img src="${seal}" alt=""/><span>${right}</span></div>`;

const slides=[
// 1 — PHOTO cover (crown profile)
photo(cover,`
<div class="pchip">In Conversation · Culture</div>
<div class="phead" style="font-size:70px">Three countries.<br>One crown.</div>
<div class="psub">Ashina Singh — Mrs Indian<br>Ocean Globe 2026/27.</div>
`,`Courtesy: Ashina Singh`),

// 2 — TYPE: journey
shell(`
<div class="eyebrow">The Journey</div>
<div class="grow" style="display:flex;flex-direction:column;justify-content:center">
  <div class="h" style="font-size:70px">Born in Durban.<br>Rebuilt in New Zealand<br><span style="color:#b03a2e">at 15.</span></div>
  <div class="body" style="margin-top:42px;max-width:920px">She left South Africa in 2005 and started life over in Auckland. Two decades abroad, she says, made her "courageous, resilient, and most importantly, adaptable."</div>
</div>
${foot('Diaspora Dreams')}
`),

// 3 — TYPE: titles (stat)
shell(`
<div class="eyebrow">The Crowns</div>
<div class="h" style="font-size:62px;margin-top:30px">A shelf of titles.</div>
<div style="margin-top:38px">
  <div class="statrow"><span class="name">Mrs World NZ</span><span class="val">2021</span></div>
  <div class="statrow"><span class="name">Mrs Empowerment Int'l</span><span class="val">2024</span></div>
  <div class="statrow"><span class="name">Mrs Bollywood Int'l</span><span class="val">2024</span></div>
  <div class="statrow"><span class="name">Mrs Indian Ocean Globe</span><span class="val">2026/27</span></div>
</div>
<div class="grow"></div>
${foot('Source: Ashina Singh')}
`),

// 4 — PHOTO seated: platform
photo(seated,`
<div class="phead" style="font-size:60px">&ldquo;Not limited to<br>physical traits.&rdquo;</div>
<div class="psub">"Pageantry is about your intellect,<br>your purpose, your drive for<br>your community."</div>
`,`Courtesy: Ashina Singh`),

// 5 — PHOTO event: a voice
photo(event,`
<div class="phead" style="font-size:62px">A voice for the<br>silenced.</div>
<div class="psub">"We can be the voice to those women who are scared and silenced — role models to young women who lack self-esteem."</div>
`,`Courtesy: Ashina Singh`),

// 6 — TYPE: the cause
shell(`
<div class="eyebrow">The Cause</div>
<div class="grow" style="display:flex;flex-direction:column;justify-content:center">
  <div class="h" style="font-size:64px">The crown comes<br>with a cause.</div>
  <div class="body" style="margin-top:42px;max-width:930px">Mrs Globe's charity, the W.I.N. Foundation, has helped <b>25,000+ women</b> recover and rebuild through its "Reclaiming Me" programme.</div>
</div>
${foot('Source: mrsglobe.com')}
`),

// 6 — TYPE: news peg
shell(`
<div class="eyebrow">Next</div>
<div class="grow" style="display:flex;flex-direction:column;justify-content:center">
  <div class="h" style="font-size:66px">Next stop: a world<br>final in the <span style="color:#b03a2e">USA.</span></div>
  <div class="body" style="margin-top:42px;max-width:920px">In June 2027, Ashina represents both South Africa and New Zealand at the Mrs Globe world final.</div>
</div>
${foot('diasporadreams.com')}
`),

// 7 — PHOTO CTA (crown profile, bookend)
photo(cover,`
<div class="phead" style="font-size:58px">&ldquo;We are powerful<br>and limitless.&rdquo;</div>
<div class="psub">The full interview is on the site.</div>
<div class="pcta">Read the full story → link in bio</div>
<div class="phandle">Diaspora Dreams &nbsp;·&nbsp; @diaspora_dreams_</div>
`,`Courtesy: Ashina Singh`),
];

slides.forEach((html,i)=>{
  const n=i+1;
  fs.writeFileSync(`/tmp/dd-ash-slide${n}.html`,html);
  execSync(`"${CHROME}" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=1080,1350 --screenshot="${OUT}/slide${n}.png" "file:///tmp/dd-ash-slide${n}.html"`,{stdio:'ignore'});
  console.log(`✓ slide${n}.png`);
});

const caption=`#DiasporaDreams

Three countries, one crown. 🇿🇦🇮🇳🇳🇿

Born in Durban, raised in New Zealand from the age of 15, and Indian by heritage — Ashina Singh now wears the Mrs Indian Ocean Globe 2026/27 crown, and next June she represents both South Africa and New Zealand at the Mrs Globe world final in the USA.

Her platform is women's empowerment: "Pageantry is not limited to your physical traits. It's about your intellect, your purpose and your drive for your community." The Mrs Globe charity, the W.I.N. Foundation, has helped 25,000+ women rebuild through its "Reclaiming Me" programme.

"We are powerful and limitless," she says, "with the right platform."

Full interview — link in bio (diasporadreams.com).

Follow @diaspora_dreams_ for sourced stories on the diaspora.

Photos courtesy Ashina Singh.
.
.
#AshinaSingh #MrsGlobe #MrsIndianOceanGlobe #IndianDiaspora #SouthAfricanIndian #NewZealand #Pageant #WomenEmpowerment #DesiAbroad #IndiansAbroad #Durban #NRI #Diaspora #DiasporaDreams`;
fs.writeFileSync(`${OUT}/caption.txt`,caption);
console.log("✓ caption.txt");
console.log("\nOutput:",OUT);
