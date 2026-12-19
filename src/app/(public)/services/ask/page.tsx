import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";
import { ServiceForm } from "@/components/ServiceForm";
import { SITE_NAME } from "@/lib/site";

// Cached render (ISR): generated once, served as static HTML, refreshed at most
// weekly. Was force-dynamic (a server function ran on every hit, burning Vercel
// Fluid Active CPU). Detail/info pages change rarely; admin edits revalidate on
// save, and new article slugs render on-demand on first visit.
export const revalidate = 604800;

export const metadata: Metadata = {
  title: `Ask the newsroom — ${SITE_NAME}`,
  description:
    "Ask the Diaspora Dreams newsroom a diaspora-related question — OCI, NRI tax, visas, property, education, healthcare. We answer commonly-asked questions as journalism, with sources cited and identity protected.",
  alternates: { canonical: "/services/ask" },
};

export default function AskPage() {
  return (
    <article className="max-w-3xl mx-auto">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", url: "/" },
          { name: "Diaspora Services", url: "/services" },
          { name: "Ask the newsroom", url: "/services/ask" },
        ])}
      />

      <header className="text-center mb-10">
        <p className="eyebrow text-accent">Editorial Q&amp;A</p>
        <h1 className="font-display font-black text-4xl md:text-5xl mt-2 leading-tight">
          Ask the newsroom
        </h1>
        <p className="mt-4 text-lg text-neutral-700 leading-relaxed">
          The questions you would put to a senior journalist who specifically covers the
          Indian diaspora — about OCI cards, NRI tax, property in India, visa rules in
          your country of residence, dual education choices, anything in our scope.
        </p>
      </header>

      <section className="mb-10 prose-article font-serif-read">
        <h2>How it works</h2>
        <p>
          Submit your question through the form below. Real questions, in a reader&apos;s
          own words, are how the newsroom learns what matters to the diaspora. We read
          everything that comes in.
        </p>
        <p>
          When the same question turns up from many readers — or when a question opens
          up something we hadn&apos;t covered — we research and publish the answer as a
          piece of journalism, sourced and properly attributed. The question that
          prompts a piece is acknowledged anonymously (&ldquo;A reader in Toronto
          asks…&rdquo;); we never publish your name or identifying details without
          asking you first.
        </p>
        <p>
          Examples of questions that have prompted recent reporting: the limits on OCI
          property ownership, the e-Arrival Card rollout, the New Zealand student visa
          changes, the Australia diaspora demography. If a question you have isn&apos;t
          answered in our archive, ask it — chances are other readers want the answer too.
        </p>
        <h2>What we cannot do</h2>
        <p>
          We cannot give you legal or financial advice on your individual situation.
          We are not a law firm. The answers we publish are journalism — sourced from
          primary law, government notifications, and qualified practitioners — and are
          accurate to the standard of careful reporting, but they are not a substitute
          for advice from a registered professional in your jurisdiction. The editorial
          note at the bottom of every Visas &amp; Law piece says exactly this.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="font-display font-black text-2xl mb-5 text-center">
          Send your question
        </h2>
        <ServiceForm
          category="ask-newsroom"
          source="services-ask"
          subjectPlaceholder="A one-line summary of your question"
          messagePlaceholder="Write your question in your own words. The more specific you can be about your situation — country of residence, what you've already tried, what's confusing — the more useful our answer will be to you and to other readers. Minimum 10 characters."
          buttonLabel="Send to the newsroom →"
          confirmationTitle="Thanks — the question is with us."
          confirmationDetail="The newsroom reads every submission. If your question prompts a piece of journalism, we will publish it on the site and acknowledge an anonymous reader. We cannot promise individual replies."
        />
      </section>

      <p className="text-center text-sm font-sans-ui text-neutral-500">
        Looking to share a grievance instead?{" "}
        <Link href="/services/grievances" className="underline underline-offset-2 hover:text-accent">
          Go to the grievances page →
        </Link>
      </p>
    </article>
  );
}
