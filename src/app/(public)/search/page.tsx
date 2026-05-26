import type { Metadata } from "next";
import Link from "next/link";
import { searchArticles } from "@/lib/db";
import { DESK_NAMES, type DeskSlug } from "@/lib/desks";
import { SearchBox } from "@/components/SearchBox";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Search",
  description: "Search Diasporadream archives.",
  robots: { index: false, follow: true },
};

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  const query = (q || "").trim();
  const hits = query ? await searchArticles(query, 40) : [];

  return (
    <div className="max-w-3xl mx-auto">
      <header className="rule-bottom pb-6 mb-8 text-center">
        <p className="eyebrow">Archive</p>
        <h1 className="font-display font-black text-4xl mt-1">Search</h1>
        <div className="mt-5 flex justify-center">
          <SearchBox initial={query} />
        </div>
      </header>

      {!query ? (
        <p className="text-center text-neutral-500 font-sans-ui">Enter a search query above.</p>
      ) : hits.length === 0 ? (
        <p className="text-center text-neutral-500 font-sans-ui">
          No results for <strong>{query}</strong>.
        </p>
      ) : (
        <>
          <p className="font-sans-ui text-sm text-neutral-500 mb-4">
            {hits.length} {hits.length === 1 ? "result" : "results"} for <strong>{query}</strong>
          </p>
          <ul className="space-y-6">
            {hits.map((h) => (
              <li key={h.id} className="rule-bottom pb-5">
                <Link href={`/desk/${h.desk}`} className="eyebrow">
                  {DESK_NAMES[h.desk as DeskSlug] || h.desk}
                </Link>
                <h2 className="font-display font-bold text-xl mt-1">
                  <Link href={`/article/${h.slug}`} className="hover:text-accent">{h.title}</Link>
                </h2>
                <p
                  className="mt-1 text-neutral-700 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: h.snippet }}
                />
                {h.published_at && (
                  <p className="mt-1 text-xs font-sans-ui text-neutral-500">
                    <time dateTime={h.published_at}>
                      {new Date(h.published_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
                    </time>
                  </p>
                )}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
