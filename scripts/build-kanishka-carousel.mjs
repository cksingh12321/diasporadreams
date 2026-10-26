/**
 * build-kanishka-carousel.mjs — branded Instagram CAROUSEL (static PNGs) for the
 * Kanishka Narayan cover. PHOTO-FIRST + DIGEST DEPTH: 7 slides that stand alone
 * for a reader who never opens the article. Slide 1 = real portrait; slide 7 =
 * Palace of Westminster CTA; interiors are dense, sourced reporting.
 * Renders 1080x1350 PNGs via headless Chrome + caption.txt into
 * ~/Downloads/dd-kanishka-carousel/. Every fact traces to the published cover.
 * Photos: DSIT ministerial portrait (CC BY 4.0); Terry Ott / Wikimedia (CC BY 2.0).
 *   node scripts/build-kanishka-carousel.mjs
 */
import fs from "node:fs";
import { execSync } from "node:child_process";
import os from "node:os";

const CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const ROOT='/Users/chandankumarsingh/diasporadream';
const OUT=`${os.homedir()}/Downloads/dd-kanishka-carousel`;
fs.mkdirSync(OUT,{recursive:true});
const b64=(p)=>"data:image/"+(p.endsWith('png')?'png':'jpeg')+";base64,"+fs.readFileSync(p).toString('base64');
const seal=b64(`${ROOT}/public/brand/logo-seal.png`);
const portrait=b64(`${ROOT}/public/article-img/heroes/kanishka-narayan-ai-minister-v2.jpg`);
const westminster=b64(`${ROOT}/public/article-img/kanishka-reel/westminster.jpg`);

const css=`
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1350px;overflow:hidden}
body{background:#f6f1e7;color:#17130f;font-family:Georgia,'Times New Roman',serif;
  -webkit-font-smoothing:antialiased;position:relative}
.frame{position:absolute;inset:0;padding:84px 84px;display:flex;flex-direction:column}
.top{display:flex;align-items:center;justify-content:space-between;
  font-family:'Helvetica Neue',Arial,sans-serif;font-size:22px;letter-spacing:.28em;
  text-transform:uppercase;font-weight:700;color:#17130f}
.top .accentdot{color:#b03a2e}
.rule{height:3px;background:#17130f;margin:20px 0 0}
.eyebrow{font-family:'Helvetica Neue',Arial,sans-serif;font-size:26px;letter-spacing:.22em;
  text-transform:uppercase;font-weight:700;color:#b03a2e;margin-top:52px}
.grow{flex:1}
.h{font-weight:700;line-height:1.03;letter-spacing:-.01em}
.body{font-size:41px;line-height:1.36;color:#2a241d}
.foot{display:flex;align-items:center;justify-content:space-between;
  font-family:'Helvetica Neue',Arial,sans-serif;font-size:23px;color:#6f665a;letter-spacing:.02em}
.foot img{height:74px;width:auto;border-radius:12px}
.statrow{display:flex;align-items:baseline;justify-content:space-between;
  border-bottom:2px solid #ddd3c2;padding:22px 0}
.statrow .name{font-size:40px;font-weight:700;font-family:'Helvetica Neue',Arial,sans-serif;
  text-transform:uppercase;letter-spacing:.04em;color:#6f665a}
.statrow .val{font-size:46px;font-weight:700}
.wm{font-family:Georgia,serif;font-weight:700;font-size:29px;letter-spacing:.02em}

/* ---- photo cover slides ---- */
.pstage{position:absolute;inset:0;width:1080px;height:1350px;overflow:hidden;font-family:Georgia,serif}
.pimg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.pscrim-top{position:absolute;top:0;left:0;right:0;height:320px;
  background:linear-gradient(180deg,rgba(10,8,6,.78),rgba(10,8,6,0))}
.pscrim-bot{position:absolute;left:0;right:0;bottom:0;height:900px;
  background:linear-gradient(180deg,rgba(10,8,6,0) 0%,rgba(10,8,6,.5) 40%,rgba(10,8,6,.93) 100%)}
.pbrand{position:absolute;top:66px;left:72px;right:72px;display:flex;align-items:center;justify-content:space-between}
.pbl{display:flex;align-items:center;gap:20px}
.pseal{width:74px;height:74px;border-radius:12px;box-shadow:0 4px 16px rgba(0,0,0,.4)}
.pwm{font-weight:700;font-size:34px;color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.7)}
.pwm span{color:#f0d9a8}
.ptag{font-family:'Helvetica Neue',Arial,sans-serif;font-size:20px;font-weight:700;
  letter-spacing:.2em;text-transform:uppercase;color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.8)}
.pbot{position:absolute;left:72px;right:72px;bottom:92px}
.pchip{display:inline-block;font-family:'Helvetica Neue',Arial,sans-serif;font-size:22px;font-weight:700;
  letter-spacing:.14em;text-transform:uppercase;color:#fff;background:#b03a2e;padding:9px 17px;border-radius:5px;margin-bottom:26px}
.phead{font-weight:700;line-height:1.05;letter-spacing:-.01em;color:#f4c66a;text-shadow:0 3px 18px rgba(0,0,0,.75)}
.psub{margin-top:22px;font-size:35px;line-height:1.3;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.9)}
.pcredit{margin-top:26px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:19px;color:#e8e0d2;opacity:.75}
.pcta{margin-top:26px;background:#b03a2e;color:#f6f1e7;font-family:'Helvetica Neue',Arial,sans-serif;
  font-weight:700;font-size:33px;padding:24px 34px;border-radius:16px;text-align:center}
.phandle{margin-top:20px;font-size:27px;font-weight:700;color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.9)}
`;

