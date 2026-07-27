/**
 * build-cinema-carousel.mjs — Instagram CAROUSEL for the "Diaspora Screen"
 * cinema series (9 slides, 1080x1350). Photo-rich digest: full-bleed cover +
 * one licensed hero per beat (photo top / fact on paper below) + typographic CTA.
 * Every fact traces to the published series article excerpts. All photos are the
 * articles' own CC-licensed heroes, credited on-frame. No film stills (copyright).
 *   node scripts/build-cinema-carousel.mjs
 */
import fs from "node:fs";
import { execSync } from "node:child_process";
import os from "node:os";

const CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const ROOT='/Users/chandankumarsingh/diasporadream';
const OUT=`${os.homedir()}/Downloads/dd-cinema-carousel`;
fs.mkdirSync(OUT,{recursive:true});
const b64=(p)=>"data:image/"+(p.endsWith('png')?'png':'jpeg')+";base64,"+fs.readFileSync(`${ROOT}/${p}`).toString('base64');
const seal=b64('public/brand/logo-seal.png');
const img=(f)=>b64(`public/article-img/heroes/${f}`);

const css=`
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1350px;overflow:hidden}
body{background:#f6f1e7;color:#17130f;font-family:Georgia,'Times New Roman',serif;-webkit-font-smoothing:antialiased}
/* full-bleed cover / CTA-photo */
.pstage{position:absolute;inset:0;width:1080px;height:1350px;overflow:hidden}
.pimg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.pscrimT{position:absolute;top:0;left:0;right:0;height:340px;background:linear-gradient(180deg,rgba(10,8,6,.8),rgba(10,8,6,0))}
.pscrimB{position:absolute;left:0;right:0;bottom:0;height:940px;background:linear-gradient(180deg,rgba(10,8,6,0) 0%,rgba(10,8,6,.55) 42%,rgba(10,8,6,.95) 100%)}
.pbrand{position:absolute;top:64px;left:70px;right:70px;display:flex;align-items:center;justify-content:space-between}
.pbl{display:flex;align-items:center;gap:20px}
.pseal{width:74px;height:74px;border-radius:12px}
.pwm{font-weight:700;font-size:34px;color:#fff}.pwm span{color:#f0d9a8}
.ptag{font-family:'Helvetica Neue',Arial,sans-serif;font-size:20px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:#fff}
.pbot{position:absolute;left:70px;right:70px;bottom:86px}
.pchip{display:inline-block;font-family:'Helvetica Neue',Arial,sans-serif;font-size:22px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#fff;background:#b03a2e;padding:9px 17px;border-radius:5px;margin-bottom:24px}
.phead{font-weight:700;line-height:1.05;letter-spacing:-.01em;color:#f4c66a;text-shadow:0 3px 18px rgba(0,0,0,.7)}
.psub{margin-top:20px;font-size:34px;line-height:1.32;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.9)}
.pcredit{margin-top:24px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:18px;color:#e8e0d2;opacity:.72}
/* split beat: photo top, paper bottom */
.bphoto{position:absolute;top:0;left:0;right:0;height:700px;overflow:hidden;background:#241c14}
.bimg{width:100%;height:100%;object-fit:cover}
.bpt{position:absolute;top:0;left:0;right:0;height:150px;background:linear-gradient(180deg,rgba(10,8,6,.6),rgba(10,8,6,0))}
.btag{position:absolute;top:48px;left:70px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:19px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:#fff;text-shadow:0 2px 8px rgba(0,0,0,.7)}
.bbody{position:absolute;top:700px;left:0;right:0;bottom:0;padding:52px 70px 64px;display:flex;flex-direction:column}
.beyebrow{font-family:'Helvetica Neue',Arial,sans-serif;font-size:25px;letter-spacing:.2em;text-transform:uppercase;font-weight:700;color:#b03a2e}
.bhead{font-weight:700;font-size:58px;line-height:1.06;letter-spacing:-.01em;margin-top:18px}
.bfact{font-size:35px;line-height:1.34;color:#2a241d;margin-top:22px}
.bgrow{flex:1}
.bfoot{display:flex;align-items:center;justify-content:space-between;font-family:'Helvetica Neue',Arial,sans-serif;font-size:20px;color:#8a8073}
.bfoot img{height:60px;border-radius:10px}
/* typographic CTA */
.frame{position:absolute;inset:0;padding:88px 84px;display:flex;flex-direction:column}
.top{display:flex;align-items:center;justify-content:space-between;font-family:'Helvetica Neue',Arial,sans-serif;font-size:22px;letter-spacing:.28em;text-transform:uppercase;font-weight:700}
.acc{color:#b03a2e}.rule{height:3px;background:#17130f;margin-top:20px}
.h{font-weight:700;line-height:1.04;letter-spacing:-.01em}
.body{font-size:44px;line-height:1.34;color:#2a241d}
.cta{margin-top:34px;background:#b03a2e;color:#f6f1e7;font-family:'Helvetica Neue',Arial,sans-serif;font-weight:700;font-size:36px;padding:28px 40px;border-radius:16px;text-align:center}
.wm{font-family:Georgia,serif;font-weight:700;font-size:29px}
.foot{display:flex;align-items:center;gap:18px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:24px;color:#6f665a}
.foot img{height:74px;border-radius:12px}
`;
const doc=(inner)=>`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${inner}</body></html>`;

