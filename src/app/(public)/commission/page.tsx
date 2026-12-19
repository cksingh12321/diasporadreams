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
  title: `Commissioned features & private legacy projects — ${SITE_NAME}`,
  description:
    "Commission a profile, interview, or sponsored feature on Diaspora Dreams — or a private legacy book for family circulation. Rate card, editorial standards, and what we will and won't take money for. For diaspora founders, families, and milestone moments.",
  alternates: { canonical: "/commission" },
};

type Tier = {
  name: string;
  price: string;
  oneLiner: string;
  bullets: string[];
  best: string;
};

const TIERS: Tier[] = [
  {
    name: "Community Profile",
    price: "From £1,200",
    oneLiner: "A clean, well-told 1,200-word profile — the entry point.",
    bullets: [
      "1,200-word profile, written by our editorial team",
      "Up to 3 photos (you provide or we license)",
      "Social media cards (1080×1080 + 1200×628)",
      "Lives evergreen on the site under the subject's name",
      "One round of factual corrections by the subject",
    ],
    best: "Founders, authors, community leaders launching something specific.",
  },
  {
    name: "Featured Profile",
    price: "From £3,500",
    oneLiner: "A deeper telling, with motion and momentum.",
    bullets: [
      "2,500-word feature, interview-led",
      "Professional photos (provided by you or commissioned)",
      "Short video Q&A clip (60–90 seconds) for Instagram + LinkedIn",
      "Homepage feature placement for 7 days",
      "Inclusion in The Monthly newsletter",
      "Two rounds of factual corrections",
    ],
    best: "Established professionals, mid-stage companies, book launches, milestone moments.",
  },
  {
    name: "Cover Story Treatment",
    price: "From £7,500",
    oneLiner: "The full editorial cover — designed and photographed.",
    bullets: [
      "4,000-word long-form feature",
      "Original photography commissioned by us (UK/US/Canada/Australia)",
      "Bespoke cover design",
      "Distribution across site, newsletter, Instagram, LinkedIn",
      "30-day promotion window",
      "Print-ready PDF tearsheet delivered to the subject",
    ],
    best: "Eminent diaspora figures, anniversary moments, awards, retrospectives.",
  },
  {
    name: "Legacy Package",
    price: "From £15,000",
    oneLiner: "A book-length editorial preservation, archived for the family.",
    bullets: [
      "6,000–8,000-word long-form piece, multi-interview",
      "Original photography + family archive digitisation",
      "Print-quality designed PDF, hardcover-print-ready",
      "Republish rights on subject's own site and family archives",
      "Anniversary republish window written into the agreement",
      "Optional embargoed launch event coverage",
    ],
    best: "Public-facing milestone moments — eminent diaspora figures, anniversary tributes, retrospective profiles intended for the historical record.",
  },
];

const WILL_NOT = [
  "Coverage on our Visas & Law desk — our readers rely on this for real decisions, and we will not muddy that.",
  "Coverage of political candidates during an active election cycle in any jurisdiction.",
  "Pieces on our In Brief wire summaries — these stay editorial.",
  "Approval of editorial copy beyond factual corrections. You check facts; we keep the pen.",
  "Removal of disclosure labels. Every commissioned piece runs with a 'Paid Post' label, full stop.",
];

