/**
 * build-remittance-carousel.mjs — branded Instagram CAROUSEL builder (static PNGs).
 *
 * Renders N slides of self-contained HTML to 1080x1350 PNGs via headless Chrome,
 * plus a caption.txt, into ~/Downloads/dd-remittance-carousel/. No ffmpeg, no video.
 * Copy this per story: edit the \`slides\` array + caption; keep the brand CSS + render loop.
 * Brand tokens: paper #f6f1e7, ink #17130f, accent #b03a2e, Georgia display. Seal from
 * public/brand/logo-seal.png (base64-inlined). Every number must come from a sourced article.
 *   node scripts/build-remittance-carousel.mjs
 */
import fs from "node:fs";
import { execSync } from "node:child_process";
import os from "node:os";

const CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const OUT=`${os.homedir()}/Downloads/dd-remittance-carousel`;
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
  border-bottom:2px solid #ddd3c2;padding:30px 0}
.statrow .name{font-size:48px;font-weight:700}
.statrow .val{font-size:60px;font-weight:700}
.up{color:#b03a2e}.down{color:#6f665a}
.wm{font-family:Georgia,serif;font-weight:700;font-size:30px;letter-spacing:.02em}
.cta{background:#b03a2e;color:#f6f1e7;font-family:'Helvetica Neue',Arial,sans-serif;
  font-weight:700;font-size:38px;letter-spacing:.01em;padding:34px 44px;border-radius:18px;
  text-align:center;margin-top:20px}
`;

const shell=(inner)=>`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head>
<body><div class="frame">
<div class="top"><span>Diaspora <span class="accentdot">Dreams</span></span><span>The Money Map</span></div>
<div class="rule"></div>
${inner}
</div></body></html>`;

const foot=(right)=>`<div class="foot"><img src="${seal}" alt=""/><span>${right}</span></div>`;

const slides=[
// 1 — hook
shell(`
<div class="eyebrow">Business · Remittances</div>
<div class="grow" style="display:flex;flex-direction:column;justify-content:center">
  <div class="big" style="font-size:340px;color:#b03a2e">51.2%</div>
  <div class="h" style="font-size:56px;margin-top:26px;max-width:900px">
    of the money India receives from abroad now comes from the <span style="color:#b03a2e">West</span> — overtaking the Gulf for the first time.</div>
</div>
${foot('Swipe →')}
`),
// 2 — crossover
shell(`
<div class="eyebrow">The Crossover</div>
<div class="h" style="font-size:88px;margin-top:34px">The lines<br>just crossed.</div>
<div style="margin-top:54px">
  <div class="statrow"><span class="name">United States</span><span class="val up">27.7% ↑</span></div>
  <div class="statrow"><span class="name">United Kingdom</span><span class="val up">10.8% ↑</span></div>
  <div class="statrow"><span class="name">The Gulf (GCC)</span><span class="val down">37.9% ↓</span></div>
</div>
<div class="body" style="font-size:40px;margin-top:44px">Advanced economies — the US, UK, Canada, Australia and Singapore — now send <b>51.2%</b> of India's remittances.</div>
<div class="grow"></div>
${foot('Source: RBI 6th Remittances Survey')}
`),
// 3 — why
shell(`
<div class="eyebrow">Why It Changed</div>
<div class="grow" style="display:flex;flex-direction:column;justify-content:center">
  <div class="h" style="font-size:96px">Fewer people.<br><span style="color:#b03a2e">Bigger cheques.</span></div>
  <div class="body" style="margin-top:48px;max-width:900px">The diaspora changed shape — from wage labourers in the Gulf to professionals in the West. Around <b>78%</b> of Indians in the US work in tech, finance and healthcare, and remit far more per person.</div>
</div>
${foot('diasporadreams.com')}
`),
// 4 — twist
shell(`
<div class="eyebrow">The Twist</div>
<div class="grow" style="display:flex;flex-direction:column;justify-content:center">
  <div class="h" style="font-size:92px">But the Gulf<br>isn't finished.</div>
  <div class="body" style="margin-top:48px;max-width:920px">Its remittances still jumped about <b>70%</b> in April 2026. And a new US tax on money sent abroad now threatens the West's fresh lead.</div>
</div>
${foot('diasporadreams.com')}
`),
// 5 — CTA
shell(`
<div class="grow" style="display:flex;flex-direction:column;justify-content:center">
  <div class="h" style="font-size:74px">India took in a record<br><span style="color:#b03a2e">$135&nbsp;billion+</span> this year —</div>
  <div class="body" style="margin-top:34px;max-width:900px">and the balance of who sends it home just tipped West.</div>
  <div class="cta">Read the full story → link in bio</div>
</div>
<div class="foot"><img src="${seal}" alt=""/><span class="wm">Diaspora Dreams &nbsp;·&nbsp; @diaspora_dreams_</span></div>
`),
];

slides.forEach((html,i)=>{
  const n=i+1;
  fs.writeFileSync(`/tmp/dd-slide${n}.html`,html);
  execSync(`"${CHROME}" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=1080,1350 --screenshot="${OUT}/slide${n}.png" "file:///tmp/dd-slide${n}.html"`,{stdio:'ignore'});
  console.log(`✓ slide${n}.png`);
});

// caption
const caption=`For the first time, the West now sends more money home to India than the Gulf. 🇺🇸🇬🇧🇨🇦🇦🇺 > 🇦🇪🇸🇦

The RBI's latest remittances survey shows advanced economies now make up 51.2% of India's remittances — the US alone at 27.7% — overtaking the Gulf for the first time. Not because more Indians live there, but because the diaspora changed shape: from wage labourers in the desert to high-earning professionals in the West.

The full story — the US tax now threatening the shift, and why this may be a peak — is on the site (link in bio).

Source: RBI 6th Remittances Survey

.
.
#IndianDiaspora #NRI #Remittances #DesiAbroad #IndiansAbroad #GulfNRI #IndianAmericans #India #NRIlife #Fintech #OCI #NRIlifestyle`;
fs.writeFileSync(`${OUT}/caption.txt`,caption);
console.log("✓ caption.txt");
console.log("\nOutput:",OUT);
