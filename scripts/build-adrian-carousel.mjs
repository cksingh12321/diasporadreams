/**
 * build-adrian-carousel.mjs — branded Instagram CAROUSEL (static PNGs) for the
 * Young Diasporas interview "Adrian Abraham: the 9-year-old British-Indian
 * guitarist chasing a world record". PHOTO-FIRST + DIGEST DEPTH: 8 slides that
 * stand alone for a non-reader. 5 real photos (courtesy the Abraham family) +
 * 3 dense type slides. Every fact/quote from the published interview — no
 * fabrication; the record is framed as an ATTEMPT. 1080x1350 PNGs via headless
 * Chrome into ~/Downloads/dd-adrian-abraham-carousel/.
 *   node scripts/build-adrian-carousel.mjs
 */
import fs from "node:fs";
import { execSync } from "node:child_process";
import os from "node:os";

const CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const ROOT='/Users/chandankumarsingh/diasporadream';
const OUT=`${os.homedir()}/Downloads/dd-adrian-abraham-carousel`;
fs.mkdirSync(OUT,{recursive:true});
const b64=(p)=>"data:image/"+(p.endsWith('png')?'png':'jpeg')+";base64,"+fs.readFileSync(p).toString('base64');
const seal=b64(`${ROOT}/public/brand/logo-seal.png`);
const S=`${ROOT}/public/article-img/adrian-social`;
const cover=b64(`${S}/cover-smile.jpg`);
const record=b64(`${S}/record-standing.jpg`);
const park=b64(`${S}/origin-park.jpg`);
const sofa=b64(`${S}/grind-sofa.jpg`);
const gear=b64(`${S}/gear-marshall.jpg`);

const css=`
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1350px;overflow:hidden}
body{background:#f6f1e7;color:#17130f;font-family:Georgia,'Times New Roman',serif;
  -webkit-font-smoothing:antialiased;position:relative}
.frame{position:absolute;inset:0;padding:84px 84px;display:flex;flex-direction:column}
.top{display:flex;align-items:center;justify-content:space-between;
  font-family:'Helvetica Neue',Arial,sans-serif;font-size:22px;letter-spacing:.28em;
  text-transform:uppercase;font-weight:700;color:#17130f}
.top .accentdot{color:#c62f20}
.rule{height:3px;background:#17130f;margin:20px 0 0}
.eyebrow{font-family:'Helvetica Neue',Arial,sans-serif;font-size:26px;letter-spacing:.22em;
  text-transform:uppercase;font-weight:700;color:#c62f20;margin-top:52px}
.grow{flex:1}
.h{font-weight:700;line-height:1.03;letter-spacing:-.01em}
.body{font-size:38px;line-height:1.38;color:#2a241d}
.foot{display:flex;align-items:center;justify-content:space-between;
  font-family:'Helvetica Neue',Arial,sans-serif;font-size:23px;color:#6f665a;letter-spacing:.02em}
.foot img{height:74px;width:auto;border-radius:12px}
.statrow{display:flex;align-items:baseline;justify-content:space-between;
  border-bottom:2px solid #ddd3c2;padding:20px 0;gap:24px}
.statrow .name{font-size:32px;font-weight:700;font-family:'Helvetica Neue',Arial,sans-serif;
  text-transform:uppercase;letter-spacing:.04em;color:#6f665a;white-space:nowrap}
.statrow .val{font-size:34px;font-weight:700;text-align:right}
.quote{font-size:60px;line-height:1.26;font-style:italic;color:#17130f}
.qattr{font-family:'Helvetica Neue',Arial,sans-serif;font-size:30px;font-weight:700;
  text-transform:uppercase;letter-spacing:.06em;color:#c62f20;margin-top:44px}
.ctachip{display:inline-block;margin-top:50px;background:#c62f20;color:#f6f1e7;
  font-family:'Helvetica Neue',Arial,sans-serif;font-weight:700;font-size:32px;
  padding:22px 34px;border-radius:16px}
.handle{margin-top:26px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:27px;font-weight:700;color:#17130f}

/* ---- photo slides ---- */
.pstage{position:absolute;inset:0;width:1080px;height:1350px;overflow:hidden;font-family:Georgia,serif}
.pimg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.pscrim-top{position:absolute;top:0;left:0;right:0;height:340px;
  background:linear-gradient(180deg,rgba(10,8,6,.72),rgba(10,8,6,0))}
.pscrim-bot{position:absolute;left:0;right:0;bottom:0;height:980px;
  background:linear-gradient(180deg,rgba(10,8,6,0) 0%,rgba(10,8,6,.5) 40%,rgba(10,8,6,.95) 100%)}
.pbrand{position:absolute;top:66px;left:72px;right:72px;display:flex;align-items:center;justify-content:space-between}
.pbl{display:flex;align-items:center;gap:20px}
.pseal{width:74px;height:74px;border-radius:12px;box-shadow:0 4px 16px rgba(0,0,0,.4)}
.pwm{font-weight:700;font-size:34px;color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.7)}
.pwm span{color:#f0d9a8}
.ptag{font-family:'Helvetica Neue',Arial,sans-serif;font-size:20px;font-weight:700;
  letter-spacing:.2em;text-transform:uppercase;color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.8)}
.pbot{position:absolute;left:72px;right:72px;bottom:92px}
.pchip{display:inline-block;font-family:'Helvetica Neue',Arial,sans-serif;font-size:22px;font-weight:700;
  letter-spacing:.14em;text-transform:uppercase;color:#fff;background:#c62f20;padding:9px 17px;border-radius:5px;margin-bottom:26px}
.phead{font-weight:700;line-height:1.05;letter-spacing:-.01em;color:#f4c66a;text-shadow:0 3px 18px rgba(0,0,0,.78)}
.psub{margin-top:22px;font-size:33px;line-height:1.34;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.9)}
.pcredit{margin-top:22px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:19px;color:#e8e0d2;opacity:.75}
`;

