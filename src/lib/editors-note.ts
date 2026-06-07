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
    "Today's cover story is the piece we have been working on for several weeks: what actually happened to Indian-student migration to Canada in the two years since the federal cap. The numbers, restated: 188,715 study permits in 2024, 94,605 in 2025. An approval rate that fell from 81 per cent to 28 per cent. A migration corridor that Indian families spent two decades constructing, being quietly dismantled. The agents have not told the families yet. We have.",
    "Also this week, the fourth piece in our OCI's Guide to India — inheritance, wills, and the OCI estate. The earlier pieces on property, the premier Indian institutes, and tax remain the most-read on the site. One more in the series is planned.",
    "Pitches remain open for first-person essays from diaspora students at foreign universities. The Yoga Conversation interview series continues — four conversations are published and we are approaching new subjects. If the Government of India's systems are failing you, the Diaspora Services grievances page is where to tell us. We use what readers send us to find stories.",
  ],
  signature: "— The Editor",
};
