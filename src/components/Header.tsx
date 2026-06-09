import Link from "next/link";
import { DESKS } from "@/lib/desks";
import { SearchBox } from "./SearchBox";
import { SocialLinks } from "./SocialLinks";
import { MobileNavMenu } from "./MobileNavMenu";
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

      {/* Masthead. On mobile the wordmark stays centred and the
          hamburger is absolutely positioned in the top-right corner —
          standard mobile pattern. Hamburger hidden at md+, where the
          desktop nav rail below takes over. */}
      <div className="relative max-w-6xl mx-auto px-4 pt-6 pb-4 sm:pt-8 sm:pb-5 text-center">
        <MobileNavMenu />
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

      {/* Desktop nav rail. Hidden on mobile (replaced by MobileNavMenu).
          On desktop, the original wrap-and-centre layout with all tabs
          and the inline search. */}
      <nav className="hidden md:block rule-top rule-bottom bg-paper sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-paper/85">
        <div className="max-w-6xl mx-auto px-4 py-2.5 flex flex-wrap items-center gap-x-1 gap-y-2 justify-center font-sans-ui text-sm">
          {DESKS.map((d) => (
            <Link
              key={d.slug}
              href={`/desk/${d.slug}`}
              className="px-3 py-1 rounded-full hover:bg-ink hover:text-paper font-medium"
            >
              {d.name}
            </Link>
          ))}
          <Link
            href="/hall-of-fame"
            className="px-3 py-1 rounded-full font-semibold text-accent hover:bg-accent hover:text-paper"
          >
            Hall of Fame
          </Link>
          <Link
            href="/services"
            className="px-3 py-1 rounded-full font-semibold bg-ink text-paper hover:bg-accent"
          >
            Diaspora Services
          </Link>
          <SearchBox />
        </div>
      </nav>
    </header>
  );
}
