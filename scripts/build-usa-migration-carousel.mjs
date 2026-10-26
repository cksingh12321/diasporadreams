/**
 * build-usa-migration-carousel.mjs — branded IG carousel for "how Indian
 * migration to America began". EVERY slide is a photo-background digest slide
 * (image + dark scrim + gold/white text), toned for a cohesive archival look.
 * 1080x1350 PNGs via headless Chrome + caption.txt → ~/Downloads/dd-usa-migration-carousel/.
 * Every fact from the published feature.
 *   node scripts/build-usa-migration-carousel.mjs
 */
import fs from "node:fs";
import { execSync } from "node:child_process";
import os from "node:os";

const CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const ROOT='/Users/chandankumarsingh/diasporadream';
const OUT=`${os.homedir()}/Downloads/dd-usa-migration-carousel`;
fs.mkdirSync(OUT,{recursive:true});
const b64=(p)=>"data:image/"+(p.endsWith('png')?'png':'jpeg')+";base64,"+fs.readFileSync(p).toString('base64');
const seal=b64(`${ROOT}/public/brand/logo-seal.png`);
const bg=(k)=>b64(`${ROOT}/public/article-img/usa-migration-reel/bg-${k}.jpg`);

const css=`
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1350px;overflow:hidden}
body{font-family:Georgia,'Times New Roman',serif;-webkit-font-smoothing:antialiased}
.stage{position:absolute;inset:0;width:1080px;height:1350px;overflow:hidden}
.img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.tint{position:absolute;inset:0;background:rgba(12,10,8,.28)}
.stop{position:absolute;top:0;left:0;right:0;height:360px;background:linear-gradient(180deg,rgba(8,6,5,.82),rgba(8,6,5,0))}
.sbot{position:absolute;left:0;right:0;bottom:0;height:1040px;background:linear-gradient(180deg,rgba(8,6,5,0) 0%,rgba(8,6,5,.55) 42%,rgba(8,6,5,.97) 100%)}
.brand{position:absolute;top:66px;left:72px;right:72px;display:flex;align-items:center;justify-content:space-between}
.bl{display:flex;align-items:center;gap:20px}
.seal{width:74px;height:74px;border-radius:12px;box-shadow:0 4px 16px rgba(0,0,0,.5)}
.wm{font-weight:700;font-size:34px;color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.8)}
.wm span{color:#f0d9a8}
.tag{font-family:'Helvetica Neue',Arial,sans-serif;font-size:20px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.9)}
.bot{position:absolute;left:72px;right:72px;bottom:92px}
.chip{display:inline-block;font-family:'Helvetica Neue',Arial,sans-serif;font-size:22px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#fff;background:#b03a2e;padding:9px 17px;border-radius:5px;margin-bottom:24px}
.eyebrow{font-family:'Helvetica Neue',Arial,sans-serif;font-size:25px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:#f4c66a;text-shadow:0 2px 10px rgba(0,0,0,.9);margin-bottom:18px}
.head{font-weight:700;line-height:1.06;letter-spacing:-.01em;color:#f4c66a;text-shadow:0 3px 20px rgba(0,0,0,.85)}
.body{margin-top:24px;font-size:34px;line-height:1.34;color:#fff;text-shadow:0 2px 14px rgba(0,0,0,.95)}
.credit{margin-top:24px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:18px;color:#e8e0d2;opacity:.72}
.cta{margin-top:24px;background:#b03a2e;color:#f6f1e7;font-family:'Helvetica Neue',Arial,sans-serif;font-weight:700;font-size:32px;padding:22px 32px;border-radius:14px;text-align:center}
.handle{margin-top:18px;font-size:26px;font-weight:700;color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.95)}
`;

const slide=({k,tag='The Origin Story',chip,eyebrow,head,body,credit,cta,handle,hs=56})=>`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head>
<body><div class="stage">
<img class="img" src="${bg(k)}"><div class="tint"></div><div class="stop"></div><div class="sbot"></div>
<div class="brand"><div class="bl"><img class="seal" src="${seal}"><span class="wm">Diaspora <span>Dreams</span></span></div><span class="tag">${tag}</span></div>
<div class="bot">
${chip?`<div class="chip">${chip}</div>`:''}
${eyebrow?`<div class="eyebrow">${eyebrow}</div>`:''}
<div class="head" style="font-size:${hs}px">${head}</div>
${body?`<div class="body">${body}</div>`:''}
${cta?`<div class="cta">${cta}</div>`:''}
${handle?`<div class="handle">${handle}</div>`:''}
${credit?`<div class="credit">${credit}</div>`:''}
</div></div></body></html>`;

