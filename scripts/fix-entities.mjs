import { createClient } from "@libsql/client";

const db = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

function decode(s) {
  if (!s) return s;
  return s
    // Numeric entities like &#038; &#8217; &#x27;
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(parseInt(n, 10)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, n) => String.fromCharCode(parseInt(n, 16)))
    // Common named entities
    .replace(/&nbsp;/g, " ")
    .replace(/&hellip;/g, "…")
    .replace(/&mdash;/g, "—")
    .replace(/&ndash;/g, "–")
    .replace(/&ldquo;/g, "“")
    .replace(/&rdquo;/g, "”")
    .replace(/&lsquo;/g, "‘")
    .replace(/&rsquo;/g, "’")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

const rows = (await db.execute("SELECT id, title, excerpt, hero_caption FROM articles")).rows;
let fixed = 0;
for (const r of rows) {
  const t1 = decode(r.title);
  const t2 = r.excerpt ? decode(r.excerpt) : r.excerpt;
  const t3 = r.hero_caption ? decode(r.hero_caption) : r.hero_caption;
  if (t1 !== r.title || t2 !== r.excerpt || t3 !== r.hero_caption) {
    await db.execute({
      sql: "UPDATE articles SET title = ?, excerpt = ?, hero_caption = ? WHERE id = ?",
      args: [t1, t2, t3, r.id],
    });
    fixed++;
  }
}
console.log(`Fixed entities on ${fixed} article(s)`);
