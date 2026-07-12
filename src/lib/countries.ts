/**
 * Country facet — a finer-grained lens *nested under* Region. Every country
 * belongs to exactly one region, so countries are a sub-filter of the region
 * taxonomy in `regions.ts`, not an independent axis.
 *
 * Stored on each article as a JSON array of country slugs in the `countries`
 * column, e.g. `["russia"]` or `["united-states","canada"]` — mirroring the
 * `regions` column exactly. The `match` regex seed-tags existing articles: for
 * each region an article carries, that region's country regexes are run over the
 * article text, so matches are region-scoped and cross-region false positives
 * are impossible. It is never used at request time (querying uses the column).
 *
 * The list is not an atlas — only the headline destinations where the Indian
 * diaspora has a real presence, which is what the region tiles advertise.
 */
import type { RegionSlug } from "./regions";

export type CountryMeta = {
  slug: string;
  name: string;
  region: RegionSlug;
  /** Seed-time keyword matcher (region-scoped; not used at request time). */
  match: RegExp;
};

export const COUNTRIES: CountryMeta[] = [
  // — North America —
  { slug: "united-states", name: "United States", region: "north-america", match: /\b(United States|U\.S\.A?\.?|USA|America|American|Silicon Valley|New Jersey|New York|California|Texas|Ohio|Chicago|Washington|H-?1B|Green Card)\b/i },
  { slug: "canada", name: "Canada", region: "north-america", match: /\b(Canada|Canadian|Toronto|Ontario|Vancouver|Brampton|Quebec)\b/i },

  // — UK & Europe —
  { slug: "united-kingdom", name: "United Kingdom", region: "uk-europe", match: /\b(United Kingdom|U\.K\.|UK|Britain|British|England|London|Southampton|Leicester|Birmingham|Westminster|House of Commons|Scotland|Wales)\b/ },
  { slug: "ireland", name: "Ireland", region: "uk-europe", match: /\b(Ireland|Irish|Dublin|Taoiseach)\b/i },
  { slug: "portugal", name: "Portugal", region: "uk-europe", match: /\b(Portugal|Portuguese|Lisbon)\b/i },
  { slug: "netherlands", name: "Netherlands", region: "uk-europe", match: /\b(Netherlands|Dutch|Amsterdam|The Hague|Rotterdam)\b/i },
  { slug: "germany", name: "Germany", region: "uk-europe", match: /\b(Germany|German|Berlin|Munich|Frankfurt)\b/i },
  { slug: "france", name: "France", region: "uk-europe", match: /\b(France|French|Paris)\b/i },
  { slug: "italy", name: "Italy", region: "uk-europe", match: /\b(Italy|Italian|Rome|Milan)\b/i },
  { slug: "spain", name: "Spain", region: "uk-europe", match: /\b(Spain|Spanish|Madrid|Barcelona|Canary Islands|Catalonia)\b/i },
  { slug: "switzerland", name: "Switzerland", region: "uk-europe", match: /\b(Switzerland|Swiss|Zurich|Geneva|Basel)\b/i },
  { slug: "sweden", name: "Sweden", region: "uk-europe", match: /\b(Sweden|Swedish|Stockholm|Gothenburg)\b/i },
  { slug: "belgium", name: "Belgium", region: "uk-europe", match: /\b(Belgium|Belgian|Antwerp|Brussels)\b/i },

  // — Russia & Eurasia —
  { slug: "russia", name: "Russia", region: "russia-eurasia", match: /\b(Russia|Russian|Moscow|Kazan|Volgograd|Saint Petersburg|St\.?\s?Petersburg|Siberia)\b/i },
  { slug: "kazakhstan", name: "Kazakhstan", region: "russia-eurasia", match: /\b(Kazakhstan|Kazakh|Almaty|Astana|Nur-Sultan)\b/i },
  { slug: "uzbekistan", name: "Uzbekistan", region: "russia-eurasia", match: /\b(Uzbekistan|Uzbek|Tashkent|Samarkand)\b/i },
  { slug: "kyrgyzstan", name: "Kyrgyzstan", region: "russia-eurasia", match: /\b(Kyrgyzstan|Kyrgyz|Bishkek)\b/i },
  { slug: "belarus", name: "Belarus", region: "russia-eurasia", match: /\b(Belarus|Belarusian|Minsk)\b/i },

  // — Israel & the Levant —
  { slug: "israel", name: "Israel", region: "israel-levant", match: /\b(Israel|Israeli|Jerusalem|Tel Aviv|Haifa|Beersheba|Bene Israel|Cochin Jew|Baghdadi Jew|Aliyah|Nevatim)\b/i },
  { slug: "jordan", name: "Jordan", region: "israel-levant", match: /\b(Jordan|Jordanian|Amman)\b/i },
  { slug: "lebanon", name: "Lebanon", region: "israel-levant", match: /\b(Lebanon|Lebanese|Beirut)\b/i },

  // — The Gulf —
  { slug: "uae", name: "UAE", region: "gulf", match: /\b(UAE|United Arab Emirates|Dubai|Abu Dhabi|Sharjah|Emirati|Emirates)\b/i },
  { slug: "saudi-arabia", name: "Saudi Arabia", region: "gulf", match: /\b(Saudi Arabia|Saudi|Riyadh|Jeddah|Mecca|Medina)\b/i },
  { slug: "qatar", name: "Qatar", region: "gulf", match: /\b(Qatar|Qatari|Doha)\b/i },
  { slug: "kuwait", name: "Kuwait", region: "gulf", match: /\b(Kuwait|Kuwaiti)\b/i },
  { slug: "oman", name: "Oman", region: "gulf", match: /\b(Oman|Omani|Muscat)\b/i },
  { slug: "bahrain", name: "Bahrain", region: "gulf", match: /\b(Bahrain|Bahraini|Manama)\b/i },

  // — Africa —
  { slug: "south-africa", name: "South Africa", region: "africa", match: /\b(South Africa|South African|Durban|Johannesburg|Cape Town|Pretoria)\b/i },
  { slug: "kenya", name: "Kenya", region: "africa", match: /\b(Kenya|Kenyan|Nairobi|Mombasa)\b/i },
  { slug: "uganda", name: "Uganda", region: "africa", match: /\b(Uganda|Ugandan|Kampala|Idi Amin)\b/i },
  { slug: "tanzania", name: "Tanzania", region: "africa", match: /\b(Tanzania|Tanzanian|Dar es Salaam|Zanzibar)\b/i },
  { slug: "nigeria", name: "Nigeria", region: "africa", match: /\b(Nigeria|Nigerian|Lagos|Abuja)\b/i },
  { slug: "mauritius", name: "Mauritius", region: "africa", match: /\b(Mauritius|Mauritian|Port Louis)\b/i },
  { slug: "zimbabwe", name: "Zimbabwe", region: "africa", match: /\b(Zimbabwe|Zimbabwean|Harare|Bulawayo)\b/i },
  { slug: "zambia", name: "Zambia", region: "africa", match: /\b(Zambia|Zambian|Lusaka)\b/i },

  // — Asia-Pacific —
  { slug: "australia", name: "Australia", region: "asia-pacific", match: /\b(Australia|Australian|Sydney|Melbourne|Canberra|Brisbane|Perth)\b/i },
  { slug: "new-zealand", name: "New Zealand", region: "asia-pacific", match: /\b(New Zealand|Kiwi|Auckland|Wellington)\b/i },
  { slug: "singapore", name: "Singapore", region: "asia-pacific", match: /\b(Singapore|Singaporean)\b/i },
  { slug: "malaysia", name: "Malaysia", region: "asia-pacific", match: /\b(Malaysia|Malaysian|Kuala Lumpur|Penang)\b/i },
  { slug: "fiji", name: "Fiji", region: "asia-pacific", match: /\b(Fiji|Fijian|Suva)\b/i },
  { slug: "myanmar", name: "Myanmar", region: "asia-pacific", match: /\b(Myanmar|Burma|Burmese|Yangon|Rangoon)\b/i },
  { slug: "sri-lanka", name: "Sri Lanka", region: "asia-pacific", match: /\b(Sri Lanka|Sri Lankan|Ceylon|Colombo)\b/i },
  { slug: "nepal", name: "Nepal", region: "asia-pacific", match: /\b(Nepal|Nepali|Nepalese|Kathmandu|Madhesi)\b/i },
  { slug: "thailand", name: "Thailand", region: "asia-pacific", match: /\b(Thailand|Thai|Bangkok)\b/i },
  { slug: "japan", name: "Japan", region: "asia-pacific", match: /\b(Japan|Japanese|Tokyo|Osaka|Nishikasai)\b/i },

  // — Caribbean & South America —
  { slug: "trinidad-tobago", name: "Trinidad & Tobago", region: "caribbean-south-america", match: /\b(Trinidad|Tobago|Trinidadian|Port of Spain)\b/i },
  { slug: "guyana", name: "Guyana", region: "caribbean-south-america", match: /\b(Guyana|Guyanese|Georgetown)\b/i },
  { slug: "suriname", name: "Suriname", region: "caribbean-south-america", match: /\b(Suriname|Surinamese|Sarnami|Paramaribo)\b/i },
  { slug: "jamaica", name: "Jamaica", region: "caribbean-south-america", match: /\b(Jamaica|Jamaican|Kingston)\b/i },
  { slug: "brazil", name: "Brazil", region: "caribbean-south-america", match: /\b(Brazil|Brazilian|Rio de Janeiro|S[aã]o Paulo)\b/i },
];

