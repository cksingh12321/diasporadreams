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
  title: `Diaspora grievances — official channels and private editorial intake — ${SITE_NAME}`,
  description:
    "Where the Indian diaspora can file grievances officially — MEA Madad portal, CPGRAMS, consular missions, BLS International, RBI complaint system — and how to share systemic grievances privately with the Diaspora Dreams newsroom for editorial follow-up.",
  alternates: { canonical: "/services/grievances" },
};

type Channel = {
  name: string;
  url: string;
  scope: string;
  who: string;
};

// Official Government of India grievance channels. These are the canonical
// primary-source destinations for individual cases; we link out so readers
// reach the actual government system, not a copy of it.
const OFFICIAL_CHANNELS: Channel[] = [
  {
    name: "MEA Madad Portal",
    url: "https://www.madad.gov.in",
    scope:
      "Consular grievances for Indian citizens abroad — passport renewal, visa, OCI services, distress, employment, attestation, lost documents.",
    who: "Ministry of External Affairs, Government of India.",
  },
  {
    name: "CPGRAMS — Centralised Public Grievance Redress And Monitoring System",
    url: "https://pgportal.gov.in",
    scope:
      "Grievances against any central or state government department. The umbrella portal that routes complaints to the relevant ministry.",
    who: "Department of Administrative Reforms and Public Grievances, Government of India.",
  },
  {
    name: "Indian Mission Locator",
    url: "https://www.mea.gov.in/indian-missions-abroad-new.htm",
    scope:
      "Find the Indian embassy, high commission, or consulate covering your country of residence. Each mission publishes its own grievance email and consular hours.",
    who: "Ministry of External Affairs, Government of India.",
  },
  {
    name: "Income Tax Department — NRI Helpdesk",
    url: "https://www.incometax.gov.in",
    scope:
      "Tax-related grievances including PAN, TDS, refunds, and assessment issues. Use the 'e-Nivaran' grievance module after logging in to the portal.",
    who: "Central Board of Direct Taxes, Government of India.",
  },
  {
    name: "RBI Complaint Management System (CMS)",
    url: "https://cms.rbi.org.in",
    scope:
      "Complaints against regulated banks, NBFCs, and payment system operators in India — useful for NRE/NRO/FCNR account disputes, remittance failures, foreign exchange transaction issues.",
    who: "Reserve Bank of India.",
  },
  {
    name: "BLS International — Visa & OCI Application Status",
    url: "https://www.blsinternational.com",
    scope:
      "Service-provider escalations for OCI cards, visa applications, and passport processing in countries where BLS is the appointed handler. For underlying decisions, escalate through the Indian mission.",
    who: "Private service provider appointed by the Government of India.",
  },
];

export default function GrievancesPage() {
  return (
    <article className="max-w-4xl mx-auto">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", url: "/" },
          { name: "Diaspora Services", url: "/services" },
          { name: "Grievances", url: "/services/grievances" },
        ])}
      />

      <header className="text-center mb-10 max-w-3xl mx-auto">
        <p className="eyebrow text-accent">Grievances</p>
        <h1 className="font-display font-black text-4xl md:text-5xl mt-2 leading-tight">
          Where to file, who to escalate to, and how to tell us when the system is failing.
        </h1>
        <p className="mt-4 text-lg text-neutral-700 leading-relaxed">
          For most diaspora grievances, the Government of India already has an
          official channel. Use that first — it is the only path that produces a
          binding response on your specific case. After that, if the pattern you are
          seeing is part of something wider, tell the newsroom. We follow up
          editorially when patterns emerge.
        </p>
      </header>

      {/* Official channels — primary content */}
      <section className="mb-14">
        <div className="rule-bottom pb-3 mb-6">
          <h2 className="font-display font-black text-2xl md:text-3xl">
            Official Government of India channels
          </h2>
          <p className="mt-1 text-sm font-sans-ui text-neutral-600">
            For individual cases, file directly through these. They are the only
            channels that can issue a binding response on your specific situation.
          </p>
        </div>

        <ul className="space-y-5">
          {OFFICIAL_CHANNELS.map((c) => (
            <li key={c.url} className="border border-rule rounded-lg p-5 bg-paper">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div className="flex-1 min-w-[200px]">
                  <h3 className="font-display font-bold text-lg leading-tight">
                    {c.name}
                  </h3>
                  <p className="text-xs font-sans-ui text-neutral-500 mt-0.5">{c.who}</p>
                </div>
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-ink text-paper text-sm font-sans-ui font-semibold px-4 py-1.5 rounded-full hover:bg-accent transition-colors whitespace-nowrap"
                >
                  Open portal ↗
                </a>
              </div>
              <p className="mt-3 text-sm text-neutral-700 leading-relaxed">{c.scope}</p>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-xs font-sans-ui text-neutral-500 leading-relaxed">
          Government URLs change occasionally. If a link no longer works, please tell us
          and we will update this page. The canonical list is maintained by the
          Ministry of External Affairs and the relevant department.
        </p>
      </section>

      {/* Editorial intake — secondary, framed as supplement to official channels */}
      <section className="mb-12 bg-stone-50 border border-rule rounded-xl p-6 md:p-8">
        <h2 className="font-display font-black text-2xl md:text-3xl">
          Tell the newsroom what is failing
        </h2>
        <p className="mt-3 text-neutral-700 leading-relaxed">
          Once you have filed officially, we want to know — particularly if you are not
          alone. When fifty readers across four countries tell us the same OCI portal
          is returning the same error code, that is a story. When the same consulate
          in the same month produces the same delay, that is a story. When a process
          designed for ten thousand applicants is failing one hundred thousand, that is
          a story. Patterns are the territory of journalism.
        </p>

        <div className="mt-4 rounded-md border border-amber-200 bg-amber-50 px-4 py-3">
          <p className="text-sm font-sans-ui text-amber-900 leading-relaxed">
            <strong>Please note:</strong> sharing a grievance with us is not a
            substitute for filing it with the official channels above. We have no
            relationship with the Government of India that lets us submit on your
            behalf. We use what readers send us to do journalism — nothing more,
            nothing less.
          </p>
        </div>

        <div className="mt-6">
          <ServiceForm
            category="grievance"
            source="services-grievances"
            subjectPlaceholder="One line — e.g. 'OCI renewal delayed 14 months at London consulate'"
            messagePlaceholder="What is failing, where, since when, and what (if anything) you have tried. If you have already filed through an official channel, tell us which one and what response you got. Country of residence is useful. We will keep your identity private. Minimum 10 characters."
            buttonLabel="Share with the newsroom →"
            confirmationTitle="Thank you — we have your grievance."
            confirmationDetail="The newsroom reads every submission. We use these to identify patterns and to direct our reporting. We will not contact the Government of India on your behalf. If you have not already done so, please file your individual case through the official channels above — only those can produce a binding response on your specific situation."
          />
        </div>
      </section>

      <p className="text-center text-sm font-sans-ui text-neutral-500">
        Have a question rather than a grievance?{" "}
        <Link href="/services/ask" className="underline underline-offset-2 hover:text-accent">
          Ask the newsroom →
        </Link>
      </p>
    </article>
  );
}
