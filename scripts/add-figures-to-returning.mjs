/**
 * Add two inline figures to the OCI Returning to India piece.
 *
 *   Figure 1 — Indira Gandhi International Airport (Zoshua Colah / Unsplash).
 *     Placed after the introductory section and before
 *     'The 60-day window that decides your tax life'. Anchors the
 *     diaspora-arrival moment with which the piece opens.
 *
 *   Figure 2 — Container ship at port (Mika Baumeister / Unsplash).
 *     Placed inside the Transfer of Residence section, after the
 *     headline-numbers paragraph and before the practical workflow.
 *     Anchors the customs / shipping reality of the household relocation.
 *
 * Idempotent: re-running checks for the photographer's name before
 * inserting, so the script is safe to re-run.
 */
import { createClient } from "@libsql/client";

const db = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

const SLUG = "oci-returning-to-india-2026-guide";

const FIG_AIRPORT = `
<figure>
<img src="https://images.unsplash.com/photo-1727806211602-e8aef6df3f04?w=1400&q=80&auto=format&fit=crop" alt="Travellers walking through the concourse of Indira Gandhi International Airport, New Delhi." />
<figcaption>Indira Gandhi International Airport, New Delhi. The arrival hall a returning OCI walks through is the same physical room a first-time tourist does — but the family carrying the boarding passes is, for the next decade, going to be doing something fundamentally different. Photo: Zoshua Colah / Unsplash.</figcaption>
</figure>
`;

const FIG_PORT = `
<figure>
<img src="https://images.unsplash.com/photo-1634638023542-ece6e86710ec?w=1400&q=80&auto=format&fit=crop" alt="A container ship in a harbour with stacked containers and a city skyline in the background." />
<figcaption>A container terminal. The diaspora's household — twenty-three years of one of them, in the typical case — clears customs at the cargo port, not at the passenger airport. Photo: Mika Baumeister / Unsplash.</figcaption>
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

// Figure 1 — insert before 'The 60-day window'
const anchor1 = "## The 60-day window that decides your tax life";
if (!body.includes("Zoshua Colah")) {
  if (!body.includes(anchor1)) {
    console.error("Anchor not found:", anchor1);
    process.exit(1);
  }
  body = body.replace(anchor1, `${FIG_AIRPORT.trim()}\n\n${anchor1}`);
  console.log("✓ Inserted IGI Airport figure");
} else {
  console.log("• IGI Airport figure already present, skipped");
}

// Figure 2 — insert after the headline-numbers paragraph in Transfer of Residence,
//          before 'The ToR is a one-shot lifetime entitlement' paragraph.
const anchor2 = "The ToR is a **one-shot lifetime entitlement**";
if (!body.includes("Mika Baumeister")) {
  if (!body.includes(anchor2)) {
    console.error("Anchor not found:", anchor2);
    process.exit(1);
  }
  body = body.replace(anchor2, `${FIG_PORT.trim()}\n\n${anchor2}`);
  console.log("✓ Inserted container port figure");
} else {
  console.log("• Container port figure already present, skipped");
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
