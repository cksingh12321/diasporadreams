/**
 * Brand-coloured social media buttons.
 * Each platform renders as a filled circle in its official brand colour with
 * a white icon inside. Hidden when its URL is empty in SOCIAL config.
 */
import { SOCIAL } from "@/lib/site";

type IconKey = keyof typeof SOCIAL;

/** Platform metadata: label, brand-color background class, and icon SVG. */
const PLATFORMS: Record<IconKey, {
  label: string;
  /** Tailwind background-color or inline gradient style (used for circle). */
  bgClass?: string;
  bgStyle?: React.CSSProperties;
  svg: React.ReactNode;
}> = {
  x: {
    label: "X (Twitter)",
    bgClass: "bg-black",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="w-1/2 h-1/2 text-white">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.65l-5.214-6.815L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  instagram: {
    label: "Instagram",
    bgStyle: {
      background:
        "radial-gradient(circle at 30% 110%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)",
    },
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="w-1/2 h-1/2 text-white">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  facebook: {
    label: "Facebook",
    bgClass: "bg-[#1877F2]",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="w-3/5 h-3/5 text-white">
        <path d="M13.5 21v-7.5h2.5l.375-3H13.5V8.625c0-.87.241-1.464 1.487-1.464H16.5V4.486a21.39 21.39 0 0 0-2.293-.111c-2.27 0-3.832 1.388-3.832 3.937V10.5H8v3h2.375V21z" />
      </svg>
    ),
  },
  linkedin: {
    label: "LinkedIn",
    bgClass: "bg-[#0A66C2]",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="w-1/2 h-1/2 text-white">
        <path d="M4.98 3.5C4.98 4.881 3.87 6 2.5 6S0 4.881 0 3.5 1.119 1 2.5 1 4.98 2.119 4.98 3.5zM.22 8h4.56v15H.22V8zm7.71 0h4.36v2.046h.063C12.964 8.81 14.561 7.5 16.91 7.5c4.665 0 5.52 3.069 5.52 7.064V23h-4.56v-7.04c0-1.679-.03-3.84-2.34-3.84-2.343 0-2.7 1.83-2.7 3.717V23H7.93V8z" />
      </svg>
    ),
  },
  youtube: {
    label: "YouTube",
    bgClass: "bg-[#FF0000]",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="w-3/5 h-3/5 text-white">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.016 3.016 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.121 2.136c1.872.505 9.377.505 9.377.505s7.505 0 9.376-.505a3.016 3.016 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.546 15.568V8.432L15.818 12z" />
      </svg>
    ),
  },
};

const ORDER: IconKey[] = ["x", "instagram", "facebook", "linkedin", "youtube"];

const SIZE_CLASS = {
  sm: "w-7 h-7",
  md: "w-10 h-10",
  lg: "w-12 h-12",
} as const;

export function SocialLinks({
  size = "md",
  className = "",
}: {
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const active = ORDER.filter((k) => SOCIAL[k] && SOCIAL[k].length > 0);
  if (active.length === 0) return null;

  const sizeClass = SIZE_CLASS[size];

  return (
    <div className={`flex items-center gap-2 sm:gap-3 ${className}`} role="group" aria-label="Follow Diaspora Dreams">
      {active.map((k) => {
        const meta = PLATFORMS[k];
        return (
          <a
            key={k}
            href={SOCIAL[k]}
            target="_blank"
            rel="noopener noreferrer me"
            aria-label={meta.label}
            className={`${sizeClass} ${meta.bgClass || ""} rounded-full flex items-center justify-center shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:scale-105 transition-all duration-200`}
            style={meta.bgStyle}
          >
            {meta.svg}
          </a>
        );
      })}
    </div>
  );
}

/**
 * Bigger "Follow us" rail with editorial framing. Renders nothing if no
 * social URL is configured.
 */
export function FollowRail() {
  const active = ORDER.filter((k) => SOCIAL[k] && SOCIAL[k].length > 0);
  if (active.length === 0) return null;

  return (
    <section className="rule-top rule-bottom py-8 text-center">
      <p className="eyebrow text-neutral-500">Follow us</p>
      <SocialLinks size="lg" className="justify-center mt-4" />
    </section>
  );
}
