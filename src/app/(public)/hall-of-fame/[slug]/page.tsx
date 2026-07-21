import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getHallOfFameBySlug, getAllHallOfFame, getArticlesBySlugs } from "@/lib/db";
import { renderMarkdown } from "@/lib/markdown";
import { JsonLd } from "@/components/JsonLd";
import { personLd, breadcrumbLd } from "@/lib/jsonld";
import { HOF_CATEGORY_BY_SLUG, type HallOfFameCategory } from "@/lib/hall-of-fame-categories";
import { DESK_NAMES, type DeskSlug } from "@/lib/desks";

// Cached render (ISR): generated once, served as static HTML, refreshed at most
// hourly. Was force-dynamic (a server function ran on every hit, burning Vercel
// Fluid Active CPU). Detail/info pages change rarely; admin edits revalidate on
// save, and new article slugs render on-demand on first visit.
export const revalidate = 86400;

// Prebuild Hall of Fame pages as static HTML so they're cached, not per-hit.
export async function generateStaticParams() {
  const rows = await getAllHallOfFame();
  return rows.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const h = await getHallOfFameBySlug(slug);
  if (!h) return {};
  // If the citation opens "Born <name>, …", surface that birth/original name in
  // the <title> too — people search the birth name (e.g. "krishna pandit bhanji"
  // for Ben Kingsley), and it belongs in the title tag, not just the body.
  const aka = /^Born\s+([^,]+),/.exec(h.citation || "")?.[1]?.trim();
  const titleName = aka && !h.name.includes(aka) ? `${h.name} (${aka})` : h.name;
  return {
    title: `${titleName} — Hall of Fame`,
    description: h.citation || h.bio || `${h.name} — Hall of Fame inductee on Diaspora Dreams`,
    alternates: { canonical: `/hall-of-fame/${h.slug}` },
  };
}

export default async function HallOfFameDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const h = await getHallOfFameBySlug(slug);
  if (!h) notFound();

  const catMeta = h.category ? HOF_CATEGORY_BY_SLUG[h.category as HallOfFameCategory] : null;
  const isFoundersRoll = h.category === "founders-roll";
  const citationHtml = h.citation ? renderMarkdown(h.citation) : "";
  const bioHtml = h.bio ? renderMarkdown(h.bio) : "";
  const chronology = [h.birth_year, h.death_year]
    .filter((y): y is number => typeof y === "number")
    .join(" – ");
  const parentCrumb = isFoundersRoll
    ? { name: "Founders' Roll", url: "/hall-of-fame/founders-roll" }
    : { name: "Hall of Fame", url: "/hall-of-fame" };

  // Related reading — a curated list of article slugs on the record. Fetch them
  // and restore the curated order (SQL IN doesn't preserve it).
  const relatedSlugs = (h.related_article_slugs || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const relatedFetched = relatedSlugs.length ? await getArticlesBySlugs(relatedSlugs) : [];
  const relatedBySlug = new Map(relatedFetched.map((a) => [a.slug, a]));
  const related = relatedSlugs
    .map((s) => relatedBySlug.get(s))
    .filter((a): a is (typeof relatedFetched)[number] => Boolean(a));

  return (
    <article className="max-w-3xl mx-auto">
      <JsonLd
        data={[
          personLd(h, "hall-of-fame"),
          breadcrumbLd([
            { name: "Home", url: "/" },
            parentCrumb,
            { name: h.name, url: `/hall-of-fame/${h.slug}` },
          ]),
        ]}
      />

      {/* Plaque-style header — dark band, big portrait, citation below */}
      <div className={`rounded-xl overflow-hidden mb-8 ${isFoundersRoll ? "border border-stone-200" : "border border-ink"}`}>
        <div className={`px-6 md:px-10 py-5 ${isFoundersRoll ? "bg-stone-100 text-stone-700" : "bg-ink text-paper"}`}>
          <div className="flex items-baseline justify-between flex-wrap gap-2">
            <p className={`font-sans-ui text-[10px] uppercase tracking-[0.22em] font-semibold ${isFoundersRoll ? "text-stone-600" : "text-paper/70"}`}>
              <Link href={parentCrumb.url} className="hover:underline">
                {parentCrumb.name}
              </Link>
              {catMeta && !isFoundersRoll && <> · {catMeta.shortName}</>}
              {h.cohort_year && !isFoundersRoll && <> · Class of {h.cohort_year}</>}
            </p>
            {chronology && (
              <p className={`font-sans-ui text-xs ${isFoundersRoll ? "text-stone-500" : "text-paper/60"} italic`}>
                {chronology}
              </p>
            )}
          </div>
        </div>

        <div className={`${isFoundersRoll ? "bg-stone-50" : "bg-paper"} px-6 md:px-10 py-8 md:py-10 text-center`}>
          {h.photo_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={h.photo_url}
              alt={h.name}
              className="w-48 h-48 md:w-56 md:h-56 object-cover object-top rounded-full mx-auto border border-rule"
            />
          ) : (
            <div className="w-48 h-48 md:w-56 md:h-56 rounded-full bg-[#f1ece0] border border-rule flex items-center justify-center mx-auto font-display text-7xl text-neutral-400">
              {h.name.charAt(0)}
            </div>
          )}
          <h1 className="font-display font-black text-4xl md:text-5xl mt-5 leading-[1.05]">
            {h.honorific && <span className="font-sans-ui text-sm font-semibold text-neutral-500 block mb-1">{h.honorific}</span>}
            {h.name}
          </h1>
          {(h.field || h.country) && (
            <p className="mt-3 text-sm font-sans-ui text-neutral-600">
              {[h.field, h.country].filter(Boolean).join(" · ")}
            </p>
          )}
        </div>
      </div>

      {/* The citation — what makes the case */}
      {citationHtml && (
        <div>
          <h2 className="font-display font-bold text-xl mb-3 uppercase tracking-wider text-neutral-700">
            Citation
          </h2>
          <div
            className="prose-article font-serif-read"
            dangerouslySetInnerHTML={{ __html: citationHtml }}
          />
        </div>
      )}

      {/* The detailed introduction — the life behind the citation */}
      {bioHtml && (
        <div className={citationHtml ? "mt-12 pt-8 rule-top" : ""}>
          <h2 className="font-display font-bold text-xl mb-3 uppercase tracking-wider text-neutral-700">
            Life &amp; work
          </h2>
          <div
            className="prose-article font-serif-read"
            dangerouslySetInnerHTML={{ __html: bioHtml }}
          />
        </div>
      )}

      {!citationHtml && !bioHtml && (
        <p className="text-center text-neutral-500 font-sans-ui italic">
          Citation forthcoming.
        </p>
      )}

      {related.length > 0 && (
        <div className="mt-12 pt-8 rule-top">
          <h2 className="font-display font-bold text-xl mb-4 uppercase tracking-wider text-neutral-700">
            Related reading
          </h2>
          <ul className="space-y-4">
            {related.map((a) => (
              <li key={a.slug}>
                <Link href={`/article/${a.slug}`} className="group block">
                  <span className="font-sans-ui text-[10px] uppercase tracking-[0.18em] text-accent font-semibold">
                    {DESK_NAMES[a.desk as DeskSlug] || a.desk}
                  </span>
                  <span className="block font-display font-semibold text-lg leading-snug group-hover:text-accent transition-colors">
                    {a.title}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-12 pt-6 rule-top text-center">
        <Link
          href={parentCrumb.url}
          className="font-sans-ui text-sm text-accent hover:text-ink"
        >
          ← Back to {parentCrumb.name}
        </Link>
      </div>
    </article>
  );
}
