import Link from "next/link";
import type { HallOfFame } from "@/lib/db";

/**
 * Founders' Roll horizontal rail on the homepage.
 *
 * Visually distinct from the Hall of Fame rail (stone-toned, archival
 * feel) so the editorial separation between the two products is held
 * by the design as well as by the labelling. Same horizontal scroll
 * idiom on mobile, grid on desktop, so the rail behaves consistently
 * with the rest of the homepage's curated rails.
 *
 * Renders nothing if the Roll is empty.
 */
export function FoundersRollRail({ figures }: { figures: HallOfFame[] }) {
  if (!figures.length) return null;

  return (
    <section
      aria-label="The Founders' Roll"
      className="bg-stone-50 border border-stone-200 rounded-xl px-5 py-6"
    >
      <div className="flex items-baseline justify-between flex-wrap gap-3 pb-3 mb-5 border-b border-stone-200">
        <div>
          <p className="font-sans-ui text-[10px] uppercase tracking-[0.22em] font-semibold text-stone-600">
            Archive
          </p>
          <h2 className="font-display font-black text-2xl mt-1">
            The Founders&apos; Roll
          </h2>
          <p className="font-sans-ui text-[11px] text-stone-600 mt-0.5 italic">
            Figures of the diaspora whose recognition is already universal
          </p>
        </div>
        <Link
          href="/hall-of-fame/founders-roll"
          className="font-sans-ui text-[10px] uppercase tracking-wider font-semibold text-stone-700 hover:text-accent shrink-0"
        >
          Open the Roll →
        </Link>
      </div>

      {/* Same horizontal-scroll-on-mobile, grid-on-desktop idiom as the
          Hall of Fame rail, so behaviour is consistent across the homepage. */}
      <ul className="grid grid-flow-col auto-cols-[55%] sm:auto-cols-[30%] md:grid-flow-row md:grid-cols-4 lg:grid-cols-8 gap-5 overflow-x-auto md:overflow-visible pb-2 snap-x snap-mandatory md:snap-none scroll-pl-4">
        {figures.map((h) => (
          <li key={h.id} className="snap-start">
            <Link
              href={`/hall-of-fame/${h.slug}`}
              className="block group text-center"
            >
              {h.photo_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={h.photo_url}
                  alt={h.name}
                  className="w-20 h-20 lg:w-24 lg:h-24 rounded-full object-cover object-top mx-auto border border-stone-300 group-hover:border-ink transition"
                />
              ) : (
                <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full bg-stone-100 border border-stone-300 flex items-center justify-center mx-auto">
                  <span className="font-display text-2xl text-neutral-400">
                    {h.name.charAt(0)}
                  </span>
                </div>
              )}
              <p className="font-display font-bold mt-2 leading-tight text-sm group-hover:text-accent">
                {h.name}
              </p>
              <p className="text-[10px] font-sans-ui text-stone-600 mt-0.5 leading-tight">
                {h.field || h.country}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
