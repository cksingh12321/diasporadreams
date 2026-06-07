/**
 * Add two inline figures to the Canada cap cover story body.
 *
 *   Figure 1 — Parliament Hill (Ottawa), Benoit Debaix / Unsplash.
 *     Placed after the 'The cap that was supposed to be modest' section,
 *     before 'The approval rate that nobody is talking about'.
 *
 *   Figure 2 — Trinity College Dublin campanile, Rubina Ajdary / Unsplash.
 *     Placed within 'Where Indian students are going instead', after the
 *     Republic of Ireland paragraph.
 *
 * Both are Unsplash-licensed real photographs with named photographers,
 * consistent with the publication's stated policy of no AI-generated
 * imagery in editorial pieces.
 *
 * Idempotent: re-running replaces the body_md with the same content.
 */
import { createClient } from "@libsql/client";

const db = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

const SLUG = "canada-international-student-cap-indian-students-2026-cover";

const FIG_OTTAWA = `
<figure>
<img src="https://images.unsplash.com/photo-1613059488547-0fc691db5231?w=1400&q=80&auto=format&fit=crop" alt="Parliament Hill, Ottawa, under a clouded sky." />
<figcaption>Parliament Hill, Ottawa. The 2024 student-permit cap was announced as a managed reduction. The application data that followed told a different story. Photo: Benoit Debaix / Unsplash.</figcaption>
</figure>
`;

const FIG_DUBLIN = `
<figure>
<img src="https://images.unsplash.com/photo-1651348317504-9513c52e155c?w=1400&q=80&auto=format&fit=crop" alt="The campanile at Trinity College Dublin against a bright sky." />
<figcaption>The campanile at Trinity College Dublin. Indian-student numbers in Ireland have climbed from approximately 700 a decade ago to over 9,000 today — the surprise winner of the post-cap European corridor. Photo: Rubina Ajdary / Unsplash.</figcaption>
</figure>
`;

const existing = await db.execute({
  sql: "SELECT body_md FROM articles WHERE slug = ?",
  args: [SLUG],
});

if (existing.rows.length === 0) {
  console.error("Article not found:", SLUG);
  process.exit(1);
}

let body = existing.rows[0].body_md;

// Marker 1: insert Parliament Hill figure between the two sections.
const beforeApprovalRate = "## The approval rate that nobody is talking about";
if (!body.includes("Benoit Debaix")) {
  body = body.replace(
    beforeApprovalRate,
    `${FIG_OTTAWA.trim()}\n\n${beforeApprovalRate}`
  );
  console.log("✓ Inserted Parliament Hill figure");
} else {
  console.log("• Parliament Hill figure already present, skipped");
}

// Marker 2: insert Trinity College Dublin figure right after the Ireland paragraph.
const irelandParagraphEnd = "[opened in January](https://www.dfa.ie/our-role-policies/international-priorities/education/government-of-ireland-international-education-scholarships/).";
if (!body.includes("Rubina Ajdary")) {
  body = body.replace(
    irelandParagraphEnd,
    `${irelandParagraphEnd}\n\n${FIG_DUBLIN.trim()}`
  );
  console.log("✓ Inserted Trinity College Dublin figure");
} else {
  console.log("• Trinity College Dublin figure already present, skipped");
}

const r = await db.execute({
  sql: "UPDATE articles SET body_md = ?, updated_at = CURRENT_TIMESTAMP WHERE slug = ? RETURNING slug",
  args: [body, SLUG],
});
if (r.rows.length) {
  console.log("✓ Updated article body");
  console.log(`  https://diasporadream.com/article/${SLUG}`);
} else {
  console.error("✗ Update returned no rows");
  process.exit(1);
}
