/**
 * Native ad card — sits inside a feed of ArticleCards and matches their
 * proportions. Clearly labelled "Sponsored" per IAB native disclosure
 * standards. Accepts `children` for a real native ad markup; otherwise
 * renders an editorial placeholder.
 */
import { ReactNode } from "react";
import { PhotoFrame } from "./PhotoFrame";

export function NativeAdCard({ children }: { children?: ReactNode }) {
  if (process.env.NEXT_PUBLIC_ADS_ENABLED === "false") return null;

  return (
    <article className="relative" aria-label="Sponsored content placeholder">
      <span className="absolute top-2 left-2 z-10 inline-flex items-center gap-1 rounded-full bg-ink/85 text-paper px-2 py-0.5 text-[10px] font-sans-ui font-semibold uppercase tracking-[0.15em]">
        Sponsored
      </span>

      {children ? (
        <div className="border border-rule rounded-md overflow-hidden">{children}</div>
      ) : (
        <div className="border border-dashed border-rule rounded-md overflow-hidden bg-[#faf6ec]">
          <PhotoFrame aspect="16/10" label="Sponsor visual" />
          <div className="p-4">
            <p className="text-[10px] font-sans-ui font-semibold uppercase tracking-[0.15em] text-neutral-400 mb-1">
              From our partners
            </p>
            <p className="font-display font-bold text-lg leading-snug text-neutral-400">
              Native ad placement — same proportions as an article card.
            </p>
            <p className="text-xs font-sans-ui text-neutral-400 mt-2">
              Replace with a real native unit from your ad partner.
            </p>
          </div>
        </div>
      )}
    </article>
  );
}
