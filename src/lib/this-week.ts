/**
 * "This Week in the Diaspora" — the hand-curated homepage digest.
 *
 * This is deliberately a plain, editor-owned list (not an auto-feed): pick the
 * 5–6 most notable items of the week, spread ACROSS categories (politics, visas,
 * money, business, culture, sport, science), most important first. It is the one
 * place on the homepage where dates are shown — everything else is timeless.
 *
 * To update: edit the array below. `href` is any internal path (an /article/…
 * or a /hall-of-fame/… slug); `date` is a short human label ("20 Sep", or a word
 * like "Roll"/"Deadline" when a calendar date would mislead). Keep headlines to a
 * single tight line. Nothing here is auto-verified — only list what we've published
 * or can source.
 */
export type DigestItem = {
  category: string; // short desk/section label, e.g. "Politics"
  headline: string; // one tight line
  href: string; // internal path
  date: string; // short display label
};

export const THIS_WEEK: DigestItem[] = [
  {
    category: "Politics",
    headline:
      "Nila Vikhe Patil elected to Sweden’s Riksdag — among the first of Indian descent",
    href: "/article/nila-vikhe-patil-indian-origin-sweden-riksdag-mp-2026",
    date: "20 Sep",
  },
  {
    category: "Visas",
    headline:
      "Trump’s new H-1B order makes employer layoffs a factor in visa approvals",
    href: "/article/h1b-layoff-scrutiny-executive-order-2026-indians",
    date: "20 Sep",
  },
  {
    category: "Money",
    headline: "EB-5 grandfathering deadline nears for Indian H-1B holders",
    href: "/article/eb5-grandfathering-deadline-september-30-2026-indians",
    date: "30 Sep",
  },
  {
    category: "Business",
    headline:
      "Adobe names Anil Chakravarthy CEO — one Indian-origin leader succeeds another",
    href: "/article/shantanu-narayen-adobe-ceo-transition-2026",
    date: "3 Sep",
  },
  {
    category: "Science",
    headline:
      "Jainendra Jain — first person of Indian origin to win the Wolf Prize in Physics",
    href: "/hall-of-fame/jainendra-k-jain",
    date: "Roll",
  },
];
