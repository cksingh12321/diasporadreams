import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getArticleBySlug, getRelatedArticles, parseGallery, getAllPublishedSlugs } from "@/lib/db";
import { renderMarkdown } from "@/lib/markdown";
import { JsonLd } from "@/components/JsonLd";
import { articleLd, breadcrumbLd } from "@/lib/jsonld";
import { ArticleCard } from "@/components/ArticleCard";
import { PhotoFrame } from "@/components/PhotoFrame";
import { SmartImage } from "@/components/SmartImage";
import { InlineNewsletterCTA, InlineCommissionCTA, HandbookCTA, articleWantsHandbook } from "@/components/ArticlePromos";
import { AffiliateBox } from "@/components/AffiliateBox";
import { affiliateBoxForArticle } from "@/lib/affiliate";
import { splitAfterParagraph } from "@/lib/split-html";
import { DESK_NAMES, type DeskSlug } from "@/lib/desks";
import { REGION_BY_SLUG, parseRegions } from "@/lib/regions";
import { absoluteUrl } from "@/lib/site";
import { findSeriesContextForArticle } from "@/lib/series";

// Cached render (ISR): generated once, served as static HTML, refreshed at most
// weekly. Was force-dynamic (a server function ran on every hit, burning Vercel
// Fluid Active CPU). An article body is a static archive once published, so a long
// 7-day window stops crawler traffic from re-rendering 250+ pages every day — the
// main Fluid-CPU driver. Listings and sitemaps stay on 24h (below) so newly
// published articles still surface. Admin edits revalidate on save, and new
// article slugs render on-demand on first visit.
export const revalidate = 604800;