export default function CommissionPage() {
  return (
    <article className="max-w-4xl mx-auto">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", url: "/" },
          { name: "Commissioned features", url: "/commission" },
        ])}
      />

      <header className="text-center mb-12 max-w-3xl mx-auto">
        <span className="inline-flex items-center rounded-full bg-amber-700 text-paper px-2.5 py-0.5 text-[10px] font-sans-ui font-semibold uppercase tracking-[0.15em]">
          Work with us
        </span>
        <h1 className="font-display font-black text-4xl md:text-5xl mt-3 leading-tight">
          Commissioned features &amp; sponsored profiles
        </h1>
        <p className="mt-4 text-lg text-neutral-700 leading-relaxed">
          Diaspora Dreams takes paid commissions for profiles, interviews, and long-form features
          on members of the Indian diaspora — founders, authors, community leaders, artists,
          professionals, families marking a milestone. Our readers are in the US, the UK,
          Canada, Australia, the Gulf, and across the diaspora.
        </p>
        <p className="mt-3 text-sm font-sans-ui text-neutral-500">
          Every commissioned piece <em>published on the site</em> is clearly labelled as a
          Paid Post and kept editorially separate from our newsroom. For private projects
          that won&apos;t be published, see our{" "}
          <a href="#private-legacy" className="underline underline-offset-2 hover:text-accent">
            Private Legacy Commission
          </a>.
        </p>
      </header>

      {/* Tiers */}
      <section className="mb-16">
        <h2 className="font-display font-black text-2xl md:text-3xl mb-6 text-center">
          What you can commission
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {TIERS.map((t) => (
            <div
              key={t.name}
              className="border border-rule rounded-lg p-6 bg-paper flex flex-col"
            >
              <div className="rule-bottom pb-4 mb-4">
                <p className="eyebrow text-amber-700">{t.name}</p>
                <p className="font-display font-black text-2xl mt-1">{t.price}</p>
                <p className="text-sm text-neutral-600 italic mt-1">{t.oneLiner}</p>
              </div>
              <ul className="space-y-2 text-sm font-sans-ui text-neutral-800 mb-4 flex-1">
                {t.bullets.map((b, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-amber-700 flex-shrink-0" aria-hidden>✦</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs font-sans-ui text-neutral-500 leading-relaxed border-t border-rule pt-3">
                <span className="font-semibold text-neutral-700">Best for:</span> {t.best}
              </p>
            </div>
          ))}
        </div>
        <p className="text-xs font-sans-ui text-neutral-500 text-center mt-6 max-w-2xl mx-auto">
          Prices in GBP. USD/CAD/AUD billing available at the prevailing rate. Travel for
          photography or in-person interviews is billed separately at cost. VAT applies where
          relevant.
        </p>
      </section>

      {/* Event coverage + add-ons */}
      <section className="mb-16 bg-stone-50 border border-rule rounded-lg p-6 md:p-8">
        <h2 className="font-display font-black text-2xl mb-4">Event &amp; milestone coverage</h2>
        <p className="text-neutral-700 leading-relaxed mb-4">
          We also cover diaspora events — gallery openings, book launches, association galas,
          retreat openings, founder anniversaries — with a written piece, photography, and
          social distribution. Pricing depends on the city and the format; a typical evening
          event in London, New York, Toronto or Sydney lands between{" "}
          <strong>£1,500 and £5,000</strong>, plus travel where relevant.
        </p>
        <p className="text-sm font-sans-ui text-neutral-600">
          Same editorial standards apply: clearly labelled, factually edited, and ours to write.
        </p>
      </section>

      {/* Private Legacy Commission — non-published, off-site, work-for-hire */}
      <section id="private-legacy" className="mb-16 border-2 border-ink rounded-lg overflow-hidden scroll-mt-20">
        <div className="bg-ink text-paper px-6 md:px-8 py-5">
          <p className="text-[10px] font-sans-ui font-semibold uppercase tracking-[0.2em] text-paper/70">
            Off-site · Private commission
          </p>
          <h2 className="font-display font-black text-2xl md:text-3xl mt-1">
            Private Legacy Commission
          </h2>
          <p className="mt-2 text-paper/85 leading-relaxed">
            For families and individuals who want the writing, photography, and a designed
            artifact — but don&apos;t need the piece published on the site.
          </p>
        </div>
        <div className="bg-paper px-6 md:px-8 py-6 md:py-8">
          <div className="grid md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-7">
              <p className="font-display font-black text-2xl">From £8,000</p>
              <p className="text-sm font-sans-ui text-neutral-500 mt-1">
                Typical range: £8,000–£20,000 depending on length, photography, and travel.
              </p>
              <ul className="mt-4 space-y-2 text-sm font-sans-ui text-neutral-800">
                <li className="flex gap-2">
                  <span className="text-ink flex-shrink-0" aria-hidden>✦</span>
                  <span>Same reporting, writing, and editorial standard as our Cover Story tier</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-ink flex-shrink-0" aria-hidden>✦</span>
                  <span>Original photography of subject, family, and significant places</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-ink flex-shrink-0" aria-hidden>✦</span>
                  <span>Family-archive digitisation (old photos, letters, certificates) on request</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-ink flex-shrink-0" aria-hidden>✦</span>
                  <span>Designed PDF in print-ready format — hardcover, softcover, or commemorative book</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-ink flex-shrink-0" aria-hidden>✦</span>
                  <span>Full copyright assigned to the commissioning party on delivery</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-ink flex-shrink-0" aria-hidden>✦</span>
                  <span>
                    <strong>Not published on Diaspora Dreams.</strong> No site appearance, no
                    label, no public visibility. Yours entirely.
                  </span>
                </li>
              </ul>
            </div>
            <div className="md:col-span-5 bg-stone-50 border border-rule rounded-md p-5">
              <p className="eyebrow mb-2">Best for</p>
              <ul className="space-y-2 text-sm text-neutral-700 leading-relaxed">
                <li>Family memorial books and tributes</li>
                <li>Founder retrospectives for board or investor circulation</li>
                <li>Milestone anniversary commemorative editions</li>
                <li>Private heritage projects — diaspora families documenting their own story</li>
                <li>Subject-circulated biographies that won&apos;t live online</li>
              </ul>
              <p className="mt-4 text-xs font-sans-ui text-neutral-500 leading-relaxed border-t border-rule pt-3">
                Because nothing is published, this is straightforward work-for-hire —
                no Paid Post label, no editorial separation, no public archive. The
                quality bar is identical; the destination is your shelf, not ours.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial standards */}
      <section className="mb-16">
        <h2 className="font-display font-black text-2xl md:text-3xl mb-4">
          How we keep this honest
        </h2>
        <div className="prose-article font-serif-read max-w-prose">
          <p>
            Paid editorial only works if readers can trust it. So here is how we draw the line —
            the same way the {SITE_NAME} newsroom would expect any serious publication to draw it.
          </p>
          <ul>
            <li>
              <strong>Every commissioned piece runs as a Paid Post.</strong> A ribbon at the top
              of the article, the sponsor named in the byline area, and an ethics disclosure at
              the bottom. The label is non-negotiable.
            </li>
            <li>
              <strong>Commissioned pieces are excluded from our editorial feeds.</strong> They
              do not appear in the Cover Story, the Latest rail, In Conversation, Related
              Articles, or the Google News sitemap. They live in their own{" "}
              <Link href="/sponsored">Sponsored content archive</Link>.
            </li>
            <li>
              <strong>You check facts. We keep the pen.</strong> Subjects review for factual
              accuracy — names, dates, titles, places. Editorial voice, structure, and framing
              stay with us. This is the boundary that makes the piece worth reading.
            </li>
            <li>
              <strong>We say so when we can&apos;t verify.</strong> If a claim cannot be
              independently sourced, we attribute it to the subject rather than state it as
              fact. That protects everyone.
            </li>
            <li>
              <strong>Outbound links to the sponsor are tagged{" "}
              <code className="bg-rule px-1 text-xs">rel=&quot;sponsored noopener&quot;</code></strong>{" "}
              — the SEO-compliant way to disclose a paid relationship to search engines.
            </li>
          </ul>
        </div>
      </section>

      {/* What we won't take money for */}
      <section className="mb-16 border-l-4 border-amber-300 bg-amber-50 px-6 py-5 rounded-r-md">
        <h2 className="font-display font-black text-2xl mb-3 text-amber-900">
          What we will not take money for
        </h2>
        <ul className="space-y-2 text-sm font-sans-ui text-amber-900 leading-relaxed">
          {WILL_NOT.map((line, i) => (
            <li key={i} className="flex gap-2">
              <span aria-hidden className="font-bold flex-shrink-0">×</span>
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Process */}
      <section className="mb-16">
        <h2 className="font-display font-black text-2xl md:text-3xl mb-6">How it works</h2>
        <ol className="space-y-5 text-neutral-800 leading-relaxed">
          <li className="flex gap-4">
            <span className="font-display font-black text-3xl text-amber-700 leading-none w-8 flex-shrink-0">1</span>
            <div>
              <p className="font-sans-ui font-semibold">You get in touch.</p>
              <p className="text-sm text-neutral-600 mt-1">
                Tell us about the subject, the moment, and the tier you have in mind. Use the{" "}
                <em>Advertising</em> category on our <Link href="/contact" className="underline underline-offset-2 hover:text-accent">contact form</Link>.
              </p>
            </div>
          </li>
          <li className="flex gap-4">
            <span className="font-display font-black text-3xl text-amber-700 leading-none w-8 flex-shrink-0">2</span>
            <div>
              <p className="font-sans-ui font-semibold">We send a scope and an estimate.</p>
              <p className="text-sm text-neutral-600 mt-1">
                Within three working days. Includes the angle we&apos;d take, the deliverables,
                the timeline, and the deposit terms.
              </p>
            </div>
          </li>
          <li className="flex gap-4">
            <span className="font-display font-black text-3xl text-amber-700 leading-none w-8 flex-shrink-0">3</span>
            <div>
              <p className="font-sans-ui font-semibold">Interview and reporting.</p>
              <p className="text-sm text-neutral-600 mt-1">
                One or more conversations with the subject, plus any supporting interviews we
                think the piece needs.
              </p>
            </div>
          </li>
          <li className="flex gap-4">
            <span className="font-display font-black text-3xl text-amber-700 leading-none w-8 flex-shrink-0">4</span>
            <div>
              <p className="font-sans-ui font-semibold">Draft, fact-check, publish.</p>
              <p className="text-sm text-neutral-600 mt-1">
                You see the draft for factual review. We publish on the agreed date with the
                Paid Post label and the disclosure block.
              </p>
            </div>
          </li>
          <li className="flex gap-4">
            <span className="font-display font-black text-3xl text-amber-700 leading-none w-8 flex-shrink-0">5</span>
            <div>
              <p className="font-sans-ui font-semibold">Distribution.</p>
              <p className="text-sm text-neutral-600 mt-1">
                Site, newsletter, social — exactly the channels promised in your tier.
              </p>
            </div>
          </li>
        </ol>
      </section>

      {/* CTA */}
      <section className="text-center bg-ink text-paper rounded-lg px-6 py-10 md:px-10 md:py-12 mb-8">
        <h2 className="font-display font-black text-3xl md:text-4xl">
          Have someone in mind?
        </h2>
        <p className="mt-3 text-paper/85 max-w-xl mx-auto leading-relaxed">
          Reach the commissions desk through our contact form. Choose the{" "}
          <em>Advertising</em> category and tell us about the subject and the moment.
          We reply to every serious enquiry within three working days.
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
            See past commissions
          </Link>
        </div>
      </section>

      <p className="text-xs font-sans-ui text-neutral-500 text-center">
        Diaspora Dreams is editorially independent. Read our full{" "}
        <Link href="/about" className="underline underline-offset-2 hover:text-accent">
          editorial standards
        </Link>{" "}
        on the About page.
      </p>
    </article>
  );
}
