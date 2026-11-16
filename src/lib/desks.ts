export type DeskSlug =
  | "politics"
  | "business"
  | "visas-law"
  | "culture"
  | "heritage"
  | "opinion"
  | "yoga-spiritualism"
  | "education"
  | "young-diasporas"
  | "book-reviews";

export type DeskMeta = {
  slug: DeskSlug;
  name: string;
  tagline: string;
  badgeBg: string;
  badgeText: string;
};

export const DESKS: DeskMeta[] = [
  { slug: "politics",          name: "Politics",          tagline: "Power, policy, and the global Indian voter",                                             badgeBg: "bg-indigo-100",  badgeText: "text-indigo-800" },
  { slug: "business",          name: "Business",          tagline: "Founders, capital, and supply chains across borders",                                    badgeBg: "bg-emerald-100", badgeText: "text-emerald-800" },
  { slug: "visas-law",         name: "Visas & Law",       tagline: "Status, paperwork, and the rules that govern movement",                                  badgeBg: "bg-amber-100",   badgeText: "text-amber-800" },
  { slug: "culture",           name: "Culture",           tagline: "Music, film, food, faith, and identity",                                                 badgeBg: "bg-pink-100",    badgeText: "text-pink-800" },
  { slug: "heritage",          name: "Heritage",          tagline: "The lineage, history, and intergenerational stories of the Indian diaspora",             badgeBg: "bg-stone-200",   badgeText: "text-stone-800" },
  { slug: "opinion",           name: "Opinion",           tagline: "Argued essays, columns, and letters from across the diaspora",                           badgeBg: "bg-rose-100",    badgeText: "text-rose-800" },
  { slug: "yoga-spiritualism", name: "Yoga & Spiritualism", tagline: "Practice, philosophy, and the inner journey across the diaspora",                       badgeBg: "bg-violet-100",  badgeText: "text-violet-900" },
  { slug: "education",         name: "Education",         tagline: "The education-axis of diaspora life — pipeline, presence, return",                       badgeBg: "bg-sky-100",     badgeText: "text-sky-800" },
  { slug: "young-diasporas",   name: "Young Diasporas",   tagline: "Festivals, language, folktales and belonging — for the diaspora's next generation",       badgeBg: "bg-orange-100",  badgeText: "text-orange-800" },
  { slug: "book-reviews",      name: "Book Reviews",      tagline: "Books by and about the diaspora — fiction, history, memoir, and the writers who carry it", badgeBg: "bg-teal-100",     badgeText: "text-teal-800" },
];

export const DESK_BY_SLUG: Record<DeskSlug, DeskMeta> = Object.fromEntries(
  DESKS.map((d) => [d.slug, d])
) as Record<DeskSlug, DeskMeta>;

export const DESK_SLUGS = DESKS.map((d) => d.slug);
export const DESK_NAMES: Record<DeskSlug, string> = Object.fromEntries(
  DESKS.map((d) => [d.slug, d.name])
) as Record<DeskSlug, string>;

export function getDesk(slug: string) {
  return DESKS.find((d) => d.slug === slug);
}

export function isValidDesk(slug: string): slug is DeskSlug {
  return DESK_SLUGS.includes(slug as DeskSlug);
}
