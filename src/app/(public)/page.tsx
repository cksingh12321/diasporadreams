import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import { SmartImage } from "@/components/SmartImage";
import { HallOfFameRail } from "@/components/HallOfFameRail";
import { NewsletterBanner } from "@/components/NewsletterSignup";
import { PhotoFrame } from "@/components/PhotoFrame";
import { TrendingStrip } from "@/components/TrendingStrip";
import { ThisWeek } from "@/components/ThisWeek";
import { DeskBadge } from "@/components/DeskBadge";
import { PartnersRail } from "@/components/PartnersRail";
import { SeriesShelf } from "@/components/SeriesShelf";
import { PullQuote } from "@/components/PullQuote";
import { CURRENT_PULL_QUOTE } from "@/lib/pull-quote";
import { FromTheDesks } from "@/components/FromTheDesks";
import { RecentCovers } from "@/components/RecentCovers";
import { FoundersRollRail } from "@/components/FoundersRollRail";
import {
  getCoverStory,
  getInConversation,
  getLatestArticles,
  getHallOfFameSlice,
  getFoundersRoll,
  getSponsoredArticles,
  getLatestArticlePerDesk,
  getRecentCovers,
} from "@/lib/db";

// Cached render (ISR): generated once, served as static HTML to every reader
// and crawler, then refreshed at most every 5 min. Was force-dynamic — a server
// function ran on every hit and burned Vercel Fluid Active CPU. Admin publishes
// call revalidatePath for instant updates; this TTL is the safety net for
// direct-to-Turso script publishes.
export const revalidate = 86400;

