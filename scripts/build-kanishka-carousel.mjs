/**
 * build-kanishka-carousel.mjs — branded Instagram CAROUSEL (static PNGs) for the
 * Kanishka Narayan cover. Renders 5 slides of self-contained HTML to 1080x1350
 * PNGs via headless Chrome + a caption.txt, into ~/Downloads/dd-kanishka-carousel/.
 * Copied from build-remittance-carousel.mjs — same brand CSS + render loop.
 * Every fact traces to the published cover article. No ffmpeg, no video.
 *   node scripts/build-kanishka-carousel.mjs
 */
import fs from "node:fs";
import { execSync } from "node:child_process";
import os from "node:os";

const CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const OUT=`${os.homedir()}/Downloads/dd-kanishka-carousel`;
fs.mkdirSync(OUT,{recursive:true});
const seal="data:image/png;base64,"+fs.readFileSync('/Users/chandankumarsingh/diasporadream/public/brand/logo-seal.png').toString('base64');

const css=`
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1350px;overflow:hidden}
body{background:#f6f1e7;color:#17130f;font-family:Georgia,'Times New Roman',serif;
  -webkit-font-smoothing:antialiased;position:relative}
.frame{position:absolute;inset:0;padding:92px 88px;display:flex;flex-direction:column}
.top{display:flex;align-items:center;justify-content:space-between;
  font-family:'Helvetica Neue',Arial,sans-serif;font-size:22px;letter-spacing:.28em;
  text-transform:uppercase;font-weight:700;color:#17130f}
.top .accentdot{color:#b03a2e}
.rule{height:3px;background:#17130f;margin:22px 0 0}
.eyebrow{font-family:'Helvetica Neue',Arial,sans-serif;font-size:26px;letter-spacing:.22em;
  text-transform:uppercase;font-weight:700;color:#b03a2e;margin-top:64px}
.grow{flex:1}
.big{font-weight:700;line-height:.9;letter-spacing:-.02em}
.h{font-weight:700;line-height:1.02;letter-spacing:-.01em}
.body{font-size:46px;line-height:1.34;color:#2a241d}
.muted{color:#6f665a}
.foot{display:flex;align-items:center;justify-content:space-between;
  font-family:'Helvetica Neue',Arial,sans-serif;font-size:24px;color:#6f665a;letter-spacing:.02em}
.foot img{height:78px;width:auto;border-radius:12px}
.src{font-family:'Helvetica Neue',Arial,sans-serif;font-size:24px;color:#8a8073;letter-spacing:.02em}
.statrow{display:flex;align-items:baseline;justify-content:space-between;
  border-bottom:2px solid #ddd3c2;padding:28px 0}
.statrow .name{font-size:44px;font-weight:700;font-family:'Helvetica Neue',Arial,sans-serif;
  text-transform:uppercase;letter-spacing:.04em;color:#6f665a}
.statrow .val{font-size:52px;font-weight:700}
.wm{font-family:Georgia,serif;font-weight:700;font-size:30px;letter-spacing:.02em}
.cta{background:#b03a2e;color:#f6f1e7;font-family:'Helvetica Neue',Arial,sans-serif;
  font-weight:700;font-size:38px;letter-spacing:.01em;padding:34px 44px;border-radius:18px;
  text-align:center;margin-top:36px}
`;

const shell=(inner)=>`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head>
<body><div class="frame">
<div class="top"><span>Diaspora <span class="accentdot">Dreams</span></span><span>The Cover Story</span></div>
<div class="rule"></div>
${inner}
</div></body></html>`;

const foot=(right)=>`<div class="foot"><img src="${seal}" alt=""/><span>${right}</span></div>`;

