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
    "Most diaspora families do not have these conversations until the funeral. By then the deceased's voice is no longer in the room, and what is left is paperwork, and grief, and a brother-in-law who has theories about what your father would have wanted.",
  source: "The OCI's Guide to India · Part 4 — Inheritance, wills, and the OCI estate",
  href: "/article/oci-inheritance-wills-india-2026-guide",
};
