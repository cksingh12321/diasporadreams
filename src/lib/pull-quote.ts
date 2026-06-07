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
    "Canada is no longer the safer-than-the-United-States bet. It is, in approval-rate terms, harder than the United States. The dream that the 2010s constructed will need to be re-imagined for the conditions of the 2030s.",
  source: "Cover · Canada, two years after the cap",
  href: "/article/canada-international-student-cap-indian-students-2026-cover",
};