const TAG='Young Diasporas';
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
const CRED='Photo: Courtesy the Abraham family';

const slides=[
// 1 — PHOTO cover (park/acoustic)
photo(park,`
<div class="pchip">Young Diasporas · Profile</div>
<div class="phead" style="font-size:60px">The 9-year-old chasing<br>a world guitar record.</div>
<div class="psub">Adrian Abraham, from Greater Manchester, is weeks from sitting the Trinity Grade 8 electric guitar exam — and a shot at being the youngest ever to pass.</div>
`,CRED),

// 2 — PHOTO the record (standing)
photo(record,`
<div class="phead" style="font-size:56px">A pass at nine could<br>rewrite the record.</div>
<div class="psub">Grade 8 is the top of the ladder — most players reach it, if ever, as adults. The current record for the youngest to pass on electric guitar is <b>11 years, 7 months</b>. Adrian means to do it at nine.</div>
`,CRED),

// 3 — TYPE the Guinness bid
shell(`
<div class="eyebrow">The Bid</div>
<div class="h" style="font-size:66px;margin-top:24px">A world record,<br>in the making.</div>
<div class="body" style="margin-top:34px">The family has applied to <b>Guinness World Records</b> to create a category for the attempt. The documents go in only once he has passed. He sits the exam in <b>October</b> — before he turns ten in November.</div>
<div class="grow"></div>
${foot('Diaspora Dreams')}
`),

// 4 — PHOTO how it began (smile)
photo(cover,`
<div class="phead" style="font-size:56px">It began with his<br>father's guitar.</div>
<div class="psub">Adrian used to sit and sing while his dad, Joseph, played. One day Joseph handed him the guitar: <b>&ldquo;He held the chord correctly and asked, Is this correct, Dad? Instantly I knew he has a gift.&rdquo;</b> His first acoustic came only months ago.</div>
`,CRED),

// 5 — PHOTO the grind (sofa)
photo(sofa,`
<div class="phead" style="font-size:58px">An hour a day,<br>around school.</div>
<div class="psub">The hardest part of Grade 8 isn't the speed, he says — <b>&ldquo;it's the extreme technical precision, the complex music theory and the advanced riffs that usually take adults many years to get hold of.&rdquo;</b></div>
`,CRED),

// 6 — TYPE his heroes
shell(`
<div class="eyebrow">His Heroes</div>
<div class="h" style="font-size:64px;margin-top:24px">Iron Maiden.<br>Slash. Pure metal.</div>
<div class="body" style="margin-top:32px">He's inspired by Iron Maiden's twin guitarists, <b>Dave Murray and Adrian Smith</b> — and Slash: &ldquo;no solo on earth will ever be complete without him.&rdquo; The first songs he learned were &ldquo;Wasted Years&rdquo; and &ldquo;The Trooper.&rdquo; He's already mastered &ldquo;Sweet Child o' Mine.&rdquo;</div>
<div class="grow"></div>
${foot('Diaspora Dreams')}
`),

// 7 — PHOTO metal meets Rahman (gear)
photo(gear,`
<div class="phead" style="font-size:54px">Then the metal met<br>A.R. Rahman.</div>
<div class="psub">His dad challenged him to try Bollywood. Now he plays a metal version of &ldquo;Saiyaara&rdquo; and a tribute to A.R. Rahman's <i>Rockstar</i> — &ldquo;now I keep looking for the metal in every song.&rdquo; Marshall and Solar Guitars have both sent gear.</div>
`,CRED),

// 8 — TYPE quote + CTA
shell(`
<div class="eyebrow">In His Words</div>
<div class="grow" style="display:flex;flex-direction:column;justify-content:center">
  <div class="quote">&ldquo;When the amplifier turns on and I'm holding my guitar, the nerves disappear.&rdquo;</div>
  <div class="qattr">— Adrian Abraham, 9</div>
  <div><span class="ctachip">Read the full interview → link in bio</span></div>
  <div class="handle">Diaspora Dreams &nbsp;·&nbsp; @diaspora_dreams_</div>
</div>
${foot('diasporadreams.com')}
`),
];

