import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAuthorBySlug, getArticlesByAuthor, getAllAuthors } from "@/lib/db";
import { ArticleCard } from "@/components/ArticleCard";
import { JsonLd } from "@/components/JsonLd";
import { personLd, breadcrumbLd } from "@/lib/jsonld";

// Cached render (ISR): generated once, served as static HTML, refreshed at most
// hourly. Was force-dynamic (a server function ran on every hit, burning Vercel
// Fluid Active CPU). Detail/info pages change rarely; admin edits revalidate on
// save, and new article slugs render on-demand on first visit.
export const revalidate = 86400;

// Prebuild author pages as static HTML so they're cached, not rendered per hit.
export async function generateStaticParams() {
  const rows = await getAllAuthors();
  return rows.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = await getAuthorBySlug(slug);
  if (!a) return {};
  return {
    title: a.name,
    description: a.bio || `Articles by ${a.name} on Diasporadream`,
    alternates: { canonical: `/author/${a.slug}` },
  };
}

export default async function AuthorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const author = await getAuthorBySlug(slug);
  if (!author) notFound();
  const articles = await getArticlesByAuthor(author.id, 50);

  return (
    <div>
      <JsonLd
        data={[
          personLd(author, "author"),
          breadcrumbLd([
            { name: "Home", url: "/" },
            { name: author.name, url: `/author/${author.slug}` },
          ]),
        ]}
      />
      <header className="rule-bottom pb-8 mb-10 flex items-start gap-6">
        {author.photo_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={author.photo_url} alt={author.name} className="w-24 h-24 object-cover rounded-full" />
        ) : (
          <div className="w-24 h-24 rounded-full bg-rule flex items-center justify-center font-display text-3xl">
            {author.name.charAt(0)}
          </div>
        )}
        <div>
          <p className="eyebrow">Byline</p>
          <h1 className="font-display font-black text-4xl mt-1">{author.name}</h1>
          {author.bio && <p className="mt-2 text-neutral-700 max-w-prose">{author.bio}</p>}
        </div>
      </header>

      {articles.length === 0 ? (
        <p className="text-neutral-500 font-sans-ui">No published articles yet.</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-10">
          {articles.map((a) => (
            <ArticleCard key={a.id} a={a} size="medium" />
          ))}
        </div>
      )}
    </div>
  );
}
