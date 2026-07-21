import type { Metadata } from "next";
import Link from "next/link";
import { getLatestArticles } from "@/lib/db";
import { DESK_NAMES, type DeskSlug } from "@/lib/desks";
import { NewsletterMini } from "@/components/NewsletterSignup";
import { SocialLinks } from "@/components/SocialLinks";

// Cached render (ISR): generated once, served as static HTML, refreshed at most
// hourly. Was force-dynamic (a server function ran on every hit, burning Vercel
// Fluid Active CPU). Detail/info pages change rarely; admin edits revalidate on
// save, and new article slugs render on-demand on first visit.
export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Diaspora Dreams — Links",
  description:
    "The Indian diaspora publication. Latest stories, the newsletter, and where to find us — all in one place.",
  alternates: { canonical: "/links" },
};

/** A full-width primary button (link-in-bio style). */
function BioButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="block rounded-xl border border-ink bg-paper px-5 py-3.5 text-center font-sans-ui font-semibold text-ink hover:bg-ink hover:text-paper transition-colors"
    >
      {children}
    </Link>
  );
}

export default async function LinksPage() {
  const latest = await getLatestArticles(6);

  return (
    <main className="min-h-screen bg-paper">
      <div className="mx-auto w-full max-w-md px-5 py-10">
        {/* Masthead */}
        <Link href="/" className="block" aria-label="Diaspora Dreams — home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-masthead.png" alt="Diaspora Dreams" className="mx-auto w-[280px] h-auto" />
        </Link>
        <p className="mt-3 text-center font-sans-ui text-[13px] leading-relaxed text-neutral-500">
          An editorial publication for the Indian diaspora
          <span className="mx-1.5 text-accent" aria-hidden>·</span>
          @diaspora_dreams_
        </p>

        {/* Primary buttons */}
        <div className="mt-7 space-y-3">
          <BioButton href="/">Read the latest on diasporadreams.com</BioButton>
          <BioButton href="/girmitiya">The Girmitiya Project</BioButton>
          <BioButton href="/commission">Commission a story · Work with us</BioButton>
        </div>

        {/* Newsletter — NewsletterMini renders its own "The Monthly" heading + blurb */}
        <div className="mt-7 rounded-xl border border-rule bg-stone-50 px-5 py-5">
          <NewsletterMini source="links" />
        </div>

        {/* Latest stories */}
        <div className="mt-8">
          <p className="font-sans-ui text-[10px] uppercase tracking-[0.2em] font-bold text-neutral-500 mb-3">
            Latest stories
          </p>
          <ul className="space-y-2.5">
            {latest.map((a) => {
              const desk = DESK_NAMES[a.desk as DeskSlug] || a.desk;
              return (
                <li key={a.id}>
                  <Link
                    href={`/article/${a.slug}`}
                    className="group flex items-center gap-3 rounded-xl border border-rule bg-paper p-2.5 hover:border-ink transition-colors"
                  >
                    {a.hero_image_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={a.hero_image_url}
                        alt=""
                        className="h-16 w-16 shrink-0 rounded-lg object-cover bg-stone-100"
                      />
                    ) : (
                      <span className="h-16 w-16 shrink-0 rounded-lg bg-stone-200" aria-hidden />
                    )}
                    <span className="min-w-0 flex-1">
                      <span className="block font-sans-ui text-[10px] uppercase tracking-wider font-semibold text-accent">
                        {desk}
                      </span>
                      <span className="mt-0.5 block font-display font-bold text-[15px] leading-tight text-ink line-clamp-2 group-hover:text-accent transition-colors">
                        {a.title}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            href="/"
            className="mt-4 block text-center font-sans-ui text-sm font-semibold text-accent hover:text-ink"
          >
            All stories →
          </Link>
        </div>

        {/* Socials + footer */}
        <div className="mt-9 flex justify-center">
          <SocialLinks />
        </div>
        <p className="mt-6 text-center font-sans-ui text-[11px] text-neutral-400">
          © {new Date().getFullYear()} Diaspora Dreams · diasporadreams.com
        </p>
      </div>
    </main>
  );
}