const shell=(inner)=>`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head>
<body><div class="frame">
<div class="top"><span>Diaspora <span class="accentdot">Dreams</span></span><span>The Cover Story</span></div>
<div class="rule"></div>
${inner}
</div></body></html>`;

const photo=(img,inner,credit)=>`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head>
<body><div class="pstage">
<img class="pimg" src="${img}" alt="">
<div class="pscrim-top"></div><div class="pscrim-bot"></div>
<div class="pbrand"><div class="pbl"><img class="pseal" src="${seal}"><span class="pwm">Diaspora <span>Dreams</span></span></div><span class="ptag">The Cover Story</span></div>
<div class="pbot">${inner}<div class="pcredit">${credit}</div></div>
</div></body></html>`;

const foot=(right)=>`<div class="foot"><img src="${seal}" alt=""/><span>${right}</span></div>`;

const slides=[
// 1 — PHOTO cover (portrait)
photo(portrait,`
<div class="pchip">Politics · The Cover Story</div>
<div class="phead" style="font-size:68px">Britain's first Minister<br>for AI was born<br>in Muzaffarpur, Bihar.</div>
<div class="psub">Kanishka Narayan — sworn into the UK Cabinet, 20 July 2026, at 36.</div>
`,`Photo: Dept. for Science, Innovation &amp; Technology · CC BY 4.0`),

// 2 — the journey (dense)
shell(`
<div class="eyebrow">The Journey</div>
<div class="h" style="font-size:66px;margin-top:26px">Muzaffarpur to the Cabinet.</div>
<div style="margin-top:30px">
  <div class="statrow"><span class="name">Born</span><span class="val">Muzaffarpur, 1989</span></div>
  <div class="statrow"><span class="name">To Cardiff</span><span class="val">at age 12</span></div>
  <div class="statrow"><span class="name">Educated</span><span class="val">Eton · Oxford · Stanford</span></div>
  <div class="statrow"><span class="name">Elected MP</span><span class="val">2024</span></div>
</div>
<div class="body" style="font-size:36px;margin-top:34px">He went from a Cardiff comprehensive to a scholarship at Eton, then PPE at Balliol College, Oxford, and an MBA at Stanford. In 2024 he won Vale of Glamorgan for Labour — <b>Wales' first ethnic-minority MP</b>.</div>
<div class="grow"></div>
${foot('Source: gov.uk · Diaspora Dreams')}
`),

// 3 — what the job is (dense)
shell(`
<div class="eyebrow">The Job</div>
<div class="grow" style="display:flex;flex-direction:column;justify-content:center">
  <div class="h" style="font-size:82px">A Cabinet seat<br><span style="color:#b03a2e">for the machines.</span></div>
  <div class="body" style="margin-top:40px;max-width:940px">The role — invented for him — covers national AI policy, research and investment, and the harder questions of safety, security and ethics. Narayan has pushed for regional innovation hubs beyond London and a <b>&ldquo;sovereign&rdquo; British AI model</b>: owning critical parts of the stack, not renting it all from US firms.</div>
</div>
${foot('diasporadreams.com')}
`),

// 4 — the political moment (dense)
shell(`
<div class="eyebrow">The Moment</div>
<div class="grow" style="display:flex;flex-direction:column;justify-content:center">
  <div class="h" style="font-size:82px">A new PM,<br>a new brief.</div>
  <div class="body" style="margin-top:40px;max-width:940px">Narayan reached the Cabinet the day the government changed hands. <b>Andy Burnham</b> — until weeks earlier the mayor of Greater Manchester — became Britain's seventh prime minister in a decade after Keir Starmer resigned in June, and made the AI job Cabinet-level for the first time.</div>
</div>
${foot('diasporadreams.com')}
`),

// 5 — first move + tension (dense)
shell(`
<div class="eyebrow">First Move</div>
<div class="grow" style="display:flex;flex-direction:column;justify-content:center">
  <div class="h" style="font-size:80px">His first meeting?<br><span style="color:#b03a2e">DeepMind.</span></div>
  <div class="body" style="margin-top:40px;max-width:940px">Narayan's first official meeting was with <b>Demis Hassabis</b>, the Nobel laureate who runs Google DeepMind, who called the appointment &ldquo;great news for the UK AI ecosystem.&rdquo; The warmth may not last: a minister responsible for AI safety and a company racing to build ever-more-powerful systems won't always want the same things.</div>
</div>
${foot('diasporadreams.com')}
`),

// 6 — why it matters (dense)
shell(`
<div class="eyebrow">Why It Matters</div>
<div class="grow" style="display:flex;flex-direction:column;justify-content:center">
  <div class="h" style="font-size:72px">PMs, peers — now a minister for the machines.</div>
  <div class="body" style="margin-top:38px;max-width:940px">It was only in 2022 that Rishi Sunak became the first British Indian PM. Narayan's rise shows the diaspora's place in British public life is now a widening bench, not a single name — and, unusually, he is <b>first-generation</b>: he arrived from Bihar as a child, rather than being born into the diaspora in Britain.</div>
</div>
${foot('diasporadreams.com')}
`),

// 7 — PHOTO CTA (Westminster)
photo(westminster,`
<div class="phead" style="font-size:72px">From Muzaffarpur<br>to the UK Cabinet.</div>
<div class="psub">The full profile of Britain's first AI minister — the whole arc, sourced — is on the site.</div>
<div class="pcta">Read the full story → link in bio</div>
<div class="phandle">Diaspora Dreams &nbsp;·&nbsp; @diaspora_dreams_</div>
`,`Photo: Terry Ott / Wikimedia Commons · CC BY 2.0`),
];

