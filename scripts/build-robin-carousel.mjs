/**
 * build-robin-carousel.mjs — branded Instagram CAROUSEL (static PNGs) for the
 * Robin Leo Hoffmann "In Conversation" interview (slug robin-leo-hoffmann-aghori-varanasi).
 * Photo-first digest, 8 slides that stand alone for a non-reader. Slide 1 = the
 * two-shot with Sadhu Ji under the guru's portrait; slide 8 = CTA. Every fact
 * traces to the published interview (built on Robin's own answers). Photos
 * courtesy Robin Leo Hoffmann / Still Human.
 *   node scripts/build-robin-carousel.mjs
 */
import fs from "node:fs";
import { execSync } from "node:child_process";
import os from "node:os";

const CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const ROOT='/Users/chandankumarsingh/diasporadream';
const OUT=`${os.homedir()}/Downloads/dd-robin-carousel`;
fs.mkdirSync(OUT,{recursive:true});
const b64=(p)=>"data:image/"+(p.endsWith('png')?'png':'jpeg')+";base64,"+fs.readFileSync(p).toString('base64');
const seal=b64(`${ROOT}/public/brand/logo-seal.png`);
const cover=b64(`${ROOT}/public/article-img/robin-social/cover.jpg`);
const person=b64(`${ROOT}/public/article-img/robin-social/person.jpg`);
const cta=b64(`${ROOT}/public/article-img/robin-social/cta.jpg`);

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
.h{font-weight:700;line-height:1.05;letter-spacing:-.01em}
.body{font-size:44px;line-height:1.42;color:#241f18;font-weight:400}
.foot{display:flex;align-items:center;justify-content:space-between;
  font-family:'Helvetica Neue',Arial,sans-serif;font-size:24px;color:#6f665a;letter-spacing:.02em}
.foot img{height:78px;width:auto;border-radius:12px}

/* ---- photo slides ---- */
.pstage{position:absolute;inset:0;width:1080px;height:1350px;overflow:hidden;font-family:Georgia,serif}
.pimg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.pscrim-top{position:absolute;top:0;left:0;right:0;height:360px;
  background:linear-gradient(180deg,rgba(8,6,4,.82),rgba(8,6,4,0))}
.pscrim-bot{position:absolute;left:0;right:0;bottom:0;height:1020px;
  background:linear-gradient(180deg,rgba(8,6,4,0) 0%,rgba(8,6,4,.55) 40%,rgba(8,6,4,.97) 100%)}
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
.psub{margin-top:26px;font-size:39px;line-height:1.34;color:#fff;font-weight:400;text-shadow:0 2px 16px rgba(0,0,0,.95)}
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
// 1 — PHOTO cover (with Sadhu Ji, under the guru's portrait)
photo(cover,`
<div class="pchip">In Conversation · Culture</div>
<div class="phead" style="font-size:62px">He went to Varanasi<br>to meet an Aghori.</div>
<div class="psub">Robin Leo Hoffmann — German host of the<br>Still Human podcast — on the week that<br>changed how he lives.</div>
`,`Courtesy: Robin Leo Hoffmann / Still Human`),

// 2 — TYPE: the pull
shell(`
<div class="eyebrow">The Pull</div>
<div class="grow" style="display:flex;flex-direction:column;justify-content:center">
  <div class="h" style="font-size:66px">India claimed him<br>at <span style="color:#b03a2e">two and a half.</span></div>
  <div class="body" style="margin-top:44px;max-width:940px">His mother carried him through the country as a toddler. At eighteen, straight out of school, he went back alone — Tamil Nadu to Rishikesh. A decade later he returned to find what he had only sensed.</div>
</div>
${foot('Diaspora Dreams')}
`),

// 3 — TYPE: the misread
shell(`
<div class="eyebrow">The Misread</div>
<div class="grow" style="display:flex;flex-direction:column;justify-content:center">
  <div class="h" style="font-size:58px">The West made the<br>Aghori a horror-show<br>of <span style="color:#b03a2e">skulls and ash.</span></div>
  <div class="body" style="margin-top:42px;max-width:940px">They are among the most misunderstood figures in Indian spiritual life — the cremation-ground ascetics. What Robin found at the Aghor Foundation&rsquo;s ashram in Varanasi was quieter, and stranger.</div>
</div>
${foot('diasporadreams.com')}
`),

// 4 — TYPE: Sadhu Ji's practice
shell(`
<div class="eyebrow">Sadhu Ji</div>
<div class="grow" style="display:flex;flex-direction:column;justify-content:center">
  <div class="h" style="font-size:56px">Sleeps three hours.<br>Starts the day<br>with affirmations.</div>
  <div class="body" style="margin-top:42px;max-width:940px">&ldquo;Throughout the day you meet many people, and parts of you are scattered,&rdquo; the monk said. Each evening he &ldquo;collects himself&rdquo; — living only in the present, carrying no doubt of past or future.</div>
</div>
${foot('diasporadreams.com')}
`),

// 5 — PHOTO: samadhi (red kurta)
photo(person,`
<div class="phead" style="font-size:66px">&ldquo;The serene<br>sweetness of<br>samadhi.&rdquo;</div>
<div class="psub">&ldquo;You&rsquo;re fully present in your senses, without distraction. I got a little taste — and ever since, life offers me that sweetness, once in a while.&rdquo;</div>
`,`Courtesy: Robin Leo Hoffmann / Still Human`),

// 6 — TYPE: the reform / service
shell(`
<div class="eyebrow">An Aghori Serves</div>
<div class="grow" style="display:flex;flex-direction:column;justify-content:center">
  <div class="h" style="font-size:56px">His guru changed<br>the path: <span style="color:#b03a2e">serve,<br>don&rsquo;t frighten.</span></div>
  <div class="body" style="margin-top:42px;max-width:940px">At the ashram they build schools, run farms, grow their own food, feed the community and take children off the street. &ldquo;If Aghoris only scare people, they aren&rsquo;t serving their purpose.&rdquo;</div>
</div>
${foot('diasporadreams.com')}
`),

// 7 — TYPE: the quote that stayed
shell(`
<div class="eyebrow">What Stayed</div>
<div class="grow" style="display:flex;flex-direction:column;justify-content:center">
  <div class="h" style="font-size:60px;color:#b03a2e">&ldquo;We just have to do it. We can create exactly this world.&rdquo;</div>
  <div class="body" style="margin-top:42px;max-width:940px">Robin said he wished for a world built on the ashram&rsquo;s values. Sadhu Ji looked at him, said that — then turned to a child, threw him a funny line, and went on playing.</div>
</div>
${foot('diasporadreams.com')}
`),

// 8 — PHOTO CTA (headshot)
photo(cta,`
<div class="phead" style="font-size:58px">A German who<br>carried India home.</div>
<div class="psub">Sadhana, seva, samadhi — the full<br>In Conversation is on the site.</div>
<div class="pcta">Read the full story → link in bio</div>
<div class="phandle">Diaspora Dreams &nbsp;·&nbsp; @diaspora_dreams_</div>
`,`Courtesy: Robin Leo Hoffmann / Still Human`),
];

slides.forEach((html,i)=>{
  const n=i+1;
  fs.writeFileSync(`/tmp/dd-rob-slide${n}.html`,html);
  execSync(`"${CHROME}" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=1080,1350 --screenshot="${OUT}/slide${n}.png" "file:///tmp/dd-rob-slide${n}.html"`,{stdio:'ignore'});
  console.log(`✓ slide${n}.png`);
});

const caption=`#DiasporaDreams

A German traveller went to Varanasi to sit with an Aghori — one of the most misunderstood figures in Indian spiritual life — and came back with a way to live. 🇮🇳🧡

Robin Leo Hoffmann first touched India as a toddler, went back alone at eighteen, and returned a decade later for the Aghor Foundation's ashram and its teacher, "Sadhu Ji" — a monk who sleeps three hours a night and begins his mornings with something close to affirmations.

What he found wasn't skulls and ash. It was a reformed order building schools and farms, feeding the community and taking children off the street. "If Aghoris only scare people, they aren't serving their purpose." When Robin wished aloud for a world built on those values, the monk simply said: "We just have to do it. We can create exactly this world."

He isn't Indian — but he carries India out into the world, through his Still Human podcast. That's who this conversation is for.

Full interview — link in bio (diasporadreams.com).

Follow @diaspora_dreams_ for sourced stories on the diaspora.

Photos courtesy Robin Leo Hoffmann / Still Human.
.
.
#DiasporaDreams #Aghori #Varanasi #StillHuman #IndianSpirituality #Sadhana #Seva #Samadhi #Kashi #IndianDiaspora #Spirituality #Yoga #IndiaTravel #SanatanDharma #IndianInEssence`;
fs.writeFileSync(`${OUT}/caption.txt`,caption);
console.log("✓ caption.txt");
console.log("\nOutput:",OUT);
