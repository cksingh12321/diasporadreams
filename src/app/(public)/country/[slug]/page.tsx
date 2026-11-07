import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";
import { getRegion } from "@/lib/regions";
import { COUNTRIES, getCountry, isValidCountry, countriesForRegion, countryWithArticle } from "@/lib/countries";
import { getArticlesByCountry, getCountryCounts } from "@/lib/db";

// Cached render (ISR), same as the region pages — a static URL per country,
// refreshed at most every 5 min. No query-string filtering, so nothing here
// forces a per-request server render (which would burn Vercel Fluid CPU).
export const revalidate = 86400;

// Prebuild only the countries that actually have tagged articles. Empty
// countries are never linked (the tags gate on count) and 404 via notFound.
export async function generateStaticParams() {
  const counts = await getCountryCounts();
  return COUNTRIES.filter((c) => (counts[c.slug] || 0) > 0).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const country = getCountry(slug);
  if (!country) return {};
  const region = getRegion(country.region);
  const withThe = countryWithArticle(country.slug);
  return {
    title: `The Indian diaspora in ${withThe}`,
    description: `Stories from Diaspora Dreams on the Indian diaspora in ${withThe}${region ? ` — part of our ${region.name} coverage` : ""}.`,
    alternates: { canonical: `/country/${country.slug}` },
  };
}

export default async function CountryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isValidCountry(slug)) notFound();
  const country = getCountry(slug)!;
  const region = getRegion(country.region);

  const [articles, counts] = await Promise.all([
    getArticlesByCountry(slug, 60),
    getCountryCounts(),
  ]);
  // No empty country pages — if nothing is tagged, the page shouldn't exist.
  if (articles.length === 0) notFound();

  // Sibling countries in the same region that also have stories — lets a reader
  // hop sideways (Russia → Kazakhstan) without going back up to the region.
  const siblings = region
    ? countriesForRegion(region.slug).filter((c) => c.slug !== slug && (counts[c.slug] || 0) > 0)
    : [];

  return (
    <div>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", url: "/" },
          ...(region ? [{ name: region.name, url: `/region/${region.slug}` }] : []),
          { name: country.name, url: `/country/${country.slug}` },
        ])}
      />
      <header className="rule-bottom pb-6 mb-10">
        <p className="eyebrow">By country{region ? ` · ${region.name}` : ""}</p>
        <h1 className="font-display font-black text-4xl md:text-5xl mt-1">
          The Indian diaspora in {countryWithArticle(country.slug)}
        </h1>
        <p className="mt-4 font-sans-ui text-sm flex flex-wrap gap-x-5 gap-y-1">
          {region && (
            <Link href={`/region/${region.slug}`} className="text-accent hover:text-ink">
              ← All of {region.name}
            </Link>
          )}
          <Link href="/region" className="text-accent hover:text-ink">All regions</Link>
        </p>

        {siblings.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center gap-1.5">
            <span className="font-sans-ui text-xs text-neutral-500 mr-1">Elsewhere in {region!.name}:</span>
            {siblings.map((c) => (
              <Link
                key={c.slug}
                href={`/country/${c.slug}`}
                className="font-sans-ui text-[11px] leading-none text-neutral-600 border border-rule rounded-full px-2 py-1 hover:border-ink hover:text-ink transition-colors"
              >
                {c.name}
              </Link>
            ))}
          </div>
        )}
      </header>

      <div className="grid md:grid-cols-2 gap-10">
        {articles.map((a, idx) => (
          <ArticleCard key={a.id} a={a} size={idx === 0 ? "lead" : "medium"} />
        ))}
      </div>
    </div>
  );
}
