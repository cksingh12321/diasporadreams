/**
 * Homepage pull-quote — a curated extracted line from a recent piece,
 * used to break the Latest grid and showcase the publication's voice.
 *
 * Rotate this whenever a piece is published with a sentence that earns
 * its own real-estate. The link points readers from the quote back to
 * the source article.
 */

export type PullQuote = {
  /** The extracted quote — keep it punchy, ideally under 40 words */
  quote: string;
  /** Source article identifier shown beneath the quote */
  source: string;
  /** Link to the source article */
  href: string;
};

export const CURRENT_PULL_QUOTE: PullQuote = {
  quote:
    "The pathways exist. They are well-defined. They are spread across four different schemes, two different examination systems, and a critical distinction — based on when the OCI card was issued — that splits the rule book in two.",
  source: "The OCI's Guide to India · Part 2 — Premier Indian institutes",
  href: "/article/oci-students-indian-institutes-iit-aiims-ashoka-jgu-2026-guide",
};
