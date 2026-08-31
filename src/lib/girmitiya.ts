/**
 * The Girmitiya topic — curated landing page config.
 *
 * This is a TOPIC page, not a top-nav desk. The Girmitiya story is covered
 * editorially under the Heritage desk; this page collects the relevant
 * pieces across desks and points readers to GGLASC, the dedicated archive.
 *
 * Diaspora Dreams does the journalism; GGLASC does the genealogy and the
 * deep archive. To add a piece to this page, append its slug below.
 */

export const GGLASC_URL = "https://gglasc.com";

export const GIRMITIYA = {
  /** Article slugs to feature, in display order. */
  articleSlugs: [
    "girmitiyalogy-symposium-indentured-migration-september-2026",
    "yah-vah-desh-to-nahin-devendra-choubey-mauritius",
    "india-trinidad-archival-agreement-girmitiya-2026",
    "oci-sixth-generation-diaspora-trinidad-2026",
    "urgent-call-to-action-stop-the-dumping-of-plastic-waste-into-our-waterways-and-environment",
  ],
  /** Hall-of-fame slugs of Girmitiya-descended figures to feature. */
  founderSlugs: ["basdeo-panday", "cheddi-jagan", "anerood-jugnauth"],
  /**
   * Hand-picked pieces from the GGLASC archive (gglasc.com) to surface on DD.
   * These are LINKS OUT — the articles live on GGLASC, not duplicated here.
   * This drives DD readers to the deep archive without duplicate-content risk.
   */
  archive: [
    {
      title: "The Forgotten Sons and Daughters of Empire: The Girmitiya Legacy",
      url: "https://gglasc.com/articles/the-forgotten-sons-and-daughters-of-empire-the-girmitya-legacy.html",
      meta: "History of Girmitiya · June 2025",
      blurb: "An overview of the indenture legacy and the diaspora it created.",
    },
    {
      title: "Story of Vidya Gangadeen",
      url: "https://gglasc.com/articles/story-of-vidya-gangadeen.html",
      meta: "Cover Story · March 2025",
      blurb: "A family history traced back through the indenture generations.",
    },
    {
      title: "A First in the Netherlands: ‘Girmitiyalogy’, a New International Discipline",
      url: "https://gglasc.com/articles/a-first-in-the-netherlands-girmityalogy-new-international-discipline-connecting-past-and-future.html",
      meta: "News · June 2025",
      blurb: "The launch of a new field of study connecting the indenture past and future.",
    },
    {
      title: "Preserving the Girmitiya Legacy Through Collaborative Scholarship",
      url: "https://gglasc.com/articles/honouring-the-legacy-of-girmitiyas-a-call-for-collaborative-scholarship.html",
      meta: "News · July 2025",
      blurb: "A call for collaborative research across the Girmitiya diaspora.",
    },
    {
      title: "Girmitiyalogy Awards Conferred by the Mahavir Singh Memorial Trust’s GGLASC",
      url: "https://gglasc.com/articles/girmitiyalogy-awards-conferred-by-mahavir-singh-memorial-trusts-gglasc.html",
      meta: "December 2025",
      blurb: "Recognising contributions to the study of the indentured-labour diaspora.",
    },
  ],
  /** Intro prose — one paragraph per array entry. */
  intro: [
    "Between 1834 and 1920, more than a million Indians were carried across the British Empire under indenture — to Mauritius, Trinidad, Guyana, Fiji, Suriname, South Africa, and beyond. They went under contract, the “girmit”, and the word for the people who signed it became the name of a diaspora: the Girmitiya.",
    "Their descendants are now in their fourth, fifth, and sixth generations — a diaspora that mainstream coverage of “Non-Resident Indians” almost entirely forgets. Diaspora Dreams covers the Girmitiya story as journalism: the heritage, the politics, the slow re-connection with India, the figures who rose from cane-field to cabinet.",
  ],
};
