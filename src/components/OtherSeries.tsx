/**
 * OtherSeries — the compact "Also from the publication" homepage module.
 *
 * Sits beneath the primary SeriesRail. Shows the other (non-primary)
 * editorial series in a low-weight treatment — for each series, a small
 * cover image (pulled from the chronologically-first published part's
 * hero), the tagline, and a clear link through to the series page.
 *
 * Renders nothing if there are no other series.
 */
import Link from "next/link";
import { getOtherSeries, partSlug } from "@/lib/series";
import { getHeroImagesBySlugs } from "@/lib/db";

export async function OtherSeries() {
  const others = getOtherSeries();
  if (others.length === 0) return null;

  // Collect the first-published-part slug for each series in one pass,
  // then batch-fetch all hero images in a single round-trip.
  const firstPartSlugs = others.map((s) => {
    const fp = s.parts.find((p) => p.status === "published");
    return fp ? partSlug(fp) : null;
  });
  const lookupSlugs = firstPartSlugs.filter((s): s is string => s !== null);
  const heroMap = await getHeroImagesBySlugs(lookupSlugs);

  return (
    <section
      aria-label="Other editorial series from Diaspora Dreams"
      className="border-t border-rule pt-6"
    >
      <p className="font-sans-ui text-[10px] uppercase tracking-[0.22em] font-semibold text-neutral-500 mb-4">
        Also from the publication
      </p>
      <ul className="grid sm:grid-cols-2 gap-4">
        {others.map((series, i) => {
          const published = series.parts.filter((p) => p.status === "published").length;
          const total = series.parts.length;
          const isRolling = total === 0;
          const coverSlug = firstPartSlugs[i];
          const cover = coverSlug ? heroMap[coverSlug] : null;
          return (
            <li key={series.slug}>
              <Link
                href={`/series/${series.slug}`}
                className="group block border border-rule rounded-lg overflow-hidden hover:border-ink transition-colors h-full"
              >
                {cover && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={cover}
                    alt=""
                    className="w-full aspect-[21/9] object-cover"
                  />
                )}
                <div className="px-5 py-4">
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
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
