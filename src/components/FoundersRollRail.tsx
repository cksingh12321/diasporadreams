import Link from "next/link";
import type { HallOfFame } from "@/lib/db";

/**
 * Founders' Roll horizontal rail on the homepage.
 *
 * Visually distinct from the Hall of Fame rail (stone-toned, archival
 * feel) so the editorial separation between the two products is held
 * by the design as well as by the labelling.
 *
 * Display idiom: single-line auto-scrolling marquee. The track holds
 * two copies of the figures; CSS animates translateX(-50%), producing
 * an infinite seamless loop. Hovering the rail pauses the animation
 * so the reader can read names; users on prefers-reduced-motion get
 * a static rail (handled in globals.css).
 *
 * Renders nothing if the Roll is empty.
 */
export function FoundersRollRail({ figures }: { figures: HallOfFame[] }) {
  if (!figures.length) return null;

  // Two copies of the figures so the translateX(-50%) animation lands
  // back at the start of the loop without a visual jump.
  const doubled = [...figures, ...figures];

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
            Figures of the diaspora whose recognition is already universal · hover to pause
          </p>
        </div>
        <Link
          href="/hall-of-fame/founders-roll"
          className="font-sans-ui text-[10px] uppercase tracking-wider font-semibold text-stone-700 hover:text-accent shrink-0"
        >
          Open the Roll →
        </Link>
      </div>

      {/* Single-line auto-scroll marquee. Overflow-hidden clips the off-screen
          half of the loop; marquee-track animates translateX(-50%); the
          duplicated children keep the loop seamless. */}
      <div className="marquee-rail overflow-hidden">
        <ul className="marquee-track flex items-start gap-6 pb-1">
          {doubled.map((h, i) => (
            <li
              key={`${h.id}-${i}`}
              className="shrink-0 w-[120px] text-center"
              aria-hidden={i >= figures.length ? true : undefined}
            >
              <Link
                href={`/hall-of-fame/${h.slug}`}
                className="block group"
                tabIndex={i >= figures.length ? -1 : undefined}
              >
                {h.photo_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={h.photo_url}
                    alt={h.name}
                    className="w-20 h-20 rounded-full object-cover object-top mx-auto border border-stone-300 group-hover:border-ink transition"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-full bg-stone-100 border border-stone-300 flex items-center justify-center mx-auto">
                    <span className="font-display text-2xl text-neutral-400">
                      {h.name.charAt(0)}
                    </span>
                  </div>
                )}
                <p className="font-display font-bold mt-2 leading-tight text-sm group-hover:text-accent line-clamp-2">
                  {h.name}
                </p>
                <p className="text-[10px] font-sans-ui text-stone-600 mt-0.5 leading-tight line-clamp-1">
                  {h.field || h.country}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
