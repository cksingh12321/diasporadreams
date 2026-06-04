/**
 * PullQuote — a magazine-style extracted line, used as an interstitial
 * break in the homepage Latest grid.
 *
 * Visual treatment: oversized display-font opening quote mark, italic
 * serif body, source attribution with link. The intentional break in
 * the news-card flow signals editorial curation.
 */
import Link from "next/link";
import { CURRENT_PULL_QUOTE } from "@/lib/pull-quote";

export function PullQuote() {
  const pq = CURRENT_PULL_QUOTE;

  return (
    <figure className="max-w-3xl mx-auto text-center py-6 px-4">
      <span
        aria-hidden
        className="font-display font-black text-7xl md:text-8xl text-accent leading-none block mb-2 select-none"
      >
        &ldquo;
      </span>
      <blockquote className="font-display font-bold text-2xl md:text-3xl leading-[1.25] text-ink italic">
        {pq.quote}
      </blockquote>
      <figcaption className="mt-5 text-xs font-sans-ui uppercase tracking-[0.15em] text-neutral-500">
        <Link href={pq.href} className="hover:text-accent transition-colors">
          {pq.source} →
        </Link>
      </figcaption>
    </figure>
  );
}
