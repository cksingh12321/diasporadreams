import Link from "next/link";
import type { ArticleWithAuthor } from "@/lib/db";
import { DESK_BY_SLUG, type DeskSlug, isValidDesk } from "@/lib/desks";

export function TrendingStrip({ articles }: { articles: ArticleWithAuthor[] }) {
  if (!articles.length) return null;
  return (
    <section className="mb-12">
      <div className="flex items-center gap-3 mb-3">
        <span className="inline-flex items-center gap-1.5 text-accent text-xs font-sans-ui font-bold uppercase tracking-[0.15em]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
          </span>
          Trending Now
        </span>
        <span className="flex-1 border-t border-rule" aria-hidden />
      </div>

      <ul className="grid grid-flow-col auto-cols-[85%] sm:auto-cols-[48%] lg:grid-flow-row lg:grid-cols-4 gap-3 overflow-x-auto lg:overflow-visible pb-2 snap-x snap-mandatory lg:snap-none">
        {articles.map((a, i) => {
          const meta = isValidDesk(a.desk) ? DESK_BY_SLUG[a.desk as DeskSlug] : undefined;
          return (
            <li key={a.id} className="snap-start">
              <Link
                href={`/article/${a.slug}`}
                className="group flex items-start gap-3 p-3 rounded-xl border border-rule hover:border-ink hover:shadow-sm bg-paper h-full"
              >
                <span className="font-display font-black text-2xl text-neutral-300 group-hover:text-accent w-6 shrink-0 leading-none">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex-1 min-w-0">
                  {meta && (
                    <span className={`inline-block text-[10px] font-sans-ui font-semibold uppercase tracking-wider rounded-full px-2 py-0.5 ${meta.badgeBg} ${meta.badgeText}`}>
                      {meta.name}
                    </span>
                  )}
                  <p className="font-display font-bold text-sm leading-snug mt-1 group-hover:text-accent line-clamp-2">
                    {a.title}
                  </p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
