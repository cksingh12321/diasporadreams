import type { Metadata } from "next";
import Link from "next/link";
import { DESKS } from "@/lib/desks";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site";

// Cached render (ISR): generated once, served as static HTML, refreshed at most
// weekly. Was force-dynamic (a server function ran on every hit, burning Vercel
// Fluid Active CPU). Detail/info pages change rarely; admin edits revalidate on
// save, and new article slugs render on-demand on first visit.
export const revalidate = 604800;

export const metadata: Metadata = {
  title: `About — ${SITE_NAME}`,
  description:
    "About Diaspora Dreams — an editorial publication for the Indian diaspora. Our mission, what we cover, and how we keep editorial independence at the centre of every story.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <article className="max-w-prose mx-auto">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", url: "/" },
          { name: "About", url: "/about" },
        ])}
      />

      <header className="text-center mb-10">
        <p className="eyebrow">About us</p>
        <h1 className="font-display font-black text-4xl md:text-5xl mt-2 leading-tight">
          {SITE_NAME}
        </h1>
        <p className="mt-3 text-lg text-neutral-600 italic">{SITE_TAGLINE}.</p>
      </header>

      <div className="prose-article font-serif-read">
        <h2>What we are</h2>
        <p>
          Diaspora Dreams is an editorial publication for the Indian diaspora. We cover the
          stories, ideas, and lives of people of Indian origin around the world — and the
          relationship the diaspora maintains with India itself. Our work spans daily news,
          long-form reporting, interviews, cultural criticism, and the practical journalism
          the diaspora has long needed: on visas, education, business, and travel.
        </p>

        <h2>Who we serve</h2>
        <p>
          We write for readers in the United States, the United Kingdom, Canada, Australia,
          New Zealand, the Gulf, Singapore, Mauritius, the Caribbean, southern Africa, and
          everywhere else the Indian diaspora calls home. We also write for readers in India
          who want to understand how their compatriots are living, working, and changing the
          countries they have made their own.
        </p>

        <h2>What we cover</h2>
        <p>Our reporting is organised into eight desks, each with its own editorial focus:</p>
        <ul>
          {DESKS.map((d) => (
            <li key={d.slug}>
              <Link href={`/desk/${d.slug}`}><strong>{d.name}</strong></Link>
              {" — "}
              <span>{d.tagline}.</span>
            </li>
          ))}
        </ul>

        <h2>Editorial independence</h2>
        <p>
          Diaspora Dreams is editorially independent. Our newsroom decides what we cover,
          who we cover, and how we cover them — without interference from advertisers, sponsors,
          or the subjects of our reporting.
        </p>
        <p>
          When we publish sponsored content, we label it clearly as a{" "}
          <strong>Paid Post</strong> and segregate it from our editorial feeds. Sponsored
          articles never appear in our Cover Story, Latest, In Conversation, or Related Articles
          sections, and they always carry the name of the paying sponsor at the top of the
          piece and a clear ethics disclosure at the bottom. You can browse every paid post we
          have ever published at our{" "}
          <Link href="/sponsored">Sponsored content archive</Link>.
        </p>
        <p>
          Corrections to published work are made transparently, with the correction noted in
          the body of the article and the publication date adjusted. We welcome corrections —
          if we have got something wrong, please tell us.
        </p>

        <h2>Sources and fact-checking</h2>
        <p>
          We cite our sources inline. Where a statistic, claim, or quotation appears in our
          reporting, we link to the primary source — a government publication, a research
          report, a court filing, an academic paper, or the original press release. When we
          cannot link to a primary source, we say so. Our standard is the standard of any
          serious editorial publication: every concrete claim is attributable.
        </p>

        <h2>The masthead</h2>
        <p className="text-neutral-500">
          <em>
            [Masthead — Editor in chief, managing editor, desk editors, contributing writers.
            To be filled in by the publication.]
          </em>
        </p>

        <h2>Get in touch</h2>
        <p>
          Reach the newsroom at our <Link href="/contact">contact page</Link>. We read every
          message, though we cannot reply to all of them. For story tips, please use the{" "}
          <em>Editorial</em> category. For advertising and sponsorship enquiries, use the{" "}
          <em>Advertising</em> category.
        </p>

        <p>
          Follow Diaspora Dreams on social media — the icons in the header and the footer link
          to our official accounts. We publish a free monthly newsletter,{" "}
          <em>The Monthly</em>, which arrives in your inbox on the first of every month with
          our cover story, a long interview, and the news you may have missed.
        </p>
      </div>
    </article>
  );
}
