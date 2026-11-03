/**
 * build-priya-reel.mjs — Reel for the Priya Mani interview: the EXACT approved
 * carousel slides, animated, with a ~4s segment of Priya's own "my book SPICED
 * just arrived" clip woven in after the book slide. Each 1080x1350 slide sits on
 * a blurred self-fill 1080x1920 canvas; the clip (already 9:16) is scaled to fill
 * with the DD brand bar overlaid. 0.5s crossfades. Silent (add audio in-app).
 *   cp ~/Downloads/*SPICED*.mp4 /tmp/priya-clip.mp4   # done by the run wrapper
 *   node scripts/build-priya-reel.mjs
 */
import { execSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";

const FF="/opt/homebrew/bin/ffmpeg";
const CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const ROOT='/Users/chandankumarsingh/diasporadream';
const SRC=`${os.homedir()}/Downloads/dd-priya-carousel`;
const OUT=SRC;
const CLIP="/tmp/priya-clip.mp4";
const W=1080,H=1920,FPS=30,XF=0.5;

// transparent brand-bar overlay for the video clip (matches the slides' top bar)
const seal64=fs.readFileSync(`${ROOT}/public/brand/logo-seal.png`).toString('base64');
fs.writeFileSync('/tmp/priya-bar.html',`<!doctype html><html><head><meta charset="utf-8"><style>
*{margin:0;box-sizing:border-box}html,body{width:1080px;height:1920px}body{background:transparent;font-family:Georgia,serif}
.scrim{position:absolute;top:0;left:0;right:0;height:320px;background:linear-gradient(180deg,rgba(8,6,4,.7),rgba(8,6,4,0))}
.bar{position:absolute;top:150px;left:76px;right:76px;display:flex;align-items:center;justify-content:space-between}
.l{display:flex;align-items:center;gap:20px}.l img{width:78px;height:78px;border-radius:12px}
.wm{font-weight:700;font-size:38px;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.85)}.wm span{color:#f0d9a8}
.tag{font-family:'Helvetica Neue',Arial,sans-serif;font-size:22px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.9)}
</style></head><body><div class="scrim"></div><div class="bar"><div class="l"><img src="data:image/png;base64,${seal64}"><span class="wm">Diaspora <span>Dreams</span></span></div><span class="tag">In Conversation</span></div></body></html>`);
execSync(`"${CHROME}" --headless=new --disable-gpu --hide-scrollbars --default-background-color=00000000 --force-device-scale-factor=1 --window-size=1080,1920 --screenshot=/tmp/priya-bar.png "file:///tmp/priya-bar.html"`,{stdio:'ignore'});

const segs=[
 {t:'img',src:`${SRC}/slide1.png`,dur:3.6},
 {t:'img',src:`${SRC}/slide2.png`,dur:3.6},
 {t:'clip',src:CLIP,in:0.8,dur:6.8},
 {t:'img',src:`${SRC}/slide3.png`,dur:4.3},
 {t:'img',src:`${SRC}/slide4.png`,dur:3.9},
 {t:'img',src:`${SRC}/slide5.png`,dur:4.3},
 {t:'img',src:`${SRC}/slide6.png`,dur:3.9},
 {t:'img',src:`${SRC}/slide7.png`,dur:4.3},
 {t:'img',src:`${SRC}/slide8.png`,dur:3.8},
];

const files=segs.map((s,i)=>{
  const out=`/tmp/priya-seg${i}.mp4`;
  if(s.t==='img'){
    execSync(`${FF} -y -loop 1 -t ${s.dur} -i "${s.src}" -filter_complex "[0:v]scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},boxblur=30:1,eq=brightness=-0.05[bg];[0:v]scale=${W}:-1[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2,format=yuv420p[v]" -map "[v]" -t ${s.dur} -r ${FPS} -c:v libx264 -pix_fmt yuv420p "${out}"`,{stdio:'ignore'});
  } else {
    execSync(`${FF} -y -ss ${s.in} -t ${s.dur} -i "${s.src}" -i /tmp/priya-bar.png -filter_complex "[0:v]scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H}[v0];[v0][1:v]overlay=0:0,format=yuv420p[v]" -map "[v]" -an -t ${s.dur} -r ${FPS} -c:v libx264 -pix_fmt yuv420p "${out}"`,{stdio:'ignore'});
  }
  console.log(`seg ${i} (${s.t}, ${s.dur}s)`);
  return out;
});

const inputs=files.map(f=>`-i "${f}"`).join(" ");
const DURS=segs.map(s=>s.dur);
let fc=files.map((_,i)=>`[${i}:v]fps=${FPS},format=yuv420p,settb=AVTB[v${i}]`).join(";")+";";
let prev="[v0]",acc=DURS[0];
for(let k=1;k<files.length;k++){
  const o=k===files.length-1?"[v]":`[x${k}]`;
  fc+=`${prev}[v${k}]xfade=transition=fade:duration=${XF}:offset=${(acc-XF).toFixed(3)}${o}`;
  fc+=k===files.length-1?"":";";
  prev=`[x${k}]`;acc=acc+DURS[k]-XF;
}
const silent=`/tmp/priya-reel-silent.mp4`;
execSync(`${FF} -y ${inputs} -filter_complex "${fc}" -map "[v]" -c:v libx264 -profile:v high -pix_fmt yuv420p -r ${FPS} -movflags +faststart "${silent}"`,{stdio:'ignore'});

// mux the clip's own audio (Priya's voice) in at the clip's timeline position; rest stays silent
const clipIdx=segs.findIndex(s=>s.t==='clip');
const starts=[0]; for(let i=1;i<segs.length;i++) starts[i]=starts[i-1]+DURS[i-1]-XF;
const clipStart=starts[clipIdx], cin=segs[clipIdx].in, cdur=segs[clipIdx].dur, delay=Math.round(clipStart*1000);
const outMp4=`${OUT}/priya-spiced-reel.mp4`;
execSync(`${FF} -y -i "${silent}" -i "${CLIP}" -filter_complex "[1:a]atrim=start=${cin}:end=${(cin+cdur).toFixed(2)},asetpts=PTS-STARTPTS,adelay=${delay}|${delay},apad[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 160k -shortest -movflags +faststart "${outMp4}"`,{stdio:'ignore'});
console.log(`Reel: ${outMp4} (${acc.toFixed(1)}s, Priya's voice @ ${clipStart.toFixed(1)}-${(clipStart+cdur).toFixed(1)}s)`);
