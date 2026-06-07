import Link from "next/link";
import type { HallOfFame } from "@/lib/db";
import { HOF_CATEGORY_BY_SLUG, type HallOfFameCategory } from "@/lib/hall-of-fame-categories";

/**
 * Horizontal Hall of Fame rail on the homepage.
 *
 * Shows the working Hall of Fame (annual cohorts of under-recognised
 * figures). The Founders' Roll is deliberately excluded — it lives at
 * its own URL as an archival product and does not compete for the
 * homepage's editorial real estate.
 *
 * Empty state still renders (replaces the previous null-return) so the
 * publication can communicate the Hall's editorial premise while the
 * inaugural cohort is being researched.
 */
export function HallOfFameRail({ inductees }: { inductees: HallOfFame[] }) {
  return (
    <section>
      <div className="flex items-baseline justify-between border-b-2 border-ink pb-2 mb-6">
        <div>
          <h2 className="font-display font-black text-2xl">Hall of Fame</h2>
          <p className="font-sans-ui text-[11px] text-neutral-500 mt-0.5 italic">
            Figures of the diaspora whose work the wider public has not yet adequately recognised
          </p>
        </div>
        <Link href="/hall-of-fame" className="eyebrow shrink-0">
          All inductees →
        </Link>
      </div>

      {inductees.length === 0 ? (
        <div className="border border-dashed border-rule rounded-md py-8 px-6 text-center">
          <p className="font-display font-bold text-lg text-neutral-700">
            Inaugural Class of 2026 — coming soon.
          </p>
          <p className="mt-2 text-xs font-sans-ui text-neutral-500 max-w-md mx-auto leading-relaxed">
            The first cohort of inductees is being researched. The class will be
            announced as a cover-story feature later this year.
          </p>
          <Link
            href="/hall-of-fame/founders-roll"
            className="mt-4 inline-block text-xs font-sans-ui font-semibold uppercase tracking-wider text-accent hover:text-ink"
          >
            See the Founders&apos; Roll →
          </Link>
        </div>
      ) : (
        // Horizontal scroll on mobile, grid on desktop — same idiom as before.
        <ul className="grid grid-flow-col auto-cols-[70%] sm:auto-cols-[40%] md:grid-flow-row md:grid-cols-3 lg:grid-cols-6 gap-6 overflow-x-auto md:overflow-visible pb-2 snap-x snap-mandatory md:snap-none scroll-pl-4">
          {inductees.map((h) => {
            const cat = h.category ? HOF_CATEGORY_BY_SLUG[h.category as HallOfFameCategory] : null;
            return (
              <li key={h.id} className="snap-start">
                <Link href={`/hall-of-fame/${h.slug}`} className="block group text-center">
                  {h.photo_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={h.photo_url}
                      alt={h.name}
                      className="w-28 h-28 lg:w-32 lg:h-32 rounded-full object-cover object-top mx-auto border border-rule group-hover:border-accent transition"
                    />
                  ) : (
                    <div className="w-28 h-28 lg:w-32 lg:h-32 rounded-full bg-[#f1ece0] border border-rule flex items-center justify-center mx-auto">
                      <span className="font-display text-3xl text-neutral-400">{h.name.charAt(0)}</span>
                    </div>
                  )}
                  <p className="font-display font-bold mt-3 leading-tight group-hover:text-accent">
                    {h.name}
                  </p>
                  {cat && (
                    <p className="text-[10px] uppercase tracking-[0.15em] font-sans-ui font-semibold text-accent mt-1">
                      {cat.shortName}
                    </p>
                  )}
                  <p className="text-xs font-sans-ui text-neutral-500 mt-0.5">
                    {[h.field, h.country].filter(Boolean).join(" · ")}
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
