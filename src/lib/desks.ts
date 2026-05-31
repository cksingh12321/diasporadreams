export type DeskSlug =
  | "news"
  | "politics"
  | "business"
  | "visas-law"
  | "interviews"
  | "culture"
  | "travel"
  | "study-abroad"
  | "yoga-spiritualism";

export type DeskMeta = {
  slug: DeskSlug;
  name: string;
  tagline: string;
  /** Tailwind background class for badge */
  badgeBg: string;
  /** Tailwind text class for badge */
  badgeText: string;
};

export const DESKS: DeskMeta[] = [
  { slug: "news",         name: "News",         tagline: "What the diaspora is reading today",                       badgeBg: "bg-rose-100",    badgeText: "text-rose-800" },
  { slug: "politics",     name: "Politics",     tagline: "Power, policy, and the global Indian voter",               badgeBg: "bg-indigo-100",  badgeText: "text-indigo-800" },
  { slug: "business",     name: "Business",     tagline: "Founders, capital, and supply chains across borders",      badgeBg: "bg-emerald-100", badgeText: "text-emerald-800" },
  { slug: "visas-law",    name: "Visas & Law",  tagline: "Status, paperwork, and the rules that govern movement",    badgeBg: "bg-amber-100",   badgeText: "text-amber-800" },
  { slug: "interviews",   name: "Interviews",   tagline: "Long conversations with the people shaping the diaspora",  badgeBg: "bg-purple-100",  badgeText: "text-purple-800" },
  { slug: "culture",      name: "Culture",      tagline: "Music, film, food, faith, and identity",                   badgeBg: "bg-pink-100",    badgeText: "text-pink-800" },
  { slug: "travel",       name: "Travel",       tagline: "Home, away, and the routes in between",                    badgeBg: "bg-teal-100",    badgeText: "text-teal-800" },
  { slug: "study-abroad", name: "Study Abroad", tagline: "Universities, scholarships, and the student experience",   badgeBg: "bg-sky-100",     badgeText: "text-sky-800" },
  { slug: "yoga-spiritualism", name: "Yoga & Spiritualism", tagline: "Practice, philosophy, and the inner journey across the diaspora", badgeBg: "bg-violet-100", badgeText: "text-violet-900" },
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
