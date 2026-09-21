import Link from "next/link";
import { THIS_WEEK } from "@/lib/this-week";

/**
 * ThisWeek — the "This Week in the Diaspora" digest that sits just below the
 * cover on the homepage. A hand-curated, cross-category roundup (see
 * src/lib/this-week.ts). The one homepage surface that carries dates; teaser
 * cards elsewhere stay timeless (Economist-style). Renders nothing if empty.
 */
export function ThisWeek() {
  if (!THIS_WEEK.length) return null;

  return (
    <section aria-labelledby="this-week-heading">
      <div className="flex items-center gap-3 mb-4">
        <span
          id="this-week-heading"
          className="inline-flex items-center gap-1.5 text-accent text-xs font-sans-ui font-bold uppercase tracking-[0.15em]"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
          </span>
          This Week in the Diaspora
        </span>
        <span className="flex-1 border-t border-rule" aria-hidden />
      </div>

      <ul className="border-t border-rule">
        {THIS_WEEK.map((item, i) => (
          <li key={i} className="border-b border-rule">
            <Link href={item.href} className="group block py-3.5">
              <div className="flex flex-col md:flex-row md:items-baseline md:gap-4">
                <span className="font-sans-ui text-[10px] font-bold uppercase tracking-[0.12em] text-accent md:w-[86px] md:shrink-0 md:pt-1">
                  {item.category}
                </span>
                <span className="font-display text-[17px] leading-snug text-ink group-hover:text-accent transition-colors md:flex-1 mt-1 md:mt-0">
                  {item.headline}
                </span>
                <span className="font-sans-ui text-xs text-neutral-500 whitespace-nowrap mt-1 md:mt-0 md:pt-1">
                  {item.date}
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
