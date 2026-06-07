/**
 * The current Editor's Note for the homepage.
 *
 * Update this whenever the publication's editorial focus shifts — typically
 * weekly, or when a new series launches, when pitches open on a desk, or
 * when a particular story warrants surfacing. Two to four sentences works
 * best; longer than that and it stops being a note.
 *
 * The `effectiveDate` shows beside the heading so readers know how fresh
 * the framing is. Don't let it go stale.
 */

export type EditorsNote = {
  effectiveDate: string;
  /** Paragraph(s) of the note itself. Each item renders as a paragraph. */
  paragraphs: string[];
  /** Signature line — defaults to "— The Editor" if left blank. */
  signature?: string;
};

export const CURRENT_NOTE: EditorsNote = {
  effectiveDate: "5 June 2026",
  paragraphs: [
    "Today's cover: what happened to Indian-student migration to Canada in the two years since the federal cap. The agents have not told the families yet. We have.",
  ],
  signature: "— The Editor",
};
