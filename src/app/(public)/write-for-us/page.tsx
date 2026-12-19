import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";
import { PitchForm } from "@/components/PitchForm";
import { SITE_NAME } from "@/lib/site";

// Cached render (ISR): generated once, served as static HTML, refreshed at most
// weekly. Was force-dynamic (a server function ran on every hit, burning Vercel
// Fluid Active CPU). Detail/info pages change rarely; admin edits revalidate on
// save, and new article slugs render on-demand on first visit.
export const revalidate = 604800;

export const metadata: Metadata = {
  title: `Write for us — ${SITE_NAME}`,
  description:
    "Diaspora Dreams welcomes pitches from contributors across the Indian diaspora — lawyers, academics, founders, journalists, writers. Honest about the stage of the publication: byline, real editing, a permanent author page, and a growing audience, in exchange for original work.",
  alternates: { canonical: "/write-for-us" },
};

type DeskCue = { name: string; href: string; cues: string };

const DESK_CUES: DeskCue[] = [
  {
    name: "Politics",
    href: "/desk/politics",
    cues:
      "Diaspora politics in the US, UK, Canada, Australia. Indian-origin candidates, community-organising fights, the diaspora's relationship with India's politics.",
  },
  {
    name: "Business",
    href: "/desk/business",
    cues:
      "Indian-origin founders, NRI-led firms, sector pieces (fintech, climate, healthcare), the migration of Indian capital and Indian talent.",
  },
  {
    name: "Visas & Law",
    href: "/desk/visas-law",
    cues:
      "Practical journalism — OCI, NRI tax, property, visa changes, court judgments that move the needle. Lawyers and CAs especially welcome.",
  },
  {
    name: "Culture",
    href: "/desk/culture",
    cues:
      "Diaspora literature, film, food, music, theatre, art. Reviews and reported essays both. The piece you'd send to a friend on WhatsApp.",
  },
  {
    name: "Heritage",
    href: "/desk/heritage",
    cues:
      "Ancestry, language, migration history. Mauritius. Trinidad. South Africa. Burma. The long-tail diaspora that mainstream coverage forgets.",
  },
  {
    name: "Opinion",
    href: "/desk/opinion",
    cues:
      "Argument grounded in expertise. Not hot takes. Diaspora identity, integration, the politics of belonging.",
  },
  {
    name: "Yoga & Spiritualism",
    href: "/desk/yoga-spiritualism",
    cues:
      "Serious writing on the yoga tradition's place in the diaspora — without selling something. Teachers, scholars, practitioners welcome.",
  },
  {
    name: "Education",
    href: "/desk/education",
    cues:
      "The education-axis of diaspora life. Diaspora students at foreign universities (voice + identity). Diaspora kids coming to Indian institutions — Ashoka, JGU, IIT, AIIMS — the reverse-flow beat we own. Honest reporting on the to-be-diaspora pipeline, where consultancy content cannot be honest.",
  },
  {
    name: "Young Diasporas",
    href: "/desk/young-diasporas",
    cues:
      "For the next generation and the parents raising them abroad. Festivals explained for children, mother-tongue, folktales, third-culture identity, read-aloud pieces. Warm, accurate, never twee — the story you'd read to a child, or hand a homesick parent.",
  },
];

