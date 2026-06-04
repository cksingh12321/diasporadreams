/**
 * Editorial series — multi-part reference works that anchor the publication.
 *
 * Series are recognised editorial assets that compound: each new part lifts
 * the previous ones in search, in reader memory, and in the publication's
 * sense of who it is. The homepage Series module surfaces them as a
 * permanent structural element.
 *
 * To add a new part to an existing series: append to the parts array and
 * mark `status: "published"` once live, with the article href.
 * To launch a new series: add an entry to the SERIES array.
 */

export type SeriesPartStatus = "published" | "in-progress" | "coming-soon";

export type SeriesPart = {
  number: number;
  title: string;
  /** Article href once published; null while pending */
  href: string | null;
  status: SeriesPartStatus;
};

export type Series = {
  slug: string;
  name: string;
  tagline: string;
  desk: string; // primary desk anchor for the series
  parts: SeriesPart[];
};

export const SERIES: Series[] = [
  {
    slug: "ocis-guide-to-india",
    name: "The OCI's Guide to India",
    tagline:
      "A reference series for the Indian diaspora navigating life back home — the rules, the routes, the practical work.",
    desk: "visas-law",
    parts: [
      {
        number: 1,
        title: "Property rights for OCI cardholders",
        href: "/article/oci-property-rights-india-2026-guide",
        status: "published",
      },
      {
        number: 2,
        title: "Premier Indian institutes for diaspora children",
        href: "/article/oci-students-indian-institutes-iit-aiims-ashoka-jgu-2026-guide",
        status: "published",
      },
      {
        number: 3,
        title: "Tax for the OCI cardholder",
        href: null,
        status: "coming-soon",
      },
      {
        number: 4,
        title: "Inheritance, wills, and intergenerational transfer",
        href: null,
        status: "coming-soon",
      },
      {
        number: 5,
        title: "Returning to India — the OCI's relocation guide",
        href: null,
        status: "coming-soon",
      },
    ],
  },
];

/**
 * The single featured series for the homepage Series module.
 * Currently the OCI's Guide; later, a rotation of multiple series will
 * sit here.
 */
export function getHomepageSeries(): Series | null {
  return SERIES[0] ?? null;
}
