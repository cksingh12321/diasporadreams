/**
 * build-weekly-reel.mjs — Reel = the EXACT "This Week in the Diaspora" carousel
 * slides, as a video. Each 1080x1350 PNG is placed pin-sharp on a 1080x1920 (9:16)
 * canvas with a soft blurred self-fill top/bottom (no hard bars). 0.5s crossfades.
 * Silent — add trending audio in-app.
 *   node scripts/build-weekly-carousel.mjs
 *   node scripts/build-weekly-reel.mjs
 */
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

const FFMPEG = "/opt/homebrew/bin/ffmpeg";
const SRC = `${os.homedir()}/Downloads/dd-weekly-2026-10-25/carousel`;
const OUT = `${os.homedir()}/Downloads/dd-weekly-2026-10-25`;

const W = 1080, H = 1920, FPS = 30, XF = 0.5;
// cover + close read fast; the six story slides hold longer so headline + context are readable.
const DURS = [3.8, 4.3, 4.2, 4.3, 4.2, 4.2, 4.5, 3.6];

const segs = DURS.map((dur, idx) => {
  const i = idx + 1;
  const png = path.join(SRC, `slide${i}.png`);
  if (!fs.existsSync(png)) { console.error(`missing ${png} — run the carousel builder first`); process.exit(1); }
  const seg = `/tmp/wk-slidevid${i}.mp4`;
  execSync(
    `${FFMPEG} -y -loop 1 -t ${dur} -i "${png}" -filter_complex ` +
    `"[0:v]scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},boxblur=30:1,eq=brightness=-0.05[bg];` +
    `[0:v]scale=${W}:-1[fg];` +
    `[bg][fg]overlay=(W-w)/2:(H-h)/2,format=yuv420p[v]" -map "[v]" -t ${dur} -r ${FPS} -c:v libx264 -pix_fmt yuv420p "${seg}"`,
    { stdio: "ignore" }
  );
  console.log(`slide ${i} -> segment (${dur}s)`);
  return seg;
});

const inputs = segs.map((f) => `-i "${f}"`).join(" ");
let fc = segs.map((_, i) => `[${i}:v]fps=${FPS},format=yuv420p,settb=AVTB[v${i}]`).join(";") + ";";
let prev = "[v0]", acc = DURS[0];
for (let k = 1; k < segs.length; k++) {
  const out = k === segs.length - 1 ? "[v]" : `[x${k}]`;
  fc += `${prev}[v${k}]xfade=transition=fade:duration=${XF}:offset=${(acc - XF).toFixed(3)}${out}`;
  fc += k === segs.length - 1 ? "" : ";";
  prev = `[x${k}]`; acc = acc + DURS[k] - XF;
}

const outMp4 = path.join(OUT, "weekly-2026-10-25-reel.mp4");
execSync(`${FFMPEG} -y ${inputs} -filter_complex "${fc}" -map "[v]" -c:v libx264 -profile:v high -pix_fmt yuv420p -r ${FPS} -movflags +faststart "${outMp4}"`, { stdio: "ignore" });
console.log(`Reel done (${acc.toFixed(1)}s, exact slides): ${outMp4}`);
