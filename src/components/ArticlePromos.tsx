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
