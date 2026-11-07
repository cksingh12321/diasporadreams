import type { Metadata } from "next";
import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";
import { getAllSponsoredArticles } from "@/lib/db";

// Cached render (ISR): generated once, served as static HTML to every reader
// and crawler, then refreshed at most every 5 min. Was force-dynamic — a server
// function ran on every hit and burned Vercel Fluid Active CPU. Admin publishes
// call revalidatePath for instant updates; this TTL is the safety net for
// direct-to-Turso script publishes.
export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Sponsored content",
  description:
    "Every paid post published on Diaspora Dreams, archived in one place. All sponsored articles are clearly labelled and editorially independent of the newsroom.",
  alternates: { canonical: "/sponsored" },
  robots: { index: false, follow: true },
};

export default async function SponsoredArchive() {
  const articles = await getAllSponsoredArticles();

  return (
    <div>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", url: "/" },
          { name: "Sponsored content", url: "/sponsored" },
        ])}
      />

      <header className="rule-bottom pb-8 mb-10 text-center max-w-2xl mx-auto">
        <span className="inline-flex items-center rounded-full bg-amber-700 text-paper px-2.5 py-0.5 text-[10px] font-sans-ui font-semibold uppercase tracking-[0.15em]">
          Paid Content
        </span>
        <h1 className="font-display font-black text-4xl md:text-5xl mt-3">Sponsored content</h1>
        <p className="mt-4 text-neutral-700 leading-relaxed">
          Every paid post Diaspora Dreams has published, archived in one place. These articles
          are written by or for our advertising partners and are clearly labelled. The
          Diaspora Dreams newsroom is editorially independent of all sponsors.
        </p>
      </header>

      {articles.length === 0 ? (
        <div className="text-center py-20 max-w-md mx-auto">
          <p className="text-neutral-500 font-sans-ui">
            No sponsored content has been published yet.
          </p>
          <Link href="/" className="mt-4 inline-block underline underline-offset-2 hover:text-accent text-sm">
            ← Back to the homepage
          </Link>
        </div>
      ) : (
        <>
          <p className="text-center text-sm font-sans-ui text-neutral-500 mb-8">
            {articles.length} {articles.length === 1 ? "paid post" : "paid posts"} · sorted newest first
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {articles.map((a) => (
              <ArticleCard key={a.id} a={a} size="medium" />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
