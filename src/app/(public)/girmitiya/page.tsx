import type { Metadata } from "next";
import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";
import { getArticlesBySlugs, getHallOfFameBySlugs } from "@/lib/db";
import { GIRMITIYA, GGLASC_URL } from "@/lib/girmitiya";
import { SITE_NAME } from "@/lib/site";

// Cached render (ISR): generated once, served as static HTML to every reader
// and crawler, then refreshed at most every 5 min. Was force-dynamic — a server
// function ran on every hit and burned Vercel Fluid Active CPU. Admin publishes
// call revalidatePath for instant updates; this TTL is the safety net for
// direct-to-Turso script publishes.
export const revalidate = 86400;

export const metadata: Metadata = {
  title: `The Girmitiya — ${SITE_NAME}`,
  description:
    "The Girmitiya diaspora: descendants of the Indian indentured labourers carried across the British Empire between 1834 and 1920 — Mauritius, Trinidad, Guyana, Fiji, Suriname, South Africa. Diaspora Dreams covers the story; GGLASC keeps the archive.",
  alternates: { canonical: "/girmitiya" },
};

export default async function GirmitiyaTopicPage() {
  const [articlesRaw, foundersRaw] = await Promise.all([
    getArticlesBySlugs(GIRMITIYA.articleSlugs),
    getHallOfFameBySlugs(GIRMITIYA.founderSlugs),
  ]);

  // Preserve the curated order from the config.
  const articles = GIRMITIYA.articleSlugs
    .map((s) => articlesRaw.find((a) => a.slug === s))
    .filter((a): a is NonNullable<typeof a> => !!a);
  const founders = GIRMITIYA.founderSlugs
    .map((s) => foundersRaw.find((f) => f.slug === s))
    .filter((f): f is NonNullable<typeof f> => !!f);

  return (
    <div className="max-w-5xl mx-auto">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", url: "/" },
          { name: "The Girmitiya", url: "/girmitiya" },
        ])}
      />

      {/* Hero — warm brand-red gradient (matches the Series section flags) */}
      <header
        className="text-paper rounded-xl px-6 md:px-12 py-10 md:py-14 mb-10"
        style={{ background: "linear-gradient(135deg,#c62f20 0%,#5e1c14 100%)" }}
      >
        <p className="font-sans-ui text-[10px] uppercase tracking-[0.25em] font-semibold text-paper/70">
          A Diaspora Dreams topic · Heritage
        </p>
        <h1 className="font-display font-black text-4xl md:text-6xl mt-2 leading-[1.05]">
          The Girmitiya
        </h1>
        <div className="mt-5 space-y-3 max-w-2xl text-paper/85 leading-relaxed text-[15px]">
          {GIRMITIYA.intro.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </header>

      {/* GGLASC sister-archive callout */}
      <section className="mb-12 border border-rule rounded-xl px-6 py-6 bg-stone-50 flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex-1">
          <p className="eyebrow text-accent">The archive</p>
          <p className="font-display font-bold text-lg mt-1 leading-snug">
            Tracing your own Girmitiya roots?
          </p>
          <p className="text-sm text-neutral-700 mt-1 leading-relaxed">
            The <strong>Global Girmitiya Lineage Archive &amp; Searching Centre (GGLASC)</strong>{" "}
            is the dedicated record of the indentured-labour diaspora — names, ships, plantations,
            and family lines from 1834 to 1920. Diaspora Dreams tells the story; GGLASC keeps the archive.
          </p>
        </div>
        <a
          href={GGLASC_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-block text-center bg-ink text-paper px-5 py-2.5 font-sans-ui font-semibold hover:bg-accent transition-colors rounded-md"
        >
          Visit GGLASC →
        </a>
      </section>

      {/* Articles */}
      {articles.length > 0 && (
        <section className="mb-14">
          <h2 className="font-display font-black text-2xl mb-6 rule-bottom pb-2">
            The reporting
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {articles.map((a) => (
              <ArticleCard key={a.id} a={a} size="medium" />
            ))}
          </div>
        </section>
      )}

      {/* From the GGLASC archive — links OUT to gglasc.com (no duplication) */}
      {GIRMITIYA.archive.length > 0 && (
        <section className="mb-14">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-2 rule-bottom pb-2">
            <h2 className="font-display font-black text-2xl">From the GGLASC archive</h2>
            <a
              href={GGLASC_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans-ui text-sm font-semibold text-accent hover:underline"
            >
              All articles on GGLASC →
            </a>
          </div>
          <p className="text-sm font-sans-ui text-neutral-600 mb-6">
            Deeper history, lineage records and scholarship live on our sister archive,
            GGLASC. These pieces open there.
          </p>
          <ul className="divide-y divide-rule border-y border-rule">
            {GIRMITIYA.archive.map((item) => (
              <li key={item.url}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 py-4 hover:bg-stone-50 -mx-3 px-3 transition-colors"
                >
                  <span className="flex-1">
                    <span className="block font-display font-bold text-lg leading-snug group-hover:text-accent transition-colors">
                      {item.title}
                    </span>
                    <span className="block text-sm text-neutral-600 mt-0.5">{item.blurb}</span>
                    <span className="block text-[11px] font-sans-ui uppercase tracking-wide text-neutral-400 mt-1">
                      {item.meta} · gglasc.com
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className="shrink-0 mt-1 text-neutral-400 group-hover:text-accent transition-colors"
                  >
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Founders' Roll figures */}
      {founders.length > 0 && (
        <section className="mb-14">
          <h2 className="font-display font-black text-2xl mb-2 rule-bottom pb-2">
            Girmitiya figures on the Founders&apos; Roll
          </h2>
          <p className="text-sm font-sans-ui text-neutral-600 mb-6">
            The cane-field-to-cabinet generation — diaspora figures whose descent runs back
            to the indenture ships.
          </p>
          <ul className="grid sm:grid-cols-3 gap-6">
            {founders.map((f) => (
              <li key={f.id}>
                <Link
                  href={`/hall-of-fame/${f.slug}`}
                  className="group block border border-rule rounded-md overflow-hidden hover:border-ink transition-colors"
                >
                  {f.photo_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={f.photo_url}
                      alt={f.name}
                      className="w-full aspect-[4/5] object-cover object-top"
                    />
                  ) : (
                    <div className="w-full aspect-[4/5] bg-stone-100 flex items-center justify-center font-display text-5xl text-neutral-400">
                      {f.name.charAt(0)}
                    </div>
                  )}
                  <div className="px-4 py-3">
                    <p className="font-display font-bold text-lg group-hover:text-accent transition-colors">
                      {f.name}
                    </p>
                    <p className="text-xs font-sans-ui text-neutral-500 mt-1">
                      {[f.field, f.country].filter(Boolean).join(" · ")}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="border-t border-rule pt-8 text-center">
        <p className="text-sm font-sans-ui text-neutral-600 max-w-xl mx-auto leading-relaxed">
          Girmitiya journalism lives on our{" "}
          <Link href="/desk/heritage" className="underline underline-offset-2 hover:text-accent">
            Heritage desk
          </Link>
          . For ancestry research and the lineage archive, visit{" "}
          <a
            href={GGLASC_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-accent"
          >
            GGLASC
          </a>
          .
        </p>
      </section>
    </div>
  );
}