// full-bleed photo slide (cover)
const cover=(hero,chip,head,sub,credit,hf)=>doc(`<div class="pstage">
<img class="pimg" src="${img(hero)}"><div class="pscrimT"></div><div class="pscrimB"></div>
<div class="pbrand"><div class="pbl"><img class="pseal" src="${seal}"><span class="pwm">Diaspora <span>Dreams</span></span></div><span class="ptag">The Diaspora Screen</span></div>
<div class="pbot"><span class="pchip">${chip}</span><div class="phead" style="font-size:${hf}px">${head}</div><div class="psub">${sub}</div><div class="pcredit">${credit}</div></div></div>`);

// split beat slide
const beat=(hero,eyebrow,head,fact,credit,hf)=>doc(`<div class="bphoto"><img class="bimg" src="${img(hero)}"><div class="bpt"></div><div class="btag">The Diaspora Screen</div></div>
<div class="bbody"><div class="beyebrow">${eyebrow}</div><div class="bhead" style="font-size:${hf}px">${head}</div><div class="bfact">${fact}</div><div class="bgrow"></div>
<div class="bfoot"><img src="${seal}"><span>${credit}</span></div></div>`);

const slides=[
cover('nri-film-ddlj-maratha-mandir.jpg','Culture · The Diaspora Screen',
  'From DDLJ to Netflix:<br>the diaspora on screen.',
  'Thirty years of Indian film about — and for — the diaspora. In 1995, <i>Dilwale Dulhania Le Jayenge</i> made the NRI Bollywood’s hero; Mumbai’s Maratha Mandir has screened it daily ever since.',
  'Photo: Cinzia007 / Wikimedia Commons · CC BY-SA 4.0',58),
beat('diaspora-auteurs-chadha.jpg','The Auteurs','They made the diaspora their subject.',
  'Mira Nair, Deepa Mehta and Gurinder Chadha — three Punjabi women — turned the immigrant’s double vision into world cinema, from <i>Mississippi Masala</i> to <i>Bend It Like Beckham</i>.',
  'Gurinder Chadha · Montclair Film / Wikimedia · CC BY 2.0',56),
beat('british-asian-cinema-southall.jpg','British Asian Cinema','The second generation, on film.',
  'From <i>My Beautiful Laundrette</i> to <i>Bend It Like Beckham</i> to <i>Blinded by the Light</i> — a body of work made by the British-born children of South Asian migrants.',
  'Southall, London · David Howard / Wikimedia · CC BY-SA 2.0',56),
beat('hollywood-indians-dev-patel.jpg','Hollywood’s Indians','From cab drivers to Oscar nominees.',
  'For decades Indian faces played cabbies and villains. A crossover generation — Irrfan Khan, Dev Patel, Priyanka Chopra, Mindy Kaling — turned that into leads, Oscars and authorship.',
  'Dev Patel · Gordon Correll / Wikimedia · CC BY-SA 2.0',54),
beat('overseas-box-office-cinema.jpg','The Overseas Box Office','Bollywood’s other homeland.',
  'In the late 1990s the diaspora in the US and UK bought more than half of Bollywood’s overseas tickets. Today the Gulf leads, and “overseas” is a territory of its own.',
  'Photo: John K Thorne / Wikimedia · public domain',58),
beat('tamil-cinema-little-india.jpg','Tamil Cinema Abroad','Kollywood conquered Malaysia — and Japan.',
  'Tamil films pack cinemas across South-East Asia. In Japan, Rajinikanth’s <i>Muthu</i> ran for 23 weeks and held a box-office record for 24 years.',
  'Little India, Singapore · Wikimedia · CC BY-SA 4.0',52),
beat('streaming-diaspora-maitreyi-ramakrishnan.jpg','Streaming the Diaspora','Finally, the star of her own story.',
  'When <i>Never Have I Ever</i> premiered in 2020, an Indian-American teenager was the lead of her own coming-of-age story. Streaming did what cinema rarely had.',
  'Maitreyi Ramakrishnan · Stay Tuned / Wikimedia · CC BY 3.0',54),
beat('representation-hari-kondabolu.jpg','From Apu to Authenticity','Taking back the image.',
  'For decades the most famous Indian on US TV was Apu — a white actor’s cartoon accent. How the diaspora took control of its own image is the story of this whole series.',
  'Hari Kondabolu · The Ford Foundation / Wikimedia · CC BY 4.0',56),
// CTA (typographic)
doc(`<div class="frame">
<div class="top"><span>Diaspora <span class="acc">Dreams</span></span><span>The Diaspora Screen</span></div><div class="rule"></div>
<div class="bgrow" style="flex:1;display:flex;flex-direction:column;justify-content:center">
<div class="h" style="font-size:78px">The Diaspora Screen<br>&mdash; in <span style="color:#b03a2e">8 parts</span>.</div>
<div class="body" style="margin-top:30px;max-width:920px">DDLJ to Netflix, Kollywood to Hollywood, Apu to authenticity — the whole series is on the site.</div>
<div class="cta">Read the series → link in bio</div></div>
<div class="foot"><img src="${seal}"><span class="wm">Diaspora Dreams &nbsp;·&nbsp; @diaspora_dreams_</span></div>
</div>`),
];

