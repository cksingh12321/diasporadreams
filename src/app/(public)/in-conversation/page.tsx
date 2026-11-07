import type { Metadata } from "next";
import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";
import { getAllInConversationArticles } from "@/lib/db";
import { SITE_NAME } from "@/lib/site";

// Cached render (ISR): generated once, served as static HTML to every reader
// and crawler, then refreshed at most every 5 min. Was force-dynamic — a server
// function ran on every hit and burned Vercel Fluid Active CPU. Admin publishes
// call revalidatePath for instant updates; this TTL is the safety net for
// direct-to-Turso script publishes.
export const revalidate = 86400;

export const metadata: Metadata = {
  title: `In Conversation — ${SITE_NAME}`,
  description:
    "The full archive of Diaspora Dreams interviews — long-form conversations with diaspora figures, scholars, founders, artists, and practitioners. The publication's interview voice in one place.",
  alternates: { canonical: "/in-conversation" },
};

export default async function InConversationPage() {
  const articles = await getAllInConversationArticles();

  return (
    <div>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", url: "/" },
          { name: "In Conversation", url: "/in-conversation" },
        ])}
      />

      <header className="rule-bottom pb-8 mb-10 text-center max-w-2xl mx-auto">
        <p className="eyebrow text-accent">Interview archive</p>
        <h1 className="font-display font-black text-4xl md:text-5xl mt-3 leading-tight">
          In Conversation
        </h1>
        <p className="mt-4 text-neutral-700 leading-relaxed">
          Long-form interviews with the diaspora&apos;s scholars, founders, artists,
          practitioners, and public figures. Less newsroom dispatch, more
          considered conversation. Edited carefully, fact-checked, and meant to be
          returned to.
        </p>
      </header>

      {articles.length === 0 ? (
        <div className="text-center py-20 max-w-md mx-auto">
          <p className="font-display font-bold text-xl text-neutral-700">
            The interview archive is being built.
          </p>
          <p className="mt-3 text-sm text-neutral-500 font-sans-ui leading-relaxed">
            Our first long-form interviews are in progress. They will appear here
            as they are published. If you are a diaspora figure who would consider
            being interviewed, please{" "}
            <Link
              href="/contact"
              className="underline underline-offset-2 hover:text-accent"
            >
              get in touch
            </Link>
            .
          </p>
          <Link
            href="/series/the-yoga-conversation"
            className="mt-6 inline-block text-sm font-sans-ui font-semibold text-accent hover:text-ink"
          >
            See The Yoga Conversation, our forthcoming interview series →
          </Link>
        </div>
      ) : (
        <>
          <p className="text-center text-sm font-sans-ui text-neutral-500 mb-8">
            {articles.length} {articles.length === 1 ? "interview" : "interviews"} ·
            newest first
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
