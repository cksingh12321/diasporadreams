import Link from "next/link";
import type { ArticleWithAuthor } from "@/lib/db";
import { ArticleCard } from "./ArticleCard";

/**
 * "From our partners" — homepage rail for sponsored articles. Cleanly
 * separated from editorial feeds (Cover, Latest, In Conversation) so
 * readers always know what they're looking at. IAB native disclosure
 * standards are met by the per-card "Paid Post" treatment in ArticleCard.
 */
export function PartnersRail({ articles }: { articles: ArticleWithAuthor[] }) {
  if (!articles.length) return null;

  return (
    <section
      aria-label="Sponsored content from our partners"
      className="bg-amber-50/40 border border-amber-200/60 rounded-xl px-5 py-6 -mx-2"
    >
      <div className="flex items-baseline justify-between border-b border-amber-200/60 pb-2 mb-6">
        <div className="flex items-baseline gap-2">
          <span className="inline-flex items-center rounded-full bg-amber-700 text-paper px-2 py-0.5 text-[10px] font-sans-ui font-semibold uppercase tracking-[0.15em]">
            Paid Content
          </span>
          <h2 className="font-display font-black text-2xl">From our partners</h2>
        </div>
        <p className="text-[10px] font-sans-ui font-semibold uppercase tracking-wider text-amber-700/80">
          Sponsored
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {articles.map((a) => (
          <ArticleCard key={a.id} a={a} size="medium" />
        ))}
      </div>
      <p className="mt-4 text-xs font-sans-ui text-amber-900/70 text-center max-w-xl mx-auto">
        Paid posts are written by or for our advertising partners and are clearly
        labelled. The Diaspora Dreams newsroom is independent of all sponsors.
        <Link href="/about/advertising" className="ml-1 underline hover:text-accent">
          Learn more
        </Link>
      </p>
    </section>
  );
}
