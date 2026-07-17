#!/usr/bin/env node
/**
 * build-oci-handbook.mjs — regenerate the subscriber lead magnet.
 *
 * Renders scripts/oci-handbook.src.html (with the DD seal logo inlined) to
 * public/downloads/oci-holders-2026-handbook.pdf via headless Chrome. The PDF
 * is the free gift given to everyone who joins The Monthly; it is served as a
 * static asset and MUST be committed to git (Vercel builds 404 uncommitted
 * public/ assets). Edit the .src.html, run this, and commit the new PDF.
 *
 *   node scripts/build-oci-handbook.mjs
 *
 * Requires Google Chrome at the macOS default path.
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const OUT = join(ROOT, "public/downloads/oci-holders-2026-handbook.pdf");

const logo = readFileSync(join(ROOT, "public/brand/logo-seal.png")).toString("base64");
const html = readFileSync(join(ROOT, "scripts/oci-handbook.src.html"), "utf8")
  .replace("LOGO_PLACEHOLDER", `data:image/png;base64,${logo}`);

const tmp = join(tmpdir(), "oci-handbook.final.html");
writeFileSync(tmp, html);

mkdirSync(join(ROOT, "public/downloads"), { recursive: true });
execFileSync(CHROME, [
  "--headless=new",
  "--disable-gpu",
  "--no-pdf-header-footer",
  `--print-to-pdf=${OUT}`,
  `file://${tmp}`,
], { stdio: "inherit" });

console.log(`Wrote ${OUT}`);
