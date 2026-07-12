/**
 * Region facet — a *secondary* "where in the diaspora" lens, parallel to (and
 * independent of) the topic Desks. Unlike `desk` (exactly one per article), an
 * article can carry zero, one, or several regions: a piece comparing US/UK/Canada
 * study destinations spans three; a yoga-master profile spans none.
 *
 * The buckets are purely geographic and cover every continent where the Indian
 * diaspora has a substantial presence. (The indenture / Girmitiya heritage is NOT
 * a region here — it spans several continents and already has its own dedicated
 * /girmitiya tab and page.)
 *
 * Stored on each article as a JSON array of slugs in the `regions` column, e.g.
 * `["north-america","uk-europe"]`. The `match` regex is used only for the one-off
 * seed-tagging of existing articles and as an admin hint — never at request time.
 */
export type RegionSlug =
  | "north-america"
  | "uk-europe"
  | "russia-eurasia"
  | "gulf"
  | "africa"
  | "asia-pacific"
  | "caribbean-south-america";

export type RegionMeta = {
  slug: RegionSlug;
  name: string;
  tagline: string;
  /** Member countries, rendered as tags on the region index. Not exhaustive —
   * the headline destinations where the Indian diaspora has a real presence. */
  countries: string[];
  /** Seed-time keyword matcher (not used at request time). */
  match: RegExp;
};

export const REGIONS: RegionMeta[] = [
  {
    slug: "north-america",
    name: "North America",
    tagline: "The United States and Canada — the largest, newest Indian diaspora.",
    countries: ["United States", "Canada"],
    match: /\b(United States|U\.S\.|USA|America|American|H-?1B|Green Card|Silicon Valley|New Jersey|Texas|Ohio|Chicago|Lincoln Center|Woodstock|Adobe|Canada|Canadian|Toronto|Ontario)\b/i,
  },
  {
    slug: "uk-europe",
    name: "UK & Europe",
    tagline: "Britain, Ireland, and the Indian communities of the Continent.",
    countries: ["United Kingdom", "Ireland", "Portugal", "Netherlands", "Germany", "France", "Italy"],
    match: /\b(United Kingdom|U\.K\.|UK|Britain|British|England|London|Southampton|Westminster|House of Commons|Parliament|Ireland|Irish|BAFTA)\b/,
  },
  {
    slug: "russia-eurasia",
    name: "Russia & Eurasia",
    tagline: "Russia, Central Asia, and the Indian students and workers of the old Soviet world.",
    countries: ["Russia", "Kazakhstan", "Uzbekistan", "Kyrgyzstan", "Belarus"],
    match: /\b(Russia|Russian|Moscow|Kazan|Volgograd|Saint Petersburg|St\.?\s?Petersburg|Siberia|Eurasia|Kazakhstan|Uzbekistan|Kyrgyz|Central Asia|Soviet|USSR|rouble|ruble)\b/i,
  },
  {
    slug: "gulf",
    name: "The Gulf",
    tagline: "The UAE, Saudi Arabia, and the working diaspora of the Middle East.",
    countries: ["UAE", "Saudi Arabia", "Qatar", "Kuwait", "Oman", "Bahrain"],
    match: /\b(Gulf|UAE|Dubai|Abu Dhabi|Saudi|Qatar|Kuwait|Oman|Bahrain)\b/i,
  },
  {
    slug: "africa",
    name: "Africa",
    tagline: "South Africa, the East African trading communities, and Mauritius.",
    countries: ["South Africa", "Kenya", "Uganda", "Tanzania", "Nigeria", "Mauritius"],
    match: /\b(South Africa|South African|Durban|Johannesburg|Kenya|Kenyan|Uganda|Ugandan|Tanzania|Nigeria|Ghana|Zambia|Zimbabwe|East Africa|Mauritius|Mauritian|R[ée]union)\b/i,
  },
  {
    slug: "asia-pacific",
    name: "Asia-Pacific",
    tagline: "Australia, New Zealand, Singapore, Southeast Asia, and Fiji.",
    countries: ["Australia", "New Zealand", "Singapore", "Malaysia", "Fiji"],
    match: /\b(Australia|Australian|New Zealand|Singapore|Malaysia|Southeast Asia|Fiji|Fijian)\b/i,
  },
  {
    slug: "caribbean-south-america",
    name: "Caribbean & South America",
    tagline: "Trinidad, Guyana, Suriname, and the wider Caribbean and Latin diaspora.",
    countries: ["Trinidad & Tobago", "Guyana", "Suriname", "Jamaica", "Brazil"],
    match: /\b(Trinidad|Tobago|Guyana|Guyanese|Suriname|Surinamese|Caribbean|Jamaica|Brazil)\b/i,
  },
];

export const REGION_BY_SLUG: Record<RegionSlug, RegionMeta> = Object.fromEntries(
  REGIONS.map((r) => [r.slug, r])
) as Record<RegionSlug, RegionMeta>;

export const REGION_SLUGS = REGIONS.map((r) => r.slug);

export function getRegion(slug: string) {
  return REGIONS.find((r) => r.slug === slug);
}

export function isValidRegion(slug: string): slug is RegionSlug {
  return REGION_SLUGS.includes(slug as RegionSlug);
}

/** Safely parse the stored JSON array of region slugs. */
export function parseRegions(json: string | null | undefined): RegionSlug[] {
  if (!json) return [];
  try {
    const arr = JSON.parse(json);
    if (!Array.isArray(arr)) return [];
    return arr.filter((s): s is RegionSlug => typeof s === "string" && isValidRegion(s));
  } catch {
    return [];
  }
}
