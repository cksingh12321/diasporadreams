/**
 * Make the breakout '83 Legends Tour page (185 clicks / 3mo, zero in-body links)
 * work harder: add one inline Singapore-heritage link + a trailing cricket-diaspora
 * "Related" line so it passes authority onward before the event spike fades.
 * Idempotent.
 */
import { createClient } from "@libsql/client";
const db = createClient({ url: process.env.TURSO_DATABASE_URL, authToken: process.env.TURSO_AUTH_TOKEN });
async function run(sql, args = []) {
  for (let i = 0; i < 6; i++) {
    try { return await db.execute({ sql, args }); }
    catch (e) { if (i === 5) throw e; await new Promise(r => setTimeout(r, 3000)); }
  }
}
const slug = "83-legends-tour-singapore-mariners-cricket-club";
const now = new Date().toISOString();
const r = await run("SELECT body_md FROM articles WHERE slug=?", [slug]);
let body = r.rows[0].body_md;

// 1. inline contextual link — Singapore as a diaspora hub
const from = "Singapore is one of the diaspora's great hubs and";
const to = "Singapore is [one of the diaspora's great hubs](/article/temples-diaspora-sri-mariamman-singapore) and";
if (body.includes(from) && !body.includes("/article/temples-diaspora-sri-mariamman-singapore")) body = body.replace(from, to);

// 2. trailing cricket-diaspora "Related" line
const rel = "*Related: the diaspora's own game — [how Indians took cricket to America, Canada and the Gulf](/article/diaspora-cricket-usa-canada-uae-teams-2026).*";
if (!body.includes("/article/diaspora-cricket-usa-canada-uae-teams-2026")) body = body.trimEnd() + "\n\n" + rel;

await run("UPDATE articles SET body_md=?, updated_at=? WHERE slug=?", [body, now, slug]);
const links = (body.match(/\/article\/[a-z0-9-]+/g) || []);
console.log("✓ '83 piece now links to:", links.join(", ") || "(none)");
