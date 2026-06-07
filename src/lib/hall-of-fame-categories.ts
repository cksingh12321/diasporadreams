/**
 * Hall of Fame editorial categories.
 *
 * The 'founders-roll' category is a one-time historical archive of
 * universally-recognised diaspora figures — Pichai, Nadella, the household
 * names. It is NOT shown in the homepage rail or in the main /hall-of-fame
 * cohort lists. It lives at /hall-of-fame/founders-roll as a separate
 * archival product.
 *
 * The other five categories are the working Hall of Fame — figures the
 * publication inducts each year. Bias: under-recognised. Each inductee
 * earns their place via long-form editorial citation.
 */

export type HallOfFameCategory =
  | "founders-roll"
  | "bridge-builders"
  | "quiet-builders"
  | "cultural-custodians"
  | "pioneers"
  | "long-tail-diaspora";

export type CategoryMeta = {
  slug: HallOfFameCategory;
  name: string;
  shortName: string;
  description: string;
  /** Whether this category is part of the working Hall of Fame
   *  (the annual cohorts) or the static Founders' Roll. */
  isWorkingHall: boolean;
};

export const HOF_CATEGORIES: CategoryMeta[] = [
  {
    slug: "bridge-builders",
    name: "Bridge Builders",
    shortName: "Bridge Builders",
    description:
      "Diaspora figures whose work materially connects India to their host country — not 'Indian who became famous abroad,' but two-way infrastructure.",
    isWorkingHall: true,
  },
  {
    slug: "quiet-builders",
    name: "Quiet Builders",
    shortName: "Quiet Builders",
    description:
      "Diaspora figures who built things that mattered without becoming household names. The diaspora-owned newspaper editor, the Punjabi school principal, the Tamil temple foundation organiser.",
    isWorkingHall: true,
  },
  {
    slug: "cultural-custodians",
    name: "Cultural Custodians",
    shortName: "Custodians",
    description:
      "Those who preserved heritage outside India — the Bhojpuri preservation movement in Mauritius, the Carnatic teacher in Toronto, the Sanskrit professor at Berkeley.",
    isWorkingHall: true,
  },
  {
    slug: "pioneers",
    name: "Pioneers",
    shortName: "Pioneers",
    description:
      "First to do something genuinely first. First Indian-American senator, first Indian-origin head coach, first diaspora-led publishing house. Posthumous welcome.",
    isWorkingHall: true,
  },
  {
    slug: "long-tail-diaspora",
    name: "Long-Tail Diaspora",
    shortName: "Long-Tail",
    description:
      "Figures from the under-covered diaspora communities — Mauritius, Trinidad, Fiji, Guyana, Suriname, South Africa, Burma, Hong Kong, Singapore. The Girmitiya story's modern descendants.",
    isWorkingHall: true,
  },
  {
    slug: "founders-roll",
    name: "The Founders' Roll",
    shortName: "Founders' Roll",
    description:
      "Before the Hall of Fame begins, we acknowledge the figures of the diaspora whose recognition is already universal. The Founders' Roll is the public record. It is not the Hall of Fame; the Hall of Fame begins with the figures who do not yet have it.",
    isWorkingHall: false,
  },
];

export const HOF_CATEGORY_BY_SLUG: Record<HallOfFameCategory, CategoryMeta> =
  Object.fromEntries(HOF_CATEGORIES.map((c) => [c.slug, c])) as Record<
    HallOfFameCategory,
    CategoryMeta
  >;

export const WORKING_HALL_CATEGORIES = HOF_CATEGORIES.filter((c) => c.isWorkingHall);
