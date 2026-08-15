/**
 * build-india-image-reel.mjs — Reel = the EXACT carousel slides, as a video.
 *
 * No re-design. Each of the 9 approved carousel PNGs (1080x1350) is placed,
 * pin-sharp and unaltered, centred on a 1080x1920 (9:16) canvas, with a soft
 * blurred copy of the same slide filling top/bottom (no hard bars). Slides
 * crossfade (0.5s). Silent — add trending audio in-app.
 *
 * Run the carousel builder FIRST, then this:
 *   node scripts/build-india-image-carousel.mjs
 *   node scripts/build-india-image-reel.mjs
 *
 * Source PNGs: ~/Downloads/dd-india-image-carousel/slide1..9.png
 * Output: public/brand/social/india-image-world-reel.mp4  (gitignored)
 */
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

const FFMPEG = "/opt/homebrew/bin/ffmpeg";
const SRC = `${os.homedir()}/Downloads/dd-india-image-carousel`;
const OUT = path.join(process.cwd(), "public/brand/social");
fs.mkdirSync(OUT, { recursive: true });

const W = 1080, H = 1920, FPS = 30, XF = 0.5;
// Photo slides (1,9) read fast; the dense text slides (2–8) hold longer.
const DURS = [3.0, 3.6, 3.6, 3.6, 3.6, 3.6, 3.6, 3.6, 3.4];

const segs = DURS.map((dur, idx) => {
  const i = idx + 1;
  const png = path.join(SRC, `slide${i}.png`);
  if (!fs.existsSync(png)) { console.error(`missing ${png} — run the carousel builder first`); process.exit(1); }
  const seg = `/tmp/iiw-slidevid${i}.mp4`;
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

const outMp4 = path.join(OUT, "india-image-world-reel.mp4");
execSync(`${FFMPEG} -y ${inputs} -filter_complex "${fc}" -map "[v]" -c:v libx264 -profile:v high -pix_fmt yuv420p -r ${FPS} -movflags +faststart "${outMp4}"`, { stdio: "ignore" });
console.log(`Reel done (${acc.toFixed(1)}s, exact slides): ${outMp4}`);
