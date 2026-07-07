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
  effectiveDate: "2 July 2026",
  paragraphs: [
    "This week's cover is the tax that slipped in almost unnoticed. Since 1 January the United States has charged 1% on money sent abroad, and for months the diaspora braced for a levy on every dollar sent home. The reality is smaller and stranger: it exempts the bank and app transfers nearly every NRI uses, and stings only those still sending cash — the poorest senders, least able to spare it.",
    "The pattern is becoming familiar. The $100,000 H-1B fee a court has since struck down, the wage-tilted visa lottery, and now this — each one narrower up close than the fear it announced. What has genuinely changed is the weather. For the first time, America has put a price, however small, on the act of sending money home.",
  ],
  signature: "— The Editor",
};
