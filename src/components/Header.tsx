import Link from "next/link";
import { DESKS } from "@/lib/desks";
import { SearchBox } from "./SearchBox";
import { SocialLinks } from "./SocialLinks";
import { SITE_TAGLINE } from "@/lib/site";

export function Header() {
  return (
    <header className="bg-paper">
      <div className="border-b border-rule">
        <div className="max-w-6xl mx-auto px-4 py-1 flex items-center justify-between gap-3 text-xs font-sans-ui text-neutral-600">
          <span>{new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</span>
          <SocialLinks size="sm" />
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 pt-6 pb-4 sm:pt-8 sm:pb-5 text-center">
        <Link href="/" className="inline-block group" aria-label="Diaspora Dreams — home">
          {/* Wordmark — sized for the viewport (375 → 640 → 768+) */}
          <h1 className="font-display font-black flex items-baseline justify-center gap-2 sm:gap-4 md:gap-8 leading-none">
            <span className="text-[2rem] sm:text-5xl md:text-7xl tracking-tight">Diaspora</span>
            <span
              aria-hidden
              className="text-accent text-base sm:text-2xl md:text-3xl translate-y-[-0.15em] inline-block group-hover:rotate-180 group-hover:scale-110 transition-transform duration-700"
            >
              ✦
            </span>
            <span className="text-[2rem] sm:text-5xl md:text-7xl tracking-tight italic">Dreams</span>
          </h1>
          {/* Rule + tagline */}
          <div className="mt-3 sm:mt-4 flex items-center justify-center gap-2 sm:gap-3">
            <span className="flex-1 max-w-[60px] sm:max-w-[90px] border-t border-rule" aria-hidden />
            <p className="eyebrow text-neutral-700 whitespace-nowrap text-[10px] sm:text-xs">{SITE_TAGLINE}</p>
            <span className="flex-1 max-w-[60px] sm:max-w-[90px] border-t border-rule" aria-hidden />
          </div>
        </Link>
      </div>
      <nav className="rule-top rule-bottom bg-paper sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-paper/85">
        <div className="max-w-6xl mx-auto">
          {/* Tabs row.
              Mobile (default): single horizontal-scroll line — same idiom as
                the Trending Strip and Founders' Roll, so users already know
                to swipe. whitespace-nowrap keeps every pill on its own line.
              Desktop (md+): wrap-and-centre, the original layout. */}
          <div
            className="
              px-4 py-2.5 flex items-center gap-x-2 font-sans-ui text-sm
              overflow-x-auto whitespace-nowrap
              md:flex-wrap md:justify-center md:gap-x-1 md:gap-y-2 md:overflow-visible md:whitespace-normal
              [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
            "
          >
            {DESKS.map((d) => (
              <Link
                key={d.slug}
                href={`/desk/${d.slug}`}
                className="px-3 py-1 rounded-full hover:bg-ink hover:text-paper font-medium shrink-0"
              >
                {d.name}
              </Link>
            ))}
            <Link
              href="/hall-of-fame"
              className="px-3 py-1 rounded-full font-semibold text-accent hover:bg-accent hover:text-paper shrink-0"
            >
              Hall of Fame
            </Link>
            <Link
              href="/services"
              className="px-3 py-1 rounded-full font-semibold bg-ink text-paper hover:bg-accent shrink-0"
            >
              Diaspora Services
            </Link>
            {/* Search inline on desktop only — mobile gets its own row below */}
            <div className="hidden md:block">
              <SearchBox />
            </div>
          </div>
          {/* Mobile-only search row */}
          <div className="md:hidden border-t border-rule px-4 py-2 flex justify-center">
            <SearchBox />
          </div>
        </div>
      </nav>
    </header>
  );
}
