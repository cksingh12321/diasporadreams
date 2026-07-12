import type { Metadata } from "next";
import Link from "next/link";
import { REGIONS } from "@/lib/regions";
import { getRegionCounts } from "@/lib/db";

// Cached render (ISR): generated once, served as static HTML to every reader
// and crawler, then refreshed at most every 5 min. Was force-dynamic — a server
// function ran on every hit and burned Vercel Fluid Active CPU. Admin publishes
// call revalidatePath for instant updates; this TTL is the safety net for
// direct-to-Turso script publishes.
export const revalidate = 300;

export const metadata: Metadata = {
  title: "By region — the Indian diaspora worldwide",
  description:
    "Explore Diaspora Dreams by where the story lives: North America, the UK & Europe, Russia & Eurasia, the Gulf, Asia-Pacific, and the old indenture diaspora.",
  alternates: { canonical: "/region" },
};

export default async function RegionIndexPage() {
  const counts = await getRegionCounts();

  return (
    <div>
      <header className="rule-bottom pb-6 mb-10">
        <p className="eyebrow">Explore by region</p>
        <h1 className="font-display font-black text-4xl md:text-5xl mt-1">The diaspora, by where it lives</h1>
        <p className="mt-2 text-neutral-600 font-sans-ui max-w-2xl">
          The same stories, sorted by geography. Topic desks tell you what a piece is about;
          regions tell you which corner of the diaspora it belongs to.
        </p>
      </header>

      <ul className="grid sm:grid-cols-2 gap-5">
        {REGIONS.map((r) => {
          const n = counts[r.slug] || 0;
          return (
            <li key={r.slug}>
              <Link
                href={`/region/${r.slug}`}
                className="group block border border-rule rounded-lg p-6 h-full hover:border-ink transition-colors"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="font-display font-black text-2xl group-hover:text-accent transition-colors">
                    {r.name}
                  </h2>
                  <span className="font-sans-ui text-xs text-neutral-500 whitespace-nowrap">
                    {n} {n === 1 ? "story" : "stories"}
                  </span>
                </div>
                <p className="mt-2 text-neutral-600 font-sans-ui text-sm leading-relaxed">{r.tagline}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {r.countries.map((c) => (
                    <span
                      key={c}
                      className="font-sans-ui text-[11px] leading-none text-neutral-600 border border-rule rounded-full px-2 py-1 group-hover:border-ink/40 transition-colors"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