export default async function HomePage() {
  const [cover, conversations, hof, foundersRoll, trendingRaw, sponsored, perDeskRaw, recentCovers] =
    await Promise.all([
      getCoverStory(),
      getInConversation(6), // over-fetch; Trending may claim the newest → sliced to 3 below
      getHallOfFameSlice(6),
      getFoundersRoll(),
      getLatestArticles(8), // over-fetch; deduped + sliced to 4 below
      getSponsoredArticles(3),
      getLatestArticlePerDesk(),
      getRecentCovers(3),
    ]);

  // The Latest section contains a pull-quote interstitial that cites a
  // source article. Keep that article from also rendering as a card in
  // the feed, so the quote and a card for the same piece don't sit
  // together. Matched by slug.
  const pullQuoteSlug = CURRENT_PULL_QUOTE.href.replace(/^\/article\//, "");

  // Running dedup set, so no article appears in more than one homepage module.
  // Priority: cover → Trending → In Conversation → From the Desks → Latest.
  // A fresh interview surfaces in Trending FIRST; it drops into the In
  // Conversation box only once newer stories push it out of Trending. (It always
  // stays in the /in-conversation archive, which isn't deduped.)
  const seen = new Set<number>();
  if (typeof cover?.id === "number") seen.add(cover.id);
  // Former covers get their own rail; claim them so they don't also surface
  // in Trending / From the desks / Latest.
  for (const c of recentCovers) seen.add(c.id);

  // Trending = the latest pieces (excluding only the cover + recent covers).
  const trending = trendingRaw.filter((a) => !seen.has(a.id)).slice(0, 4);
  for (const a of trending) seen.add(a.id);

  // In Conversation box: the latest interviews NOT already shown in Trending,
  // filled to 3 (we over-fetch so a Trending-claimed interview doesn't leave a gap).
  const conversationsDeduped = conversations.filter((c) => !seen.has(c.id)).slice(0, 3);
  for (const c of conversationsDeduped) seen.add(c.id);

  const perDesk = perDeskRaw.filter(
    (a) => !seen.has(a.id) && a.slug !== pullQuoteSlug
  );
  for (const a of perDesk) seen.add(a.id);

  const latestRaw = await getLatestArticles(18, Array.from(seen));
  const latest = latestRaw.filter((a) => a.slug !== pullQuoteSlug);

  return (
    <div className="space-y-14">
      {/* Trending now strip */}
      <TrendingStrip articles={trending} />

      {/* Cover story — Editor's note sits at the top of the right column.
          The cover image keeps a fixed 4:3 aspect ratio (object-cover, centred)
          so it renders at a consistent, non-distorted crop regardless of the
          source photo's orientation. items-start lets each column take its
          natural height; at this width 4:3 roughly matches the text column,
          so there's no awkward gap and the image is never stretched-and-cut. */}
      {cover ? (
        <section className="rule-bottom pb-10">
          <div className="grid md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-7">
              <Link href={`/article/${cover.slug}`} className="block group">
                {cover.hero_image_url ? (
                  <SmartImage src={cover.hero_image_url} alt={cover.title} ar="4:3" priority sizes="(max-width: 768px) 100vw, 560px" className="aspect-[4/3] rounded-sm" />
                ) : (
                  <PhotoFrame aspect="4/3" label="Cover Photo" />
                )}
              </Link>
              {/* Caption + read CTA below the image — fills the column to
                  match the right-hand text height and credits the photo. */}
              {cover.hero_caption && (
                <p className="mt-3 text-sm font-sans-ui text-neutral-500 leading-relaxed">
                  {cover.hero_caption}
                </p>
              )}
              <Link
                href={`/article/${cover.slug}`}
                className="mt-4 inline-flex items-center gap-2 font-sans-ui text-sm font-semibold text-accent hover:text-ink transition-colors"
              >
                Read the cover story
                <span aria-hidden>→</span>
              </Link>
            </div>
            <div className="md:col-span-5">
              <div>
              <DeskBadge desk={cover.desk} prefix="The Cover Story ·" />
              <h2 className="font-display font-black text-4xl md:text-5xl leading-[1.05] mt-3 tracking-tight">
                <Link href={`/article/${cover.slug}`} className="hover:text-accent">{cover.title}</Link>
              </h2>
              {cover.excerpt && <p className="mt-4 text-lg text-neutral-700 leading-relaxed">{cover.excerpt}</p>}
              <p className="mt-4 text-sm font-sans-ui text-neutral-500">
                {cover.author_name && (
                  <>
                    By{" "}
                    {cover.author_slug ? (
                      <Link href={`/author/${cover.author_slug}`} className="hover:text-accent">{cover.author_name}</Link>
                    ) : (
                      cover.author_name
                    )}
                  </>
                )}
                {/* Cover publication date hidden on the homepage (Economist-style
                    timeless teaser); preserved in the article's JSON-LD, OpenGraph
                    and the news sitemap for SEO. */}
              </p>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="rule-bottom pb-10 text-center">
          <p className="eyebrow">No cover story yet</p>
          <p className="mt-2 text-neutral-600 font-sans-ui">Set one from <Link href="/admin" className="underline">/admin</Link>.</p>
        </section>
      )}

      {/* This Week in the Diaspora — hand-curated cross-category digest, just
          below the cover. The one homepage surface that shows dates. */}
      <ThisWeek />

      {/* Diaspora Voices — reader-story invitation, placed right after the cover
          so readers meet it high on the homepage. (space-y-14 handles spacing.) */}
      <section
        aria-label="Share your diaspora story"
        className="relative overflow-hidden border border-rule rounded-xl px-6 py-8 md:px-10 md:py-10"
        style={{
          backgroundImage:
            "radial-gradient(70% 90% at 15% 0%, rgba(198,47,32,0.10) 0%, transparent 70%), linear-gradient(180deg, #fbf6ec 0%, #f6efe1 100%)",
        }}
      >
        <span aria-hidden className="absolute top-5 right-7 text-accent text-3xl opacity-25 select-none">✦</span>
        <div className="grid md:grid-cols-12 gap-6 items-center relative">
          <div className="md:col-span-8">
            <p className="eyebrow text-accent">Diaspora Voices</p>
            <h2 className="font-display font-black text-2xl md:text-3xl mt-1 leading-tight">
              Every family has a crossing. Tell us yours.
            </h2>
            <p className="mt-3 text-neutral-700 leading-relaxed text-[15px]">
              Diaspora Voices is our new home for readers&rsquo; own stories — the journey out, the
              object carried across, the first festival far from home. You don&rsquo;t need to be a
              writer; tell it plainly and our editors help shape it. We publish the best, with your name.
            </p>
          </div>
          <div className="md:col-span-4 flex md:justify-end">
            <Link
              href="/diaspora-voices"
              className="inline-block text-center bg-accent text-paper px-6 py-3 font-sans-ui font-semibold hover:bg-ink transition-colors rounded-full shadow-sm"
            >
              Share your story →
            </Link>
          </div>
        </div>
      </section>

      {/* Recent cover stories — keeps former covers visible after they're
          replaced, so a featured piece doesn't vanish from the homepage. */}
      <RecentCovers articles={recentCovers} />

      {/* Hall of Fame — horizontal rail, promoted high.
          When working Hall is populated, this rail leads with the
          under-recognised cohort. Until then, the empty-state points
          to the Founders' Roll below. */}
      <HallOfFameRail inductees={hof} />

      {/* Founders' Roll — horizontal rail, archival treatment.
          Sits below the Hall of Fame rail as the publication's
          acknowledgement of universally-recognised diaspora figures. */}
      <FoundersRollRail figures={foundersRoll} />

      {/* The Series Shelf — flagship series + the rest of the catalogue, one module */}
      <SeriesShelf />

      {/* From the desks — color-coded breadth module, latest piece per desk */}
      <FromTheDesks articles={perDesk} />

      {/* In Conversation — distinguished from Latest by italic display, bordered container */}
      <section className="border-t-4 border-b border-ink py-8">
        <div className="flex items-baseline justify-between flex-wrap gap-3 mb-6">
          <div>
            <p className="font-sans-ui text-[10px] uppercase tracking-[0.2em] font-semibold text-neutral-600">
              The interview voice
            </p>
            <h2 className="font-display font-black text-3xl italic mt-1">In Conversation</h2>
          </div>
          <Link href="/in-conversation" className="eyebrow text-accent hover:text-ink">All interviews →</Link>
        </div>
        {conversationsDeduped.length === 0 ? (
          <p className="text-neutral-500 font-sans-ui italic">
            Long-form interviews are in progress.{" "}
            <Link
              href="/series/the-yoga-conversation"
              className="not-italic underline underline-offset-2 hover:text-accent"
            >
              See The Yoga Conversation series →
            </Link>
          </p>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {conversationsDeduped.map((c) => (
              <ArticleCard key={c.id} a={c} size="medium" />
            ))}
          </div>
        )}
      </section>

      {/* Latest — magazine-style mixed grid (replaced uniform 3-column) */}
      <section>
        <div className="flex items-baseline justify-between border-b-2 border-ink pb-2 mb-8">
          <h2 className="font-display font-black text-2xl">Latest</h2>
        </div>

        {latest.length === 0 ? (
          <p className="text-neutral-500 font-sans-ui">No more articles.</p>
        ) : (
          <div className="space-y-12">
            {/* Row 1: lead feature (2/3) + 2 small cards stacked (1/3) */}
            {latest[0] && (
              <div className="grid md:grid-cols-3 gap-x-8 gap-y-10">
                <div className="md:col-span-2">
                  <ArticleCard a={latest[0]} size="lead" />
                </div>
                <div className="md:col-span-1 flex flex-col gap-y-8">
                  {latest[1] && <ArticleCard a={latest[1]} size="small" />}
                  {latest[2] && <ArticleCard a={latest[2]} size="small" />}
                </div>
              </div>
            )}

            {/* Row 2: 3 medium cards */}
            {latest.slice(3, 6).length > 0 && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
                {latest.slice(3, 6).map((a) => (
                  <ArticleCard key={a.id} a={a} size="medium" />
                ))}
              </div>
            )}

            {/* Pull quote — magazine-style interstitial */}
            <PullQuote />

            {/* Row 3: 3 medium cards (previously held a SeriesPromoCard that
                duplicated the OCI's Guide already shown in the Series Shelf) */}
            {latest.slice(6, 9).length > 0 && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
                {latest.slice(6, 9).map((a) => (
                  <ArticleCard key={a.id} a={a} size="medium" />
                ))}
              </div>
            )}

            {/* Row 4: remaining cards */}
            {latest.slice(9).length > 0 && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
                {latest.slice(9).map((a) => (
                  <ArticleCard key={a.id} a={a} size="medium" />
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {/* From our partners — sponsored articles, below all editorial sections */}
      <PartnersRail articles={sponsored} />

      {/* Newsletter — sits right above the Work-with-us band so the closing
          stretch of the homepage reads: editorial flow → partners → newsletter
          → commercial CTA. */}
      <NewsletterBanner source="homepage" />

      {/* Commission with us — visible homepage entry to the rate-card / pitch page */}
      <section
        aria-label="Commission a profile or feature"
        className="border border-rule rounded-xl px-6 py-8 md:px-10 md:py-10 bg-stone-50"
      >
        <div className="grid md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8">
            <p className="eyebrow text-amber-700">Work with us</p>
            <h2 className="font-display font-black text-2xl md:text-3xl mt-1 leading-tight">
              Commission a profile, interview, or cover feature on an eminent diaspora figure.
            </h2>
            <p className="mt-3 text-neutral-700 leading-relaxed text-[15px]">
              From short community profiles to book-length legacy pieces, Diaspora Dreams takes
              paid commissions for founders, authors, community leaders, and family milestones —
              reported and written to our editorial standard, and clearly labelled as paid posts.
            </p>
          </div>
          <div className="md:col-span-4 flex md:justify-end">
            <div className="flex flex-col gap-2 w-full md:w-auto">
              <Link
                href="/commission"
                className="inline-block text-center bg-ink text-paper px-5 py-2.5 font-sans-ui font-semibold hover:bg-accent transition-colors rounded-md"
              >
                See the rate card →
              </Link>
              <Link
                href="/contact"
                className="inline-block text-center text-sm font-sans-ui text-neutral-600 hover:text-accent underline underline-offset-2"
              >
                Or start a conversation
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
