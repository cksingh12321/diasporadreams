import { createClient } from "@libsql/client";

const db = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

// Delete the 9 [PLACEHOLDER ...] articles + 1 sponsored placeholder
const placeholderSlugs = [
  "placeholder-cover-story",
  "placeholder-in-conversation-1",
  "placeholder-in-conversation-2",
  "placeholder-visas-h1b",
  "placeholder-business-founder",
  "placeholder-culture-film",
  "placeholder-politics-dispatch",
  "placeholder-travel-rail",
  "placeholder-study-abroad-universities",
  "placeholder-sponsored-1",
];

// Delete the 2 placeholder authors (the migration created its own author)
const placeholderAuthorSlugs = ["placeholder-author-1", "placeholder-author-2"];

// Delete the 3 placeholder Hall of Fame inductees
const placeholderHofSlugs = [
  "placeholder-inductee-1",
  "placeholder-inductee-2",
  "placeholder-inductee-3",
];

let removedArticles = 0;
for (const slug of placeholderSlugs) {
  const r = await db.execute({
    sql: "DELETE FROM articles WHERE slug = ?",
    args: [slug],
  });
  if (r.rowsAffected) removedArticles++;
}

let removedAuthors = 0;
for (const slug of placeholderAuthorSlugs) {
  const r = await db.execute({
    sql: "DELETE FROM authors WHERE slug = ?",
    args: [slug],
  });
  if (r.rowsAffected) removedAuthors++;
}

let removedHof = 0;
for (const slug of placeholderHofSlugs) {
  const r = await db.execute({
    sql: "DELETE FROM hall_of_fame WHERE slug = ?",
    args: [slug],
  });
  if (r.rowsAffected) removedHof++;
}

console.log(`Removed: ${removedArticles} articles, ${removedAuthors} authors, ${removedHof} Hall of Fame inductees.`);

// Final counts
const totals = await Promise.all([
  db.execute("SELECT COUNT(*) AS c FROM articles WHERE status='published'"),
  db.execute("SELECT COUNT(*) AS c FROM authors"),
  db.execute("SELECT COUNT(*) AS c FROM hall_of_fame"),
]);
console.log(`Final state:`);
console.log(`  Published articles:  ${totals[0].rows[0].c}`);
console.log(`  Authors:             ${totals[1].rows[0].c}`);
console.log(`  Hall of Fame:        ${totals[2].rows[0].c}`);
