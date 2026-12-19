import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";
import { SITE_NAME } from "@/lib/site";

// Cached render (ISR): generated once, served as static HTML, refreshed at most
// weekly. Was force-dynamic (a server function ran on every hit, burning Vercel
// Fluid Active CPU). Detail/info pages change rarely; admin edits revalidate on
// save, and new article slugs render on-demand on first visit.
export const revalidate = 604800;

export const metadata: Metadata = {
  title: `Diaspora Services — ${SITE_NAME}`,
  description:
    "Diaspora Services from Diaspora Dreams: ask the newsroom a question for editorial answer, share a grievance privately, and find verified government grievance channels including MEA Madad and CPGRAMS.",
  alternates: { canonical: "/services" },
};

const CARDS = [
  {
    eyebrow: "Editorial Q&A",
    title: "Ask the newsroom",
    body: "Submit a question — about OCI cards, NRI tax, visas, property, dual education systems, anything diaspora-relevant. We answer commonly-asked questions as journalism, with sources cited.",
    cta: "Ask a question",
    href: "/services/ask",
    note: "Public answers. Private identity. We never name a reader without permission.",
  },
  {
    eyebrow: "Grievances",
    title: "Share a grievance",
    body: "Tell us privately what is failing for you with Indian government processes — OCI renewal delays, consulate appointment backlogs, e-arrival card issues. We aggregate patterns and report them. We also point you to the official channels you can use.",
    cta: "Share a grievance",
    href: "/services/grievances",
    note: "Private intake. Editorial follow-up only when patterns emerge.",
  },
];

export default function ServicesLanding() {
  return (
    <article className="max-w-4xl mx-auto">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", url: "/" },
          { name: "Diaspora Services", url: "/services" },
        ])}
      />

      <header className="text-center mb-12 max-w-3xl mx-auto">
        <p className="eyebrow text-accent">Diaspora Services</p>
        <h1 className="font-display font-black text-4xl md:text-5xl mt-2 leading-tight">
          Two ways the newsroom serves you, beyond the journalism.
        </h1>
        <p className="mt-4 text-lg text-neutral-700 leading-relaxed">
          The Diaspora Dreams newsroom is not a law firm and not a financial adviser. But
          we can do two things journalism is built for: answer the questions diaspora
          readers keep asking, and surface the patterns of where the Indian government&apos;s
          systems are failing the diaspora.
        </p>
      </header>

      {/* Two pillars */}
      <section className="grid md:grid-cols-2 gap-6 mb-14">
        {CARDS.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="group block border border-rule rounded-xl p-6 md:p-8 bg-paper hover:border-accent transition-colors"
          >
            <p className="eyebrow text-accent">{c.eyebrow}</p>
            <h2 className="font-display font-black text-2xl mt-1 group-hover:text-accent transition-colors">
              {c.title}
            </h2>
            <p className="mt-3 text-neutral-700 leading-relaxed text-[15px]">{c.body}</p>
            <p className="mt-4 text-xs font-sans-ui text-neutral-500 leading-relaxed border-t border-rule pt-3">
              {c.note}
            </p>
            <p className="mt-4 font-sans-ui font-semibold text-ink group-hover:text-accent">
              {c.cta} →
            </p>
          </Link>
        ))}
      </section>

      {/* What we will not do */}
      <section className="mb-14 border-l-4 border-amber-300 bg-amber-50 px-6 py-5 rounded-r-md">
        <h2 className="font-display font-black text-xl mb-3 text-amber-900">
          What this section is not
        </h2>
        <ul className="space-y-2 text-sm font-sans-ui text-amber-900 leading-relaxed">
          <li className="flex gap-2">
            <span aria-hidden className="font-bold flex-shrink-0">×</span>
            <span>
              <strong>Not legal or financial advice.</strong> We are journalists.
              For binding advice on your situation, consult a registered Chartered
              Accountant, an Indian lawyer, or a Bar-registered solicitor in your
              country of residence.
            </span>
          </li>
          <li className="flex gap-2">
            <span aria-hidden className="font-bold flex-shrink-0">×</span>
            <span>
              <strong>Not a forwarding service to the Government of India.</strong>{" "}
              We have no relationship with the MEA, the MHA, the Income Tax
              Department, or any consulate that would let us submit grievances on
              your behalf. We point you to the official channels.
            </span>
          </li>
          <li className="flex gap-2">
            <span aria-hidden className="font-bold flex-shrink-0">×</span>
            <span>
              <strong>Not an emergency service.</strong> For consular emergencies —
              death, distress, hospitalisation, lost passport abroad — contact your
              nearest Indian mission directly, or the 24-hour helpline at the
              relevant consulate.
            </span>
          </li>
        </ul>
      </section>

      <section className="text-center">
        <p className="text-sm font-sans-ui text-neutral-600 leading-relaxed">
          For commissioned coverage, profiles, or sponsorships, see our{" "}
          <Link href="/commission" className="underline underline-offset-2 hover:text-accent">
            Work with us
          </Link>{" "}
          page. For story tips and corrections, please use the{" "}
          <Link href="/contact" className="underline underline-offset-2 hover:text-accent">
            contact form
          </Link>.
        </p>
      </section>
    </article>
  );
}
