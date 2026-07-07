import Link from "next/link";
import { DESKS } from "@/lib/desks";
import { REGIONS } from "@/lib/regions";
import { NewsletterMini } from "./NewsletterSignup";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  return (
    <footer className="rule-top mt-16 pt-8 pb-12 bg-paper">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-4 gap-8 text-sm font-sans-ui">
        <div>
          <p className="font-display font-black mb-1 flex items-baseline gap-2 leading-none">
            <span className="text-2xl">Diaspora</span>
            <span className="text-accent text-sm" aria-hidden>✦</span>
            <span className="text-2xl italic">Dreams</span>
          </p>
          <p className="eyebrow text-neutral-500 mb-3">Building Bridges Across Nations</p>
          <p className="text-neutral-600 leading-relaxed">
            An editorial publication for the Indian diaspora. Long-form reporting, interviews,
            and dispatches from desks around the world.
          </p>
        </div>
        <div>
          <p className="eyebrow mb-2">Desks</p>
          <ul className="grid grid-cols-2 gap-y-1">
            {DESKS.map((d) => (
              <li key={d.slug}>
                <Link href={`/desk/${d.slug}`} className="hover:text-accent">{d.name}</Link>
              </li>
            ))}
          </ul>
          <p className="eyebrow mb-2 mt-5">
            <Link href="/region" className="hover:text-accent">By region</Link>
          </p>
          <ul className="space-y-1">
            {REGIONS.map((r) => (
              <li key={r.slug}>
                <Link href={`/region/${r.slug}`} className="hover:text-accent">{r.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-2">More</p>
          <ul className="space-y-1">
            <li><Link href="/about" className="hover:text-accent">About</Link></li>
            <li><Link href="/contact" className="hover:text-accent">Contact</Link></li>
            <li><Link href="/hall-of-fame" className="hover:text-accent">Hall of Fame</Link></li>
            <li><Link href="/in-conversation" className="hover:text-accent">In Conversation</Link></li>
            <li><Link href="/girmitiya" className="hover:text-accent">The Girmitiya</Link></li>
            <li><Link href="/series" className="hover:text-accent">Series</Link></li>
            <li><Link href="/services" className="hover:text-accent">Diaspora Services</Link></li>
            <li><Link href="/write-for-us" className="hover:text-accent">Write for us</Link></li>
            <li><Link href="/commission" className="hover:text-accent">Work with us</Link></li>
            <li><Link href="/advertise" className="hover:text-accent">Advertise</Link></li>
            <li><Link href="/sponsored" className="hover:text-accent">Sponsored content</Link></li>
            <li><Link href="/search" className="hover:text-accent">Search</Link></li>
            <li><Link href="/sitemap.xml" className="hover:text-accent">Sitemap</Link></li>
          </ul>
          <div className="mt-4">
            <SocialLinks />
          </div>
        </div>
        <div>
          <NewsletterMini source="footer" />
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 mt-10 pt-4 rule-top text-xs text-neutral-500 font-sans-ui flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <span>© {new Date().getFullYear()} Diaspora Dreams. All rights reserved.</span>
        <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <Link href="/privacy" className="hover:text-accent">Privacy</Link>
          <span aria-hidden>·</span>
          <Link href="/terms" className="hover:text-accent">Terms</Link>
        </span>
        <span className="hidden md:inline">Built in India, for the diaspora worldwide.</span>
      </div>
    </footer>
  );
}
