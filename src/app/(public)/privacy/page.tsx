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
  title: `Privacy Policy — ${SITE_NAME}`,
  description:
    "How Diaspora Dreams collects, uses, and protects personal data — written in plain English, accurate to UK GDPR, EU GDPR, India DPDPA 2023, and the California Consumer Privacy Act. Includes our advertising and affiliate-link disclosure.",
  alternates: { canonical: "/privacy" },
};

// Effective date — update whenever the policy materially changes.
const EFFECTIVE_DATE = "27 June 2026";
const PRIVACY_EMAIL = "editor@diasporadreams.com";

export default function PrivacyPage() {
  return (
    <article className="max-w-prose mx-auto">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", url: "/" },
          { name: "Privacy Policy", url: "/privacy" },
        ])}
      />

      <header className="mb-10 text-center">
        <p className="eyebrow">Legal</p>
        <h1 className="font-display font-black text-4xl md:text-5xl mt-2 leading-tight">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm font-sans-ui text-neutral-500">
          Effective {EFFECTIVE_DATE} · Written in plain English
        </p>
      </header>

      <div className="prose-article font-serif-read">
        <p>
          This Privacy Policy explains what personal data Diaspora Dreams collects, why
          we collect it, how we use it, who we share it with, and the rights you have
          over it. It is written to comply with the UK General Data Protection
          Regulation, the EU GDPR, India&apos;s Digital Personal Data Protection Act 2023,
          the California Consumer Privacy Act, and equivalent rules in Canada and
          Australia.
        </p>
        <p>
          If something here is unclear, write to us at{" "}
          <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>. We answer all
          privacy enquiries.
        </p>

        <h2>1. Who we are</h2>
        <p>
          Diaspora Dreams is an editorial publication for the Indian diaspora,
          available at <Link href="/">diasporadreams.com</Link>. For the purposes of
          data-protection law, Diaspora Dreams is the <em>data controller</em> for the
          personal data described in this policy — meaning we are the ones who decide
          how and why your data is used.
        </p>
        <p>
          Editorial enquiries: see our <Link href="/contact">contact page</Link>.<br />
          Privacy enquiries: <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>.
        </p>

        <h2>2. What data we collect and why</h2>
        <p>The site collects four kinds of personal data, each tied to a specific purpose:</p>
        <ul>
          <li>
            <strong>Newsletter signup</strong> — your email address, when you
            voluntarily subscribe to <em>The Monthly</em>. Used only to send you the
            newsletter and nothing else. Lawful basis: your consent. You can
            unsubscribe at any time via the link in every email.
          </li>
          <li>
            <strong>Contact and form submissions</strong> — name (optional), email,
            subject, and message, when you write to us through the contact form, the
            Ask the Newsroom form, or the Grievances form. Used to respond to your
            enquiry, to inform our journalism, and to identify patterns worth
            reporting. Lawful basis: legitimate interests (journalism) and, where
            relevant, your consent.
          </li>
          <li>
            <strong>Admin authentication</strong> — email address and a hashed
            password for staff who log in to the editorial admin panel. Standard
            session cookies set by our authentication system. Used only to keep
            authorised editors signed in. Lawful basis: contract and legitimate
            interests (running a publication).
          </li>
          <li>
            <strong>Server logs and minimal technical data</strong> — your IP
            address, browser user-agent string, and the URLs you request, recorded
            by our hosting provider (Vercel) and our database (Turso) for the
            ordinary purposes of running a website: security, fraud prevention, debugging,
            and aggregated readership counts. Lawful basis: legitimate interests.
          </li>
        </ul>
        <p>
          We do not collect payment data — the site has no online checkout. We do not
          run behavioural advertising, retargeting, third-party trackers, or social
          media pixels. We do not sell personal data to anyone, ever. We do not use
          Google Analytics or any other behavioural analytics tool.
        </p>

        <h2>3. Advertising, affiliate links and sponsored content</h2>
        <p>
          Diaspora Dreams earns its keep in a few transparent ways, none of which
          involves selling your personal data or running behavioural ad trackers on
          this site:
        </p>
        <ul>
          <li>
            <strong>Sponsored content.</strong> Some articles are paid placements
            commissioned by a brand. These are always clearly labelled as a
            &ldquo;Paid post&rdquo; or &ldquo;Sponsored&rdquo;, name the sponsor, and
            are gathered on our <Link href="/sponsored">sponsored archive</Link>. They
            never masquerade as independent editorial.
          </li>
          <li>
            <strong>Affiliate links.</strong> Some of our guides — particularly the
            money, study-abroad and OCI reference pieces — link to third-party
            services such as banks, remittance and forex providers, lenders, or
            course-finders. If you click one and go on to use the service, Diaspora
            Dreams may earn a commission, <strong>at no extra cost to you</strong>. We
            include only services we judge genuinely useful, list them as starting
            points rather than endorsements, and a commission never determines what we
            recommend or report.
          </li>
          <li>
            <strong>Our own services.</strong> We offer the commissioned and editorial
            services described on our <Link href="/commission">work-with-us</Link>{" "}
            page.
          </li>
        </ul>
        <p>
          When you follow an affiliate or any other outbound link, the destination is a
          separate company with its own privacy policy, and it may set its own cookies
          or record the click. We do not control those sites and are not responsible
          for their practices — and we pass them no personal data ourselves beyond the
          ordinary referral information a browser sends when you follow any link. Our
          editorial-independence rule is simple: <strong>commercial relationships never
          influence our reporting, and we never present advertising as journalism.</strong>
        </p>

        <h2>4. Cookies</h2>
        <p>
          The site uses a small number of <strong>strictly necessary cookies</strong>{" "}
          — for keeping authorised editors signed in, for preserving form state
          while you compose a message, and for the basic functioning of the website.
          These do not require consent under UK PECR or the EU ePrivacy Directive
          because they are essential to the service you have requested.
        </p>
        <p>
          We do not use analytics cookies, advertising cookies, or any third-party
          tracking cookies. We do not embed third-party content (YouTube,
          Facebook, Twitter widgets) that would set their own cookies on your
          device. If this changes in future, this policy will be updated and, where
          required, we will ask for your consent.
        </p>

        <h2>5. How long we keep data</h2>
        <ul>
          <li>
            <strong>Newsletter subscriptions</strong> — kept while you are
            subscribed. Removed within 30 days of unsubscribe.
          </li>
          <li>
            <strong>Form submissions</strong> — kept for as long as the enquiry is
            useful for editorial purposes, and in any case no longer than{" "}
            <strong>three years</strong> from receipt. Submissions that prompt
            published journalism may be retained in anonymised form indefinitely as
            part of our editorial archive.
          </li>
          <li>
            <strong>Admin accounts</strong> — kept for as long as the staff member
            is associated with the publication. Removed within 30 days of departure.
          </li>
          <li>
            <strong>Server logs</strong> — typically retained for 30 to 90 days by
            our hosting and database providers, in line with their standard
            policies.
          </li>
        </ul>

        <h2>6. Who we share data with</h2>
        <p>
          We share personal data only with the providers we need to run the
          publication. Each of them processes data on our instructions, under a
          contract, and for limited and defined purposes.
        </p>
        <ul>
          <li>
            <strong>Vercel Inc.</strong> — our hosting provider. Stores cached site
            content, serves pages, and keeps short-term server logs. Data centres in
            the US and Europe.
          </li>
          <li>
            <strong>Turso (ChiselStrike, Inc.)</strong> — our managed database
            provider. Stores articles, inquiries, newsletter subscribers, and admin
            accounts. Our database is hosted in the <em>ap-south-1</em> AWS region
            (Mumbai, India).
          </li>
          <li>
            <strong>Vercel Blob</strong> — image storage for photos used in
            articles. Stored on Vercel&apos;s infrastructure.
          </li>
          <li>
            <strong>Auth.js</strong> — the authentication library running on our
            servers; no third-party authentication providers are used.
          </li>
        </ul>
        <p>
          We do not share personal data with the Government of India, the Indian
          missions abroad, or any other government body — even when readers submit a
          grievance about a government process. Our <Link href="/services/grievances">
          grievances page</Link> says this plainly: we use grievances editorially
          only, and point you to the official channels you can use yourself.
        </p>
        <p>
          We may disclose personal data if required to do so by a court order, a
          regulator with valid jurisdiction, or to protect the legal rights of the
          publication or others — and only to the minimum extent legally required.
        </p>

        <h2>7. International transfers</h2>
        <p>
          Because we serve a global diaspora, your personal data may be processed in
          jurisdictions outside your country of residence — primarily the European
          Economic Area, the United Kingdom, the United States, and India. Where
          relevant, we rely on the UK&apos;s adequacy decisions, the EU&apos;s Standard
          Contractual Clauses, and our providers&apos; own transfer mechanisms to ensure
          your data continues to be protected to the standard required by law.
        </p>

        <h2>8. Your rights</h2>
        <p>
          Depending on where you live, you have rights over your personal data —
          most of which are similar across the major data-protection regimes:
        </p>
        <ul>
          <li><strong>Access</strong> — ask us what personal data we hold about you.</li>
          <li><strong>Rectification</strong> — ask us to correct inaccurate data.</li>
          <li><strong>Erasure</strong> — ask us to delete your data (subject to limited journalism exceptions described below).</li>
          <li><strong>Restriction</strong> — ask us to stop using your data while a dispute is resolved.</li>
          <li><strong>Portability</strong> — ask us to give you your data in a portable format.</li>
          <li><strong>Objection</strong> — object to processing based on legitimate interests.</li>
          <li><strong>Withdrawal of consent</strong> — for processing based on consent (e.g. the newsletter), at any time.</li>
          <li><strong>Lodging a complaint</strong> — with your national data-protection authority. In the UK, that is the Information Commissioner&apos;s Office (<a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer">ico.org.uk</a>). In India, the Data Protection Board under the DPDPA 2023.</li>
        </ul>
        <p>
          To exercise any of these rights, write to{" "}
          <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>. We will respond
          within 30 days, or sooner where the law requires.
        </p>
        <p>
          <strong>Journalism exception.</strong> Under UK GDPR Schedule 2, Part 5,
          and equivalent provisions in EU law and the India DPDPA, certain
          obligations are relaxed for processing carried out for the purposes of
          journalism. We rely on this exemption only where strictly necessary —
          principally to protect the integrity of editorial reporting, the
          confidentiality of sources, and the historical record of published work.
          We will tell you when we are relying on this exemption in response to a
          specific request.
        </p>

        <h2>9. India DPDPA — grievance contact</h2>
        <p>
          For the purposes of section 8(9) of the Digital Personal Data Protection
          Act, 2023, our grievance contact is{" "}
          <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>. We aim to
          acknowledge grievances within seven days and resolve them within thirty.
        </p>

        <h2>10. California residents</h2>
        <p>
          California residents have rights under the California Consumer Privacy Act
          as amended by the California Privacy Rights Act — including the right to
          know what personal information we have collected about you, the right to
          delete it, the right to correct it, and the right to opt out of any
          &ldquo;sale&rdquo; or &ldquo;sharing&rdquo; of personal information. We do
          not sell or share personal information for cross-context behavioural
          advertising, so there is no opt-out to exercise — but you can still
          exercise the other rights by writing to{" "}
          <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>.
        </p>

        <h2>11. Children</h2>
        <p>
          Diaspora Dreams is not directed at children under 16, and we do not
          knowingly collect personal data from anyone under 16. If you believe a
          minor has provided personal data to us, please write to{" "}
          <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a> and we will
          remove it.
        </p>

        <h2>12. Security</h2>
        <p>
          We take reasonable technical and organisational measures to protect your
          personal data, including encrypted transport (HTTPS), encrypted-at-rest
          storage with our providers, hashed passwords, scoped admin access, and
          security updates to our software dependencies. No system is perfectly
          secure, but we treat any breach involving personal data with the
          seriousness the law and basic decency require, and will notify affected
          users and the relevant regulators as required.
        </p>

        <h2>13. Changes to this policy</h2>
        <p>
          We will update this policy when our practices change. Material changes
          will be announced on this page and, where appropriate, by email to
          newsletter subscribers. The &ldquo;effective&rdquo; date at the top
          reflects the most recent material change.
        </p>

        <h2>14. Contact</h2>
        <p>
          Privacy enquiries: <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a><br />
          Editorial enquiries: <Link href="/contact">contact page</Link><br />
          Commercial enquiries: <Link href="/commission">work with us</Link>
        </p>

        <hr />

        <p className="text-sm text-neutral-500">
          <em>
            This policy was drafted in-house and reflects our actual practices as
            of the effective date. It is reviewed periodically; readers in
            jurisdictions with specific rules may wish to consult those rules
            independently. For binding interpretation, our legal counsel is the
            authoritative source.
          </em>
        </p>
      </div>
    </article>
  );
}
