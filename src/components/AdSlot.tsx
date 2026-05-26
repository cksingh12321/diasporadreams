/**
 * AdSlot — reserves space for advertising following IAB-standard sizes.
 *
 * Sizes (IAB):
 *   leaderboard    728×90    (above-the-fold horizontal)
 *   billboard      970×250   (premium horizontal)
 *   mpu            300×250   (medium rectangle, mid-article)
 *   halfpage       300×600   (sidebar)
 *   mobile-banner  320×50    (small phones)
 *   native         responsive — looks like a card
 *
 * Render real ad markup as children (e.g. an AdSense `<ins>` block, a GAM
 * snippet, or an `<iframe>`). When no children are passed it falls back to
 * a tasteful "Advertisement" placeholder so layout doesn't shift.
 *
 * Set NEXT_PUBLIC_ADS_ENABLED=false to hide every slot site-wide.
 */
import { ReactNode } from "react";

export type AdSize =
  | "leaderboard"
  | "billboard"
  | "mpu"
  | "halfpage"
  | "mobile-banner"
  | "native";

const DIMS: Record<
  AdSize,
  { w: number | "auto"; h: number; label: string; maxW?: number }
> = {
  leaderboard:     { w: 728, h: 90,  label: "728 × 90" },
  billboard:       { w: 970, h: 250, label: "970 × 250" },
  mpu:             { w: 300, h: 250, label: "300 × 250" },
  halfpage:        { w: 300, h: 600, label: "300 × 600" },
  "mobile-banner": { w: 320, h: 50,  label: "320 × 50" },
  native:          { w: "auto", h: 250, label: "Sponsored", maxW: 380 },
};

export function AdSlot({
  size,
  className = "",
  children,
  sponsored = false,
}: {
  size: AdSize;
  className?: string;
  children?: ReactNode;
  /** Use "Sponsored" label instead of "Advertisement" (for native/in-feed) */
  sponsored?: boolean;
}) {
  if (process.env.NEXT_PUBLIC_ADS_ENABLED === "false") return null;

  const { w, h, label } = DIMS[size];
  const headerLabel = sponsored || size === "native" ? "Sponsored" : "Advertisement";

  const style: React.CSSProperties =
    w === "auto"
      ? { minHeight: h }
      : { width: "100%", maxWidth: w, minHeight: h, aspectRatio: `${w} / ${h}` };

  return (
    <aside
      className={`ad-slot mx-auto my-6 ${className}`}
      aria-label={`${headerLabel} placeholder`}
      data-ad-size={size}
    >
      <p
        className="text-center text-[10px] font-sans-ui font-semibold uppercase tracking-[0.2em] text-neutral-400 mb-1"
        aria-hidden
      >
        {headerLabel}
      </p>
      <div
        style={style}
        className="mx-auto bg-[#faf6ec] border border-dashed border-rule flex items-center justify-center overflow-hidden"
      >
        {children ?? (
          <div className="text-center select-none">
            <p className="font-sans-ui text-xs text-neutral-400 tracking-wide">{label}</p>
            <p className="font-sans-ui text-[10px] text-neutral-300 mt-0.5">
              {sponsored || size === "native" ? "Native unit" : "Display unit"}
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}
