import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";
import { getSeriesBySlug, SERIES, publishedSlugsFor, partSlug } from "@/lib/series";
import { getHeroImagesBySlugs } from "@/lib/db";
import { DESK_NAMES, type DeskSlug } from "@/lib/desks";
import { SITE_NAME } from "@/lib/site";

// Cached render (ISR): generated once, served as static HTML to every reader
// and crawler, then refreshed at most every 5 min. Was force-dynamic — a server
// function ran on every hit and burned Vercel Fluid Active CPU. Admin publishes
// call revalidatePath for instant updates; this TTL is the safety net for
// direct-to-Turso script publishes.
export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const series = getSeriesBySlug(slug);
  if (!series) return {};
  return {
    title: `${series.name} — ${SITE_NAME}`,
    description: series.tagline,
    alternates: { canonical: `/series/${series.slug}` },
  };
}

export async function generateStaticParams() {
  return SERIES.map((s) => ({ slug: s.slug }));
}

export default async function SeriesPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const series = getSeriesBySlug(slug);
  if (!series) notFound();

  const published = series.parts.filter((p) => p.status === "published").length;
  const total = series.parts.length;
  const isRolling = total === 0;
  const deskName = DESK_NAMES[series.desk as DeskSlug] || series.desk;

  // Pull hero images for every published part in one round-trip.
  // Use the chronologically-first published part's hero as the series cover.
  const heroMap = await getHeroImagesBySlugs(publishedSlugsFor(series));
  const firstPublished = series.parts.find((p) => p.status === "published");
  // Prefer an explicit wide cover image (set for series with portrait heroes
  // that would crop in a 21:9 banner); otherwise derive from the first part.
  const coverImage =
    series.coverImage ||
    (firstPublished ? heroMap[partSlug(firstPublished) || ""] || null : null);

  return (
    <article className="max-w-3xl mx-auto">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", url: "/" },
          { name: "Series", url: "/series" },
          { name: series.name, url: `/series/${series.slug}` },
        ])}
      />

      {/* Hero — magazine-cover treatment, with optional cover image strip */}
      <header className="mb-10 border border-ink rounded-xl overflow-hidden">
        {coverImage && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={coverImage}
            alt={`${series.name} — series cover`}
            className="w-full aspect-[16/9] object-contain bg-stone-100"
          />
        )}
        <div className="bg-ink text-paper px-6 md:px-10 py-8 md:py-10">
          <div className="flex items-baseline justify-between flex-wrap gap-2 mb-3">
            <p className="font-sans-ui text-[10px] uppercase tracking-[0.25em] font-semibold text-paper/70">
              A Diaspora Dreams series
            </p>
            <p className="font-sans-ui text-xs text-paper/60">
              {isRolling
                ? "Launching soon"
                : `${published} of ${total} published`}
            </p>
          </div>
          <h1 className="font-display font-black text-3xl md:text-5xl leading-[1.05]">
            {series.name}
          </h1>
          <p className="mt-4 text-paper/85 leading-relaxed text-lg max-w-2xl">
            {series.tagline}
          </p>
          <p className="mt-4 text-xs font-sans-ui text-paper/60">
            Anchored at the{" "}
            <Link
              href={`/desk/${series.desk}`}
              className="underline underline-offset-2 hover:text-accent"
            >
              {deskName}
            </Link>{" "}
            desk.
          </p>
        </div>
      </header>

      {/* About the series */}
      <section className="prose-article font-serif-read mb-12">
        <h2>About this series</h2>
        {series.description.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </section>

      {/* The parts — contents page */}
      <section className="mb-14">
        <h2 className="font-display font-black text-2xl mb-6 rule-bottom pb-2">
          The series
        </h2>
        {isRolling && (
          <div className="border border-dashed border-rule rounded-md px-6 py-8 text-center bg-stone-50">
            <p className="font-display font-bold text-lg text-neutral-700">
              First conversation in progress.
            </p>
            <p className="mt-2 text-sm font-sans-ui text-neutral-500 max-w-md mx-auto leading-relaxed">
              Interviews will appear here as they are completed.{" "}
              {series.desk === "yoga-spiritualism" && (
                <>
                  If you are a teacher, scholar, or serious practitioner in the
                  yoga tradition and would consider being interviewed, please{" "}
                  <Link
                    href="/contact"
                    className="underline underline-offset-2 hover:text-accent"
                  >
                    get in touch
                  </Link>
                  .
                </>
              )}
            </p>
          </div>
        )}
        <ol className="space-y-4">
          {series.parts.map((part) => {
            const isPublished = part.status === "published" && part.href;
            const partNumber = String(part.number).padStart(2, "0");
            const slug = isPublished ? partSlug(part) : null;
            const thumb = slug ? heroMap[slug] : null;
            return (
              <li key={part.number}>
                {isPublished ? (
                  <Link
                    href={part.href!}
                    className="group block border border-rule rounded-md overflow-hidden hover:border-ink transition-colors"
                  >
                    <div className="flex items-stretch gap-0">
                      {thumb && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={thumb}
                          alt=""
                          className="w-24 md:w-32 aspect-square object-cover flex-shrink-0"
                        />
                      )}
                      <div className="flex items-center gap-5 px-5 py-4 flex-1 min-w-0">
                        <span
                          aria-hidden
                          className="font-display font-black text-3xl tabular-nums w-12 text-accent flex-shrink-0"
                        >
                          {partNumber}
                        </span>
                        <div className="flex-1 min-w-0">
                          <p className="font-display font-bold text-lg md:text-xl leading-tight text-ink group-hover:text-accent transition-colors">
                            {part.title}
                          </p>
                          <p className="font-sans-ui text-xs text-neutral-500 mt-1 uppercase tracking-wider">
                            Published · Read part {part.number} →
                          </p>
                        </div>
                      </div>
                    </div>
                  </Link>
                ) : (
                  <div className="border border-dashed border-rule rounded-md px-5 py-4">
                    <div className="flex items-center gap-5">
                      <span
                        aria-hidden
                        className="font-display font-black text-3xl tabular-nums w-12 text-neutral-300 flex-shrink-0"
                      >
                        {partNumber}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="font-display font-bold text-lg md:text-xl leading-tight text-neutral-500">
                          {part.title}
                        </p>
                        <p className="font-sans-ui text-xs text-neutral-400 mt-1 uppercase tracking-wider">
                          {part.status === "in-progress"
                            ? "In progress"
                            : "Coming soon"}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </section>

      <p className="text-center text-sm font-sans-ui text-neutral-500">
        Other editorial series:{" "}
        <Link
          href="/series"
          className="underline underline-offset-2 hover:text-accent"
        >
          See all →
        </Link>
      </p>
    </article>
  );
}
