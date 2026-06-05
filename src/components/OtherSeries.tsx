/**
 * OtherSeries — the compact "Also from the publication" homepage module.
 *
 * Sits beneath the primary SeriesRail. Shows the other (non-primary)
 * editorial series in a low-weight treatment — one card per series,
 * tagline only, clear link through to the series page.
 *
 * Renders nothing if there are no other series.
 */
import Link from "next/link";
import { getOtherSeries } from "@/lib/series";

export function OtherSeries() {
  const others = getOtherSeries();
  if (others.length === 0) return null;

  return (
    <section
      aria-label="Other editorial series from Diaspora Dreams"
      className="border-t border-rule pt-6"
    >
      <p className="font-sans-ui text-[10px] uppercase tracking-[0.22em] font-semibold text-neutral-500 mb-4">
        Also from the publication
      </p>
      <ul className="grid sm:grid-cols-2 gap-4">
        {others.map((series) => {
          const published = series.parts.filter((p) => p.status === "published").length;
          const total = series.parts.length;
          const isRolling = total === 0;
          return (
            <li key={series.slug}>
              <Link
                href={`/series/${series.slug}`}
                className="group block border border-rule rounded-lg px-5 py-4 hover:border-ink transition-colors h-full"
              >
                <div className="flex items-baseline justify-between gap-2 mb-1">
                  <p className="font-sans-ui text-[10px] uppercase tracking-[0.18em] font-semibold text-accent">
                    A new series
                  </p>
                  <p className="font-sans-ui text-[10px] text-neutral-500 italic">
                    {isRolling ? "Launching soon" : `${published} / ${total}`}
                  </p>
                </div>
                <h3 className="font-display font-black text-xl leading-tight text-ink group-hover:text-accent transition-colors">
                  {series.name}
                </h3>
                <p className="mt-2 text-sm text-neutral-600 leading-snug line-clamp-2">
                  {series.tagline}
                </p>
                <p className="mt-3 font-sans-ui text-[10px] uppercase tracking-wider font-semibold text-accent group-hover:text-ink transition-colors">
                  Read about the series →
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
