import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";
import { ContactForm } from "@/components/ContactForm";
import { SITE_NAME, CONTACT_EMAIL } from "@/lib/site";

// Cached render (ISR): generated once, served as static HTML, refreshed at most
// weekly. Was force-dynamic (a server function ran on every hit, burning Vercel
// Fluid Active CPU). Detail/info pages change rarely; admin edits revalidate on
// save, and new article slugs render on-demand on first visit.
export const revalidate = 604800;

export const metadata: Metadata = {
  title: `Contact — ${SITE_NAME}`,
  description:
    "Contact the Diaspora Dreams newsroom — for editorial enquiries, news tips, advertising and sponsorship partnerships, and general feedback.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", url: "/" },
          { name: "Contact", url: "/contact" },
        ])}
      />

      <header className="text-center mb-10">
        <p className="eyebrow">Contact</p>
        <h1 className="font-display font-black text-4xl md:text-5xl mt-2 leading-tight">
          Get in touch
        </h1>
        <p className="mt-4 text-lg text-neutral-700 max-w-xl mx-auto leading-relaxed">
          Story tip? Correction? Advertising enquiry? Letter to the editor?
          The newsroom reads every message. Pick a category below and tell us what's on your mind.
        </p>
        <p className="mt-4 font-sans-ui text-sm text-neutral-600">
          Prefer email? Write to us directly at{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-semibold text-accent underline underline-offset-2 hover:text-ink"
          >
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </header>

      <ContactForm />

      <section className="mt-14 rule-top pt-8 font-sans-ui text-sm text-neutral-700">
        <p className="eyebrow text-neutral-500 mb-3">Other ways to reach us</p>
        <ul className="space-y-2">
          <li>
            <strong>Email the newsroom</strong> —{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="underline hover:text-accent"
            >
              {CONTACT_EMAIL}
            </a>
            . We read every message.
          </li>
          <li>
            <strong>Read more about us</strong> — Our{" "}
            <Link href="/about" className="underline hover:text-accent">About page</Link> covers
            our editorial standards, what we cover, and how we keep editorial independence.
          </li>
          <li>
            <strong>Browse our sponsored archive</strong> — All paid content lives in one place
            at our{" "}
            <Link href="/sponsored" className="underline hover:text-accent">Sponsored content archive</Link>.
          </li>
          <li>
            <strong>Subscribe to The Monthly</strong> — Our free monthly digest. Sign up via the
            banner on our <Link href="/" className="underline hover:text-accent">homepage</Link>{" "}
            or in the footer.
          </li>
          <li>
            <strong>Follow us</strong> — Social icons live in the header and footer.
          </li>
        </ul>
      </section>
    </div>
  );
}