const slides=[
slide({k:'cover',chip:'Heritage · The Origin Story',head:'Before Silicon Valley:<br>how Indian migration<br>to America began',body:'A century before the H-1B, the first Indians in America were Punjabi Sikh farmers.',credit:'Bhagat Singh Thind (turbaned) · US Army, Camp Lewis, 1918 · public domain',hs:56}),
slide({k:'pioneers',eyebrow:'1899–1914 · The Pioneers',head:'It began with<br>Punjabi farmers.',body:'From 1899, some 6,800 Indians reached the US West Coast — about 85% Punjabi Sikhs. Farm labourers who became landowners across California’s valleys.',credit:'Angel Island Immigration Station · CC BY-SA 4.0',hs:60}),
slide({k:'backlash',eyebrow:'1907 · The Backlash',head:'Then came<br>the mob.',body:'On 4 September 1907, some 500 white workingmen drove 250 Sikh millworkers out of Bellingham, Washington overnight. By 1917 an “Asiatic Barred Zone” shut the door almost entirely.',credit:'Historic sawmill · CC BY-SA 3.0',hs:64}),
slide({k:'ghadar',eyebrow:'1913 · Ghadar',head:'Revolution from<br>the orchards.',body:'From the same California Punjabi world came the Ghadar Party (San Francisco, 1913) — a movement to overthrow British rule in India, planned from American farm country.',credit:'“The Ghadar,” 23 Dec 1913 · Ghadar Party, San Francisco · public domain',hs:60}),
slide({k:'thind',eyebrow:'1923 · The Door Slams',head:'“Not white in<br>common speech.”',body:'In United States v. Bhagat Singh Thind, the Supreme Court denied citizenship to a Sikh US Army veteran, ruling Indians were not “white.” Dozens had citizenship revoked; farmland was seized.',credit:'U.S. Supreme Court · CC BY-SA 3.0',hs:60}),
slide({k:'reopen',eyebrow:'1946–1956 · The Door Reopens',head:'From the fields<br>to Congress.',body:'The Luce–Celler Act (1946) restored naturalisation — a quota of 100 a year. A decade later Dalip Singh Saund, an Imperial Valley farmer, became the first Asian American in Congress.',credit:'Dalip Singh Saund · U.S. Congress · public domain',hs:60}),
slide({k:'flood',eyebrow:'1965 · The Flood',head:'The door<br>swings open.',body:'The 1965 Hart–Celler Act abolished the national-origins quotas. Half a million Indians came by 1993 — now doctors, engineers and scientists. The modern diaspora begins here.',credit:'Statue of Liberty · public domain',hs:64}),
slide({k:'today',tag:'Read the full story',eyebrow:'Today',head:'The same story,<br>a century apart.',body:'The community America tried to write out of citizenship in 1923 now runs its biggest companies.',cta:'Read the full story → link in bio',handle:'Diaspora Dreams  ·  @diaspora_dreams_',credit:'Golden Gate Bridge · CC BY-SA 3.0',hs:58}),
];

slides.forEach((html,i)=>{
  const n=i+1;
  fs.writeFileSync(`/tmp/dd-usa-slide${n}.html`,html);
  execSync(`"${CHROME}" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=1080,1350 --screenshot="${OUT}/slide${n}.png" "file:///tmp/dd-usa-slide${n}.html"`,{stdio:'ignore'});
  console.log(`✓ slide${n}.png`);
});

const caption=`Before Silicon Valley, before the H-1B — the first Indians in America were Punjabi Sikh farmers. 🇮🇳

The story of Indian migration to the USA didn't begin with software. From 1899, thousands of Punjabis — about 85% Sikh — reached the West Coast and turned California's valleys into farmland. They were met by mob riots (Bellingham, 1907), and in 1923 the Supreme Court ruled, in United States v. Bhagat Singh Thind, that Indians were "not white" and could not become citizens. Dozens were stripped of citizenship; the door stayed shut for decades.

It reopened slowly — the Luce–Celler Act (1946), Dalip Singh Saund as the first Asian American in Congress (1956) — and then all at once, with the 1965 Hart–Celler Act that made the modern doctor-and-engineer wave. The community America tried to exclude in 1923 now runs some of its largest companies.

Full feature — link in bio (diasporadreams.com).

Follow @diaspora_dreams_ for sourced stories on the diaspora.

.
.
#IndianAmericans #IndianDiaspora #Sikh #Punjabi #BhagatSinghThind #DalipSinghSaund #ImmigrationHistory #History #DesiAbroad #NRI #IndiansInAmerica #DiasporaDreams`;
fs.writeFileSync(`${OUT}/caption.txt`,caption);
console.log("✓ caption.txt\nOutput:",OUT);