export const COUNTRY_BY_SLUG: Record<string, CountryMeta> = Object.fromEntries(
  COUNTRIES.map((c) => [c.slug, c])
);

export const COUNTRY_SLUGS = COUNTRIES.map((c) => c.slug);

/** Countries belonging to a region, in declaration order (matches the tiles). */
export function countriesForRegion(region: string): CountryMeta[] {
  return COUNTRIES.filter((c) => c.region === region);
}

export function getCountry(slug: string) {
  return COUNTRIES.find((c) => c.slug === slug);
}

/** Slugs whose name reads with a definite article ("the United States"). */
const TAKES_THE = new Set(["united-states", "united-kingdom", "uae", "netherlands"]);

/** Country name with its definite article where English wants one, e.g.
 * "the United States", "the UAE" — but "Russia", "Canada", "Australia". */
export function countryWithArticle(slug: string): string {
  const c = getCountry(slug);
  if (!c) return "";
  return (TAKES_THE.has(c.slug) ? "the " : "") + c.name;
}

export function isValidCountry(slug: string): boolean {
  return COUNTRY_SLUGS.includes(slug);
}

/** Safely parse the stored JSON array of country slugs. */
export function parseCountries(json: string | null | undefined): string[] {
  if (!json) return [];
  try {
    const arr = JSON.parse(json);
    if (!Array.isArray(arr)) return [];
    return arr.filter((s): s is string => typeof s === "string" && isValidCountry(s));
  } catch {
    return [];
  }
}
