import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { ArticleCard } from "@/components/ArticleCard";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";
import { DESKS, getDesk, isValidDesk } from "@/lib/desks";
import { getArticlesByDesk } from "@/lib/db";

// Cached render (ISR): generated once, served as static HTML to every reader
// and crawler, then refreshed at most every 5 min. Was force-dynamic — a server
// function ran on every hit and burned Vercel Fluid Active CPU. Admin publishes
// call revalidatePath for instant updates; this TTL is the safety net for
// direct-to-Turso script publishes.
export const revalidate = 86400;

export function generateStaticParams() {
  // Book Reviews lives at /books; its desk page redirects there, so skip it here.
  return DESKS.filter((d) => d.slug !== "book-reviews").map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const desk = getDesk(slug);
  if (!desk) return {};
  return {
    title: desk.name,
    description: desk.tagline,
    alternates: { canonical: `/desk/${desk.slug}` },
  };
}

export default async function DeskPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === "book-reviews") redirect("/books");
  if (!isValidDesk(slug)) notFound();
  const desk = getDesk(slug)!;
  const articles = await getArticlesByDesk(slug, 40);

  return (
    <div>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", url: "/" },
          { name: desk.name, url: `/desk/${desk.slug}` },
        ])}
      />
      <header className="rule-bottom pb-6 mb-10">
        <p className="eyebrow">The {desk.name} Desk</p>
        <h1 className="font-display font-black text-4xl md:text-5xl mt-1">{desk.name}</h1>
        <p className="mt-2 text-neutral-600 font-sans-ui">{desk.tagline}</p>
      </header>

      {articles.length === 0 ? (
        <p className="text-neutral-500 font-sans-ui">No articles in this desk yet.</p>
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
