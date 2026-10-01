/**
 * build-adrian-reel.mjs — Reel = the EXACT approved carousel slides, as a video.
 *
 * No re-design. Each of the 8 approved carousel PNGs (1080x1350) is placed,
 * pin-sharp and unaltered, centred on a 1080x1920 (9:16) canvas, with a soft
 * blurred copy of the same slide filling the top/bottom so there are no hard
 * bars. Slides crossfade (0.5s). Silent — add trending audio in-app.
 *
 * Run the carousel builder FIRST (it writes the PNGs), then this:
 *   node scripts/build-adrian-carousel.mjs
 *   node scripts/build-adrian-reel.mjs
 *
 * Source PNGs + output MP4 both live in ~/Downloads/dd-adrian-abraham-carousel/
 * (all deliverables in one folder). The MP4 is a local hand-off — not committed.
 */
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

const FFMPEG = "/opt/homebrew/bin/ffmpeg";
const DIR = `${os.homedir()}/Downloads/dd-adrian-abraham-carousel`;
const SRC = DIR, OUT = DIR;

const W = 1080, H = 1920, FPS = 30, XF = 0.5;
// Photo cover (1) + CTA (8) read fast; the dense digest slides hold longer.
const DURS = [3.6, 4.4, 4.4, 4.4, 4.4, 4.4, 4.4, 3.8];

const segs = DURS.map((dur, idx) => {
  const i = idx + 1;
  const png = path.join(SRC, `slide${i}.png`);
  if (!fs.existsSync(png)) { console.error(`missing ${png} — run the carousel builder first`); process.exit(1); }
  const seg = `/tmp/ad-slidevid${i}.mp4`;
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

const outMp4 = path.join(OUT, "adrian-abraham-reel.mp4");
execSync(`${FFMPEG} -y ${inputs} -filter_complex "${fc}" -map "[v]" -c:v libx264 -profile:v high -pix_fmt yuv420p -r ${FPS} -movflags +faststart "${outMp4}"`, { stdio: "ignore" });
console.log(`Reel done (${acc.toFixed(1)}s, exact slides): ${outMp4}`);
