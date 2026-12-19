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
  title: "Advertise to the Indian diaspora — NRI & OCI audience",
  description:
    "Advertise to the global Indian diaspora — NRIs, OCIs and students abroad. Sponsored posts, series sponsorships and brand partnerships on Diaspora Dreams: permanent, clearly labelled 'Paid Post' placements, Google-indexed and built for AI search. See our rates and media kit.",
  keywords: [
    "advertise to the Indian diaspora",
    "NRI advertising",
    "OCI audience",
    "Indian diaspora sponsored content",
    "reach NRIs",
    "Indian diaspora media kit",
    "sponsored post India diaspora",
  ],
  alternates: { canonical: "/advertise" },
};

type Placement = {
  name: string;
  price: string;
  oneLiner: string;
  bullets: string[];
  best: string;
};

const PLACEMENTS: Placement[] = [
  {
    name: "Sponsored Post",
    price: "From £350",
    oneLiner: "Your announcement, rewritten in our voice for the diaspora reader.",
    bullets: [
      "Your press release or brief, restyled by our editorial team for a diaspora audience",
      "Product or brand imagery you supply, properly displayed",
      "Permanent URL on the site, indexed by Google",
      "Clearly labelled Paid Post, listed in our sponsored archive",
      "One round of factual corrections before publishing",
    ],
    best: "Product launches, film and OTT releases, consumer brands reaching Indians abroad.",
  },
  {
    name: "Sponsored Feature",
    price: "From £1,200",
    oneLiner: "Interview-led, longer, deeper — the editorial treatment.",
    bullets: [
      "Reported and written by us, interview-led",
      "Tiers up to full cover-story treatment with photography and social distribution",
      "Same Paid Post labelling and editorial standards",
      "See the full rate card on our commissions page",
    ],
    best: "Founders, brands and institutions that want a story told, not a notice posted.",
  },
  {
    name: "Series Sponsorship",
    price: "From £2,500 / series",
    oneLiner: "“Presented by” across an entire reference series.",
    bullets: [
      "Your brand credited on every part of one editorial series and its series hub",
      "Series such as The NRI Money Guide, The Crossing (study abroad), The OCI's Guide to India",
      "Category exclusivity for the sponsorship term",
      "Sponsor credit is a label, not influence — the editorial stays ours",
    ],
    best: "NRI banking, remittance and forex services, education-loan and study-abroad brands whose customers our guides already serve.",
  },
  {
    name: "Partnerships & lead generation",
    price: "Per-lead / revenue share",
    oneLiner: "For professionals our readers are already looking for.",
    bullets: [
      "Disclosed placement in the “Where to get it” resource boxes on our money, visa and OCI guides",
      "Per-lead, per-conversion or revenue-share structures",
      "Affiliate and partner links carry rel=“sponsored” and are covered by our published disclosure policy",
    ],
    best: "NRI-focused chartered accountants, immigration and property lawyers, study-abroad counsellors, fintech platforms.",
  },
];

const RULES = [
  "Every paid placement is labelled — a Paid Post ribbon, the sponsor named, and a disclosure block. No exceptions, no white-labelling.",
  "Paid content never appears in our editorial feeds — not the cover, not the Latest rail, not the news sitemap. It lives on its own permanent URL and in the sponsored archive.",
  "We do not sell coverage on the Visas & Law desk, and we do not cover political candidates for money during an election cycle.",
  "Sponsor links are tagged rel=“sponsored” — the search-engine-compliant way to disclose a paid relationship.",
  "You correct facts; we keep the pen. That boundary is what makes placement here worth buying.",
];

