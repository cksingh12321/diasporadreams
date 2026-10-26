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
  {
    category: "Politics",
    headline:
      "Navi Pillay, granddaughter of indentured labourers, wins the Nobel Peace Prize",
    href: "/article/navi-pillay-girmitiya-nobel-peace-prize-2026",
    date: "9 Oct",
  },
  {
    category: "Tech",
    headline:
      "Uday Ruddarraju to run OpenAI’s data centres and compute",
    href: "/article/uday-ruddarraju-openai-compute-data-centre-chief-2026",
    date: "14 Oct",
  },
  {
    category: "Culture",
    headline:
      "A German traveller on the Aghori who changed how he lives",
    href: "/article/robin-leo-hoffmann-aghori-varanasi",
    date: "17 Oct",
  },
  {
    category: "History",
    headline:
      "Noor Inayat Khan — the Indian-descended SOE agent executed at Dachau",
    href: "/article/noor-inayat-khan-soe-agent-dachau-george-cross",
    date: "Archive",
  },
];