const slides=[
// 1 — hook
shell(`
<div class="eyebrow">Politics</div>
<div class="grow" style="display:flex;flex-direction:column;justify-content:center">
  <div class="big" style="font-size:300px;color:#b03a2e">1st</div>
  <div class="h" style="font-size:58px;margin-top:20px;max-width:920px">
    Britain's first-ever <span style="color:#b03a2e">Minister for Artificial Intelligence</span> was born in Muzaffarpur, Bihar.</div>
</div>
${foot('Swipe →')}
`),
// 2 — the journey
shell(`
<div class="eyebrow">The Journey</div>
<div class="h" style="font-size:84px;margin-top:30px">Muzaffarpur<br>to the Cabinet.</div>
<div style="margin-top:44px">
  <div class="statrow"><span class="name">Born</span><span class="val">Muzaffarpur, 1989</span></div>
  <div class="statrow"><span class="name">To Cardiff</span><span class="val">at age 12</span></div>
  <div class="statrow"><span class="name">Educated</span><span class="val">Eton · Oxford · Stanford</span></div>
  <div class="statrow"><span class="name">Elected MP</span><span class="val">2024</span></div>
</div>
<div class="body" style="font-size:38px;margin-top:40px">Wales' first ethnic-minority MP — in Parliament in 2024, in the Cabinet two years later.</div>
<div class="grow"></div>
${foot('Source: gov.uk · Diaspora Dreams')}
`),
// 3 — why it matters
shell(`
<div class="eyebrow">Why It Matters</div>
<div class="grow" style="display:flex;flex-direction:column;justify-content:center">
  <div class="h" style="font-size:96px">A Cabinet seat<br><span style="color:#b03a2e">for the machines.</span></div>
  <div class="body" style="margin-top:48px;max-width:940px">On 20 July 2026, new Prime Minister Andy Burnham created a dedicated Minister for AI and handed Narayan the job — the first time Britain has held the brief at Cabinet level.</div>
</div>
${foot('diasporadreams.com')}
`),
// 4 — the bigger picture
shell(`
<div class="eyebrow">The Bigger Picture</div>
<div class="grow" style="display:flex;flex-direction:column;justify-content:center">
  <div class="h" style="font-size:80px">PMs. Peers.<br>Now a minister<br>for the machines.</div>
  <div class="body" style="margin-top:44px;max-width:940px">The Indian diaspora has produced prime ministers and chief executives. Narayan — who arrived from Bihar as a child — is the first to shape how a country governs AI.</div>
</div>
${foot('diasporadreams.com')}
`),
// 5 — CTA
shell(`
<div class="grow" style="display:flex;flex-direction:column;justify-content:center">
  <div class="h" style="font-size:78px">From Muzaffarpur<br>to the <span style="color:#b03a2e">UK Cabinet.</span></div>
  <div class="body" style="margin-top:34px;max-width:900px">The full profile of Britain's first AI minister is on the site.</div>
  <div class="cta">Read the full story → link in bio</div>
</div>
<div class="foot"><img src="${seal}" alt=""/><span class="wm">Diaspora Dreams &nbsp;·&nbsp; @diaspora_dreams_</span></div>
`),
];

slides.forEach((html,i)=>{
  const n=i+1;
  fs.writeFileSync(`/tmp/dd-kan-slide${n}.html`,html);
  execSync(`"${CHROME}" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=1080,1350 --screenshot="${OUT}/slide${n}.png" "file:///tmp/dd-kan-slide${n}.html"`,{stdio:'ignore'});
  console.log(`✓ slide${n}.png`);
});

const caption=`Born in Muzaffarpur. Sworn into the British Cabinet at 36 as the UK's first-ever Minister for AI. 🇮🇳 → 🇬🇧

Kanishka Narayan moved from Bihar to Cardiff at 12, went from a comprehensive school to Eton, Oxford and Stanford, and entered Parliament in 2024 as Wales' first ethnic-minority MP. On 20 July 2026, new Prime Minister Andy Burnham made him the first person to hold the AI brief at Cabinet level. His first official meeting? Google DeepMind's Demis Hassabis.

The diaspora has produced prime ministers and CEOs. This is its first minister for the machines.

Full profile — link in bio (diasporadreams.com).

Follow @diaspora_dreams_ for sourced stories on the diaspora.

.
.
#KanishkaNarayan #IndianDiaspora #BritishIndian #Bihar #UKPolitics #ArtificialIntelligence #AI #DesiAbroad #IndiansAbroad #Muzaffarpur #IndiaUK #NRI #DiasporaDreams`;
fs.writeFileSync(`${OUT}/caption.txt`,caption);
console.log("✓ caption.txt");
console.log("\nOutput:",OUT);
