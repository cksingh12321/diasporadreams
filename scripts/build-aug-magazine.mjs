/**
 * build-aug-magazine.mjs — Diaspora Dreams, THE MONTHLY, August 2026.
 * A dense, print-style PDF magazine of the month's articles IN FULL. Text flows
 * in two columns and the print engine paginates automatically, so every page
 * fills top-to-bottom (no dead space). Cover story + section dividers + full
 * bodies + article heroes. Reads /tmp/aug-mag-full.json (from Turso). PDF → ~/Downloads.
 *   node scripts/build-aug-magazine.mjs
 */
import fs from "node:fs";
import { execSync } from "node:child_process";
import os from "node:os";

const CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const ROOT='/Users/chandankumarsingh/diasporadream';
const rows = JSON.parse(fs.readFileSync('/tmp/aug-mag-full.json','utf8'));
const bySlug = Object.fromEntries(rows.map(r=>[r.slug,r]));

const hero = (slug) => {
  const a = bySlug[slug]; if(!a || !a.hero_image_url) return '';
  const m = a.hero_image_url.match(/\/article-img\/heroes\/(.+)$/); if(!m) return '';
  const p = `${ROOT}/public/article-img/heroes/${m[1]}`; if(!fs.existsSync(p)) return '';
  return 'data:image/jpeg;base64,'+fs.readFileSync(p).toString('base64');
};
const esc = (t='') => t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const inline = (t='') => esc(t
    .replace(/!\[[^\]]*\]\([^)]*\)/g,'')
    .replace(/<[^>]+>/g,'')
    .replace(/\[([^\]]+)\]\([^)]*\)/g,'$1'))
  .replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>')
  .replace(/(?<!\*)\*([^*]+)\*(?!\*)/g,'<i>$1</i>');
