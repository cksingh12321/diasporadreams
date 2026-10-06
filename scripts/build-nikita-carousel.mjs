/**
 * build-nikita-carousel.mjs — branded Instagram CAROUSEL (static PNGs) for the
 * Nikita Thakrar "In Conversation" interview. PHOTO-FIRST + DIGEST, but tuned to
 * the user's 2026-10 note: LARGER, higher-contrast type and FEWER words per slide
 * (punchy lines, not dense paragraphs). 8 slides that stand alone for a non-reader.
 * Slide 1 = gold dance portrait; slide 8 = CTA. Every fact traces to the published
 * interview (verified against UK press + her TEDxTruro talk).
 * Photos: Courtesy Nikita Thakrar / DNC Studio; TEDx stage shot Photo: TEDxTruro.
 *   node scripts/build-nikita-carousel.mjs
 */
import fs from "node:fs";
import { execSync } from "node:child_process";
import os from "node:os";

const CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const ROOT='/Users/chandankumarsingh/diasporadream';
const OUT=`${os.homedir()}/Downloads/dd-nikita-carousel`;
fs.mkdirSync(OUT,{recursive:true});
const b64=(p)=>"data:image/"+(p.endsWith('png')?'png':'jpeg')+";base64,"+fs.readFileSync(p).toString('base64');
const seal=b64(`${ROOT}/public/brand/logo-seal.png`);
const cover=b64(`${ROOT}/public/article-img/nikita-social/cover.jpg`);
const person=b64(`${ROOT}/public/article-img/nikita-social/person.jpg`);
const tedx=b64(`${ROOT}/public/article-img/nikita-social/tedx.jpg`);
const cta=b64(`${ROOT}/public/article-img/nikita-social/cta.jpg`);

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
// 1 — PHOTO cover (gold dance portrait)
photo(cover,`
<div class="pchip">In Conversation · Culture</div>
<div class="phead" style="font-size:66px">&ldquo;I looked Indian,<br>but I didn&rsquo;t know<br>where I came from.&rdquo;</div>
<div class="psub">Nikita Thakrar — British-Indian dancer,<br>teacher and TEDx speaker.</div>
`,`Courtesy: Nikita Thakrar / DNC Studio`),

// 2 — TYPE: origin
shell(`
<div class="eyebrow">The Beginning</div>
<div class="grow" style="display:flex;flex-direction:column;justify-content:center">
  <div class="h" style="font-size:80px">Born in Slough.<br>Indian by heritage,<br><span style="color:#b03a2e">British by life.</span></div>
  <div class="body" style="margin-top:44px;max-width:920px">At 16 she changed her name to Nikita. At 18 she flew to Mumbai — alone, instead of university — to find where she belonged.</div>
</div>
${foot('Diaspora Dreams')}
`),

// 3 — TYPE: what she built (stat)
shell(`
<div class="eyebrow">What She Built</div>
<div class="h" style="font-size:62px;margin-top:30px">Ten years of Kathak.<br>A twenty-year school.</div>
<div style="margin-top:40px">
  <div class="statrow"><span class="name">Trained under</span><span class="val">Shila Mehta, Mumbai</span></div>
  <div class="statrow"><span class="name">Founded DNC</span><span class="val">2005 · Berkshire</span></div>
  <div class="statrow"><span class="name">Taught</span><span class="val">thousands of students</span></div>
  <div class="statrow"><span class="name">Honoured</span><span class="val">Women Who Achieves, 2024</span></div>
</div>
<div class="grow"></div>
${foot('Source: DNC Studio · UK press')}
`),

// 4 — PHOTO: the turn (human face)
photo(person,`
<div class="phead" style="font-size:70px">From the outside,<br>a success.</div>
<div class="psub">Inside, the identity she had built<br>could no longer hold who she<br>was becoming.</div>
`,`Courtesy: Nikita Thakrar / DNC Studio`),

// 5 — TYPE: walked away
shell(`
<div class="eyebrow">The Turning Point</div>
<div class="grow" style="display:flex;flex-direction:column;justify-content:center">
  <div class="h" style="font-size:88px">Then she<br><span style="color:#b03a2e">walked away.</span></div>
  <div class="body" style="margin-top:44px;max-width:920px">A rare autoimmune diagnosis in 2011. At around 40, she closed the dance school she had spent two decades building.</div>
</div>
${foot('diasporadreams.com')}
`),

// 6 — TYPE: karma → dharma
shell(`
<div class="eyebrow">Karma &rarr; Dharma</div>
<div class="grow" style="display:flex;flex-direction:column;justify-content:center">
  <div class="h" style="font-size:66px">&ldquo;Sometimes transformation is an unbecoming.&rdquo;</div>
  <div class="body" style="margin-top:42px;max-width:940px">Karma, she says, is the inherited roles that shape us. Dharma is the movement back to what feels true and alive.</div>
</div>
${foot('diasporadreams.com')}
`),

// 7 — PHOTO: TEDx
photo(tedx,`
<div class="phead" style="font-size:74px">&ldquo;Dance with<br>your dharma.&rdquo;</div>
<div class="psub">Her TEDxTruro talk, June 2026 —<br>creativity as the bridge from<br>chaos to clarity.</div>
`,`Photo: TEDxTruro`),

// 8 — PHOTO CTA
photo(cta,`
<div class="phead" style="font-size:62px">British and Indian —<br>whole enough<br>to carry both.</div>
<div class="psub">The full interview is on the site.</div>
<div class="pcta">Read the full story → link in bio</div>
<div class="phandle">Diaspora Dreams &nbsp;·&nbsp; @diaspora_dreams_</div>
`,`Courtesy: Nikita Thakrar / DNC Studio`),
];

slides.forEach((html,i)=>{
  const n=i+1;
  fs.writeFileSync(`/tmp/dd-nik-slide${n}.html`,html);
  execSync(`"${CHROME}" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=1080,1350 --screenshot="${OUT}/slide${n}.png" "file:///tmp/dd-nik-slide${n}.html"`,{stdio:'ignore'});
  console.log(`✓ slide${n}.png`);
});

const caption=`#DiasporaDreams

She was a schoolgirl in Slough who didn't know where she came from. She became a Kathak dancer, a TEDx speaker — and the author of her own "journey from karma to dharma." 🇬🇧🇮🇳

Nikita Thakrar grew up British-Indian, changed her name at 16, and at 18 flew to Mumbai alone instead of going to university. She trained for ten years in Kathak under guru Shila Mehta, then built an award-winning dance and yoga studio in Berkshire that she ran for two decades.

Then — after a 2011 autoimmune diagnosis and a slow realisation that the identity no longer fit — she let it go. "Sometimes transformation is an unbecoming," she says. This June she took that story to the TEDxTruro stage: "Dance with your dharma."

Full interview — link in bio (diasporadreams.com).

Follow @diaspora_dreams_ for sourced stories on the diaspora.

Photos courtesy Nikita Thakrar / DNC Studio; stage photo TEDxTruro.
.
.
#DiasporaDreams #NikitaThakrar #Kathak #IndianDiaspora #BritishIndian #IndianDance #TEDx #Dharma #DesiAbroad #IndiansAbroad #IndianClassicalDance #NRI #Diaspora #WomenWhoAchieve`;
fs.writeFileSync(`${OUT}/caption.txt`,caption);
console.log("✓ caption.txt");
console.log("\nOutput:",OUT);