// Prebuild every published article as static HTML at build time. This moves the
// per-article render (markdown → sanitized HTML, related-article lookup) out of
// the metered runtime (Vercel Fluid Active CPU) and into the build step. New
// slugs published after a build render on-demand on first visit, then cache.
export async function generateStaticParams() {
  const rows = await getAllPublishedSlugs();
  return rows.map((r) => ({ slug: r.slug }));
}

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
  // Published-only, so the page stays statically cacheable (no per-request
  // auth() cookie read). Draft/unsaved previews live in the admin editor via
  // /admin/articles/preview; a saved draft is not visible at its public URL.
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
  // Affiliate resources box — hidden until a real tracking URL is configured
  // (see src/lib/affiliate.ts), and never on paid posts or short briefs.
  const affiliateBoxKey = !sponsored && !brief ? affiliateBoxForArticle(a) : null;
  // OCI/NRI pieces get the handbook offer (a distilled version of what they're
  // reading) in place of the generic newsletter CTA — far higher intent.
  const showHandbook = !sponsored && !brief && articleWantsHandbook(a.slug);
  const seriesContext = findSeriesContextForArticle(`/article/${a.slug}`);
  // Portrait-figure series use tall portrait heroes that must not be cropped —
  // show them whole on a matte instead of the default full-bleed cover crop.
  const portraitHero = seriesContext?.series.slug === "masters-who-crossed-the-ocean";
  const regions = parseRegions(a.regions);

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
          aria-label="In Brief disclosure"
          className="max-w-3xl mx-auto mb-8 bg-neutral-100 border border-neutral-200 rounded-md px-5 py-3"
        >
          <p className="text-sm font-sans-ui leading-relaxed">
            <span className="inline-block rounded-full bg-neutral-700 text-paper px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.15em] mr-2 align-middle">
              In Brief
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

      {seriesContext && (
        <aside
          aria-label={`Part of the ${seriesContext.series.name} series`}
          className="max-w-3xl mx-auto mb-8 bg-ink text-paper rounded-md px-5 py-3 flex flex-wrap items-baseline justify-between gap-2"
        >
          <p className="font-sans-ui text-sm">
            <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-paper/70 mr-2">
              Part {seriesContext.part.number} of {seriesContext.series.parts.length}
            </span>
            <Link
              href={`/series/${seriesContext.series.slug}`}
              className="font-semibold hover:text-accent transition-colors"
            >
              {seriesContext.series.name}
            </Link>
          </p>
          <Link
            href={`/series/${seriesContext.series.slug}`}
            className="text-[10px] uppercase tracking-wider font-semibold text-paper/70 hover:text-accent transition-colors"
          >
            See the series →
          </Link>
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
                In Brief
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
          {a.interviewer && (
            <>
              {a.author_name && " · "}
              Interview by {a.interviewer}
            </>
          )}
          {a.published_at && (
            <>
              {(a.author_name || a.interviewer) && " · "}
              <time dateTime={a.published_at}>
                {new Date(a.published_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
              </time>
            </>
          )}
        </p>
      </header>

      <figure className="mb-10">
        {a.hero_image_url ? (
          portraitHero ? (
            // Masters series: whole portrait on a plain matte (approved treatment).
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={a.hero_image_url}
              alt={a.title}
              className="w-full max-h-[600px] object-contain bg-stone-100 rounded-sm"
            />
          ) : (
            // Every other article: show the whole photo, never cropped, with a
            // blurred fill behind it — so portrait shots (e.g. a musician) aren't
            // cut off at the top/bottom the way object-cover did.
            <SmartImage
              src={a.hero_image_url}
              alt={a.title}
              fit="contain"
              priority
              sizes="(max-width: 768px) 100vw, 760px"
              className="w-full aspect-[16/9] max-h-[600px] rounded-sm"
            />
          )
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
          {showHandbook ? <HandbookCTA /> : <InlineNewsletterCTA />}
        </div>
      )}

      {bodyBottom && (
        <div
          className="prose-article font-serif-read max-w-prose mx-auto"
          dangerouslySetInnerHTML={{ __html: bodyBottom }}
        />
      )}

      {/* Affiliate resources — renders nothing until a partner URL is set */}
      <AffiliateBox boxKey={affiliateBoxKey} subId={a.slug} />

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

      {/* Commission CTA replaces the bottom-of-article ad band. A single
          commission funds a month of operation at this stage — worth more
          than any display unit. Hidden on sponsored (paid) posts. */}
      {!sponsored && (
        <div className="max-w-prose mx-auto">
          <InlineCommissionCTA />
        </div>
      )}

      {regions.length > 0 && (
        <div className="max-w-prose mx-auto mt-10 pt-5 rule-top flex flex-wrap items-center gap-2">
          <span className="font-sans-ui text-xs uppercase tracking-[0.15em] text-neutral-500 mr-1">
            In this region
          </span>
          {regions.map((slug) => (
            <Link
              key={slug}
              href={`/region/${slug}`}
              className="inline-flex items-center rounded-full border border-rule px-3 py-1 text-xs font-sans-ui font-medium text-neutral-700 hover:border-ink hover:text-accent transition-colors"
            >
              {REGION_BY_SLUG[slug].name}
            </Link>
          ))}
        </div>
      )}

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

      {seriesContext && (
        <section className="mt-16 max-w-3xl mx-auto rule-top pt-8">
          <p className="eyebrow text-center mb-5">
            Continue the series · {seriesContext.series.name}
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {seriesContext.prev ? (
              seriesContext.prev.status === "published" && seriesContext.prev.href ? (
                <Link
                  href={seriesContext.prev.href}
                  className="group block border border-rule rounded-md px-5 py-4 hover:border-ink transition-colors"
                >
                  <p className="font-sans-ui text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">
                    ← Previous · Part {seriesContext.prev.number}
                  </p>
                  <p className="font-display font-bold mt-1 group-hover:text-accent transition-colors">
                    {seriesContext.prev.title}
                  </p>
                </Link>
              ) : (
                <div className="border border-dashed border-rule rounded-md px-5 py-4">
                  <p className="font-sans-ui text-[10px] uppercase tracking-wider text-neutral-400 font-semibold">
                    Previous · Part {seriesContext.prev.number}
                  </p>
                  <p className="font-display font-bold mt-1 text-neutral-500">
                    {seriesContext.prev.title}
                  </p>
                </div>
              )
            ) : (
              <Link
                href={`/series/${seriesContext.series.slug}`}
                className="group block border border-rule rounded-md px-5 py-4 hover:border-ink transition-colors sm:text-left"
              >
                <p className="font-sans-ui text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">
                  ← About the series
                </p>
                <p className="font-display font-bold mt-1 group-hover:text-accent transition-colors">
                  {seriesContext.series.name}
                </p>
              </Link>
            )}
            {seriesContext.next ? (
              seriesContext.next.status === "published" && seriesContext.next.href ? (
                <Link
                  href={seriesContext.next.href}
                  className="group block border border-rule rounded-md px-5 py-4 hover:border-ink transition-colors sm:text-right"
                >
                  <p className="font-sans-ui text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">
                    Next · Part {seriesContext.next.number} →
                  </p>
                  <p className="font-display font-bold mt-1 group-hover:text-accent transition-colors">
                    {seriesContext.next.title}
                  </p>
                </Link>
              ) : (
                <div className="border border-dashed border-rule rounded-md px-5 py-4 sm:text-right">
                  <p className="font-sans-ui text-[10px] uppercase tracking-wider text-neutral-400 font-semibold">
                    Next · Part {seriesContext.next.number} (coming soon)
                  </p>
                  <p className="font-display font-bold mt-1 text-neutral-500">
                    {seriesContext.next.title}
                  </p>
                </div>
              )
            ) : (
              <Link
                href={`/series/${seriesContext.series.slug}`}
                className="group block border border-rule rounded-md px-5 py-4 hover:border-ink transition-colors sm:text-right"
              >
                <p className="font-sans-ui text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">
                  See the full series →
                </p>
                <p className="font-display font-bold mt-1 group-hover:text-accent transition-colors">
                  {seriesContext.series.name}
                </p>
              </Link>
            )}
          </div>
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
