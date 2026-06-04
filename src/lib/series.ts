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
  /** Longer prose description shown on the series page — one paragraph per array entry */
  description: string[];
  desk: string; // primary desk anchor for the series
  parts: SeriesPart[];
};

export const SERIES: Series[] = [
  {
    slug: "ocis-guide-to-india",
    name: "The OCI's Guide to India",
    tagline:
      "A reference series for the Indian diaspora navigating life back home — the rules, the routes, the practical work.",
    description: [
      "Most diaspora-facing journalism on India treats the country as a destination — a place to visit, a place a parent retired to, a place the next family wedding is in. The OCI cardholder's relationship with India is something else: a place where one can own property, send children to school, file tax returns, inherit assets, and eventually return to live. Each of those is a system, with its own rules, its own paperwork, its own pitfalls.",
      "This series is the Diaspora Dreams newsroom's attempt at one careful reference piece on each of the major OCI-India systems. Every part is reported from primary government sources, cross-checked against current practitioner guidance, and anchored by an annexure of citations a reader can follow. The standard is journalism, not advice — but the standard is rigorous, and the citations are real.",
      "Five parts are planned. Two are published. The remaining three will follow over the coming months.",
    ],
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

export function getSeriesBySlug(slug: string): Series | null {
  return SERIES.find((s) => s.slug === slug) ?? null;
}

/**
 * Find which series (if any) an article belongs to, given its href.
 * Returns the series + the specific part, plus prev/next siblings for
 * article-page navigation. Returns null if the article is not part of
 * any published series.
 */
export function findSeriesContextForArticle(href: string): {
  series: Series;
  part: SeriesPart;
  prev: SeriesPart | null;
  next: SeriesPart | null;
} | null {
  for (const series of SERIES) {
    const idx = series.parts.findIndex((p) => p.href === href);
    if (idx === -1) continue;
    const part = series.parts[idx];
    const prev = idx > 0 ? series.parts[idx - 1] : null;
    const next = idx < series.parts.length - 1 ? series.parts[idx + 1] : null;
    return { series, part, prev, next };
  }
  return null;
}
