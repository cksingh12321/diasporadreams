/**
 * build-africa-renuka-carousel.mjs — branded Instagram CAROUSEL (static PNGs)
 * for the EDITORIAL feature "In the AI age, an Indian Africa specialist bets on
 * human expertise" (Renuka Natu / Africa with Renuka). NOT sponsored — no paid
 * label. PHOTO-FIRST + DIGEST DEPTH: 8 slides that stand alone for a non-reader.
 * Slide 1 = elephant cover; slide 8 = Maasai CTA; interiors are dense, attributed.
 * Every fact from the client's supplied profiles + the published feature; the
 * quote is verbatim. Renders 1080x1350 PNGs via headless Chrome into
 * ~/Downloads/dd-africa-renuka-carousel/.
 *   node scripts/build-africa-renuka-carousel.mjs
 */
import fs from "node:fs";
import { execSync } from "node:child_process";
import os from "node:os";

const CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const ROOT='/Users/chandankumarsingh/diasporadream';
const OUT=`${os.homedir()}/Downloads/dd-africa-renuka-carousel`;
fs.mkdirSync(OUT,{recursive:true});
const b64=(p)=>"data:image/"+(p.endsWith('png')?'png':'jpeg')+";base64,"+fs.readFileSync(p).toString('base64');
const seal=b64(`${ROOT}/public/brand/logo-seal.png`);
const cover=b64(`${ROOT}/public/article-img/africa-renuka-social/cover.jpg`);
const cta=b64(`${ROOT}/public/article-img/africa-renuka-social/cta.jpg`);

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
.body{font-size:41px;line-height:1.36;color:#2a241d}
.foot{display:flex;align-items:center;justify-content:space-between;
  font-family:'Helvetica Neue',Arial,sans-serif;font-size:23px;color:#6f665a;letter-spacing:.02em}
.foot img{height:74px;width:auto;border-radius:12px}
.statrow{display:flex;align-items:baseline;justify-content:space-between;
  border-bottom:2px solid #ddd3c2;padding:20px 0;gap:24px}
.statrow .name{font-size:34px;font-weight:700;font-family:'Helvetica Neue',Arial,sans-serif;
  text-transform:uppercase;letter-spacing:.04em;color:#6f665a;white-space:nowrap}
.statrow .val{font-size:38px;font-weight:700;text-align:right}
.quote{font-size:56px;line-height:1.28;font-style:italic;color:#17130f}
.qattr{font-family:'Helvetica Neue',Arial,sans-serif;font-size:30px;font-weight:700;
  text-transform:uppercase;letter-spacing:.06em;color:#c62f20;margin-top:44px}

/* ---- photo slides ---- */
.pstage{position:absolute;inset:0;width:1080px;height:1350px;overflow:hidden;font-family:Georgia,serif}
.pimg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.pscrim-top{position:absolute;top:0;left:0;right:0;height:340px;
  background:linear-gradient(180deg,rgba(10,8,6,.72),rgba(10,8,6,0))}
.pscrim-bot{position:absolute;left:0;right:0;bottom:0;height:940px;
  background:linear-gradient(180deg,rgba(10,8,6,0) 0%,rgba(10,8,6,.5) 42%,rgba(10,8,6,.94) 100%)}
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
.psub{margin-top:22px;font-size:34px;line-height:1.32;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.9)}
.pcredit{margin-top:24px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:19px;color:#e8e0d2;opacity:.75}
.pcta{margin-top:24px;background:#c62f20;color:#f6f1e7;font-family:'Helvetica Neue',Arial,sans-serif;
  font-weight:700;font-size:32px;padding:22px 32px;border-radius:16px;text-align:center}
.phandle{margin-top:18px;font-size:26px;font-weight:700;color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.9)}
`;

const shell=(inner)=>`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head>
<body><div class="frame">
<div class="top"><span>Diaspora <span class="accentdot">Dreams</span></span><span>Travel</span></div>
<div class="rule"></div>
${inner}
</div></body></html>`;

const photo=(img,inner,credit)=>`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head>
<body><div class="pstage">
<img class="pimg" src="${img}" alt="">
<div class="pscrim-top"></div><div class="pscrim-bot"></div>
<div class="pbrand"><div class="pbl"><img class="pseal" src="${seal}"><span class="pwm">Diaspora <span>Dreams</span></span></div><span class="ptag">Travel</span></div>
<div class="pbot">${inner}<div class="pcredit">${credit}</div></div>
</div></body></html>`;

const foot=(right)=>`<div class="foot"><img src="${seal}" alt=""/><span>${right}</span></div>`;

const slides=[
// 1 — PHOTO cover (elephant)
photo(cover,`
<div class="pchip">Travel · Profile</div>
<div class="phead" style="font-size:62px">In an age of AI travel,<br>human expertise is<br>the real luxury.</div>
<div class="psub">Renuka Natu — Africa specialist, three decades in travel — on why some journeys merit the time, and some don't.</div>
`,`Photo: Africa with Renuka`),

// 2 — the specialist (bio, dense)
shell(`
<div class="eyebrow">The Specialist</div>
<div class="h" style="font-size:58px;margin-top:24px">From a hill village in Maharashtra to twelve Africas.</div>
<div style="margin-top:26px">
  <div class="statrow"><span class="name">Born</span><span class="val">Wai, below Panchgani</span></div>
  <div class="statrow"><span class="name">Studied</span><span class="val">Geography · Univ. of Mumbai</span></div>
  <div class="statrow"><span class="name">Career</span><span class="val">30+ yrs · Kuoni · Switz. Tourism</span></div>
  <div class="statrow"><span class="name">Summited</span><span class="val">Kilimanjaro, 2017</span></div>
</div>
<div class="body" style="font-size:34px;margin-top:30px">She spent three decades in travel before, the company says, helping build India as a source market for African safaris. In 2022 she went solo, founding <b>Africa with Renuka</b>.</div>
<div class="grow"></div>
${foot('Source: Africa with Renuka · Diaspora Dreams')}
`),

// 3 — the scale (big number)
shell(`
<div class="eyebrow">The Scale</div>
<div class="grow" style="display:flex;flex-direction:column;justify-content:center">
  <div class="h" style="font-size:96px">400+ travellers.<br><span style="color:#c62f20">12 countries.</span></div>
  <div class="body" style="margin-top:40px;max-width:940px">Since 2022, Africa with Renuka says it has curated tailor-made journeys for more than <b>400 travellers</b> across a dozen African nations.</div>
</div>
${foot('diasporadreams.com')}
`),

// 4 — the map (countries)
shell(`
<div class="eyebrow">The Map</div>
<div class="grow" style="display:flex;flex-direction:column;justify-content:center">
  <div class="h" style="font-size:80px">Twelve Africas.</div>
  <div class="body" style="margin-top:40px;font-size:46px;line-height:1.5;max-width:940px">Kenya · Tanzania · Uganda · Rwanda · Botswana · Zimbabwe · Zambia · Namibia · Madagascar · Morocco · Ethiopia · South Africa</div>
</div>
${foot('Source: Africa with Renuka')}
`),

// 5 — the method (differentiator)
shell(`
<div class="eyebrow">The Method</div>
<div class="grow" style="display:flex;flex-direction:column;justify-content:center">
  <div class="h" style="font-size:74px">She tests the<br>hard stuff herself.</div>
  <div class="body" style="margin-top:38px;max-width:940px">Its differentiator, the company says, is first-hand testing: Natu explores destinations off-peak and in demanding conditions, and personally tries what she recommends <b>&ldquo;regardless of the level of difficulty or severity&rdquo;</b> — so a recommendation rests on lived experience, not a catalogue.</div>
</div>
${foot('diasporadreams.com')}
`),

// 6 — the journeys (range)
shell(`
<div class="eyebrow">The Journeys</div>
<div class="grow" style="display:flex;flex-direction:column;justify-content:center">
  <div class="h" style="font-size:76px">More than<br>a game drive.</div>
  <div class="body" style="margin-top:38px;max-width:940px">Game drives and walking safaris, primate tracking, birding and wildlife photography, cultural encounters with local communities, conservation, diving, scenic flights, luxury train journeys, stargazing — paced around the traveller, the company says.</div>
</div>
${foot('diasporadreams.com')}
`),

// 7 — the quote (verbatim)
shell(`
<div class="eyebrow">In Her Words</div>
<div class="grow" style="display:flex;flex-direction:column;justify-content:center">
  <div class="quote">&ldquo;Technology can tell us where to go, but human experience tells us why, when and whether we should go&hellip; In a world where every destination is merely a click away, true luxury lies in knowing which ones truly merit the journey.&rdquo;</div>
  <div class="qattr">— Renuka Natu, founder, Africa with Renuka</div>
</div>
${foot('diasporadreams.com')}
`),

// 8 — PHOTO CTA (Maasai)
photo(cta,`
<div class="phead" style="font-size:70px">Some journeys are<br>worth the time.</div>
<div class="psub">The full feature — Renuka Natu, and the case for human expertise over AI — is on the site.</div>
<div class="pcta">Read the full story → link in bio</div>
<div class="phandle">Diaspora Dreams &nbsp;·&nbsp; @diaspora_dreams_</div>
`,`Photo: Africa with Renuka`),
];

slides.forEach((html,i)=>{
  const n=i+1;
  fs.writeFileSync(`/tmp/dd-awr-slide${n}.html`,html);
  execSync(`"${CHROME}" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=1080,1350 --screenshot="${OUT}/slide${n}.png" "file:///tmp/dd-awr-slide${n}.html"`,{stdio:'ignore'});
  console.log(`✓ slide${n}.png`);
});

const caption=`In an age of AI itineraries, one travel specialist is betting on the opposite: human expertise. 🐘

Renuka Natu — born in Wai, in the hills below Panchgani — spent 30 years in travel (Kuoni India, the Switzerland Tourism Board) before founding Africa with Renuka in 2022. Since then, the company says, she has curated tailor-made journeys for 400+ travellers across 12 African countries — and she tests the experiences herself, off-peak and in tough conditions, before recommending them.

Her line: "Technology can tell us where to go, but human experience tells us why, when and whether we should go… true luxury lies in knowing which ones truly merit the journey."

Full feature — link in bio (diasporadreams.com).

Follow @diaspora_dreams_ for sourced stories on the diaspora.

.
.
#IndianDiaspora #AfricaTravel #LuxurySafari #Safari #TravelExpert #RenukaNatu #Kilimanjaro #Maharashtra #NRI #DesiAbroad #AITravel #DiasporaDreams`;
fs.writeFileSync(`${OUT}/caption.txt`,caption);
console.log("✓ caption.txt");
console.log("\nOutput:",OUT);
