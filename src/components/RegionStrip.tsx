/**
 * RegionStrip — compact homepage entry point into the geographic region facet.
 *
 * A single low-profile band (no images, minimal height) listing the regions that
 * actually have content, each with its live story count. Deliberately understated
 * so it complements — not competes with — the topic-led modules above it. Renders
 * nothing if no article has been region-tagged yet.
 */
import Link from "next/link";
import { REGIONS } from "@/lib/regions";
import { getRegionCounts } from "@/lib/db";

export async function RegionStrip() {
  const counts = await getRegionCounts();
  const populated = REGIONS.filter((r) => (counts[r.slug] || 0) > 0);
  if (populated.length === 0) return null;

  return (
    <section aria-label="Explore by region" className="pb-4 border-b border-rule">
      <div className="flex items-center flex-wrap gap-x-6 gap-y-3">
        <p className="font-sans-ui text-[11px] uppercase tracking-[0.2em] font-bold text-ink whitespace-nowrap">
          Explore by region <span className="text-accent" aria-hidden>✦</span>
        </p>
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {populated.map((r) => (
            <li key={r.slug}>
              <Link
                href={`/region/${r.slug}`}
                className="group inline-flex items-baseline gap-1.5 font-sans-ui text-sm hover:text-accent transition-colors"
              >
                <span className="font-semibold">{r.name}</span>
                <span className="text-[11px] text-neutral-400 group-hover:text-accent">{counts[r.slug]}</span>
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/region"
              className="font-sans-ui text-xs text-accent hover:text-ink underline underline-offset-2"
            >
              All regions →
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