slides.forEach((html,i)=>{
  const n=i+1;
  fs.writeFileSync(`/tmp/dd-kan-slide${n}.html`,html);
  execSync(`"${CHROME}" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=1080,1350 --screenshot="${OUT}/slide${n}.png" "file:///tmp/dd-kan-slide${n}.html"`,{stdio:'ignore'});
  console.log(`✓ slide${n}.png`);
});

const caption=`Born in Muzaffarpur. Sworn into the British Cabinet at 36 as the UK's first-ever Minister for AI. 🇮🇳 → 🇬🇧

Kanishka Narayan moved from Bihar to Cardiff at 12, went from a comprehensive school to Eton, Oxford and Stanford, and entered Parliament in 2024 as Wales' first ethnic-minority MP. On 20 July 2026, new Prime Minister Andy Burnham made him the first person to hold the AI brief at Cabinet level — a job spanning national AI policy, investment, and the safety and ethics of the technology.

His first official meeting? Google DeepMind's Demis Hassabis, who called it "great news for the UK AI ecosystem." It was only in 2022 that Rishi Sunak became the first British Indian PM; Narayan's rise shows a widening diaspora bench — and he's first-generation, arriving from Bihar as a child.

Full profile — link in bio (diasporadreams.com).

Follow @diaspora_dreams_ for sourced stories on the diaspora.

.
.
#KanishkaNarayan #IndianDiaspora #BritishIndian #Bihar #UKPolitics #ArtificialIntelligence #AI #DesiAbroad #IndiansAbroad #Muzaffarpur #IndiaUK #NRI #DiasporaDreams`;
fs.writeFileSync(`${OUT}/caption.txt`,caption);
console.log("✓ caption.txt");
console.log("\nOutput:",OUT);
