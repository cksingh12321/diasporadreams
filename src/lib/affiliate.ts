/**
 * Central affiliate configuration.
 *
 * HOW THIS WORKS — every partner's `url` is null until a real tracking link is
 * supplied. The <AffiliateBox> renders ONLY partners that have a live url, and
 * renders nothing at all if a box has no live partners. That means the boxes
 * can be placed in articles now and stay completely invisible until a real
 * link exists — no misleading placeholders ever reach production.
 *
 * TO ACTIVATE A PARTNER: paste the tracking URL into its `url` field below and
 * redeploy. It then appears automatically in every article its box maps to.
 * Add `?subId=<slug>`-style tracking per the network's docs if supported.
 */

export type AffiliatePartner = {
  key: string;
  name: string;
  /** One honest line — describe the service plainly, no hype. */
  blurb: string;
  /** Button label. */
  cta: string;
  /** Tracking URL. `null` = not configured yet → hidden. */
  url: string | null;
};

export type AffiliateBoxDef = {
  key: string;
  heading: string;
  subheading?: string;
  partnerKeys: string[];
};

// —— Partners ——  (fill `url` with a real tracking link to go live)
export const AFFILIATE_PARTNERS: Record<string, AffiliatePartner> = {
  wise: {
    key: "wise",
    name: "Wise",
    blurb: "Mid-market exchange rate with low, transparent fees on India transfers.",
    cta: "Compare on Wise",
    // Partnerize tracking link (approved 2026-08-16). Base link → Wise homepage.
    url: "https://wise.prf.hn/click/camref:1110lK8hR",
  },
  remitly: {
    key: "remitly",
    name: "Remitly",
    blurb: "Fast transfers to Indian bank accounts and UPI, with promotional first-transfer rates.",
    cta: "Send with Remitly",
    url: null,
  },
  instarem: {
    key: "instarem",
    name: "Instarem",
    blurb: "Competitive rates across Asia-Pacific corridors, with no hidden markup.",
    cta: "Check Instarem",
    url: null,
  },
  mpower: {
    key: "mpower",
    name: "MPOWER Financing",
    blurb: "No-cosigner, no-collateral student loans for international students in the US and Canada.",
    cta: "Check eligibility",
    url: null,
  },
  prodigy: {
    key: "prodigy",
    name: "Prodigy Finance",
    blurb: "Postgraduate loans for international students — no cosigner or collateral required.",
    cta: "See loan options",
    url: null,
  },
  airalo: {
    key: "airalo",
    name: "Airalo",
    blurb: "An India eSIM you install before you fly — data on arrival, no roaming bill.",
    cta: "Get an India eSIM",
    url: null,
  },
  bookmyforex: {
    key: "bookmyforex",
    name: "BookMyForex",
    blurb: "Live-rate forex transfers and cards for outbound education and travel remittances.",
    cta: "Compare on BookMyForex",
    url: null,
  },
};

// —— Boxes ——  (a heading + which partners belong together)
export const AFFILIATE_BOXES: Record<string, AffiliateBoxDef> = {
  "money-transfer": {
    key: "money-transfer",
    heading: "Sending money to India?",
    subheading: "Independent picks — compare the rate before you transfer.",
    partnerKeys: ["wise", "remitly", "instarem"],
  },
  "study-funding": {
    key: "study-funding",
    heading: "Financing your studies abroad?",
    subheading: "Loan options that don't need an Indian cosigner or collateral.",
    partnerKeys: ["mpower", "prodigy"],
  },
  "travel-india": {
    key: "travel-india",
    heading: "Travelling to India?",
    subheading: "Sort your connectivity before you land.",
    partnerKeys: ["airalo"],
  },
  "study-payment": {
    key: "study-payment",
    heading: "Paying a university abroad?",
    subheading: "Compare the exchange rate before you send a large fee.",
    partnerKeys: ["wise", "bookmyforex"],
  },
};

/** Which box (if any) fits an article, from its slug + desk. */
export function affiliateBoxForArticle(a: { desk: string; slug: string }): string | null {
  const s = a.slug;
  if (/foreign-remittance|fees-abroad|tuition-abroad|lrs-tcs/.test(s)) return "study-payment";
  if (/remit|nri-money|money-guide|repatriat|nre-nro|fcnr|gift-city/.test(s)) return "money-transfer";
  if (/the-crossing|study-abroad|student-visa|oci-students|financing-study|four-doors/.test(s)) return "study-funding";
  if (/temples-diaspora|homestays|travel/.test(s)) return "travel-india";
  if (a.desk === "business") return "money-transfer";
  if (a.desk === "education") return "study-funding";
  return null;
}

export type LiveAffiliateBox = AffiliateBoxDef & { partners: AffiliatePartner[] };

/**
 * Append per-article sub-id tracking to a partner URL, so network reports show
 * WHICH article drove each click. For Partnerize (prf.hn) links this is the
 * documented `/pubref:<value>` path segment (inserted before any /destination:
 * segment). Non-Partnerize links are returned unchanged. Safe: never mutates a
 * link it doesn't recognise, and never double-appends.
 */
export function trackedAffiliateUrl(url: string, subId?: string | null): string {
  if (!url || !subId) return url;
  if (/prf\.hn\/click\/camref:/.test(url) && !/\/pubref:/.test(url)) {
    const ref = subId
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 120);
    if (!ref) return url;
    const di = url.indexOf("/destination:");
    if (di !== -1) return url.slice(0, di) + "/pubref:" + ref + url.slice(di);
    return url.replace(/\/+$/, "") + "/pubref:" + ref;
  }
  return url;
}

/** Resolve a box to only its live (configured-url) partners; null if none live. */
export function getLiveAffiliateBox(key: string | null): LiveAffiliateBox | null {
  if (!key) return null;
  const box = AFFILIATE_BOXES[key];
  if (!box) return null;
  const partners = box.partnerKeys
    .map((k) => AFFILIATE_PARTNERS[k])
    .filter((p): p is AffiliatePartner => !!p && !!p.url);
  if (partners.length === 0) return null;
  return { ...box, partners };
}
