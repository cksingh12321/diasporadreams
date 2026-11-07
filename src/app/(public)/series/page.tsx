import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";
import { SERIES } from "@/lib/series";
import { SITE_NAME } from "@/lib/site";

// Cached render (ISR): generated once, served as static HTML to every reader
// and crawler, then refreshed at most every 5 min. Was force-dynamic — a server
// function ran on every hit and burned Vercel Fluid Active CPU. Admin publishes
// call revalidatePath for instant updates; this TTL is the safety net for
// direct-to-Turso script publishes.
export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Editorial Series — ${SITE_NAME}`,
  description:
    "Multi-part reference works from Diaspora Dreams — The OCI's Guide to India and other long-running series for the Indian diaspora.",
  alternates: { canonical: "/series" },
};

export default function SeriesIndexPage() {
  return (
    <article className="max-w-4xl mx-auto">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", url: "/" },
          { name: "Editorial Series", url: "/series" },
        ])}
      />

      <header className="text-center mb-12 max-w-2xl mx-auto">
        <p className="eyebrow">Editorial</p>
        <h1 className="font-display font-black text-4xl md:text-5xl mt-2 leading-tight">
          Diaspora Dreams series
        </h1>
        <p className="mt-4 text-lg text-neutral-700 leading-relaxed">
          Multi-part reference works that anchor the publication&apos;s
          journalism. Each series is reported carefully, sourced primarily, and
          designed to be returned to.
        </p>
      </header>

      <ul className="space-y-6">
        {SERIES.map((series) => {
          const published = series.parts.filter((p) => p.status === "published").length;
          const total = series.parts.length;
          const isRolling = total === 0;
          return (
            <li key={series.slug}>
              <Link
                href={`/series/${series.slug}`}
                className="group block border border-rule rounded-xl overflow-hidden hover:border-ink transition-colors"
              >
                <div
                  className="text-paper px-6 md:px-8 py-5"
                  style={{ background: "linear-gradient(135deg,#c62f20 0%,#5e1c14 100%)" }}
                >
                  <div className="flex items-baseline justify-between flex-wrap gap-2">
                    <p className="font-sans-ui text-[10px] uppercase tracking-[0.25em] font-semibold text-paper/70">
                      A Diaspora Dreams series
                    </p>
                    <p className="font-sans-ui text-xs text-paper/60">
                      {isRolling ? "Launching soon" : `${published} of ${total} published`}
                    </p>
                  </div>
                  <h2 className="font-display font-black text-2xl md:text-3xl mt-2 leading-tight group-hover:text-[#f9d9a0] transition-colors">
                    {series.name}
                  </h2>
                </div>
                <div className="bg-paper px-6 md:px-8 py-5">
                  <p className="text-neutral-700 leading-relaxed">
                    {series.tagline}
                  </p>
                  <p className="mt-4 font-sans-ui text-xs font-semibold text-accent uppercase tracking-wider">
                    Read the series →
                  </p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </article>
  );
}
