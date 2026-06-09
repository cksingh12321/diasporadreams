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
    "It is not arrival. It is something like return — a word the English language uses thinly. The diaspora has its own word for it; everyone uses a different one.",
  source: "The OCI's Guide to India · Part 5 — Returning to India",
  href: "/article/oci-returning-to-india-2026-guide",
};
