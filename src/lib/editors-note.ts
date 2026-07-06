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
  effectiveDate: "19 June 2026",
  paragraphs: [
    "This was the week the door swung both ways. A Boston judge struck down the $100,000 H-1B fee — a real win for Indian workers — and three days later the July visa bulletin marked the EB-2 and EB-5 green-card routes “unavailable” to Indians until at least October. One barrier fell. The bigger one, the queue itself, did not.",
  ],
  signature: "— The Editor",
};
