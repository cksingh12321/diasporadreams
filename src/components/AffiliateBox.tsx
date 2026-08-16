import { getLiveAffiliateBox, trackedAffiliateUrl } from "@/lib/affiliate";

/**
 * A labelled "reader resources" box of affiliate links, with an FTC-style
 * disclosure and SEO-safe rel="sponsored nofollow" links.
 *
 * Renders NOTHING until at least one partner in the box has a live tracking
 * url (see src/lib/affiliate.ts). Safe to place anywhere — invisible until a
 * real link is configured.
 */
export function AffiliateBox({ boxKey, subId }: { boxKey: string | null; subId?: string }) {
  const box = getLiveAffiliateBox(boxKey);
  if (!box) return null;

  return (
    <aside
      aria-label={box.heading}
      className="max-w-prose mx-auto my-10 border border-rule rounded-xl overflow-hidden bg-stone-50"
    >
      <div className="px-5 pt-4 pb-3 border-b border-rule">
        <p className="eyebrow text-amber-700">Reader resources</p>
        <h3 className="font-display font-bold text-xl mt-1 leading-tight">{box.heading}</h3>
        {box.subheading && (
          <p className="text-sm text-neutral-600 mt-1 font-sans-ui">{box.subheading}</p>
        )}
      </div>

      <ul className="divide-y divide-rule">
        {box.partners.map((p) => (
          <li key={p.key} className="flex items-center justify-between gap-4 px-5 py-4">
            <div className="min-w-0">
              <p className="font-display font-semibold">{p.name}</p>
              <p className="text-sm text-neutral-600 leading-snug">{p.blurb}</p>
            </div>
            <a
              href={trackedAffiliateUrl(p.url!, subId)}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="shrink-0 bg-ink text-paper text-sm font-semibold px-4 py-2 rounded-md hover:bg-accent transition-colors whitespace-nowrap"
            >
              {p.cta} →
            </a>
          </li>
        ))}
      </ul>

      <p className="px-5 py-3 text-[11px] font-sans-ui text-neutral-500 border-t border-rule">
        Diaspora Dreams may earn a commission on links in this box — it never affects our
        reporting, and we only list services we&rsquo;d point a friend to.
      </p>
    </aside>
  );
}
