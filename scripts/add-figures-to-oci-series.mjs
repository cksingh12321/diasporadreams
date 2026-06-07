/**
 * Add one inline figure to each of the four published OCI's Guide pieces.
 *
 *   Part 1 (Property)      — Punjab farmland (yuvraj Singh / Unsplash),
 *                            at the close of the agricultural-land section.
 *   Part 2 (Institutes)    — Ashoka University (Shashank Raghuvanshi /
 *                            Unsplash), before the private liberal arts
 *                            pathway section.
 *   Part 3 (Tax)           — Indian rupee notes (rupixen / Unsplash),
 *                            inside the repatriation discussion.
 *   Part 4 (Inheritance)   — A traditional Indian house with arched
 *                            doorways (Arcchisman Sinha / Unsplash),
 *                            before the two-jurisdiction section.
 *
 * All four are real photographs by named photographers under the
 * Unsplash License — consistent with the publication's editorial
 * standard on imagery.
 *
 * Idempotent: each insertion checks for the photographer's name before
 * inserting, so re-running is safe.
 */
import { createClient } from "@libsql/client";

const db = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

const insertions = [
  {
    slug: "oci-property-rights-india-2026-guide",
    photographer: "yuvraj Singh",
    figure: `
<figure>
<img src="https://images.unsplash.com/photo-1714466630463-877cef3f8a28?w=1400&q=80&auto=format&fit=crop" alt="A tractor drives through a wheat field in Punjab." />
<figcaption>Punjab farmland. Agricultural land sits on the other side of a line OCI cardholders cannot cross — not by direct purchase, not by company interposition, not even with prior RBI approval. Photo: yuvraj Singh / Unsplash.</figcaption>
</figure>
`,
    anchor: "## The 2021 case that nearly broke things",
    insertBefore: true,
  },
  {
    slug: "oci-students-indian-institutes-iit-aiims-ashoka-jgu-2026-guide",
    photographer: "Shashank Raghuvanshi",
    figure: `
<figure>
<img src="https://images.unsplash.com/photo-1680084521816-cc1ad0433ceb?w=1400&q=80&auto=format&fit=crop" alt="A large white building on a wide grassy campus." />
<figcaption>Ashoka University, Sonipat. The diaspora-friendly default for the new wave of private liberal arts admissions — direct application, no JEE Advanced, SAT scores accepted. Photo: Shashank Raghuvanshi / Unsplash.</figcaption>
</figure>
`,
    anchor: "## Pathway 4 — direct application to private liberal arts universities",
    insertBefore: true,
  },
  {
    slug: "oci-tax-india-2026-guide",
    photographer: "rupixen",
    figure: `
<figure>
<img src="https://images.unsplash.com/photo-1565371767810-ef913a6c8315?w=1400&q=80&auto=format&fit=crop" alt="A close-up of Indian rupee banknotes." />
<figcaption>Indian rupee notes. Repatriation of an OCI's sale proceeds, dividends, or rental income out of India runs up to US$1 million per financial year through the seller's NRO account — subject to Form 15CA and Form 15CB. Photo: rupixen / Unsplash.</figcaption>
</figure>
`,
    anchor: "## Five practical pitfalls",
    insertBefore: true,
  },
  {
    slug: "oci-inheritance-wills-india-2026-guide",
    photographer: "Arcchisman Sinha",
    figure: `
<figure>
<img src="https://images.unsplash.com/photo-1773832017663-dbf85d23d5d4?w=1400&q=80&auto=format&fit=crop" alt="A weathered Indian house with arched doorways and windows." />
<figcaption>A traditional Indian house, the kind that often sits at the centre of a diaspora estate. For most families, the ancestral home is the single largest asset — and the one where intestate succession produces the longest disputes. Photo: Arcchisman Sinha / Unsplash.</figcaption>
</figure>
`,
    anchor: "## The two-jurisdiction problem",
    insertBefore: true,
  },
];

for (const { slug, photographer, figure, anchor, insertBefore } of insertions) {
  const existing = await db.execute({
    sql: "SELECT body_md FROM articles WHERE slug = ?",
    args: [slug],
  });
  if (existing.rows.length === 0) {
    console.error(`✗ Not found: ${slug}`);
    continue;
  }
  let body = existing.rows[0].body_md;
  if (body.includes(photographer)) {
    console.log(`• ${slug}: ${photographer} figure already present, skipped`);
    continue;
  }
  if (!body.includes(anchor)) {
    console.error(`✗ Anchor not found in ${slug}: '${anchor}'`);
    continue;
  }
  const replacement = insertBefore
    ? `${figure.trim()}\n\n${anchor}`
    : `${anchor}\n\n${figure.trim()}`;
  body = body.replace(anchor, replacement);
  await db.execute({
    sql: "UPDATE articles SET body_md = ?, updated_at = CURRENT_TIMESTAMP WHERE slug = ?",
    args: [body, slug],
  });
  console.log(`✓ ${slug}: inserted ${photographer} figure`);
}

console.log("\nDone. Refresh any article page to see the new figures render.");
