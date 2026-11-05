/**
 * build-la-card.mjs — single 1080x1350 follow-up card: the LA mayor race, called.
 * Nithya Raman (PD, L.A. City Council) projected to defeat Karen Bass. Honest about
 * projection vs certification. Same brand system as the midterm carousel.
 *   node scripts/build-la-card.mjs
 */
import fs from "node:fs";
import { execSync } from "node:child_process";
import os from "node:os";

const CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const ROOT='/Users/chandankumarsingh/diasporadream';
const PIC=`${os.homedir()}/Downloads/midterm-pics`;
const OUT=`${os.homedir()}/Downloads/dd-midterm-carousel`;
fs.mkdirSync(OUT,{recursive:true});
const b64=(p)=>"data:image/"+(p.endsWith('png')?'png':'jpeg')+";base64,"+fs.readFileSync(p).toString('base64');
const seal=b64(`${ROOT}/public/brand/logo-seal.png`);
const raman=b64(`${PIC}/raman.jpg`);

const css=`
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1350px;overflow:hidden}
body{font-family:Georgia,'Times New Roman',serif;position:relative}
.pstage{position:absolute;inset:0;width:1080px;height:1350px;overflow:hidden}
.pimg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 22%}
.pscrim-top{position:absolute;top:0;left:0;right:0;height:360px;background:linear-gradient(180deg,rgba(8,6,4,.82),rgba(8,6,4,0))}
.pscrim-bot{position:absolute;left:0;right:0;bottom:0;height:1120px;background:linear-gradient(180deg,rgba(8,6,4,0) 0%,rgba(8,6,4,.62) 40%,rgba(8,6,4,.98) 100%)}
.pbrand{position:absolute;top:70px;left:76px;right:76px;display:flex;align-items:center;justify-content:space-between}
.pbl{display:flex;align-items:center;gap:20px}
.pseal{width:78px;height:78px;border-radius:12px;box-shadow:0 4px 16px rgba(0,0,0,.45)}
.pwm{font-weight:700;font-size:35px;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.8)}
.pwm span{color:#f0d9a8}
.ptag{font-family:'Helvetica Neue',Arial,sans-serif;font-size:21px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.9)}
.pbot{position:absolute;left:76px;right:76px;bottom:90px}
.pchip{display:inline-block;font-family:'Helvetica Neue',Arial,sans-serif;font-size:23px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#fff;background:#2f6d4f;padding:11px 19px;border-radius:5px;margin-bottom:26px}
.phead{font-weight:700;line-height:1.05;letter-spacing:-.01em;color:#f4c66a;text-shadow:0 3px 22px rgba(0,0,0,.92);font-size:66px}
.psub{margin-top:24px;font-size:38px;line-height:1.36;color:#fff;font-weight:400;text-shadow:0 2px 16px rgba(0,0,0,.96)}
.pnote{margin-top:22px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:21px;color:#ece4d6;opacity:.86;text-shadow:0 1px 8px rgba(0,0,0,.9)}
.pcredit{margin-top:8px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:19px;color:#ece4d6;opacity:.74;text-shadow:0 1px 8px rgba(0,0,0,.9)}
.phandle{margin-top:24px;font-size:28px;font-weight:700;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.95)}
`;

const html=`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head>
<body><div class="pstage">
<img class="pimg" src="${raman}" alt="">
<div class="pscrim-top"></div><div class="pscrim-bot"></div>
<div class="pbrand"><div class="pbl"><img class="pseal" src="${seal}"><span class="pwm">Diaspora <span>Dreams</span></span></div><span class="ptag">US Midterms 2026</span></div>
<div class="pbot">
  <div class="pchip">Called · Los Angeles</div>
  <div class="phead">Los Angeles elects an<br>Indian-origin mayor.</div>
  <div class="psub">Nithya Raman &mdash; born in Kerala &mdash; is projected to defeat incumbent Karen Bass, about 52% to 48%, becoming LA&rsquo;s first Asian-American mayor and the first of Indian origin to lead America&rsquo;s second-largest city.</div>
  <div class="pnote">Projected winner (Decision Desk HQ); LA County&rsquo;s official count continues.</div>
  <div class="pcredit">Photo: L.A. City Council (public domain).</div>
  <div class="phandle">Read the full story &rarr; link in bio &nbsp;·&nbsp; @diaspora_dreams_</div>
</div>
</div></body></html>`;

fs.writeFileSync('/tmp/dd-la-card.html',html);
execSync(`"${CHROME}" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=1080,1350 --screenshot="${OUT}/la-called-card.png" "file:///tmp/dd-la-card.html"`,{stdio:'ignore'});
console.log("✓ la-called-card.png ->",OUT);
