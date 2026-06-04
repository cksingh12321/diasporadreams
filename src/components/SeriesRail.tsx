/**
 * SeriesRail — the homepage editorial-series module.
 *
 * Treats multi-part reference series as a permanent structural element
 * of the publication, not as scattered articles. Visually distinct from
 * the news flow: bordered container, contents-page treatment, numbered
 * parts with published / coming-soon status indicators.
 *
 * Currently shows a single featured series (The OCI's Guide to India).
 * Returns null if no series is configured.
 */
import Link from "next/link";
import { getHomepageSeries } from "@/lib/series";

export function SeriesRail() {
  const series = getHomepageSeries();
  if (!series) return null;

  const publishedCount = series.parts.filter((p) => p.status === "published").length;
  const totalCount = series.parts.length;

  return (
    <section
      aria-label={`Series: ${series.name}`}
      className="border border-ink rounded-xl overflow-hidden"
    >
      {/* Header — magazine-cover treatment, clickable through to series page */}
      <Link
        href={`/series/${series.slug}`}
        className="block bg-ink text-paper px-6 md:px-8 py-6 group hover:bg-neutral-900 transition-colors"
      >
        <div className="flex items-baseline justify-between flex-wrap gap-3">
          <p className="font-sans-ui text-[10px] uppercase tracking-[0.25em] font-semibold text-paper/70">
            A Diaspora Dreams series
          </p>
          <p className="font-sans-ui text-xs text-paper/60">
            {publishedCount} of {totalCount} published
          </p>
        </div>
        <h2 className="font-display font-black text-3xl md:text-4xl mt-2 leading-tight group-hover:text-accent transition-colors">
          {series.name}
        </h2>
        <p className="mt-2 text-paper/85 leading-relaxed max-w-2xl text-[15px]">
          {series.tagline}
        </p>
        <p className="mt-3 font-sans-ui text-[10px] uppercase tracking-wider font-semibold text-paper/70 group-hover:text-accent transition-colors">
          About the series →
        </p>
      </Link>

      {/* Parts — contents-page treatment */}
      <ol className="bg-paper divide-y divide-rule">
        {series.parts.map((part) => {
          const isPublished = part.status === "published" && part.href;
          const partNumber = String(part.number).padStart(2, "0");

          const content = (
            <div className="flex items-center gap-5 px-6 md:px-8 py-4">
              <span
                className={`font-display font-black text-2xl md:text-3xl tabular-nums w-10 flex-shrink-0 ${
                  isPublished ? "text-accent" : "text-neutral-300"
                }`}
                aria-hidden
              >
                {partNumber}
              </span>
              <div className="flex-1 min-w-0">
                <p
                  className={`font-display font-bold text-lg md:text-xl leading-tight ${
                    isPublished
                      ? "text-ink group-hover:text-accent transition-colors"
                      : "text-neutral-500"
                  }`}
                >
                  {part.title}
                </p>
              </div>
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
                <Link
                  href={part.href!}
                  className="group block hover:bg-stone-50 transition-colors"
                >
                  {content}
                </Link>
              ) : (
                <div className="block">{content}</div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