const mdToHtml = (md='') => md.split(/\n\n+/).map(b=>{
  b=b.trim(); if(!b) return '';
  if(/^#{2,3}\s/.test(b)) return `<h4 class="sub">${inline(b.replace(/^#{2,3}\s/,''))}</h4>`;
  if(/^#{1}\s/.test(b)) return '';
  if(/^\*[^*].*\*$/.test(b) && !b.includes('\n')) return `<p class="ital">${inline(b.replace(/^\*|\*$/g,''))}</p>`;
  return `<p>${inline(b)}</p>`;
}).join('');
const clean = (md='') => md.replace(/<[^>]+>/g,'').replace(/\[([^\]]+)\]\([^)]*\)/g,'$1').replace(/[*_>`#]/g,'').replace(/\s+/g,' ').trim();
const DESK = {'visas-law':'Visas &amp; Law','business':'Business','heritage':'Heritage','young-diasporas':'Young Diasporas','education':'Education'};

const css = `
@page{size:A4;margin:15mm 13mm 13mm}
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:Georgia,'Times New Roman',serif;color:#1a1a1a;font-size:9.4pt;line-height:1.44;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.bleed{margin:-15mm -13mm;width:210mm;height:297mm;position:relative;overflow:hidden}
.sec{break-before:page;border-bottom:2.5px solid #1a1a1a;padding-bottom:3mm;margin-bottom:5mm}
.sec .eb{font-family:Helvetica,Arial,sans-serif;font-size:9pt;letter-spacing:.2em;text-transform:uppercase;font-weight:700;color:#c62f20}
.sec h2{font-weight:700;font-size:24pt;line-height:1.03;margin-top:2mm;letter-spacing:-.01em}
.art{margin:0 0 6mm}
.hd{break-inside:avoid;margin-bottom:2.5mm}
.hd .eb{font-family:Helvetica,Arial,sans-serif;font-size:7.5pt;letter-spacing:.16em;text-transform:uppercase;font-weight:700;color:#c62f20}
.hd h3{font-weight:700;line-height:1.08;margin:1.2mm 0;letter-spacing:-.01em}
.hd img{width:100%;object-fit:cover;display:block;background:#e7e1d5;margin-top:1.5mm}
.hd .cap{font-family:Helvetica,Arial,sans-serif;font-size:6.8pt;color:#8a8378;margin-top:1mm}
.cols{column-count:2;column-gap:7mm;text-align:justify}
.cols p{margin:0 0 1.8mm;widows:2;orphans:2}
.cols .ital{font-style:italic;color:#555}
.cols h4.sub{font-weight:700;font-size:10.5pt;margin:2.6mm 0 1.2mm;break-after:avoid;-webkit-column-break-after:avoid}
.src{font-family:Helvetica,Arial,sans-serif;font-size:6.8pt;color:#9a9488;margin-top:1.5mm;border-top:.5px solid #ddd3c2;padding-top:1mm}
.wm{font-family:Georgia,serif;font-weight:700}
`;

const art = (slug,{big=false,noHero=false}={}) => {
  const a=bySlug[slug]; if(!a) return '';
  const h=noHero?'':hero(slug);
  return `<div class="art">
    <div class="hd">
      <div class="eb">${DESK[a.desk]||a.desk}${a.is_sponsored?' · Paid Post':''}</div>
      <h3 style="font-size:${big?'22pt':'15pt'}">${inline(a.title)}</h3>
      ${h?`<img src="${h}" style="height:${big?'72mm':'48mm'}"><div class="cap">${esc(clean(a.hero_caption||''))}</div>`:''}
    </div>
    <div class="cols">${mdToHtml(a.body_md||'')}</div>
    <div class="src">Diaspora Dreams · ${a.published_at?.slice(0,10)} · diasporadreams.com/article/${slug}</div>
  </div>`;
};
const section = (eb,title) => `<div class="sec"><div class="eb">${eb}</div><h2>${title}</h2></div>`;

// ---- COVER ----
const cover = `<div class="bleed" style="background:#141210">
  <img src="${hero('indian-migration-to-canada-komagata-maru-history')}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.6">
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,8,6,.5) 0%,rgba(10,8,6,.12) 34%,rgba(10,8,6,.85) 100%)"></div>
  <div style="position:absolute;top:16mm;left:16mm;right:16mm;display:flex;justify-content:space-between;align-items:center">
    <span class="wm" style="font-size:26pt;color:#fff">Diaspora <span style="color:#f0c07a">Dreams</span></span>
    <span style="font-family:Helvetica,Arial,sans-serif;font-size:9pt;letter-spacing:.2em;color:#fff;text-transform:uppercase">The Monthly</span>
  </div>
  <div style="position:absolute;left:16mm;right:16mm;bottom:20mm;color:#fff">
    <div style="font-family:Helvetica,Arial,sans-serif;font-size:10pt;letter-spacing:.28em;text-transform:uppercase;color:#f0c07a;font-weight:700">August 2026 · The Diaspora Issue</div>
    <div class="wm" style="font-size:44pt;line-height:1.02;margin-top:8px;text-shadow:0 3px 20px rgba(0,0,0,.6)">How Indians<br>Crossed the World</div>
    <div style="font-size:13pt;color:#f2ead9;margin-top:10px;max-width:150mm">The routes that built a diaspora — America to Australia, the mills to Downing Street — in the month the door to the United States grew costlier still.</div>
    <div style="margin-top:14px;font-family:Helvetica,Arial,sans-serif;font-size:9.5pt;color:#e8dfce;line-height:1.9">● &nbsp;The $103,265 H-1B rule, in full &nbsp;&nbsp; ● &nbsp;The '83 Legends reunite in Singapore<br>● &nbsp;Chhath &amp; Onam, explained for the children &nbsp;&nbsp; ● &nbsp;India–UK CETA: what changes</div>
  </div>
</div>`;

// ---- MASTHEAD / EDITOR + CONTENTS (page 2) ----
const toc=(n,t,d)=>`<div style="display:flex;gap:9px;padding:5px 0;border-bottom:1px solid #ddd3c2"><span class="wm" style="color:#c62f20;font-size:12pt;width:24px">${n}</span><div><span class="wm" style="font-size:11pt">${t}</span> <span style="font-family:Helvetica,Arial,sans-serif;font-size:8pt;color:#8a8378"> · ${d}</span></div></div>`;
const front = `<div style="break-after:page">
  <div style="display:flex;justify-content:space-between;align-items:baseline;border-bottom:2.5px solid #1a1a1a;padding-bottom:7px">
    <span class="wm" style="font-size:21pt">Diaspora <span style="color:#c62f20">Dreams</span></span>
    <span style="font-family:Helvetica,Arial,sans-serif;font-size:8.5pt;letter-spacing:.18em;text-transform:uppercase;color:#8a8378">The Monthly · Contents · August 2026</span>
  </div>
  <div style="display:grid;grid-template-columns:1.15fr 1fr;gap:12mm;margin-top:10mm">
    <div>
      <div style="font-family:Helvetica,Arial,sans-serif;font-size:9pt;letter-spacing:.2em;text-transform:uppercase;font-weight:700;color:#c62f20">From the newsroom</div>
      <h2 class="wm" style="font-size:22pt;margin-top:5px;line-height:1.05">A month of<br>crossings.</h2>
      <div style="font-size:10pt;line-height:1.5;text-align:justify;margin-top:4mm">
        <p style="margin-bottom:2.4mm">August was, more than anything, a month about movement — where the diaspora came from, and how much harder the road to America suddenly became. We spent it tracing the origin routes that built the diaspora across five continents, even as Washington priced the H-1B visa most Indians in American tech depend on beyond anything seen before.</p>
        <p style="margin-bottom:2.4mm">In between: cricket's class of '83 back together in Singapore, the festivals explained for children born far from home, a trade deal that quietly rewrites the rules, and the Hindi and English books helping us read the long crossing of the <i>kala pani</i>.</p>
        <p>This is that month — every article, in full.</p>
        <p style="margin-top:3mm;font-family:Helvetica,Arial,sans-serif;font-size:8.5pt;color:#8a8378">— The Diaspora Dreams Newsroom</p>
      </div>
    </div>
    <div>
      ${toc('I','The Cover Story','How Indians crossed the world')}
      ${toc('II','The Cost of the American Door','The H-1B year, decoded · Visas &amp; Law')}
      ${toc('III','Festivals from Far Away','Chhath &amp; Onam · Young Diasporas')}
      ${toc('IV',"The Class of '83","Kapil, Gavaskar &amp; Amarnath · Sport")}
      ${toc('V','Money Moves','CETA, FCNR, the new tax forms · Business')}
      ${toc('VI','The Long Crossing','Heritage, books &amp; the girmitiya')}
    </div>
  </div>
</div>`;

// ---- SECTIONS (full articles) ----
const S1 = section('The Cover Story','How Indians Crossed the World')
  + art('how-the-world-has-seen-india-diaspora-2026',{big:true})
  + ['indian-migration-to-america-origins-history','indian-migration-to-canada-komagata-maru-history','indian-migration-to-britain-history','indian-migration-to-the-gulf-history','indian-migration-to-australia-history'].map(s=>art(s)).join('');

const S2 = section('Visas &amp; Law','The Cost of the American Door')
  + ['h1b-103265-dollar-fee-proposed-rule-indians-2026','h1b-wage-based-weighted-selection-lottery-explained','h1b-l1-biometric-fee-renewals-september-2026-indians','h1b-100000-dollar-fee-one-year-on-indians-2026','opt-100000-dollar-fee-proposal-students-2026','us-september-2026-visa-bulletin-fy2027-reset-india','indian-students-us-decline-2026-four-year-rule','uae-golden-visa-expansion-indians-2026','dunki-donkey-route-illegal-migration-diaspora-2026'].map(s=>art(s)).join('');

const S3 = section('Young Diasporas','Festivals from Far Away')
  + ['chhath-explained-diaspora-children','onam-explained-diaspora-children'].map(s=>art(s,{big:true})).join('');

const S4 = section('Sport',"The Class of '83, Reunited")
  + art('83-legends-tour-singapore-mariners-cricket-club',{big:true});

const S5 = section('Business','Money Moves for the Diaspora')
  + ['india-uk-free-trade-agreement-diaspora-2026','rbi-fcnr-diaspora-deposit-window-september-2026','form-145-146-replaces-15ca-15cb-2026-nri'].map(s=>art(s)).join('');

const S6 = section('Heritage','The Long Crossing')
  + ['girmitiyalogy-symposium-indentured-migration-september-2026','yah-vah-desh-to-nahin-devendra-choubey-mauritius','itihaas-ki-sarhadein-rashmi-chaudhari-devendra-choubey'].map(s=>art(s)).join('');

const back = `<div class="bleed" style="break-before:page;background:linear-gradient(135deg,#c62f20 0%,#5e1c14 100%);display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;color:#faf8f4">
  <span style="background:#faf8f4;color:#c62f20;font-family:Helvetica,Arial,sans-serif;font-weight:700;font-size:13pt;padding:3px 8px;border-radius:4px">DD</span>
  <div class="wm" style="font-size:30pt;margin-top:16px;max-width:150mm;line-height:1.15">The diaspora isn't waiting to be discovered anymore. It's here — and it's writing.</div>
  <div style="margin-top:20px;font-family:Helvetica,Arial,sans-serif;font-size:10pt;letter-spacing:.14em;text-transform:uppercase;color:#f2c9a0">Diaspora Dreams · diasporadreams.com</div>
  <div style="margin-top:7px;font-family:Helvetica,Arial,sans-serif;font-size:9pt;color:#e9c6a8">The Monthly · Next issue out soon</div>
</div>`;

const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${cover}${front}${S1}${S2}${S3}${S4}${S5}${S6}${back}</body></html>`;

const OUT = `${os.homedir()}/Downloads`;
fs.writeFileSync('/tmp/aug-magazine.html', html);
const pdf = `${OUT}/DiasporaDreams-August-2026.pdf`;
execSync(`"${CHROME}" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="${pdf}" "file:///tmp/aug-magazine.html"`,{stdio:'ignore'});
console.log('✓ magazine PDF:', pdf, '| PDF bytes:', fs.statSync(pdf).size);
