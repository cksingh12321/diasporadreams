import type { Metadata } from "next";
import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import { StoryForm } from "@/components/StoryForm";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";
import { getArticlesBySlugs } from "@/lib/db";
import { DIASPORA_VOICES } from "@/lib/diaspora-voices";
import { SITE_NAME } from "@/lib/site";

// Cached render (ISR): refreshed at most every 30 min.
export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Diaspora Voices — share your story — ${SITE_NAME}`,
  description:
    "Diaspora Voices is where readers tell their own diaspora stories — the crossing, the family history, the first festival abroad, the object carried across. Tell it in your own words; our editors help shape it. A growing archive of the diaspora, written by the diaspora.",
  alternates: { canonical: "/diaspora-voices" },
};

export default async function DiasporaVoicesPage() {
  const raw = DIASPORA_VOICES.articleSlugs.length
    ? await getArticlesBySlugs(DIASPORA_VOICES.articleSlugs)
    : [];
  const articles = DIASPORA_VOICES.articleSlugs
    .map((s) => raw.find((a) => a.slug === s))
    .filter((a): a is NonNullable<typeof a> => !!a);

  return (
    <div className="max-w-3xl mx-auto">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", url: "/" },
          { name: "Diaspora Voices", url: "/diaspora-voices" },
        ])}
      />

      {/* Hero — warm brand-red gradient (matches the Series section flags) */}
      <header
        className="text-paper rounded-xl px-6 md:px-12 py-10 md:py-14 mb-10"
        style={{ background: "linear-gradient(135deg,#c62f20 0%,#5e1c14 100%)" }}
      >
        <p className="font-sans-ui text-[10px] uppercase tracking-[0.25em] font-semibold text-paper/70">
          Written by the diaspora
        </p>
        <h1 className="font-display font-black text-4xl md:text-6xl mt-2 leading-[1.05]">
          Diaspora Voices
        </h1>
        <div className="mt-5 space-y-3 max-w-2xl text-paper/85 leading-relaxed text-[15px]">
          {DIASPORA_VOICES.intro.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </header>

      {/* Prompts */}
      <section className="mb-12">
        <h2 className="font-display font-black text-2xl mb-4">Not sure where to start?</h2>
        <p className="text-neutral-700 leading-relaxed mb-5">
          Pick a thread and pull on it. Any one of these is a story:
        </p>
        <ul className="space-y-3">
          {DIASPORA_VOICES.prompts.map((q) => (
            <li
              key={q}
              className="border-l-2 border-rule pl-4 text-neutral-800 leading-relaxed hover:border-accent transition-colors"
            >
              {q}
            </li>
          ))}
        </ul>
      </section>

      {/* Published stories (once there are any) */}
      {articles.length > 0 && (
        <section className="mb-14">
          <h2 className="font-display font-black text-2xl mb-6">Stories from readers</h2>
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-10">
            {articles.map((a) => (
              <ArticleCard key={a.id} a={a} size="medium" />
            ))}
          </div>
        </section>
      )}

      {/* The form */}
      <section className="mb-10 border-t border-rule pt-10">
        <h2 className="font-display font-black text-2xl mb-2">Share your story</h2>
        <p className="text-sm font-sans-ui text-neutral-500 mb-6">
          Fields marked with <span className="text-accent">*</span> are required. We read every
          one; nothing is published without your say-so.
        </p>
        <StoryForm />
      </section>

      {/* Closing — the boundary with write-for-us */}
      <section className="border-t border-rule pt-8 text-center">
        <p className="text-sm font-sans-ui text-neutral-600 max-w-xl mx-auto leading-relaxed">
          A journalist or subject-matter writer with a reported piece to pitch? That&apos;s a
          different door —{" "}
          <Link href="/write-for-us" className="underline underline-offset-2 hover:text-accent">
            write for us
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
