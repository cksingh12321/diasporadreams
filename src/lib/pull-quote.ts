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
    "The diaspora family that treats Indian tax as a once-a-year scramble in April pays in convenience and often in cash. The one that treats it as a year-round documentation regime does not.",
  source: "The OCI's Guide to India · Part 3 — Tax for the OCI cardholder",
  href: "/article/oci-tax-india-2026-guide",
};
