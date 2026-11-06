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
      "Nithya Raman elected Los Angeles’s first Asian-American mayor in the 2026 midterms",
    href: "/article/indian-origin-candidates-2026-us-midterm-elections",
    date: "4 Nov",
  },
  {
    category: "Heritage",
    headline:
      "On National Unity Day, a Sardar Patel bust unveiled in Atlanta",
    href: "/article/sardar-patel-atlanta-bust-national-unity-day-diaspora-2026",
    date: "31 Oct",
  },
  {
    category: "Culture",
    headline:
      "In Conversation: Priya Mani and the world inside a spice box",
    href: "/article/priya-mani-spiced-in-conversation",
    date: "In Conversation",
  },
  {
    category: "Visas & Law",
    headline:
      "Do you need to re-issue your OCI card? The 2026 rules",
    href: "/article/oci-re-issue-rules-2026-new-passport-guide",
    date: "Guide",
  },
  {
    category: "Science",
    headline:
      "Five of Indian origin elected to the US National Academy of Medicine",
    href: "/article/indian-origin-national-academy-of-medicine-class-2026",
    date: "19 Oct",
  },
  {
    category: "Business",
    headline:
      "Rohit Prasad, the man who built Alexa, is named CEO of Boston Dynamics",
    href: "/article/rohit-prasad-boston-dynamics-ceo-physical-ai-2026",
    date: "7 Oct",
  },
];
