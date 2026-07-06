/**
 * SeriesShelf — the homepage editorial-series module.
 *
 * A single cohesive unit (replacing the old two-box SeriesRail + OtherSeries
 * stack): one "The Series Shelf" container with one masthead. Inside, the
 * flagship series (The OCI's Guide to India) is featured with its full
 * contents list, and every other series sits below as a compact ledger.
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
      <div className="bg-ink text-paper px-5 md:px-8 py-3.5 flex items-baseline justify-between gap-3">
        <h2 className="font-display font-black text-xl tracking-tight flex items-baseline gap-2">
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

      {/* Flagship feature — title, tagline, and its contents */}
      {featured && (
        <div className="bg-paper">
          <div className="px-5 md:px-8 pt-5 pb-1">
            <div className="flex items-baseline justify-between flex-wrap gap-x-3 gap-y-1">
              <p className="font-sans-ui text-[10px] uppercase tracking-[0.22em] font-semibold text-accent">
                The flagship series
              </p>
              <p className="font-sans-ui text-xs text-neutral-500">
                {featPublished} of {featTotal} published
              </p>
            </div>
            <h3 className="font-display font-black text-2xl md:text-3xl mt-1 leading-tight">
              <Link href={`/series/${featured.slug}`} className="hover:text-accent transition-colors">
                {featured.name}
              </Link>
            </h3>
            <p className="mt-1.5 text-neutral-700 leading-relaxed max-w-2xl text-[15px]">
              {featured.tagline}
            </p>
            <Link
              href={`/series/${featured.slug}`}
              className="mt-2 inline-block font-sans-ui text-[10px] uppercase tracking-wider font-semibold text-accent hover:text-ink transition-colors"
            >
              About the series →
            </Link>
          </div>

          {/* Contents — numbered parts */}
          <ol className="divide-y divide-rule border-t border-rule mt-4">
            {featured.parts.map((part) => {
              const isPublished = part.status === "published" && !!part.href;
              const partNumber = String(part.number).padStart(2, "0");
              const row = (
                <div className="flex items-center gap-4 px-5 md:px-8 py-3">
                  <span
                    className={`font-display font-black text-xl md:text-2xl tabular-nums w-8 flex-shrink-0 ${
                      isPublished ? "text-accent" : "text-neutral-300"
                    }`}
                    aria-hidden
                  >
                    {partNumber}
                  </span>
                  <p
                    className={`flex-1 min-w-0 font-display font-bold text-base md:text-lg leading-tight ${
                      isPublished
                        ? "text-ink group-hover:text-accent transition-colors"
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
                      <span className="text-neutral-400">Coming soon</span>
                    )}
                  </span>
                </div>
              );
              return (
                <li key={part.number}>
                  {isPublished ? (
                    <Link href={part.href!} className="group block hover:bg-stone-50 transition-colors">
                      {row}
                    </Link>
                  ) : (
                    <div className="block">{row}</div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      )}

      {/* The rest of the shelf — compact ledger */}
      {others.length > 0 && (
        <div className="bg-stone-50 border-t border-ink">
          <p className="px-5 md:px-8 pt-4 pb-1 font-sans-ui text-[10px] uppercase tracking-[0.22em] font-semibold text-neutral-500">
            Also on the shelf
          </p>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 px-3 pb-3">
            {others.map((series) => {
              const published = series.parts.filter((p) => p.status === "published").length;
              const total = series.parts.length;
              const count = total === 0 ? "Soon" : `${published}/${total}`;
              return (
                <li key={series.slug} className="border-b border-rule/70 last:border-b-0">
                  <Link href={`/series/${series.slug}`} className="group flex items-baseline gap-2.5 px-3 py-2.5">
                    <span aria-hidden className="text-accent text-[10px] translate-y-[-1px]">✦</span>
                    <span className="flex-1 min-w-0">
                      <span className="block font-display font-bold text-[15px] leading-tight text-ink group-hover:text-accent transition-colors truncate">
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