slides.forEach((html,i)=>{
  const n=i+1;
  fs.writeFileSync(`/tmp/dd-cin-slide${n}.html`,html);
  execSync(`"${CHROME}" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=1080,1350 --screenshot="${OUT}/slide${n}.png" "file:///tmp/dd-cin-slide${n}.html"`,{stdio:'ignore'});
  console.log(`✓ slide${n}.png`);
});

const caption=`From DDLJ to Netflix: thirty years of the Indian diaspora on screen. 🎬

A new 8-part series — The Diaspora Screen — on how Indian film learned to see the diaspora, and how the diaspora took back its own image:
• DDLJ (1995) made the NRI Bollywood's hero — Mumbai's Maratha Mandir has played it daily ever since
• The auteurs: Mira Nair, Deepa Mehta, Gurinder Chadha
• British Asian cinema, from My Beautiful Laundrette to Blinded by the Light
• Hollywood's crossover: Irrfan, Dev Patel, Priyanka Chopra, Mindy Kaling
• The overseas box office, now led by the Gulf
• Kollywood in Malaysia, Singapore and Japan (Rajinikanth's Muthu ran 23 weeks)
• Never Have I Ever, and streaming's second generation
• From Apu to authenticity

Read the whole series — link in bio (diasporadreams.com).

Follow @diaspora_dreams_ for sourced stories on the diaspora.

.
.
#TheDiasporaScreen #IndianCinema #Bollywood #DDLJ #DevPatel #MiraNair #GurinderChadha #NeverHaveIEver #Kollywood #Rajinikanth #BritishAsian #IndianDiaspora #DesiAbroad #DiasporaDreams`;
fs.writeFileSync(`${OUT}/caption.txt`,caption);
console.log("✓ caption.txt");
console.log("\nOutput:",OUT);
