"use client";

/**
 * Mobile navigation drawer.
 *
 * Renders a hamburger button (top-right of the masthead area on mobile)
 * that opens a full-screen overlay containing search + all desks +
 * the Hall of Fame and Diaspora Services tabs, plus the secondary
 * 'More' destinations (About, Contact, Series, etc.) for completeness.
 *
 * Standard mobile pattern: tap to open, tap × to close, ESC to close,
 * tap outside the panel to close, body scroll locked while open.
 *
 * Desktop (md+) hides the whole thing — the wrap-and-centre nav rail
 * in Header.tsx remains the desktop navigation.
 */
import { useEffect, useState } from "react";
import Link from "next/link";
import { DESKS } from "@/lib/desks";
import { SearchBox } from "./SearchBox";
import { SocialLinks } from "./SocialLinks";

const MORE_LINKS = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/series", label: "Editorial Series" },
  { href: "/in-conversation", label: "In Conversation" },
  { href: "/commission", label: "Work with us" },
  { href: "/write-for-us", label: "Write for us" },
  { href: "/sponsored", label: "Sponsored content" },
];

export function MobileNavMenu() {
  const [open, setOpen] = useState(false);

  // Body scroll lock + ESC-to-close while open.
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      {/* Trigger — top-right of the masthead area on mobile only. */}
      <button
        type="button"
        aria-label="Open navigation menu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="md:hidden absolute right-3 top-3 z-20 inline-flex items-center justify-center w-10 h-10 rounded-full border border-rule bg-paper hover:bg-ink hover:text-paper transition-colors"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-5 h-5"
          aria-hidden
        >
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      {/* Overlay + panel */}
      {open && (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation"
        >
          {/* Backdrop — tap to close */}
          <div
            className="absolute inset-0 bg-ink/55 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-hidden
          />
          {/* Panel */}
          <div className="absolute inset-y-0 right-0 w-[88%] max-w-sm bg-paper shadow-2xl flex flex-col overflow-y-auto">
            {/* Header — close button + small wordmark */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-rule">
              <p className="font-display font-black text-lg flex items-baseline gap-1.5 leading-none">
                <span>Diaspora</span>
                <span aria-hidden className="text-accent text-xs">✦</span>
                <span className="italic">Dreams</span>
              </p>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-rule hover:bg-ink hover:text-paper transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5"
                  aria-hidden
                >
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="18" y1="6" x2="6" y2="18" />
                </svg>
              </button>
            </div>

            {/* Search inside the menu, top of the drawer */}
            <div className="px-5 py-4 border-b border-rule">
              <SearchBox />
            </div>

            {/* Primary nav — desks */}
            <nav className="px-5 py-4">
              <p className="eyebrow mb-3">Desks</p>
              <ul className="space-y-1">
                {DESKS.filter((d) => d.slug !== "book-reviews").map((d) => (
                  <li key={d.slug}>
                    <Link
                      href={`/desk/${d.slug}`}
                      onClick={() => setOpen(false)}
                      className="block py-2.5 font-display text-lg font-bold hover:text-accent transition-colors"
                    >
                      {d.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Featured destinations — Girmitiya + Hall of Fame + Diaspora Services */}
            <div className="px-5 py-4 border-t border-rule space-y-2">
              <Link
                href="/festivals"
                onClick={() => setOpen(false)}
                className="block w-full text-center px-4 py-3 rounded-full font-semibold text-white shadow-sm transition-colors"
                style={{ background: "linear-gradient(135deg,#f4a91f 0%,#e0561d 48%,#c62f20 82%,#8e2f8f 100%)" }}
              >
                <span aria-hidden className="mr-1">✦</span>Festivals
              </Link>
              <Link
                href="/girmitiya"
                onClick={() => setOpen(false)}
                className="block w-full text-center px-4 py-3 rounded-full border-2 border-accent font-semibold text-accent hover:bg-accent hover:text-paper transition-colors"
              >
                Girmitiya
              </Link>
              <Link
                href="/series"
                onClick={() => setOpen(false)}
                className="block w-full text-center px-4 py-3 rounded-full border-2 border-accent font-semibold text-accent hover:bg-accent hover:text-paper transition-colors"
              >
                Series
              </Link>
              <Link
                href="/books"
                onClick={() => setOpen(false)}
                className="block w-full text-center px-4 py-3 rounded-full border-2 border-accent font-semibold text-accent hover:bg-accent hover:text-paper transition-colors"
              >
                Book Reviews
              </Link>
              <Link
                href="/diaspora-voices"
                onClick={() => setOpen(false)}
                className="block w-full text-center px-4 py-3 rounded-full border-2 border-accent font-semibold text-accent hover:bg-accent hover:text-paper transition-colors"
              >
                Diaspora Voices
              </Link>
              <Link
                href="/hall-of-fame"
                onClick={() => setOpen(false)}
                className="block w-full text-center px-4 py-3 rounded-full border-2 border-accent font-semibold text-accent hover:bg-accent hover:text-paper transition-colors"
              >
                Hall of Fame
              </Link>
              <Link
                href="/services"
                onClick={() => setOpen(false)}
                className="block w-full text-center px-4 py-3 rounded-full bg-ink text-paper font-semibold hover:bg-accent transition-colors"
              >
                Diaspora Services
              </Link>
            </div>

            {/* More — secondary destinations */}
            <div className="px-5 py-4 border-t border-rule">
              <p className="eyebrow mb-3">More</p>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
                {MORE_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="block py-1.5 font-sans-ui text-sm text-neutral-700 hover:text-accent transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social — anchor at bottom */}
            <div className="px-5 py-5 border-t border-rule mt-auto flex justify-center">
              <SocialLinks />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
