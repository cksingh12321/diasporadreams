/**
 * FromTheDesks — homepage breadth module.
 *
 * Surfaces the latest piece from each desk in a color-coded grid,
 * deploying the publication's desk palette (politics indigo, business
 * emerald, visas-law amber, culture pink, heritage stone, opinion rose,
 * yoga-spiritualism violet, education sky). The palette exists in
 * desks.ts but appears nowhere else on the homepage — this module is
 * where it does its work.
 *
 * Each cell: a desk-color band (badge color) at the top with the desk
 * name, the most recent article's title below, date and "Read →" affordance.
 *
 * Renders nothing if no desks have published articles.
 */
import Link from "next/link";
import type { ArticleWithAuthor } from "@/lib/db";
import { DESKS, DESK_BY_SLUG } from "@/lib/desks";
import { SmartImage } from "./SmartImage";

export function FromTheDesks({ articles }: { articles: ArticleWithAuthor[] }) {
  // Index by desk slug for ordered access using the canonical DESKS order.
  const articlesByDesk: Record<string, ArticleWithAuthor> = {};
  for (const a of articles) articlesByDesk[a.desk] = a;

  // Desks that actually have content, in canonical order
  const populatedDesks = DESKS.filter((d) => articlesByDesk[d.slug]);
  if (populatedDesks.length === 0) return null;

  return (
    <section aria-label="From the desks">
      <div className="flex items-baseline justify-between border-b-2 border-ink pb-2 mb-6">
        <h2 className="font-display font-black text-2xl">From the desks</h2>
        <p className="font-sans-ui text-xs text-neutral-500">
          {populatedDesks.length} {populatedDesks.length === 1 ? "desk" : "desks"} · latest
        </p>
      </div>

      <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
        {populatedDesks.map((desk) => {
          const article = articlesByDesk[desk.slug];
          const meta = DESK_BY_SLUG[desk.slug];
          const dateLabel = article.published_at
            ? new Date(article.published_at).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })
            : "";
          return (
            <li key={desk.slug}>
              <Link
                href={`/article/${article.slug}`}
                className="group block border border-rule rounded-lg overflow-hidden h-full hover:border-ink transition-colors flex flex-col"
              >
                {/* Desk-colored header band — deploys the palette */}
                <div className={`${meta.badgeBg} px-4 py-2.5 border-b border-rule`}>
                  <p
                    className={`font-sans-ui text-[10px] uppercase tracking-[0.18em] font-bold ${meta.badgeText}`}
                  >
                    {desk.name}
                  </p>
                </div>

                {/* Hero image — 16:10, only when an image exists for the article */}
                {article.hero_image_url && (
                  <div className="overflow-hidden">
                    <SmartImage
                      src={article.hero_image_url}
                      alt={article.title}
                      ar="16:10"
                      className="aspect-[16/10]"
                      imgClassName="group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                )}

                <div className="bg-paper px-4 py-4 flex flex-col flex-1">
                  <h3 className="font-display font-bold text-[16px] leading-[1.2] text-ink group-hover:text-accent transition-colors line-clamp-3 mb-3">
                    {article.title}
                  </h3>
                  <div className="mt-auto pt-2 flex items-baseline justify-between gap-2">
                    <span className="font-sans-ui text-[11px] text-neutral-500">
                      {dateLabel}
                    </span>
                    <span className="font-sans-ui text-[10px] uppercase tracking-wider font-semibold text-accent group-hover:text-ink transition-colors">
                      Read →
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Subtle linkout to all desks */}
      <p className="text-center mt-6 text-xs font-sans-ui text-neutral-500">
        Every story lives at its desk —{" "}
        {populatedDesks.slice(0, 4).map((d, i) => (
          <span key={d.slug}>
            <Link href={`/desk/${d.slug}`} className="hover:text-accent underline-offset-2 hover:underline">
              {d.name}
            </Link>
            {i < Math.min(3, populatedDesks.length - 1) ? " · " : ""}
          </span>
        ))}
        {populatedDesks.length > 4 && " · …"}
      </p>
    </section>
  );
}
