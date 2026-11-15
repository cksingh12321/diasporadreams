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
  /**
   * Optional wide cover image for the series landing page (21:9 banner).
   * Set this when the parts use portrait heroes that would crop badly in a
   * wide banner. If omitted, the series page falls back to the first
   * published part's hero image.
   */
  coverImage?: string;
  /** Square medallion image for the homepage Series Shelf (circular crop). */
  image?: string;
  parts: SeriesPart[];
};

export const SERIES: Series[] = [
  {
    slug: "ocis-guide-to-india",
    image: "/article-img/series/ocis-guide-to-india.jpg",
    name: "The OCI's Guide to India",
    tagline:
      "A reference series for the Indian diaspora navigating life back home — the rules, the routes, the practical work.",
    description: [
      "Most diaspora-facing journalism on India treats the country as a destination — a place to visit, a place a parent retired to, a place the next family wedding is in. The OCI cardholder's relationship with India is something else: a place where one can own property, send children to school, file tax returns, inherit assets, and eventually return to live. Each of those is a system, with its own rules, its own paperwork, its own pitfalls.",
      "This series is the Diaspora Dreams newsroom's attempt at one careful reference piece on each of the major OCI-India systems. Every part is reported from primary government sources, cross-checked against current practitioner guidance, and anchored by an annexure of citations a reader can follow. The standard is journalism, not advice — but the standard is rigorous, and the citations are real.",
      "Six parts, all published — the card and its 2026 rules, property, premier institutes, tax, inheritance, and the return. Designed to be read together by the family considering the move and the family that has just made it.",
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
        href: "/article/oci-tax-india-2026-guide",
        status: "published",
      },
      {
        number: 4,
        title: "Inheritance, wills, and intergenerational transfer",
        href: "/article/oci-inheritance-wills-india-2026-guide",
        status: "published",
      },
      {
        number: 5,
        title: "Returning to India — the OCI's relocation guide",
        href: "/article/oci-returning-to-india-2026-guide",
        status: "published",
      },
      {
        number: 6,
        title: "OCI new rules 2026 — the e-OCI digital card",
        href: "/article/oci-new-rules-2026-e-oci-digital-card-guide",
        status: "published",
      },
    ],
  },
  {
    slug: "the-yoga-conversation",
    image: "/article-img/series/the-yoga-conversation.jpg",
    name: "The Yoga Conversation",
    tagline:
      "Diaspora Dreams interviews the teachers, scholars, and practitioners shaping how the yoga tradition lives outside India.",
    description: [
      "Yoga is the single largest cultural export India has made. Outside India, it is taught in studios in 195 countries, practised by tens of millions, and substantially reinterpreted by a tradition of Western teachers — some of whom have spent decades learning from Indian masters in Mysore, in Pune, in Rishikesh, in Bihar — and others of whom have not.",
      "The Yoga Conversation is the Diaspora Dreams interview series with the teachers, scholars, and practitioners who carry the tradition forward outside India — Indian-born teachers running studios abroad, second-generation diaspora practitioners, Western teachers in named lineages, and the studio teachers who do the daily work in cities where most of the diaspora lives.",
      "The conversations below are published. New interviews are being approached on the same terms — careful editing, factual review by the subject, and a recurring question we now ask each one: what does the West most misunderstand about yoga, and what does it most often get right?",
    ],
    desk: "yoga-spiritualism",
    parts: [
      {
        number: 1,
        title: "Carla Fernández — a yoga expert reflects",
        href: "/article/questionnaire-for-carla-fernandez-for-diaspora-dream",
        status: "published",
      },
      {
        number: 2,
        title: "Carla Natario on her yogic journey",
        href: "/article/exclusive-interview-carla-natario-reflects-on-her-yogic-journey",
        status: "published",
      },
      {
        number: 3,
        title: "Malin Loibner — insights from a youthful practitioner",
        href: "/article/exploring-yoga-with-malin-loibner-insights-from-a-youthful-practitioner",
        status: "published",
      },
      {
        number: 4,
        title: "Healing, conscious living, and transformational retreats",
        href: "/article/healing-conscious-living-transformational-retreats",
        status: "published",
      },
    ],
  },
  {
    slug: "masters-who-crossed-the-ocean",
    image: "/article-img/series/masters-who-crossed-the-ocean.jpg",
    name: "The Masters Who Crossed the Ocean",
    tagline:
      "Twelve Indian masters of the long twentieth century who carried yoga and Indian spirituality across the world — published one a day.",
    description: [
      "The globalisation of yoga and Indian spirituality is usually told as a Western discovery — a story of California studios and counterculture seekers. It was not. It began with a handful of Indian masters who physically crossed the ocean and made the case for their tradition on foreign soil, from a Chicago lecture hall in 1893 to a New York storefront in 1966.",
      "This series profiles twelve of them across the long twentieth century — the monks, householders, and sages whose journeys outward shaped the spiritual life of the diaspora and the West. Each part is reported from primary biographical sources and written as journalism, not hagiography: real dates, real records, and the controversies where they exist.",
      "Twelve parts, published one a day. Read together, they trace a single arc — how India taught the world to sit, to breathe, and to look inward.",
    ],
    desk: "yoga-spiritualism",
    parts: [
      {
        number: 1,
        title: "Swami Vivekananda — the sentence that opened the West",
        href: "/article/swami-vivekananda-1893-chicago-vedanta-west",
        status: "published",
      },
      { number: 2, title: "Paramahansa Yogananda — the autobiography that won the West", href: "/article/paramahansa-yogananda-autobiography-kriya-yoga-west", status: "published" },
      { number: 3, title: "Tirumalai Krishnamacharya — the father of modern yoga", href: "/article/tirumalai-krishnamacharya-father-of-modern-yoga", status: "published" },
      { number: 4, title: "B.K.S. Iyengar — alignment for the world", href: "/article/bks-iyengar-light-on-yoga-alignment", status: "published" },
      { number: 5, title: "Maharishi Mahesh Yogi — meditation meets the mainstream", href: "/article/maharishi-mahesh-yogi-transcendental-meditation", status: "published" },
      { number: 6, title: "Swami Prabhupada — bhakti in a New York storefront", href: "/article/swami-prabhupada-iskcon-bhakti-west", status: "published" },
      { number: 7, title: "Sri Aurobindo — the philosopher-yogi", href: "/article/sri-aurobindo-integral-yoga-pondicherry", status: "published" },
      { number: 8, title: "Anandamayi Ma — the joy-permeated mother", href: "/article/anandamayi-ma-joy-permeated-mother", status: "published" },
      { number: 9, title: "Swami Sivananda — the teacher of teachers", href: "/article/swami-sivananda-divine-life-rishikesh", status: "published" },
      { number: 10, title: "Swami Satchidananda — the saint who opened Woodstock", href: "/article/swami-satchidananda-woodstock-integral-yoga", status: "published" },
      { number: 11, title: "Neem Karoli Baba — the guru behind 'Be Here Now'", href: "/article/neem-karoli-baba-be-here-now", status: "published" },
      { number: 12, title: "Ramana Maharshi — the sage of self-inquiry", href: "/article/ramana-maharshi-self-inquiry-arunachala", status: "published" },
    ],
  },
  {
    slug: "children-of-the-girmit",
    image: "/article-img/series/children-of-the-girmit.jpg",
    name: "Children of the Girmit",
    tagline: "The Girmitiya diaspora, one country at a time — how the descendants of indenture built nations across the old plantation world.",
    description: [
      "Between 1834 and 1920, more than a million Indians were carried across the British Empire under indenture — the “girmit”, the agreement that gave a whole diaspora its name. They went to cut cane in colonies most Indians today could not place on a map: Mauritius, Trinidad, Guyana, Fiji, Suriname, South Africa.",
      "This series tells their story one country at a time — who arrived, what they endured, and what their descendants became. It is the journalistic companion to our Girmitiya topic page and to GGLASC, the archive that traces these family lines back to the indenture ships.",
    ],
    desk: "heritage",
    parts: [
      { number: 1, title: "Mauritius — where indenture built a nation", href: "/article/girmit-mauritius-indo-mauritian-story", status: "published" },
      { number: 2, title: "Trinidad — the Fatel Razack", href: "/article/girmit-trinidad-indo-trinidadian-story", status: "published" },
      { number: 3, title: "Guyana — the first crossing", href: "/article/girmit-guyana-indo-guyanese-story", status: "published" },
      { number: 4, title: "Fiji — the girmit and the coups", href: "/article/girmit-fiji-indo-fijian-story", status: "published" },
      { number: 5, title: "Suriname — the Dutch Hindustanis", href: "/article/girmit-suriname-hindostani-story", status: "published" },
      { number: 6, title: "South Africa — the Truro and Natal", href: "/article/girmit-south-africa-indian-natal-story", status: "published" },
    ],
  },
  {
    slug: "the-living-gurus",
    image: "/article-img/series/the-living-gurus.jpg",
    name: "The Living Gurus",
    tagline: "The present-tense companion to The Masters Who Crossed the Ocean — today's Indian spiritual leaders and the global movements they command.",
    description: [
      "Where our historical series traced the figures who carried Indian spirituality abroad a century ago, this one looks at the gurus who lead worldwide, diaspora-spanning movements right now — their reach, their methods, and the controversies that travel with them.",
      "These are living people, and the series treats them as journalism, not promotion: the following and the criticism, every claim sourced. We profile the widely-followed mainstream figures, not those primarily in the news for criminal convictions.",
    ],
    desk: "yoga-spiritualism",
    parts: [
      { number: 1, title: "Sadhguru (Jaggi Vasudev)", href: "/article/living-gurus-sadhguru-jaggi-vasudev-isha", status: "published" },
      { number: 2, title: "Sri Sri Ravi Shankar", href: "/article/living-gurus-sri-sri-ravi-shankar-art-of-living", status: "published" },
      { number: 3, title: "Mata Amritanandamayi (Amma)", href: "/article/living-gurus-mata-amritanandamayi-amma", status: "published" },
      { number: 4, title: "Swami Chidanand Saraswati", href: "/article/living-gurus-swami-chidanand-saraswati-parmarth", status: "published" },
      { number: 5, title: "Sister Shivani & the Brahma Kumaris", href: "/article/living-gurus-sister-shivani-brahma-kumaris", status: "published" },
      { number: 6, title: "Baba Ramdev", href: "/article/living-gurus-baba-ramdev-patanjali", status: "published" },
      { number: 7, title: "Sidheshwar Brahmrishi Gurudev (‘Siddhguru’)", href: "/article/living-gurus-siddheshwar-brahmrishi-gurudev-siddhguru", status: "published" },
    ],
  },
  {
    slug: "the-diaspora-plate",
    image: "/article-img/series/the-diaspora-plate.jpg",
    name: "The Diaspora Plate",
    tagline: "How Indian food remade itself abroad — the dishes migration invented, from the British curry house to the Trinidadian roti shop.",
    description: [
      "Diaspora food is not Indian food transplanted; it is something new, invented in exile and shaped as much by the new country as the old. This series follows the great diaspora dishes and the cooks who created them.",
      "Each part is a food-culture essay reported from real history — not a debate about what's “authentic”, but a celebration of what migration actually cooked up when an old kitchen met a new country.",
    ],
    desk: "culture",
    parts: [
      { number: 1, title: "Britain — chicken tikka masala", href: "/article/diaspora-plate-britain-chicken-tikka-masala", status: "published" },
      { number: 2, title: "Trinidad — doubles and roti", href: "/article/diaspora-plate-trinidad-doubles-roti", status: "published" },
      { number: 3, title: "South Africa — bunny chow", href: "/article/diaspora-plate-south-africa-bunny-chow", status: "published" },
      { number: 4, title: "The Indian-Chinese kitchen", href: "/article/diaspora-plate-indian-chinese-hakka-kitchen", status: "published" },
      { number: 5, title: "The American Indian restaurant", href: "/article/diaspora-plate-american-indian-restaurant", status: "published" },
      { number: 6, title: "The Gulf", href: "/article/diaspora-plate-gulf-indian-food", status: "published" },
    ],
  },
  {
    slug: "power-abroad",
    image: "/article-img/series/power-abroad.jpg",
    name: "Power Abroad",
    tagline: "The Indian diaspora's rise to political power — the prime ministers, presidents and leaders of Indian descent across the world.",
    description: [
      "Within a few generations, the children and grandchildren of Indian migrants have reached the very top of politics — in the West, and across the old indenture colonies. This series profiles them.",
      "It is a map of arrival, not a scorecard of policy: how a diaspora that often began with nothing produced the people who now govern other nations.",
    ],
    desk: "politics",
    parts: [
      { number: 1, title: "Rishi Sunak (United Kingdom)", href: "/article/power-abroad-rishi-sunak-first-british-indian-pm", status: "published" },
      { number: 2, title: "Kamala Harris (United States)", href: "/article/power-abroad-kamala-harris-indian-american", status: "published" },
      { number: 3, title: "The Indo-Caribbean premiers", href: "/article/power-abroad-indo-caribbean-premiers", status: "published" },
      { number: 4, title: "The dynasties of Mauritius", href: "/article/power-abroad-mauritius-dynasties-ramgoolam-jugnauth", status: "published" },
      { number: 5, title: "António Costa (Portugal)", href: "/article/power-abroad-antonio-costa-portugal-goa", status: "published" },
      { number: 6, title: "Leo Varadkar (Ireland)", href: "/article/power-abroad-leo-varadkar-ireland", status: "published" },
    ],
  },
  {
    slug: "mother-tongues",
    image: "/article-img/series/mother-tongues.jpg",
    name: "Mother Tongues",
    tagline: "What happened to Indian languages abroad — the tongues the diaspora kept, lost, and remade.",
    description: [
      "A language is the most intimate thing a diaspora carries, and the first it tends to lose or transform. This series follows the fate of Indian languages overseas — from the new languages born in the cane fields to the mother tongues now fading in their grandchildren's mouths.",
      "Each part is an essay on one language and one community, reported with care for the linguistics and the human story alike.",
    ],
    desk: "heritage",
    parts: [
      { number: 1, title: "Fiji Hindi — the language the cane fields made", href: "/article/mother-tongues-fiji-hindi-girmitiya-language", status: "published" },
      { number: 2, title: "Mauritian Bhojpuri", href: "/article/mother-tongues-mauritian-bhojpuri", status: "published" },
      { number: 3, title: "Tamil in Malaysia and Singapore", href: "/article/mother-tongues-tamil-malaysia-singapore", status: "published" },
      { number: 4, title: "Gujarati in Britain", href: "/article/mother-tongues-gujarati-in-britain", status: "published" },
      { number: 5, title: "Telugu in America", href: "/article/mother-tongues-telugu-in-america", status: "published" },
      { number: 6, title: "Sarnami Hindustani (Suriname)", href: "/article/mother-tongues-sarnami-hindustani-suriname", status: "published" },
    ],
  },
  {
    slug: "temples-of-the-diaspora",
    image: "/article-img/series/temples-of-the-diaspora.jpg",
    name: "Temples of the Diaspora",
    tagline: "A diaspora announces its permanence in stone — the great temples the Indian world built abroad, and what they mean.",
    description: [
      "The temples a diaspora raises on foreign soil are statements: that it is here to stay, and confident enough to build something monumental. This series visits the great ones, from hand-carved stone mandirs to ancient pilgrimage caves.",
      "Each part profiles one temple — its building, its community, and its place in the story of Indians abroad — controversies included.",
    ],
    desk: "culture",
    parts: [
      { number: 1, title: "Akshardham, New Jersey", href: "/article/temples-diaspora-akshardham-new-jersey", status: "published" },
      { number: 2, title: "BAPS Neasden, London", href: "/article/temples-diaspora-baps-neasden-london", status: "published" },
      { number: 3, title: "Sri Mariamman, Singapore", href: "/article/temples-diaspora-sri-mariamman-singapore", status: "published" },
      { number: 4, title: "Batu Caves, Malaysia", href: "/article/temples-diaspora-batu-caves-malaysia", status: "published" },
      { number: 5, title: "The temples of Trinidad", href: "/article/temples-diaspora-trinidad-temple-in-the-sea", status: "published" },
      { number: 6, title: "BAPS Abu Dhabi", href: "/article/temples-diaspora-baps-abu-dhabi", status: "published" },
    ],
  },
  {
    slug: "the-nri-money-guide",
    image: "/article-img/series/the-nri-money-guide.jpg",
    name: "The NRI Money Guide",
    tagline: "The money companion to the OCI's Guide — one careful explainer on each financial system an overseas Indian has to navigate back home.",
    description: [
      "From bank accounts to property, equities to tax, the overseas Indian's financial relationship with India is a maze of rules that change often and trip people up expensively. This series is one clear, sourced explainer at a time.",
      "The standard is journalism, not financial advice: we explain how the systems work and where the pitfalls are, and tell you to confirm the current rules and your own position with your bank or a qualified adviser.",
    ],
    desk: "business",
    parts: [
      { number: 1, title: "NRE, NRO & FCNR accounts", href: "/article/nri-money-guide-nre-nro-fcnr-accounts", status: "published" },
      { number: 2, title: "Repatriating money from India", href: "/article/nri-money-guide-repatriating-money-from-india", status: "published" },
      { number: 3, title: "Investing in Indian equities and mutual funds", href: "/article/nri-money-guide-investing-equities-mutual-funds", status: "published" },
      { number: 4, title: "Buying property in India", href: "/article/nri-money-guide-buying-property-in-india", status: "published" },
      { number: 5, title: "GIFT City and the new options", href: "/article/nri-money-guide-gift-city-ifsc", status: "published" },
      { number: 6, title: "Tax for the NRI", href: "/article/nri-money-guide-tax-for-the-nri", status: "published" },
    ],
  },
  {
    slug: "the-crossing",
    image: "/article-img/series/the-crossing.jpg",
    name: "The Crossing",
    tagline: "The Indian student's journey abroad, end to end — choosing the country, clearing the visa, finding the money, and weighing the return.",
    description: [
      "Sending a child abroad to study is one of the largest decisions, and largest cheques, of an Indian family's life. This series walks the whole journey, with current data and clear eyes.",
      "From the 2026 map of where to go to the question of whether to come home, each part takes one stage of the crossing and reports it straight.",
    ],
    desk: "education",
    parts: [
      { number: 1, title: "Where to study — the 2026 map", href: "/article/the-crossing-where-to-study-abroad-2026", status: "published" },
      { number: 2, title: "The visa", href: "/article/the-crossing-student-visa-2026", status: "published" },
      { number: 3, title: "The money", href: "/article/the-crossing-money-financing-study-abroad", status: "published" },
      { number: 4, title: "The culture shock", href: "/article/the-crossing-culture-shock", status: "published" },
      { number: 5, title: "Coming home", href: "/article/the-crossing-coming-home", status: "published" },
    ],
  },
  {
    slug: "the-diaspora-screen",
    image: "/article-img/series/the-diaspora-screen.jpg",
    name: "The Diaspora Screen",
    tagline:
      "Indian cinema and the diaspora — the films made for us abroad, the film-makers we produced, and the stories the screen tells about leaving.",
    description: [
      "For the Indian abroad, cinema has always been more than entertainment; it is the loudest, most portable piece of home. This series looks at Indian cinema through the diaspora's eyes — the films Bollywood built for its overseas audience, the directors and actors of Indian descent who remade cinema in other countries, and the stories the screen tells about leaving and belonging.",
      "Each part is a standalone essay reported as journalism, not a review — the history, the economics, and the meaning, with the diaspora kept at the centre of the frame.",
    ],
    desk: "culture",
    parts: [
      { number: 1, title: "The NRI film — how DDLJ made the diaspora Bollywood's muse", href: "/article/nri-film-ddlj-bollywood-diaspora", status: "published" },
      { number: 2, title: "The diaspora auteurs — Mira Nair, Deepa Mehta, Gurinder Chadha", href: "/article/diaspora-auteurs-mira-nair-deepa-mehta-gurinder-chadha", status: "published" },
      { number: 3, title: "British Asian cinema — from Southall to the multiplex", href: "/article/british-asian-cinema-southall-east-is-east", status: "published" },
      { number: 4, title: "Hollywood's Indians — Irrfan, Dev Patel, Priyanka Chopra", href: "/article/hollywood-indians-dev-patel-priyanka-chopra", status: "published" },
      { number: 5, title: "The overseas box office", href: "/article/bollywood-overseas-box-office-diaspora-market", status: "published" },
      { number: 6, title: "Tamil cinema's other homelands", href: "/article/tamil-cinema-diaspora-malaysia-singapore-japan", status: "published" },
      { number: 7, title: "Streaming the diaspora", href: "/article/streaming-diaspora-never-have-i-ever-netflix", status: "published" },
      { number: 8, title: "From Apu to authenticity — the diaspora on screen", href: "/article/from-apu-to-authenticity-indian-representation-screen", status: "published" },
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

/**
 * Other series surfaced on the homepage beneath the flagship in the Series Shelf.
 * Compact treatment — signals existence without competing with the
 * primary anchor series.
 */
export function getOtherSeries(): Series[] {
  return SERIES.slice(1);
}

export function getSeriesBySlug(slug: string): Series | null {
  return SERIES.find((s) => s.slug === slug) ?? null;
}

/**
 * Extract the article slug from a series part's href.
 * Returns null if the part is not published or the href can't be parsed.
 */
export function partSlug(part: SeriesPart): string | null {
  if (!part.href) return null;
  const m = part.href.match(/^\/article\/([^/?#]+)/);
  return m ? m[1] : null;
}

/**
 * All published-part slugs across the given series. Convenience helper
 * for batch-fetching hero images in one round-trip.
 */
export function publishedSlugsFor(series: Series): string[] {
  return series.parts
    .filter((p) => p.status === "published")
    .map(partSlug)
    .filter((s): s is string => s !== null);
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
