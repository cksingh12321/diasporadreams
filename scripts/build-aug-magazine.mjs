/**
 * build-aug-magazine.mjs — a curated print-style PDF magazine of Diaspora Dreams'
 * August 2026 issue. Reads /tmp/aug-mag-content.json (pulled from Turso), lays out
 * an A4 multi-page magazine as HTML, and renders it to PDF via headless Chrome.
 * Every headline/fact is the published article's own; heroes are the article heroes
 * (base64-inlined from public/article-img/heroes/). Output → ~/Downloads.
 *   node scripts/build-aug-magazine.mjs
 */
import fs from "node:fs";
import { execSync } from "node:child_process";
import os from "node:os";

const CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const ROOT='/Users/chandankumarsingh/diasporadream';
const rows = JSON.parse(fs.readFileSync('/tmp/aug-mag-content.json','utf8'));
const bySlug = Object.fromEntries(rows.map(r=>[r.slug,r]));

const hero = (slug) => {
  const a = bySlug[slug]; if(!a || !a.hero_image_url) return '';
  const m = a.hero_image_url.match(/\/article-img\/heroes\/(.+)$/);
  if(!m) return ''; // remote (blob) — skip
  const p = `${ROOT}/public/article-img/heroes/${m[1]}`;
  if(!fs.existsSync(p)) return '';
  return 'data:image/jpeg;base64,'+fs.readFileSync(p).toString('base64');
};
const clean = (md='') => md
  .replace(/^#{1,6}\s.*$/gm,'')
  .replace(/!\[[^\]]*\]\([^)]*\)/g,'')
  .replace(/<[^>]+>/g,'')
  .replace(/\[([^\]]+)\]\([^)]*\)/g,'$1')
  .replace(/[*_>`]/g,'')
  .replace(/\s+/g,' ').trim();
const condense = (slug, n=430) => { const t = clean(bySlug[slug]?.opening||bySlug[slug]?.excerpt||''); return t.length>n ? t.slice(0,n).replace(/\s+\S*$/,'')+'…' : t; };
const title = (slug) => bySlug[slug]?.title || '';
const excerpt = (slug) => clean(bySlug[slug]?.excerpt||'');

const css = `
@page { size: A4; margin: 0; }
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:Georgia,'Times New Roman',serif;color:#1a1a1a;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:210mm;height:297mm;page-break-after:always;position:relative;overflow:hidden;background:#faf8f4;padding:16mm}
.page:last-child{page-break-after:auto}
.eyebrow{font-family:Helvetica,Arial,sans-serif;font-size:9pt;letter-spacing:.22em;text-transform:uppercase;font-weight:700;color:#c62f20}
.kicker{font-family:Helvetica,Arial,sans-serif;font-size:8pt;letter-spacing:.2em;text-transform:uppercase;font-weight:700;color:#8a8378}
h1,h2,h3{font-weight:700;line-height:1.08;letter-spacing:-.01em}
.lead{font-size:12pt;line-height:1.5;color:#2a241d}
.body{font-size:10pt;line-height:1.5;color:#2c261f;text-align:justify}
.rule{height:2px;background:#1a1a1a;margin:6px 0}
.src{font-family:Helvetica,Arial,sans-serif;font-size:7.5pt;color:#8a8378;margin-top:6px}
img.h{width:100%;object-fit:cover;display:block;background:#e7e1d5}
.wm{font-family:Georgia,serif;font-weight:700}
.dd{display:inline-block;background:#c62f20;color:#fff;font-family:Helvetica,Arial,sans-serif;font-weight:700;font-size:10pt;padding:3px 7px;border-radius:4px;letter-spacing:.02em}
.grad{background:linear-gradient(135deg,#c62f20 0%,#5e1c14 100%);color:#faf8f4}
.pnum{position:absolute;bottom:9mm;font-family:Helvetica,Arial,sans-serif;font-size:8pt;color:#8a8378}
.pnum.l{left:16mm}.pnum.r{right:16mm}
.cols2{column-count:2;column-gap:8mm}
`;

// ---------- COVER ----------
const coverImg = hero('indian-migration-to-canada-komagata-maru-history');
const cover = `
<div class="page" style="padding:0;background:#141210">
  <img class="h" src="${coverImg}" style="position:absolute;inset:0;width:100%;height:100%;opacity:.62">
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,8,6,.55) 0%,rgba(10,8,6,.15) 35%,rgba(10,8,6,.82) 100%)"></div>
  <div style="position:absolute;top:16mm;left:16mm;right:16mm;display:flex;justify-content:space-between;align-items:center">
    <span class="wm" style="font-size:26pt;color:#fff;letter-spacing:.01em">Diaspora <span style="color:#f0c07a">Dreams</span></span>
    <span style="font-family:Helvetica,Arial,sans-serif;font-size:9pt;letter-spacing:.2em;color:#fff;text-transform:uppercase">The Monthly</span>
  </div>
  <div style="position:absolute;left:16mm;right:16mm;bottom:20mm;color:#fff">
    <div style="font-family:Helvetica,Arial,sans-serif;font-size:10pt;letter-spacing:.28em;text-transform:uppercase;color:#f0c07a;font-weight:700">August 2026 · The Diaspora Issue</div>
    <div class="wm" style="font-size:42pt;line-height:1.02;margin-top:8px;color:#fff;text-shadow:0 3px 20px rgba(0,0,0,.6)">How Indians<br>Crossed the World</div>
    <div style="font-size:13pt;color:#f2ead9;margin-top:10px;max-width:150mm">The routes that built a diaspora — America to Australia, the mills to Downing Street — and the month the door to the United States grew costlier still.</div>
    <div style="margin-top:16px;font-family:Helvetica,Arial,sans-serif;font-size:9.5pt;color:#e8dfce;line-height:1.9">
      ● &nbsp;The $103,265 H-1B rule, decoded &nbsp;&nbsp; ● &nbsp;The '83 Legends reunite in Singapore<br>
      ● &nbsp;Chhath &amp; Onam, explained for the children &nbsp;&nbsp; ● &nbsp;India–UK CETA: what changes
    </div>
  </div>
</div>`;

// ---------- CONTENTS ----------
const toc = (n,t,d)=>`<div style="display:flex;gap:10px;padding:7px 0;border-bottom:1px solid #ddd3c2">
  <span class="wm" style="color:#c62f20;font-size:13pt;width:26px">${n}</span>
  <div><div class="wm" style="font-size:12.5pt">${t}</div><div style="font-family:Helvetica,Arial,sans-serif;font-size:8.5pt;color:#8a8378;margin-top:1px">${d}</div></div>
</div>`;
const contents = `
<div class="page">
  <div style="display:flex;justify-content:space-between;align-items:baseline;border-bottom:2px solid #1a1a1a;padding-bottom:8px">
    <span class="wm" style="font-size:20pt">Diaspora <span style="color:#c62f20">Dreams</span></span>
    <span class="kicker">Contents · August 2026</span>
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:14mm;margin-top:12mm">
    <div>
      <div class="eyebrow">From the newsroom</div>
      <h2 style="font-size:20pt;margin-top:6px">A month of crossings.</h2>
      <p class="body" style="margin-top:10px;text-align:left">August was, more than anything, a month about movement — where the diaspora came from, and how much harder the road to America suddenly became. We spent the month tracing the origin routes that built the diaspora across five continents, even as Washington priced the H-1B visa most Indians in American tech depend on beyond anything seen before. In between: cricket's class of '83 back together in Singapore, the festivals explained for children born far from home, and a trade deal that quietly rewrites the rules. This is that month, in one issue.</p>
      <p class="body" style="margin-top:8px;text-align:left">— The Diaspora Dreams Newsroom</p>
      <div style="margin-top:14mm" class="kicker">Every article here is published in full at diasporadreams.com</div>
    </div>
    <div>
      ${toc('03','How Indians Crossed the World','The origin routes, five continents · Heritage')}
      ${toc('08','The Year the H-1B Got Dearer','$100k → $103,265 → a new lottery · Visas &amp; Law')}
      ${toc('10','Festivals for the Far-From-Home','Chhath &amp; Onam, for the children · Young Diasporas')}
      ${toc('11',"The Class of '83, Reunited","Kapil, Gavaskar &amp; Amarnath in Singapore · Sport")}
      ${toc('12','Money &amp; the Diaspora','CETA, FCNR and the new tax forms · Business')}
      ${toc('13','In Brief','Six things that also happened in August')}
    </div>
  </div>
  <span class="pnum l">Diaspora Dreams · The Monthly</span><span class="pnum r">02</span>
</div>`;

// ---------- FEATURE: migration package ----------
const migOpener = `
<div class="page">
  <div class="eyebrow">The Cover Story · Heritage</div>
  <h1 style="font-size:34pt;margin-top:8px">How Indians<br>Crossed the World</h1>
  <div class="rule" style="width:60mm;margin-top:10px"></div>
  <div style="margin-top:10px;max-width:150mm" class="lead">${condense('how-the-world-has-seen-india-diaspora-2026',520)}</div>
  <div style="margin-top:12px;height:96mm;border-radius:4px;overflow:hidden">
    <img class="h" src="${hero('how-the-world-has-seen-india-diaspora-2026')}" style="height:96mm">
  </div>
  <div class="src">${clean(bySlug['how-the-world-has-seen-india-diaspora-2026']?.hero_caption||'')}</div>
  <div style="margin-top:10px;font-family:Helvetica,Arial,sans-serif;font-size:9pt;color:#8a8378">Over the next pages: the five origin routes that made the modern Indian diaspora →</div>
  <span class="pnum l">Diaspora Dreams · The Monthly</span><span class="pnum r">03</span>
</div>`;

const origin = (slug) => {
  const a = bySlug[slug];
  const label = a.title.split(':')[0];
  return `<div style="border:1px solid #ddd3c2;border-radius:5px;overflow:hidden;background:#fff;display:flex;flex-direction:column">
    <div style="height:38mm;overflow:hidden"><img class="h" src="${hero(slug)}" style="height:38mm"></div>
    <div style="padding:9px 11px;flex:1;display:flex;flex-direction:column">
      <div class="wm" style="font-size:13pt;line-height:1.12">${a.title.replace(/^[^:]*:\s*/,'').replace(/^how /i,'How ')}</div>
      <div class="body" style="font-size:8.6pt;margin-top:6px;text-align:left;flex:1">${condense(slug,300)}</div>
    </div>
  </div>`;
};
const migGrid = (title,slugs,pnum) => `
<div class="page">
  <div class="kicker">How Indians Crossed the World · continued</div>
  <div class="rule" style="margin-top:4px"></div>
  <div style="display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:8mm;margin-top:8mm;height:240mm">
    ${slugs.map(origin).join('')}
  </div>
  <span class="pnum l">Diaspora Dreams · The Monthly</span><span class="pnum r">${pnum}</span>
</div>`;

const migA = migGrid('', ['indian-migration-to-america-origins-history','indian-migration-to-canada-komagata-maru-history','indian-migration-to-britain-history','indian-migration-to-the-gulf-history'], '04');
const migB = `
<div class="page">
  <div class="kicker">How Indians Crossed the World · continued</div>
  <div class="rule" style="margin-top:4px"></div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8mm;margin-top:8mm">
    ${origin('indian-migration-to-australia-history')}
    ${origin('girmitiyalogy-symposium-indentured-migration-september-2026')}
  </div>
  <div style="margin-top:10mm;background:#f1ece1;border-left:3px solid #c62f20;padding:10px 14px;border-radius:0 4px 4px 0">
    <div class="eyebrow">Also this month, in heritage</div>
    <div class="body" style="margin-top:5px;text-align:left"><b>‘Yah, Vah Desh To Nahin’</b> — Devendra Choubey's social journey through Mauritius — and <b>‘Itihaas ki Sarhadein’</b>, Rashmi Chaudhari and Choubey on the frontiers of history: two Hindi works on the indentured diaspora, reviewed on the site.</div>
  </div>
  <span class="pnum l">Diaspora Dreams · The Monthly</span><span class="pnum r">07</span>
</div>`;

// ---------- FEATURE: H-1B ----------
const h1b = `
<div class="page">
  <div class="eyebrow">The Big Story · Visas &amp; Law</div>
  <h1 style="font-size:30pt;margin-top:8px">The Year the H-1B<br>Got Dearer</h1>
  <div style="margin-top:10px;height:70mm;border-radius:4px;overflow:hidden"><img class="h" src="${hero('h1b-103265-dollar-fee-proposed-rule-indians-2026')}" style="height:70mm"></div>
  <div class="src">${clean(bySlug['h1b-103265-dollar-fee-proposed-rule-indians-2026']?.hero_caption||'The visa most of Indian tech abroad depends on grew costlier all month.')}</div>
  <div class="cols2" style="margin-top:10px">
    <p class="body">${condense('h1b-100000-dollar-fee-one-year-on-indians-2026',360)}</p>
    <p class="body" style="margin-top:6px">${condense('h1b-103265-dollar-fee-proposed-rule-indians-2026',360)}</p>
  </div>
  <div style="margin-top:10px;background:#1a1a1a;color:#f0c07a;border-radius:5px;padding:12px 16px">
    <div class="wm" style="font-size:17pt;line-height:1.15">"$103,265 — the figure DHS's new rule would attach to a single H-1B petition."</div>
  </div>
  <span class="pnum l">Diaspora Dreams · The Monthly</span><span class="pnum r">08</span>
</div>`;
const h1b2 = `
<div class="page">
  <div class="kicker">The Year the H-1B Got Dearer · continued</div>
  <div class="rule" style="margin-top:4px"></div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8mm;margin-top:8mm">
    <div>
      <div class="eyebrow">Renewals, too</div>
      <div class="wm" style="font-size:14pt;margin-top:5px">${title('h1b-l1-biometric-fee-renewals-september-2026-indians').replace(/:.*/,'')}</div>
      <p class="body" style="margin-top:6px;text-align:left">${condense('h1b-l1-biometric-fee-renewals-september-2026-indians',330)}</p>
    </div>
    <div>
      <div class="eyebrow">And the lottery changed</div>
      <div class="wm" style="font-size:14pt;margin-top:5px">${title('h1b-wage-based-weighted-selection-lottery-explained').replace(/\(.*/,'')}</div>
      <p class="body" style="margin-top:6px;text-align:left">${condense('h1b-wage-based-weighted-selection-lottery-explained',330)}</p>
    </div>
  </div>
  <div style="margin-top:10mm;height:74mm;border-radius:4px;overflow:hidden"><img class="h" src="${hero('h1b-wage-based-weighted-selection-lottery-explained')}" style="height:74mm"></div>
  <div class="src">Full guides to every change at diasporadreams.com/visas-law.</div>
  <span class="pnum l">Diaspora Dreams · The Monthly</span><span class="pnum r">09</span>
</div>`;

// ---------- CULTURE ----------
const cultureItem = (slug) => `<div>
  <div style="height:52mm;border-radius:4px;overflow:hidden"><img class="h" src="${hero(slug)}" style="height:52mm"></div>
  <div class="wm" style="font-size:14pt;margin-top:7px;line-height:1.15">${title(slug)}</div>
  <p class="body" style="margin-top:6px;text-align:left">${condense(slug,300)}</p>
</div>`;
const culture = `
<div class="page">
  <div class="eyebrow">Young Diasporas</div>
  <h1 style="font-size:26pt;margin-top:6px">Festivals for the Far-From-Home</h1>
  <p class="lead" style="margin-top:8px;max-width:150mm">The festivals a diaspora child may never have seen at their source — the Ganga at Chhath, Kerala at Onam — explained, plainly, for the next generation.</p>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8mm;margin-top:9mm">
    ${cultureItem('chhath-explained-diaspora-children')}
    ${cultureItem('onam-explained-diaspora-children')}
  </div>
  <span class="pnum l">Diaspora Dreams · The Monthly</span><span class="pnum r">10</span>
</div>`;

// ---------- SPORT ----------
const sport = `
<div class="page">
  <div class="eyebrow">Sport</div>
  <h1 style="font-size:28pt;margin-top:6px">${title('83-legends-tour-singapore-mariners-cricket-club').replace(/ for the.*/,'')}</h1>
  <div style="margin-top:10px;height:92mm;border-radius:4px;overflow:hidden"><img class="h" src="${hero('83-legends-tour-singapore-mariners-cricket-club')}" style="height:92mm"></div>
  <div class="src">${clean(bySlug['83-legends-tour-singapore-mariners-cricket-club']?.hero_caption||'')}</div>
  <p class="body" style="margin-top:10px;column-count:2;column-gap:8mm">${condense('83-legends-tour-singapore-mariners-cricket-club',620)}</p>
  <span class="pnum l">Diaspora Dreams · The Monthly</span><span class="pnum r">11</span>
</div>`;

// ---------- MONEY ----------
const moneyItem = (slug,tag) => `<div style="padding:9px 0;border-bottom:1px solid #ddd3c2">
  <div class="eyebrow" style="color:#8a8378">${tag}</div>
  <div class="wm" style="font-size:13pt;margin-top:3px">${title(slug)}</div>
  <p class="body" style="margin-top:5px;text-align:left">${condense(slug,300)}</p>
</div>`;
const money = `
<div class="page">
  <div class="eyebrow">Business · Money &amp; the Diaspora</div>
  <h1 style="font-size:26pt;margin-top:6px">The Fine Print of Sending, Trading, Banking</h1>
  <div class="rule" style="width:60mm;margin-top:10px"></div>
  <div style="margin-top:6mm">
    ${moneyItem('india-uk-free-trade-agreement-diaspora-2026','Trade')}
    ${moneyItem('rbi-fcnr-diaspora-deposit-window-september-2026','Deposits')}
    ${moneyItem('form-145-146-replaces-15ca-15cb-2026-nri','Tax paperwork')}
  </div>
  <span class="pnum l">Diaspora Dreams · The Monthly</span><span class="pnum r">12</span>
</div>`;

// ---------- BRIEFS ----------
const brief = (slug) => `<div style="padding:8px 0;border-bottom:1px solid #ddd3c2">
  <div class="wm" style="font-size:12pt;line-height:1.15">${title(slug)}</div>
  <p class="body" style="font-size:9pt;margin-top:4px;text-align:left">${excerpt(slug)}</p>
</div>`;
const briefs = `
<div class="page">
  <div style="display:flex;justify-content:space-between;align-items:baseline;border-bottom:2px solid #1a1a1a;padding-bottom:8px">
    <span class="wm" style="font-size:22pt">In Brief</span>
    <span class="kicker">Also in August</span>
  </div>
  <div style="column-count:2;column-gap:10mm;margin-top:8mm">
    ${['dunki-donkey-route-illegal-migration-diaspora-2026','us-september-2026-visa-bulletin-fy2027-reset-india','uae-golden-visa-expansion-indians-2026','indian-students-us-decline-2026-four-year-rule','opt-100000-dollar-fee-proposal-students-2026'].map(brief).join('')}
  </div>
  <span class="pnum l">Diaspora Dreams · The Monthly</span><span class="pnum r">13</span>
</div>`;

// ---------- BACK ----------
const back = `
<div class="page grad" style="display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center">
  <span class="dd" style="background:#faf8f4;color:#c62f20;font-size:14pt">DD</span>
  <div class="wm" style="font-size:30pt;margin-top:18px;color:#faf8f4;max-width:150mm;line-height:1.15">The diaspora isn't waiting to be discovered anymore. It's here — and it's writing.</div>
  <div style="margin-top:22px;font-family:Helvetica,Arial,sans-serif;font-size:10pt;letter-spacing:.14em;text-transform:uppercase;color:#f2c9a0">Diaspora Dreams · diasporadreams.com</div>
  <div style="margin-top:8px;font-family:Helvetica,Arial,sans-serif;font-size:9pt;color:#e9c6a8">The Monthly · September issue out soon</div>
</div>`;

const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>
${cover}${contents}${migOpener}${migA}${migB}${h1b}${h1b2}${culture}${sport}${money}${briefs}${back}
</body></html>`;

const OUT = `${os.homedir()}/Downloads`;
fs.writeFileSync('/tmp/aug-magazine.html', html);
const pdf = `${OUT}/DiasporaDreams-August-2026.pdf`;
execSync(`"${CHROME}" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="${pdf}" "file:///tmp/aug-magazine.html"`,{stdio:'ignore'});
console.log('✓ magazine PDF:', pdf);
console.log('  HTML bytes:', fs.statSync('/tmp/aug-magazine.html').size, '| PDF bytes:', fs.statSync(pdf).size);
