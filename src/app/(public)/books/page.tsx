import type { Metadata } from "next";
import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";
import { getArticlesBySlugs } from "@/lib/db";
import { BOOKS } from "@/lib/books";
import { SITE_NAME } from "@/lib/site";

// Cached render (ISR): generated once, refreshed at most every 30 min.
export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Book Reviews — ${SITE_NAME}`,
  description:
    "Diaspora Dreams' book reviews and notes: new memoirs, travelogues, scholarship and fiction on the Indian diaspora and its history — Hindi and English titles, often reviewed in both languages.",
  alternates: { canonical: "/books" },
};

export default async function BooksPage() {
  const raw = await getArticlesBySlugs(BOOKS.articleSlugs);
  const articles = BOOKS.articleSlugs
    .map((s) => raw.find((a) => a.slug === s))
    .filter((a): a is NonNullable<typeof a> => !!a);

  return (
    <div className="max-w-5xl mx-auto">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", url: "/" },
          { name: "Book Reviews", url: "/books" },
        ])}
      />

      {/* Hero — warm brand-red gradient (matches the Series section flags) */}
      <header
        className="text-paper rounded-xl px-6 md:px-12 py-10 md:py-14 mb-10"
        style={{ background: "linear-gradient(135deg,#c62f20 0%,#5e1c14 100%)" }}
      >
        <p className="font-sans-ui text-[10px] uppercase tracking-[0.25em] font-semibold text-paper/70">
          A Diaspora Dreams section
        </p>
        <h1 className="font-display font-black text-4xl md:text-6xl mt-2 leading-[1.05]">
          Book Reviews
        </h1>
        <div className="mt-5 space-y-3 max-w-2xl text-paper/85 leading-relaxed text-[15px]">
          {BOOKS.intro.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </header>

      {/* The reviews */}
      {articles.length === 0 ? (
        <p className="text-neutral-500 font-sans-ui">No book reviews yet.</p>
      ) : (
        <section className="mb-14">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {articles.map((a) => (
              <ArticleCard key={a.id} a={a} size="medium" />
            ))}
          </div>
        </section>
      )}

      {/* Closing — invite books */}
      <section className="border-t border-rule pt-8 text-center">
        <p className="text-sm font-sans-ui text-neutral-600 max-w-xl mx-auto leading-relaxed">
          Written or published a book on the diaspora, its history, or its return? Tell us about it
          on our{" "}
          <Link href="/contact" className="underline underline-offset-2 hover:text-accent">
            contact
          </Link>{" "}
          page, or see how to{" "}
          <Link href="/write-for-us" className="underline underline-offset-2 hover:text-accent">
            write for us
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
