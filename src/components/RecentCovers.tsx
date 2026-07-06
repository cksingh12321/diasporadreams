/**
 * RecentCovers — the homepage "recent cover stories" rail.
 *
 * Cover stories are hand-picked editorial highlights, often not the newest
 * pieces — so when a cover is replaced it can fall out of the publish-date-
 * ordered "Latest" feed and vanish. This rail keeps the last few former covers
 * visible just below the current one, ordered by when they were featured.
 *
 * Renders nothing until at least one cover has been retired.
 */
import { ArticleCard } from "./ArticleCard";
import type { ArticleWithAuthor } from "@/lib/db";

export function RecentCovers({ articles }: { articles: ArticleWithAuthor[] }) {
  if (!articles.length) return null;

  return (
    <section aria-label="Recent cover stories">
      <div className="flex items-baseline justify-between border-b-2 border-ink pb-2 mb-6">
        <h2 className="font-display font-black text-2xl">Recent Cover Stories</h2>
        <p className="font-sans-ui text-xs text-neutral-500">Previously featured</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
        {articles.map((a) => (
          <ArticleCard key={a.id} a={a} size="small" />
        ))}
      </div>
    </section>
  );
}