export default function AdvertisePage() {
  return (
    <article className="max-w-4xl mx-auto">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", url: "/" },
          { name: "Advertise", url: "/advertise" },
        ])}
      />

      <header className="text-center mb-12 max-w-3xl mx-auto">
        <span className="inline-flex items-center rounded-full bg-accent text-paper px-2.5 py-0.5 text-[10px] font-sans-ui font-semibold uppercase tracking-[0.15em]">
          Media kit
        </span>
        <h1 className="font-display font-black text-4xl md:text-5xl mt-3 leading-tight">
          Advertise on {SITE_NAME}
        </h1>
        <p className="mt-4 text-lg text-neutral-700 leading-relaxed">
          Diaspora Dreams is an independent editorial publication for the Indian diaspora —
          read by NRIs, OCI cardholders, and students abroad in the US, the UK, Canada,
          Australia, and the Gulf. Our readers come here to make real decisions: where to
          study, how to move money, what the visa rules mean, how to keep a connection to home.
        </p>
        <p className="mt-3 text-sm font-sans-ui text-neutral-500">
          That is the audience you are buying: small by mass-media standards, precise by any
          standard. We publish sourced reference journalism, and we sell placement next to it —
          honestly labelled, permanently hosted.
        </p>
      </header>

      {/* Why it works */}
      <section className="mb-16">
        <h2 className="font-display font-black text-2xl md:text-3xl mb-6 text-center">
          Why placement here works
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="border border-rule rounded-lg p-6 bg-paper">
            <p className="eyebrow text-accent mb-2">Permanent &amp; indexed</p>
            <p className="text-sm text-neutral-700 leading-relaxed">
              A placement here is not a feed post that vanishes in a day. It is a permanent,
              Google-indexed page — and our sponsored placements have gone on to draw their own
              organic search clicks long after publication.
            </p>
          </div>
          <div className="border border-rule rounded-lg p-6 bg-paper">
            <p className="eyebrow text-accent mb-2">High-intent context</p>
            <p className="text-sm text-neutral-700 leading-relaxed">
              Your brand appears beside the guides diaspora readers use for real decisions —
              NRI banking, money repatriation, study-abroad financing, OCI rules. Reader intent
              here is worth more than raw volume anywhere else.
            </p>
          </div>
          <div className="border border-rule rounded-lg p-6 bg-paper">
            <p className="eyebrow text-accent mb-2">Built for the AI era</p>
            <p className="text-sm text-neutral-700 leading-relaxed">
              Every article carries structured data and named, checkable sources — the standard
              search engines and AI assistants look for when they choose whom to cite. Content
              built to be referenced keeps working for its sponsors.
            </p>
          </div>
        </div>
      </section>

      {/* Placements */}
      <section className="mb-16">
        <h2 className="font-display font-black text-2xl md:text-3xl mb-6 text-center">
          Placements &amp; rates
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {PLACEMENTS.map((p) => (
            <div key={p.name} className="border border-rule rounded-lg p-6 bg-paper flex flex-col">
              <div className="rule-bottom pb-4 mb-4">
                <p className="eyebrow text-accent">{p.name}</p>
                <p className="font-display font-black text-2xl mt-1">{p.price}</p>
                <p className="text-sm text-neutral-600 italic mt-1">{p.oneLiner}</p>
              </div>
              <ul className="space-y-2 text-sm font-sans-ui text-neutral-800 mb-4 flex-1">
                {p.bullets.map((b, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-accent flex-shrink-0" aria-hidden>✦</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs font-sans-ui text-neutral-500 leading-relaxed border-t border-rule pt-3">
                <span className="font-semibold text-neutral-700">Best for:</span> {p.best}
              </p>
            </div>
          ))}
        </div>
        <p className="text-xs font-sans-ui text-neutral-500 text-center mt-6 max-w-2xl mx-auto">
          Prices in GBP; USD, INR and AED billing available at the prevailing rate. Newsletter
          sponsorship of <em>The Monthly</em> is available to founding sponsors on request as
          the list grows. For editorial commissions — profiles, cover stories, legacy projects —
          see the full <Link href="/commission" className="underline underline-offset-2 hover:text-accent">commissions rate card</Link>.
        </p>
      </section>

      {/* Rules */}
      <section className="mb-16 border-l-4 border-accent/40 bg-stone-50 px-6 py-5 rounded-r-md">
        <h2 className="font-display font-black text-2xl mb-3">
          The rules that protect your placement
        </h2>
        <p className="text-sm text-neutral-600 leading-relaxed mb-4">
          Advertising only works in a publication readers trust — so the rules below are as much
          for your benefit as for our readers&apos;.
        </p>
        <ul className="space-y-2 text-sm font-sans-ui text-neutral-800 leading-relaxed">
          {RULES.map((line, i) => (
            <li key={i} className="flex gap-2">
              <span aria-hidden className="font-bold text-accent flex-shrink-0">—</span>
              <span>{line}</span>
            </li>
          ))}
        </ul>
        <p className="text-xs font-sans-ui text-neutral-500 mt-4">
          Our full advertising and affiliate disclosure is published in our{" "}
          <Link href="/privacy" className="underline underline-offset-2 hover:text-accent">privacy policy</Link>.
          Past placements live in the{" "}
          <Link href="/sponsored" className="underline underline-offset-2 hover:text-accent">sponsored archive</Link>.
        </p>
      </section>

      {/* CTA */}
      <section className="text-center bg-ink text-paper rounded-lg px-6 py-10 md:px-10 md:py-12 mb-8">
        <h2 className="font-display font-black text-3xl md:text-4xl">
          Book a placement
        </h2>
        <p className="mt-3 text-paper/85 max-w-xl mx-auto leading-relaxed">
          Write to us through the contact form — choose the <em>Advertising</em> category and
          tell us the brand, the goal, and the placement you have in mind. We reply to every
          serious enquiry within three working days, with a scope and a firm quote.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/contact"
            className="inline-block bg-paper text-ink px-6 py-2.5 font-sans-ui font-semibold hover:bg-accent hover:text-paper transition-colors rounded-md"
          >
            Start a conversation
          </Link>
          <Link
            href="/sponsored"
            className="inline-block border border-paper/40 text-paper px-6 py-2.5 font-sans-ui font-semibold hover:bg-paper/10 transition-colors rounded-md"
          >
            See past placements
          </Link>
        </div>
      </section>

      <p className="text-xs font-sans-ui text-neutral-500 text-center">
        {SITE_NAME} is editorially independent. Commercial relationships never influence our
        reporting, and we never present advertising as journalism.
      </p>
    </article>
  );
}
