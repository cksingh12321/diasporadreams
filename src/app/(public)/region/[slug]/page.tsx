import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";
import { REGIONS, getRegion, isValidRegion } from "@/lib/regions";
import { getArticlesByRegion } from "@/lib/db";

// Cached render (ISR): generated once, served as static HTML to every reader
// and crawler, then refreshed at most every 5 min. Was force-dynamic — a server
// function ran on every hit and burned Vercel Fluid Active CPU. Admin publishes
// call revalidatePath for instant updates; this TTL is the safety net for
// direct-to-Turso script publishes.
export const revalidate = 300;

export function generateStaticParams() {
  return REGIONS.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const region = getRegion(slug);
  if (!region) return {};
  return {
    title: `The Indian diaspora in ${region.name}`,
    description: region.tagline,
    alternates: { canonical: `/region/${region.slug}` },
  };
}

export default async function RegionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isValidRegion(slug)) notFound();
  const region = getRegion(slug)!;
  const articles = await getArticlesByRegion(slug, 60);

  return (
    <div>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", url: "/" },
          { name: region.name, url: `/region/${region.slug}` },
        ])}
      />
      <header className="rule-bottom pb-6 mb-10">
        <p className="eyebrow">By region</p>
        <h1 className="font-display font-black text-4xl md:text-5xl mt-1">{region.name}</h1>
        <p className="mt-2 text-neutral-600 font-sans-ui">{region.tagline}</p>
        <p className="mt-4 font-sans-ui text-sm">
          <Link href="/region" className="text-accent hover:text-ink">← All regions</Link>
        </p>
      </header>

      {articles.length === 0 ? (
        <p className="text-neutral-500 font-sans-ui">No articles tagged to this region yet.</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-10">
          {articles.map((a, idx) => (
            <ArticleCard key={a.id} a={a} size={idx === 0 ? "lead" : "medium"} />
          ))}
        </div>
      )}
    </div>
  );
}
