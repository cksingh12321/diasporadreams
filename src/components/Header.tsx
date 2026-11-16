import Link from "next/link";
import { DESKS } from "@/lib/desks";
import { SearchBox } from "./SearchBox";
import { SocialLinks } from "./SocialLinks";
import { MobileNavMenu } from "./MobileNavMenu";

export function Header() {
  return (
    <header className="bg-paper">
      <div className="border-b border-rule">
        <div className="max-w-6xl mx-auto px-4 py-1 flex items-center justify-between gap-3 text-xs font-sans-ui text-neutral-600">
          <span>{new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</span>
          <div className="flex items-center gap-3">
            <span className="hidden sm:flex items-center gap-3">
              <Link href="/write-for-us" className="font-medium hover:text-accent">Write for us</Link>
              <span aria-hidden className="text-neutral-300">·</span>
              <Link href="/contact" className="font-medium hover:text-accent">Contact</Link>
              <span aria-hidden className="w-px h-3 bg-rule" />
            </span>
            <SocialLinks size="sm" />
          </div>
        </div>
      </div>

      {/* Masthead. On mobile the wordmark stays centred and the
          hamburger is absolutely positioned in the top-right corner —
          standard mobile pattern. Hamburger hidden at md+, where the
          desktop nav rail below takes over. */}
      <div className="relative max-w-6xl mx-auto px-4 pt-6 pb-4 sm:pt-8 sm:pb-5 text-center">
        <MobileNavMenu />
        {/* Masthead lockup: the DD seal sits to the LEFT of the wordmark
            (Economist-style), and the whole row stays centred as a single
            unit thanks to the inline-flex Link inside the text-center parent. */}
        <Link href="/" className="inline-flex items-center justify-center gap-2 sm:gap-3 group" aria-label="Diaspora Dreams — home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/logo-seal.png"
            alt=""
            aria-hidden="true"
            width={1254}
            height={1254}
            className="block shrink-0 w-auto h-9 sm:h-14 md:h-[68px] rounded-lg"
          />
          {/* Wordmark and tagline are separate crops of the original logo, so the
              tagline can be sized down independently of the name. Same artwork —
              just split so the strapline isn't locked to the wordmark's scale. */}
          <span className="flex flex-col items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/logo-name.png"
              alt="Diaspora Dreams"
              width={1254}
              height={116}
              className="w-auto h-6 sm:h-11 md:h-14"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/logo-tagline.png"
              alt="Building Bridges Across Nations"
              width={1254}
              height={60}
              className="w-auto mt-1.5 h-3 sm:h-3.5 md:h-[18px]"
            />
          </span>
        </Link>
      </div>

      {/* Desktop nav rail. Hidden on mobile (replaced by MobileNavMenu).
          On desktop, the original wrap-and-centre layout with all tabs
          and the inline search. */}
      <nav className="hidden md:block rule-top rule-bottom bg-paper sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-paper/85">
        <div className="max-w-6xl mx-auto px-4 py-2.5 flex flex-wrap items-center gap-x-1 gap-y-2 justify-center font-sans-ui text-sm">
          {DESKS.filter((d) => d.slug !== "book-reviews").map((d) => (
            <Link
              key={d.slug}
              href={`/desk/${d.slug}`}
              className="px-3 py-1 rounded-full hover:bg-ink hover:text-paper font-medium"
            >
              {d.name}
            </Link>
          ))}
          <Link
            href="/festivals"
            className="px-3 py-1 rounded-full font-semibold text-white shadow-sm hover:brightness-110 hover:shadow-md transition"
            style={{ background: "linear-gradient(135deg,#f4a91f 0%,#e0561d 48%,#c62f20 82%,#8e2f8f 100%)" }}
          >
            <span aria-hidden className="mr-1">✦</span>Festivals
          </Link>
          <Link
            href="/girmitiya"
            className="px-3 py-1 rounded-full font-semibold text-accent hover:bg-accent hover:text-paper"
          >
            Girmitiya
          </Link>
          <Link
            href="/series"
            className="px-3 py-1 rounded-full font-semibold text-accent hover:bg-accent hover:text-paper"
          >
            Series
          </Link>
          <Link
            href="/books"
            className="px-3 py-1 rounded-full font-semibold text-accent hover:bg-accent hover:text-paper"
          >
            Book Reviews
          </Link>
          <Link
            href="/diaspora-voices"
            className="px-3 py-1 rounded-full font-semibold text-accent hover:bg-accent hover:text-paper"
          >
            Diaspora Voices
          </Link>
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
