/**
 * SeriesShelf — the homepage editorial-series module (compact).
 *
 * One "The Series Shelf" container with a single masthead. The flagship series
 * (The OCI's Guide to India) shows as a small card; its full contents list is
 * tucked behind a native <details> disclosure so the module stays short on the
 * homepage and visitors can click to see inside. Every other series sits below
 * as a compact ledger.
 *
 * Renders nothing if no series is configured.
 */
import Link from "next/link";
import { getHomepageSeries, getOtherSeries } from "@/lib/series";

export function SeriesShelf() {
  const featured = getHomepageSeries();
  const others = getOtherSeries();
  if (!featured && others.length === 0) return null;

  const featPublished = featured
    ? featured.parts.filter((p) => p.status === "published").length
    : 0;
  const featTotal = featured ? featured.parts.length : 0;

  return (
    <section
      aria-label="Diaspora Dreams editorial series"
      className="border border-ink rounded-xl overflow-hidden"
    >
      {/* Single unified masthead */}
      <div className="bg-ink text-paper px-5 md:px-8 py-3 flex items-baseline justify-between gap-3">
        <h2 className="font-display font-black text-lg tracking-tight flex items-baseline gap-2">
          The Series Shelf
          <span aria-hidden className="text-accent text-sm">✦</span>
        </h2>
        <Link
          href="/series"
          className="font-sans-ui text-[10px] uppercase tracking-[0.2em] font-semibold text-paper/70 hover:text-paper transition-colors whitespace-nowrap"
        >
          All series →
        </Link>
      </div>

      {/* Flagship — compact card, contents behind a click */}
      {featured && (
        <div className="bg-paper px-5 md:px-8 py-4">
          <div className="flex items-baseline justify-between flex-wrap gap-x-3 gap-y-0.5">
            <p className="font-sans-ui text-[10px] uppercase tracking-[0.22em] font-semibold text-accent">
              The flagship series
            </p>
            <p className="font-sans-ui text-xs text-neutral-500">
              {featPublished} of {featTotal} published
            </p>
          </div>
          <h3 className="font-display font-black text-xl md:text-2xl mt-0.5 leading-tight">
            <Link href={`/series/${featured.slug}`} className="hover:text-accent transition-colors">
              {featured.name}
            </Link>
          </h3>
          <p className="mt-1 text-neutral-700 leading-snug max-w-2xl text-sm">
            {featured.tagline}
          </p>

          {/* Collapsible contents — short by default, expands inline on click */}
          <details className="group mt-2.5">
            <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer select-none inline-flex items-center gap-1.5 font-sans-ui text-[10px] uppercase tracking-wider font-semibold text-accent hover:text-ink transition-colors">
              <span className="group-open:hidden">See all {featTotal} parts</span>
              <span className="hidden group-open:inline">Hide the parts</span>
              <span aria-hidden className="transition-transform duration-200 group-open:rotate-90">›</span>
            </summary>
            <ol className="divide-y divide-rule border border-rule rounded-lg mt-3 overflow-hidden">
              {featured.parts.map((part) => {
                const isPublished = part.status === "published" && !!part.href;
                const partNumber = String(part.number).padStart(2, "0");
                const row = (
                  <div className="flex items-center gap-3 px-3.5 md:px-4 py-2.5">
                    <span
                      className={`font-display font-black text-base tabular-nums w-6 flex-shrink-0 ${
                        isPublished ? "text-accent" : "text-neutral-300"
                      }`}
                      aria-hidden
                    >
                      {partNumber}
                    </span>
                    <p
                      className={`flex-1 min-w-0 font-display font-bold text-sm md:text-[15px] leading-tight ${
                        isPublished
                          ? "text-ink group-hover/row:text-accent transition-colors"
                          : "text-neutral-500"
                      }`}
                    >
                      {part.title}
                    </p>
                    <span className="font-sans-ui text-[10px] uppercase tracking-wider font-semibold flex-shrink-0">
                      {isPublished ? (
                        <span className="text-accent">Read →</span>
                      ) : part.status === "in-progress" ? (
                        <span className="text-neutral-500">In progress</span>
                      ) : (
                        <span className="text-neutral-400">Soon</span>
                      )}
                    </span>
                  </div>
                );
                return (
                  <li key={part.number}>
                    {isPublished ? (
                      <Link href={part.href!} className="group/row block hover:bg-stone-50 transition-colors">
                        {row}
                      </Link>
                    ) : (
                      <div className="block">{row}</div>
                    )}
                  </li>
                );
              })}
            </ol>
            <Link
              href={`/series/${featured.slug}`}
              className="mt-2.5 inline-block font-sans-ui text-[10px] uppercase tracking-wider font-semibold text-accent hover:text-ink transition-colors"
            >
              About the series →
            </Link>
          </details>
        </div>
      )}

      {/* The rest of the shelf — compact ledger */}
      {others.length > 0 && (
        <div className="bg-stone-50 border-t border-ink">
          <p className="px-5 md:px-8 pt-3 pb-0.5 font-sans-ui text-[10px] uppercase tracking-[0.22em] font-semibold text-neutral-500">
            Also on the shelf
          </p>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 px-3 pb-2.5">
            {others.map((series) => {
              const published = series.parts.filter((p) => p.status === "published").length;
              const total = series.parts.length;
              const count = total === 0 ? "Soon" : `${published}/${total}`;
              return (
                <li key={series.slug} className="border-b border-rule/70 last:border-b-0">
                  <Link href={`/series/${series.slug}`} className="group flex items-baseline gap-2.5 px-3 py-2">
                    <span aria-hidden className="text-accent text-[10px] translate-y-[-1px]">✦</span>
                    <span className="flex-1 min-w-0">
                      <span className="block font-display font-bold text-sm leading-tight text-ink group-hover:text-accent transition-colors truncate">
                        {series.name}
                      </span>
                      <span className="block font-sans-ui text-[11px] text-neutral-500 truncate">
                        {series.tagline}
                      </span>
                    </span>
                    <span className="shrink-0 font-sans-ui text-[10px] tabular-nums text-neutral-400 group-hover:text-accent transition-colors">
                      {count}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}
