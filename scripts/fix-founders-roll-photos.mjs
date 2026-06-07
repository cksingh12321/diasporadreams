/**
 * Correct the eight Founders' Roll photo URLs whose guessed filenames
 * did not resolve. Each replacement is a verified Wikimedia Commons
 * file with a HEAD-checked Special:FilePath URL.
 */
import { createClient } from "@libsql/client";

const db = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

const wm = (filename) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(filename)}?width=900`;

const FIXES = [
  ["cheddi-jagan",                  wm("President Cheddi Jagan.png")],
  ["lakshmi-mittal",                wm("Lakshmi Mittal LM.jpg")],
  ["subrahmanyan-chandrasekhar",    wm("Subrahmanyan Chandrasekhar.jpg")],
  ["har-gobind-khorana",            wm("Har Gobind Khorana.jpg")],
  ["venkatraman-ramakrishnan",      wm("Venki Ramakrishnan.jpg")],
  ["jhumpa-lahiri",                 wm("Jhumpa Lahiri Mantova.jpg")],
  ["mira-nair",                     wm("Mira Nair.jpg")],
  ["anish-kapoor",                  wm("Anish Kapoor 01.jpg")],
];

for (const [slug, url] of FIXES) {
  // HEAD-check the URL before writing
  let status;
  try {
    const r = await fetch(url, { method: "HEAD", redirect: "follow" });
    status = r.status;
  } catch (e) {
    status = "err";
  }
  if (status !== 200) {
    console.error(`✗ ${slug}: ${status}  ${url}`);
    continue;
  }
  await db.execute({
    sql: "UPDATE hall_of_fame SET photo_url = ? WHERE slug = ?",
    args: [url, slug],
  });
  console.log(`✓ ${slug}  ${status}`);
}

console.log("\nDone.");
