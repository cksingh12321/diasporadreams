#!/usr/bin/env node
/**
 * Ping IndexNow (→ Bing / Yandex → ChatGPT Search & Copilot) for one or more
 * URLs. Use this after the direct-to-Turso publishing scripts, which bypass
 * the admin server action that normally fires the ping automatically.
 *
 * Usage:
 *   node scripts/indexnow-ping.mjs <url-or-path> [<url-or-path> ...]
 *
 *   # full URLs or bare paths both work (paths are resolved against the
 *   # production host):
 *   node scripts/indexnow-ping.mjs /article/us-remittance-tax-2026-nri-india-who-pays
 *   node scripts/indexnow-ping.mjs https://diasporadreams.com/ /series
 *
 *   # no args → pings the core surfaces (home, series, sitemaps land page):
 *   node scripts/indexnow-ping.mjs
 *
 * The key here MUST match src/lib/indexnow.ts and public/<key>.txt.
 */

const BASE = "https://diasporadreams.com";
const KEY = "c2ca29b4360a2b60149f5cd2458bb9fa";
const ENDPOINT = "https://api.indexnow.org/indexnow";

const DEFAULTS = ["/", "/series", "/in-conversation", "/hall-of-fame"];

function toAbsolute(arg) {
  if (arg.startsWith("http://") || arg.startsWith("https://")) return arg.replace(/\/$/, "") || arg;
  return `${BASE}${arg.startsWith("/") ? arg : `/${arg}`}`;
}

const args = process.argv.slice(2);
const raw = args.length ? args : DEFAULTS;
const urlList = Array.from(new Set(raw.map(toAbsolute).filter((u) => u.startsWith(BASE))));

if (urlList.length === 0) {
  console.error("No eligible URLs (must be on " + BASE + ").");
  process.exit(1);
}

const body = {
  host: "diasporadreams.com",
  key: KEY,
  keyLocation: `${BASE}/${KEY}.txt`,
  urlList,
};

console.log(`Submitting ${urlList.length} URL(s) to IndexNow:`);
for (const u of urlList) console.log("  •", u);

const res = await fetch(ENDPOINT, {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(body),
});

const text = await res.text();
console.log(`\nIndexNow responded: HTTP ${res.status}${text ? ` — ${text}` : ""}`);
// 200 = accepted, 202 = accepted/pending validation. Anything else is a problem.
process.exit(res.status === 200 || res.status === 202 ? 0 : 1);
