/**
 * In-article promo blocks — what fills the space that used to hold empty
 * ad placeholders. At low traffic, this real-estate is worth far more
 * spent on the publication's own conversion goals (newsletter, commission,
 * series discovery) than on ad units that pay pennies and look unsold.
 *
 * When traffic grows enough to make display ads worthwhile, the AdSlot
 * infrastructure is still intact — flip NEXT_PUBLIC_ADS_ENABLED and swap
 * these back for AdSlot.
 */
import Link from "next/link";
import { getHomepageSeries } from "@/lib/series";
import { InlineNewsletter } from "./NewsletterSignup";
import { LEAD_MAGNET } from "@/lib/site";

/**
 * Whether an article should show the OCI Handbook CTA instead of the generic
 * newsletter prompt. True for the OCI / NRI-money cluster — the exact readers
 * the handbook is built for, and our best-ranking commercial pages. Callers
 * also gate on !is_brief and !is_sponsored.
 */
const HANDBOOK_TOPIC = /(oci|nri|remittance|repatriat|fema)/i;
export function articleWantsHandbook(slug: string): boolean {
  return HANDBOOK_TOPIC.test(slug);
}

/**
 * Mid-article handbook offer — shown on OCI/NRI articles in place of the
 * generic newsletter CTA. Leads with the free handbook (a distilled version of
 * the very piece the reader is on), which converts far better than a plain
 * "subscribe" ask at the reader's highest-attention moment.
 */
export function HandbookCTA({ source = "article-oci-handbook" }: { source?: string }) {
  return (
    <aside
      aria-label={`Free download: ${LEAD_MAGNET.title}`}
      className="my-10 rounded-xl border border-rule overflow-hidden"
    >
      <div className="bg-ink text-paper px-6 py-5">
        <p className="font-sans-ui text-[10px] uppercase tracking-[0.2em] font-semibold text-accent">
          Free for subscribers
        </p>
        <p className="font-display font-black text-2xl mt-1 leading-tight">
          Get the whole guide as a handbook.
        </p>
        <p className="mt-2 text-sm text-paper/70 max-w-md leading-relaxed">
          <em>{LEAD_MAGNET.title}</em> — property, tax, inheritance, returning &amp; schooling in
          India, distilled into 14 pages with checklists. Yours free when you join The Monthly.
        </p>
      </div>
      <div className="bg-gradient-to-br from-amber-50 via-paper to-stone-100 px-6 py-5">
        <div className="max-w-sm">
          <InlineNewsletter source={source} />
        </div>
        <p className="mt-2.5 text-[11px] text-neutral-500 font-sans-ui">
          Already subscribed?{" "}
          <a
            href={LEAD_MAGNET.path}
            target="_blank"
            rel="noopener"
            className="underline underline-offset-2 hover:text-accent font-semibold"
          >
            Download the handbook →
          </a>
        </p>
      </div>
    </aside>
  );
}

/**
 * Mid-article newsletter prompt. Sits where the MPU used to be — the
 * reader's highest-attention moment, two or three paragraphs in.
 */
export function InlineNewsletterCTA() {
  return (
    <aside
      aria-label="Subscribe to The Monthly"
      className="my-10 rounded-xl bg-gradient-to-br from-amber-50 via-paper to-stone-100 border border-rule px-6 py-6 text-center"
    >
      <p className="font-sans-ui text-[10px] uppercase tracking-[0.2em] font-semibold text-accent">
        The Monthly
      </p>
      <p className="font-display font-black text-2xl mt-1 leading-tight">
        The diaspora, once a month.
      </p>
      <p className="mt-2 text-sm text-neutral-700 max-w-md mx-auto leading-relaxed">
        The cover story, one long interview, and the news you missed — in
        your inbox on the first of the month. Free. No spam.
      </p>
      <div className="mt-4 max-w-sm mx-auto">
        <InlineNewsletter source="article-inline" />
      </div>
    </aside>
  );
}

/**
 * Bottom-of-article commission prompt. Sits where the leaderboard / mobile
 * banner used to be. At this publication's stage, a single commission funds
 * a month of operation — this CTA is worth more than any display unit.
 */
export function InlineCommissionCTA() {
  return (
    <aside
      aria-label="Work with us"
      className="my-10 rounded-xl border border-rule bg-stone-50 px-6 py-5 flex flex-col sm:flex-row sm:items-center gap-4"
    >
      <div className="flex-1">
        <p className="eyebrow text-amber-700">Work with us</p>
        <p className="font-display font-bold text-lg mt-1 leading-snug">
          Have an eminent diaspora figure who deserves a profile?
        </p>
        <p className="text-sm text-neutral-600 mt-1 leading-relaxed">
          We take commissions for profiles, interviews, and legacy features —
          reported to our editorial standard, clearly labelled.
        </p>
      </div>
      <Link
        href="/commission"
        className="shrink-0 inline-block text-center bg-ink text-paper px-5 py-2.5 font-sans-ui font-semibold hover:bg-accent transition-colors rounded-md"
      >
        See the rate card →
      </Link>
    </aside>
  );
}

/**
 * Series promo card — drop-in replacement for NativeAdCard inside the
 * homepage Latest grid. Same proportions as an ArticleCard; sends readers
 * into the publication's flagship series instead of to a sponsor.
 *
 * Renders null if there's no homepage series configured.
 */
export function SeriesPromoCard() {
  const series = getHomepageSeries();
  if (!series) return null;

  const published = series.parts.filter((p) => p.status === "published").length;
  const total = series.parts.length;
  const firstPublished = series.parts.find((p) => p.status === "published");

  return (
    <Link
      href={`/series/${series.slug}`}
      aria-label={`Read the series: ${series.name}`}
      className="group block border border-ink rounded-md overflow-hidden hover:border-accent transition-colors"
    >
      <div className="bg-ink text-paper px-4 pt-4 pb-3">
        <p className="font-sans-ui text-[10px] uppercase tracking-[0.2em] font-semibold text-paper/70">
          A Diaspora Dreams series
        </p>
        <p className="font-display font-black text-xl mt-1 leading-tight group-hover:text-accent transition-colors">
          {series.name}
        </p>
        <p className="text-xs text-paper/60 mt-1">{published} of {total} published</p>
      </div>
      <div className="bg-paper px-4 py-4">
        <p className="text-sm text-neutral-700 leading-snug">{series.tagline}</p>
        {firstPublished && (
          <p className="mt-3 font-sans-ui text-[10px] uppercase tracking-wider font-semibold text-accent group-hover:text-ink transition-colors">
            Start with Part {firstPublished.number} →
          </p>
        )}
      </div>
    </Link>
  );
}
