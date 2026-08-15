/**
 * build-india-image-carousel.mjs — branded Instagram CAROUSEL (static PNGs) for
 * the Independence Day 2026 cover "How the world has always seen India".
 * PHOTO-FIRST + DIGEST DEPTH: 9 slides that stand alone for a non-reader.
 * Slide 1 = Modi/Red Fort photo; slide 9 = Red Fort CTA; interiors are dense,
 * sourced reporting from the published cover. 1080x1350 PNGs via headless
 * Chrome + caption.txt into ~/Downloads/dd-india-image-carousel/.
 *   node scripts/build-india-image-carousel.mjs
 */
import fs from "node:fs";
import { execSync } from "node:child_process";
import os from "node:os";

const CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const ROOT='/Users/chandankumarsingh/diasporadream';
const OUT=`${os.homedir()}/Downloads/dd-india-image-carousel`;
fs.mkdirSync(OUT,{recursive:true});
const b64=(p)=>"data:image/"+(p.endsWith('png')?'png':'jpeg')+";base64,"+fs.readFileSync(p).toString('base64');
const seal=b64(`${ROOT}/public/brand/logo-seal.png`);
const modi=b64(`${ROOT}/public/article-img/heroes/india-image-world-independence-day-2026.jpg`);
const redfort=b64(`${ROOT}/public/article-img/india-image-reel/redfort.jpg`);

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
.h{font-weight:700;line-height:1.05;letter-spacing:-.01em}
.body{font-size:41px;line-height:1.36;color:#2a241d}
.foot{display:flex;align-items:center;justify-content:space-between;
  font-family:'Helvetica Neue',Arial,sans-serif;font-size:23px;color:#6f665a;letter-spacing:.02em}
.foot img{height:74px;width:auto;border-radius:12px}
.wm{font-family:Georgia,serif;font-weight:700;font-size:29px;letter-spacing:.02em}

/* ---- photo slides ---- */
.pstage{position:absolute;inset:0;width:1080px;height:1350px;overflow:hidden;font-family:Georgia,serif}
.pimg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.pscrim-top{position:absolute;top:0;left:0;right:0;height:340px;
  background:linear-gradient(180deg,rgba(10,8,6,.78),rgba(10,8,6,0))}
.pscrim-bot{position:absolute;left:0;right:0;bottom:0;height:960px;
  background:linear-gradient(180deg,rgba(10,8,6,0) 0%,rgba(10,8,6,.5) 40%,rgba(10,8,6,.94) 100%)}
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
.pcredit{margin-top:26px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:19px;color:#e8e0d2;opacity:.72}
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
const interior=(eyebrow,head,body,ft)=>shell(`
<div class="eyebrow">${eyebrow}</div>
<div class="grow" style="display:flex;flex-direction:column;justify-content:center">
  <div class="h" style="font-size:74px">${head}</div>
  <div class="body" style="margin-top:38px;max-width:940px">${body}</div>
</div>
${foot(ft)}`);

const slides=[
// 1 — PHOTO cover (Modi / Red Fort)
photo(modi,`
<div class="pchip">Independence Day 2026 · The Cover Story</div>
<div class="phead" style="font-size:60px">The Western Heaven<br>now has embassies.</div>
<div class="psub">How the world has always seen India — and how its diaspora carries that image now.</div>
`,`Prime Minister Narendra Modi · Red Fort, New Delhi · 15 August 2026`),

// 2 — the speech
interior("The Speech","Soft power,<br>beside the missiles.",
`From the Red Fort on 15 August 2026, PM Modi named seven &ldquo;streams of strength&rdquo; — the <b>Sapt Dhara</b> — to build a developed India by 2047. Among manufacturing, defence and technology sat one quieter pillar: <b>India's soft power</b>.`,
"Source: Republic World · India TV"),

// 3 — China
interior("China","The Western Heaven.",
`For a thousand years China called India <b>Tianzhu</b> — &ldquo;Heavenly India&rdquo; — and <b>Xitian</b>, the Western Heaven: the holy land of Buddhism. The monks Faxian and Xuanzang crossed the Himalaya in search of its scriptures.`,
"diasporadreams.com"),

// 4 — Japan
interior("Japan","Tenjiku —<br>the Buddha's land.",
`To pre-modern Japan, India was <b>Tenjiku</b>: the land of Shakyamuni, the origin of the faith. On old Japanese maps of the Buddhist world, it is India that sits at the centre and fills the frame.`,
"diasporadreams.com"),

// 5 — Greece & Rome
interior("Greece &amp; Rome","The naked<br>philosophers.",
`Alexander's Greeks were awed by India's <b>gymnosophists</b> — ascetic sages. A generation later the envoy Megasthenes wrote, in his <i>Indica</i>, that India's thinkers were &ldquo;held in highest esteem.&rdquo; To Rome, India meant pepper, gold and wisdom.`,
"diasporadreams.com"),

// 6 — the pattern
interior("The Pattern","India was a place<br>you came <span style='color:#b03a2e'>to</span>.",
`In every one of these visions, India is a <b>source</b> — of dharma, philosophy, wealth. For two thousand years, the pilgrim, the envoy and the trader all travelled towards it. Its power was the power of a destination.`,
"diasporadreams.com"),

// 7 — the reversal
interior("The Reversal","Then the arrow<br>turned around.",
`The last two centuries flipped it. From the <b>girmitiyas</b> shipped to Mauritius and Fiji to today's students, doctors and founders, India became the world's largest source of migrants — some <b>35 million</b> people.`,
"diasporadreams.com"),

// 8 — now / the diaspora
interior("Today","The soft power<br>is the diaspora.",
`It's the boy from Bihar who becomes a British minister. It's remittances now flowing more from the West than the Gulf. It's a US governor declaring 15 August &ldquo;India Day.&rdquo; The wellspring grew legs and walked out into the world.`,
"diasporadreams.com"),

// 9 — PHOTO CTA (Red Fort)
photo(redfort,`
<div class="phead" style="font-size:64px">India: a place the<br>world came to.<br>Now it comes to you.</div>
<div class="psub">The full Independence Day essay — how the world has seen India, then and now — is on the site.</div>
<div class="pcta">Read the full story → link in bio</div>
<div class="phandle">Diaspora Dreams &nbsp;·&nbsp; @diaspora_dreams_</div>
`,`Photo: Anupamg / Wikimedia Commons · CC BY-SA 4.0`),
];

slides.forEach((html,i)=>{
  const n=i+1;
  fs.writeFileSync(`/tmp/dd-iiw-slide${n}.html`,html);
  execSync(`"${CHROME}" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=1080,1350 --screenshot="${OUT}/slide${n}.png" "file:///tmp/dd-iiw-slide${n}.html"`,{stdio:'ignore'});
  console.log(`✓ slide${n}.png`);
});

const caption=`For 2,000 years, India was a place the world travelled TO. Today, it comes to you. 🇮🇳

On India's 80th Independence Day, PM Modi named "soft power" one of seven pillars of a developed India. It's the oldest thing about the country's place in the world. Ancient China called India Tianzhu and Xitian — the "Western Heaven," the holy land of Buddhism that monks like Xuanzang crossed the Himalaya to reach. To Japan it was Tenjiku, the Buddha's land at the centre of the map. To the Greeks it was the home of the "naked philosophers" and the wonder of Megasthenes' Indica.

For most of history, India was a source — of wisdom, faith and wealth — and the world moved towards it. The last two centuries reversed the arrow: from the girmitiyas to today's 35-million-strong diaspora, India became the world's great origin. The soft power the PM now counts as a national strength has a face — the doctors, founders, and the boy from Bihar who becomes a British minister.

Full essay — link in bio (diasporadreams.com).

Follow @diaspora_dreams_ for sourced stories on the diaspora.

.
.
#IndependenceDay #IndependenceDay2026 #India #IndianDiaspora #SoftPower #Tenjiku #Buddhism #AncientIndia #History #NRI #DesiAbroad #IndiansAbroad #ViksitBharat #DiasporaDreams`;
fs.writeFileSync(`${OUT}/caption.txt`,caption);
console.log("✓ caption.txt");
console.log("\nOutput:",OUT);