export default function WriteForUsPage() {
  return (
    <article className="max-w-3xl mx-auto">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", url: "/" },
          { name: "Write for us", url: "/write-for-us" },
        ])}
      />

      <header className="text-center mb-10">
        <p className="eyebrow">Contributors</p>
        <h1 className="font-display font-black text-4xl md:text-5xl mt-2 leading-tight">
          Write for Diaspora Dreams
        </h1>
        <p className="mt-4 text-lg text-neutral-700 leading-relaxed">
          We are looking for diaspora voices the rest of the media miss — the
          immigration lawyer who actually knows the rules, the second-generation
          writer telling a story only she can tell, the founder who built something
          in three countries, the scholar working on a corner of the tradition no
          one else covers. If that sounds like you, pitch us.
        </p>
      </header>

      {/* The honest stage statement */}
      <section className="mb-12 border-l-4 border-ink bg-stone-50 px-5 py-5 rounded-r-md">
        <p className="font-display font-bold text-lg mb-2">A note on where we are</p>
        <p className="text-neutral-700 leading-relaxed text-[15px]">
          Diaspora Dreams is a new publication, editorially-led from Delhi, building
          toward sustainable revenue. We do not currently pay open-pitch contributors.
          Honoraria are reserved for commissioned features through our{" "}
          <Link href="/commission" className="underline underline-offset-2 hover:text-accent">
            Work with us
          </Link>{" "}
          programme.
        </p>
        <p className="mt-3 text-neutral-700 leading-relaxed text-[15px]">
          What we do offer is real. Careful, line-by-line editing by an actual
          editor. A permanent author page that you control the bio of. Distribution
          to a real and growing diaspora audience. A byline on a publication that
          takes journalism seriously — citations, fact-checking, sourcing, the
          works. And the explicit intention: as the commercial side of the
          publication grows, contributor honoraria are the first thing we plan to
          fund. Writers who pitch us now build the publication that will pay
          writers next.
        </p>
        <p className="mt-3 text-sm font-sans-ui text-neutral-600 italic">
          If unpaid bylines are not for you — and we understand if they are not —
          please consider pitching us again when we announce honoraria. Or
          reach the commissions side via{" "}
          <Link href="/commission" className="underline underline-offset-2 hover:text-accent">
            /commission
          </Link>{" "}
          if you have a story that fits the paid programme.
        </p>
      </section>

      {/* Who this works for */}
      <section className="mb-12">
        <h2 className="font-display font-black text-2xl mb-4">Who this works for</h2>
        <p className="text-neutral-700 leading-relaxed mb-4">
          Three kinds of writer, mostly:
        </p>
        <ol className="space-y-4 text-neutral-800 leading-relaxed">
          <li className="flex gap-4">
            <span className="font-display font-black text-2xl text-accent leading-none w-7 flex-shrink-0">1</span>
            <div>
              <p className="font-sans-ui font-semibold">Subject-matter professionals writing for visibility.</p>
              <p className="text-sm text-neutral-600 mt-1">
                The immigration lawyer who wants to be the recognised voice on
                Canadian Express Entry. The NRI tax CA who wants to be the
                person Indian Americans find when they search FBAR. A byline on
                Diaspora Dreams is a credential — and a marketing channel.
              </p>
            </div>
          </li>
          <li className="flex gap-4">
            <span className="font-display font-black text-2xl text-accent leading-none w-7 flex-shrink-0">2</span>
            <div>
              <p className="font-sans-ui font-semibold">Emerging writers building a portfolio.</p>
              <p className="text-sm text-neutral-600 mt-1">
                Journalism graduates with two clips. MFA students. Substack
                writers wanting to graduate to edited journalism. A piece here is
                a real clip you can show editors at <em>Caravan</em>, <em>The
                Atlantic</em>, <em>The Guardian</em>.
              </p>
            </div>
          </li>
          <li className="flex gap-4">
            <span className="font-display font-black text-2xl text-accent leading-none w-7 flex-shrink-0">3</span>
            <div>
              <p className="font-sans-ui font-semibold">Diaspora voices with a story only they can tell.</p>
              <p className="text-sm text-neutral-600 mt-1">
                The second-generation British Indian writing about belonging.
                The Mauritian Bhojpuri preservationist. The scholar working on
                a corner of the tradition no mainstream outlet covers. The
                first-person essay that earns its space.
              </p>
            </div>
          </li>
        </ol>
      </section>

      {/* What we cover */}
      <section className="mb-12">
        <h2 className="font-display font-black text-2xl mb-4">What we cover</h2>
        <p className="text-neutral-700 leading-relaxed mb-5">
          Eight desks, each with its own appetite. Pitches that match the desk&apos;s
          orientation land much better than generic ones.
        </p>
        <ul className="space-y-3">
          {DESK_CUES.map((d) => (
            <li key={d.name} className="border-l-2 border-rule pl-4 hover:border-accent transition-colors">
              <p className="font-sans-ui font-semibold">
                <Link href={d.href} className="hover:text-accent">{d.name}</Link>
              </p>
              <p className="text-sm text-neutral-600 leading-relaxed mt-0.5">{d.cues}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* The bar */}
      <section className="mb-12">
        <h2 className="font-display font-black text-2xl mb-4">What we&apos;re looking for in a pitch</h2>
        <ul className="space-y-2 text-neutral-700 leading-relaxed">
          <li>
            <strong>A specific story, not a topic.</strong> &ldquo;OCI delays at
            the Houston consulate are up 80% this year&rdquo; lands. &ldquo;I want
            to write about OCI&rdquo; does not.
          </li>
          <li>
            <strong>Why now.</strong> Either a news hook, an anniversary, a court
            judgment, a pattern emerging — or the timeless piece that has been
            sitting in your head and only you can write.
          </li>
          <li>
            <strong>Who it is for.</strong> The diaspora reader in which country,
            facing which question.
          </li>
          <li>
            <strong>What you already have.</strong> Sources, interviews, lived
            experience, credentials, primary documents.
          </li>
          <li>
            <strong>How long it will be.</strong> 500 words, 1,500, 4,000. Honest
            estimate.
          </li>
        </ul>
      </section>

      {/* What we won't take */}
      <section className="mb-12 border-l-4 border-amber-300 bg-amber-50 px-5 py-4 rounded-r-md">
        <h2 className="font-display font-black text-xl mb-3 text-amber-900">
          What we will not publish
        </h2>
        <ul className="space-y-1.5 text-sm font-sans-ui text-amber-900 leading-relaxed">
          <li className="flex gap-2"><span className="font-bold flex-shrink-0" aria-hidden>×</span><span>AI-generated or AI-assisted writing. Your words, your voice.</span></li>
          <li className="flex gap-2"><span className="font-bold flex-shrink-0" aria-hidden>×</span><span>Pieces already published elsewhere, including your own blog.</span></li>
          <li className="flex gap-2"><span className="font-bold flex-shrink-0" aria-hidden>×</span><span>PR placements, brand-funded content, or anything you were paid by a third party to write. Sponsored content goes through <Link href="/commission" className="underline">commission</Link>, labelled as such.</span></li>
          <li className="flex gap-2"><span className="font-bold flex-shrink-0" aria-hidden>×</span><span>Generic explainer pieces an AI search result already covers.</span></li>
          <li className="flex gap-2"><span className="font-bold flex-shrink-0" aria-hidden>×</span><span>Personal essays without a hook beyond &ldquo;my immigration story&rdquo;.</span></li>
        </ul>
      </section>

      {/* The process */}
      <section className="mb-12">
        <h2 className="font-display font-black text-2xl mb-4">The process</h2>
        <ol className="space-y-4 text-neutral-800 leading-relaxed">
          <li><strong>1. Pitch.</strong> Use the form below.</li>
          <li><strong>2. Reply in 14 days.</strong> We read every pitch. If we do not reply within 14 days, please assume it is a no for now — and pitch us again.</li>
          <li><strong>3. Brief.</strong> If we say yes, we agree the angle, the length, the deadline, the sourcing expectations, and whether the piece is exclusive to us before publication.</li>
          <li><strong>4. Draft and edit.</strong> You file. We edit line by line, fact-check the claims, and send queries back. There is usually one to two rounds.</li>
          <li><strong>5. Publish.</strong> Your byline, your author page, distribution across the site, the newsletter, and social. The piece lives permanently in our archive.</li>
          <li><strong>6. Aftercare.</strong> You retain copyright. We hold first-publication rights and the right to keep the piece in our archive. You are free to republish in your own portfolio or anthology with attribution.</li>
        </ol>
      </section>

      {/* Pitch form */}
      <section className="mb-10">
        <h2 className="font-display font-black text-2xl mb-2">Send a pitch</h2>
        <p className="text-sm font-sans-ui text-neutral-500 mb-6">
          Fields marked with <span className="text-accent">*</span> are required.
        </p>
        <PitchForm />
      </section>

      <p className="text-center text-sm font-sans-ui text-neutral-500">
        Looking for paid commissioning instead?{" "}
        <Link href="/commission" className="underline underline-offset-2 hover:text-accent">
          See /commission →
        </Link>
      </p>
    </article>
  );
}