slides.forEach((html,i)=>{
  const n=i+1;
  fs.writeFileSync(`/tmp/dd-adrian-slide${n}.html`,html);
  execSync(`"${CHROME}" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=1080,1350 --screenshot="${OUT}/slide${n}.png" "file:///tmp/dd-adrian-slide${n}.html"`,{stdio:'ignore'});
  console.log(`✓ slide${n}.png`);
});

const caption=`He's nine. He's weeks from a Grade 8 electric guitar exam most adults never pass — and a shot at a world record. 🎸

Adrian Abraham, from Greater Manchester, plans to sit the Trinity Grade 8 Rock & Pop electric guitar exam in October, before he turns ten. A pass at nine would make him among the youngest ever (the record to beat: 11 years, 7 months), and his family has applied to Guinness to recognise it.

Raised on Iron Maiden and Slash, he's also a British-Indian kid who turns A.R. Rahman and Bollywood into metal — "now I keep looking for the metal in every song." Marshall and Solar Guitars have both sent gear.

In his words: "When the amplifier turns on and I'm holding my guitar, the nerves disappear."

📸 Photos courtesy the Abraham family
Full interview — link in bio (diasporadreams.com)

Follow @diaspora_dreams_ for sourced stories on the diaspora.

.
.
#AdrianAbraham #GuitarProdigy #ElectricGuitar #HeavyMetal #IronMaiden #BritishIndian #IndianDiaspora #NRI #Manchester #Guitarist #KidsWhoRock #ARRahman #Grade8 #DiasporaDreams`;
fs.writeFileSync(`${OUT}/caption.txt`,caption);
console.log("✓ caption.txt");
console.log("\nOutput:",OUT);
