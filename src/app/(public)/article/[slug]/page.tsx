import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getArticleBySlug, getRelatedArticles, parseGallery } from "@/lib/db";
import { renderMarkdown } from "@/lib/markdown";
import { JsonLd } from "@/components/JsonLd";
import { articleLd, breadcrumbLd } from "@/lib/jsonld";
import { ArticleCard } from "@/components/ArticleCard";
import { PhotoFrame } from "@/components/PhotoFrame";
import { AdSlot } from "@/components/AdSlot";
import { splitAfterParagraph } from "@/lib/split-html";
import { DESK_NAMES, type DeskSlug } from "@/lib/desks";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = await getArticleBySlug(slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.excerpt || undefined,
    alternates: { canonical: `/article/${a.slug}` },
    openGraph: {
      type: "article",
      title: a.title,
      description: a.excerpt || undefined,
      url: absoluteUrl(`/article/${a.slug}`),
      images: a.hero_image_url ? [absoluteUrl(a.hero_image_url)] : undefined,
      publishedTime: a.published_at || undefined,
      authors: a.author_name ? [a.author_name] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: a.title,
      description: a.excerpt || undefined,
      images: a.hero_image_url ? [absoluteUrl(a.hero_image_url)] : undefined,
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = await getArticleBySlug(slug);
  if (!a) notFound();
  const html = renderMarkdown(a.body_md);
  // Split the body so we can drop an MPU after the second paragraph (NYT-style).
  const [bodyTop, bodyBottom] = splitAfterParagraph(html, 2);
  const related = await getRelatedArticles(a, 4);
  const gallery = parseGallery(a.gallery_json);
  const deskName = DESK_NAMES[a.desk as DeskSlug] || a.desk;

  const sponsored = !!a.is_sponsored;
  const brief = !!a.is_brief;

  return (
    <article>
      <JsonLd
        data={[
          articleLd(a),
          breadcrumbLd([
            { name: "Home", url: "/" },
            { name: deskName, url: `/desk/${a.desk}` },
            { name: a.title, url: `/article/${a.slug}` },
          ]),
        ]}
      />

      {brief && !sponsored && (
        <aside
          role="note"
          aria-label="News in Brief disclosure"
          className="max-w-3xl mx-auto mb-8 bg-neutral-100 border border-neutral-200 rounded-md px-5 py-3"
        >
          <p className="text-sm font-sans-ui leading-relaxed">
            <span className="inline-block rounded-full bg-neutral-700 text-paper px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.15em] mr-2 align-middle">
              News in Brief
            </span>
            <span className="text-neutral-800">
              A short, wire-style summary of reporting from the publications cited at the
              bottom of this piece. Original quotes, ground reporting, and primary sources
              belong to those publications; <em>Diaspora Dreams</em> has compiled, contextualised, and credited them here for diaspora readers.
            </span>
          </p>
        </aside>
      )}

      {sponsored && (
        <aside
          role="note"
          aria-label="Paid post disclosure"
          className="max-w-3xl mx-auto mb-8 bg-amber-50 border border-amber-200 rounded-md px-5 py-3 flex flex-wrap items-baseline justify-between gap-2"
        >
          <p className="text-sm font-sans-ui">
            <span className="inline-block rounded-full bg-amber-700 text-paper px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.15em] mr-2 align-middle">
              Paid Post
            </span>
            <span className="text-amber-900">
              Sponsored by{" "}
              {a.sponsor_url ? (
                <a
                  href={a.sponsor_url}
                  target="_blank"
                  rel="sponsored noopener noreferrer"
                  className="font-semibold underline underline-offset-2 hover:text-accent"
                >
                  {a.sponsor_name || "our partner"}
                </a>
              ) : (
                <strong>{a.sponsor_name || "our partner"}</strong>
              )}
              . Diaspora Dreams editorial staff was not involved in its creation.
            </span>
          </p>
        </aside>
      )}

      <header className="max-w-prose mx-auto text-center mb-8">
        {sponsored ? (
          <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-sans-ui font-semibold uppercase tracking-wider bg-amber-100 text-amber-800">
            Sponsored · {a.sponsor_name || "Partner content"}
          </span>
        ) : (
          <span className="inline-flex items-center justify-center gap-3 flex-wrap">
            <Link href={`/desk/${a.desk}`} className="eyebrow">{deskName}</Link>
            {brief && (
              <span className="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-sans-ui font-semibold uppercase tracking-wider bg-neutral-700 text-paper">
                News in Brief
              </span>
            )}
          </span>
        )}
        <h1 className="font-display font-black text-4xl md:text-5xl leading-[1.05] mt-2">{a.title}</h1>
        {a.excerpt && <p className="mt-4 text-lg text-neutral-700 leading-relaxed">{a.excerpt}</p>}
        <p className="mt-5 text-sm font-sans-ui text-neutral-500">
          {a.author_name && (
            <>
              By{" "}
              {a.author_slug ? (
                <Link href={`/author/${a.author_slug}`} className="hover:text-accent underline underline-offset-2">
                  {a.author_name}
                </Link>
              ) : (
                a.author_name
              )}
            </>
          )}
          {a.published_at && (
            <>
              {a.author_name && " · "}
              <time dateTime={a.published_at}>
                {new Date(a.published_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
              </time>
            </>
          )}
        </p>
      </header>

      <figure className="mb-10">
        {a.hero_image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={a.hero_image_url} alt={a.title} className="w-full max-h-[600px] object-cover" />
        ) : (
          <PhotoFrame aspect="16/10" label="Hero Photo" />
        )}
        {a.hero_caption && (
          <figcaption className="text-center text-sm font-sans-ui text-neutral-500 mt-2">{a.hero_caption}</figcaption>
        )}
      </figure>

      <div
        className="prose-article font-serif-read max-w-prose mx-auto drop-cap"
        dangerouslySetInnerHTML={{ __html: bodyTop }}
      />

      {bodyBottom && (
        <div className="max-w-prose mx-auto">
          <AdSlot size="mpu" />
        </div>
      )}

      {bodyBottom && (
        <div
          className="prose-article font-serif-read max-w-prose mx-auto"
          dangerouslySetInnerHTML={{ __html: bodyBottom }}
        />
      )}

      {sponsored && (
        <aside
          role="note"
          className="max-w-prose mx-auto mt-10 mb-4 bg-amber-50 border-l-4 border-amber-300 px-4 py-3"
        >
          <p className="text-xs font-sans-ui text-amber-900 leading-relaxed">
            This article was paid for by{" "}
            {a.sponsor_url ? (
              <a
                href={a.sponsor_url}
                target="_blank"
                rel="sponsored noopener noreferrer"
                className="font-semibold underline underline-offset-2"
              >
                {a.sponsor_name || "our partner"}
              </a>
            ) : (
              <strong>{a.sponsor_name || "our partner"}</strong>
            )}
            . The Diaspora Dreams newsroom is independent of all advertisers and sponsors.
            Paid posts are clearly labelled and excluded from our editorial feeds.
          </p>
        </aside>
      )}

      <div className="max-w-prose mx-auto mt-10">
        <div className="sm:hidden"><AdSlot size="mobile-banner" /></div>
        <div className="hidden sm:block"><AdSlot size="leaderboard" /></div>
      </div>

      {gallery.length > 0 && (
        <section className="mt-14 max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <h2 className="font-display font-black text-2xl">More from this story</h2>
            <span className="flex-1 border-t border-rule" aria-hidden />
            <span className="text-xs font-sans-ui text-neutral-500">
              {gallery.length} {gallery.length === 1 ? "photo" : "photos"}
            </span>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {gallery.map((g, i) => (
              <li key={g.url + i} className="group">
                <figure>
                  <a href={g.url} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-md">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={g.url}
                      alt={g.caption || `Photo ${i + 1}`}
                      className="w-full aspect-[16/10] object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </a>
                  {g.caption && (
                    <figcaption className="mt-2 text-xs font-sans-ui text-neutral-600 leading-snug">
                      {g.caption}
                    </figcaption>
                  )}
                </figure>
              </li>
            ))}
          </ul>
        </section>
      )}

      {related.length > 0 && (
        <section className="mt-16 rule-top pt-8">
          <h2 className="font-display font-black text-2xl mb-6">Related from {deskName}</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {related.map((r) => (
              <ArticleCard key={r.id} a={r} size="small" />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
