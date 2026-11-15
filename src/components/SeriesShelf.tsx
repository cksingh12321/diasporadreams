/**
 * SeriesShelf — the homepage editorial-series module.
 *
 * Styled to match the Founders' Roll: a single-line auto-scrolling marquee of
 * circular medallions (stone-toned, archival feel), one per series. The track
 * holds two copies of the series; CSS animates translateX(-50%) for a seamless
 * infinite loop, hovering pauses it, and prefers-reduced-motion users get a
 * static rail (all handled by the shared .marquee-rail / .marquee-track classes
 * in globals.css). Each medallion carries the series' initial; the name and
 * published/total count sit beneath. Click a medallion to open that series.
 *
 * Renders nothing if no series is configured.
 */
import Link from "next/link";
import { getHomepageSeries, getOtherSeries, type Series } from "@/lib/series";

export function SeriesShelf() {
  const flagship = getHomepageSeries();
  const all: Series[] = [flagship, ...getOtherSeries()].filter(
    (s): s is Series => !!s
  );
  if (all.length === 0) return null;

  // Two copies so the translateX(-50%) animation loops without a visual jump.
  const doubled = [...all, ...all];

  // The significant initial — "The OCI's Guide to India" → "O" — so the roll of
  // medallions doesn't read as a column of identical "T"s.
  const initialOf = (name: string) =>
    name.replace(/^The\s+/i, "").trim().charAt(0).toUpperCase();

  return (
    <section
      aria-label="The Series Shelf"
      className="bg-stone-50 border border-stone-200 rounded-xl px-5 py-6"
    >
      <div className="flex items-baseline justify-between flex-wrap gap-3 pb-3 mb-5 border-b border-stone-200">
        <div>
          <p className="font-sans-ui text-[10px] uppercase tracking-[0.22em] font-semibold text-stone-600">
            The Shelf
          </p>
          <h2 className="font-display font-black text-2xl mt-1">
            The Series Shelf
          </h2>
          <p className="font-sans-ui text-[11px] text-stone-600 mt-0.5 italic">
            Our editorial collections — each read end to end · hover to pause
          </p>
        </div>
        <Link
          href="/series"
          className="font-sans-ui text-[10px] uppercase tracking-wider font-semibold text-stone-700 hover:text-accent shrink-0"
        >
          All series →
        </Link>
      </div>

      {/* Single-line auto-scroll marquee. Overflow-hidden clips the off-screen
          half of the loop; marquee-track animates translateX(-50%); the
          duplicated children keep the loop seamless. */}
      <div className="marquee-rail overflow-hidden">
        <ul className="marquee-track flex items-start gap-6 pb-1">
          {doubled.map((s, i) => {
            const published = s.parts.filter((p) => p.status === "published").length;
            const total = s.parts.length;
            const count = total === 0 ? "Soon" : `${published}/${total}`;
            const isClone = i >= all.length;
            return (
              <li
                key={`${s.slug}-${i}`}
                className="shrink-0 w-[120px] text-center"
                aria-hidden={isClone ? true : undefined}
              >
                <Link
                  href={`/series/${s.slug}`}
                  className="block group"
                  tabIndex={isClone ? -1 : undefined}
                >
                  {s.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={s.image}
                      alt={s.name}
                      className="w-20 h-20 rounded-full object-cover mx-auto border border-stone-300 group-hover:border-ink transition"
                    />
                  ) : (
                    <div className="w-20 h-20 rounded-full bg-stone-100 border border-stone-300 group-hover:border-ink transition flex items-center justify-center mx-auto">
                      <span className="font-display font-black text-3xl text-neutral-400 group-hover:text-accent transition leading-none">
                        {initialOf(s.name)}
                      </span>
                    </div>
                  )}
                  <p className="font-display font-bold mt-2 leading-tight text-sm group-hover:text-accent line-clamp-2">
                    {s.name}
                  </p>
                  <p className="text-[10px] font-sans-ui text-stone-600 mt-0.5 leading-tight tabular-nums">
                    {count}
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
