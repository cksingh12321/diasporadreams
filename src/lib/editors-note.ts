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
  effectiveDate: "June 2026",
  paragraphs: [
    "This week on Diaspora Dreams we publish the third piece in our OCI's Guide to India — how the Indian tax system actually treats an Overseas Citizen of India. It joins the earlier pieces on property and on the premier Indian institutes. Two more are planned.",
    "The Education desk has been renamed and reshaped — it now covers the three phases of the education-axis of diaspora life: where the diaspora comes from, where it studies, and where it returns. Pitches are open for first-person essays from diaspora students at foreign universities. The Yoga Conversation interview series continues — four conversations are published and we are approaching new subjects.",
    "And the Diaspora Services pages are live — if the Government of India's systems are failing you, tell us. We use what readers send us to find stories.",
  ],
  signature: "— The Editor",
};
