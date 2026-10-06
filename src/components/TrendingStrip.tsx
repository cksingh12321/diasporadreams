import { ArticleCard } from "./ArticleCard";
import type { ArticleWithAuthor } from "@/lib/db";

/**
 * TrendingStrip — the row of current top stories at the top of the homepage.
 *
 * Renders each piece as a full image card (hero photo + desk badge + headline),
 * so a trending story looks like a story, not a footnote. On mobile the row is a
 * horizontal swipe; at lg+ it lays out as four cards across.
 */
export function TrendingStrip({ articles }: { articles: ArticleWithAuthor[] }) {
  if (!articles.length) return null;

  return (
    <section className="mb-12">
      <div className="flex items-center gap-3 mb-4">
        <span className="inline-flex items-center gap-1.5 text-accent text-xs font-sans-ui font-bold uppercase tracking-[0.15em]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
          </span>
          Trending Now
        </span>
        <span className="flex-1 border-t border-rule" aria-hidden />
      </div>

      <div className="grid grid-flow-col auto-cols-[78%] sm:auto-cols-[44%] lg:grid-flow-row lg:grid-cols-4 gap-x-6 gap-y-8 overflow-x-auto lg:overflow-visible pb-2 snap-x snap-mandatory lg:snap-none">
        {articles.map((a) => (
          <div key={a.id} className="snap-start">
            <ArticleCard a={a} size="small" imgAspect="aspect-square" />
          </div>
        ))}
      </div>
    </section>
  );
}
