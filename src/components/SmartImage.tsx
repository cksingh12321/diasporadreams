import Image from "next/image";

/**
 * SmartImage — renders an article photo inside a fixed-aspect frame, via
 * next/image so every photo is served as AVIF/WebP, with a responsive srcset
 * and retina-crisp sizing (the raw-<img> version had none of that).
 *
 *   fit="cover"  (default) — the photo fills the frame, cropped to the frame's
 *     aspect (centred). Clean international-newsroom look — no matte, no bars.
 *   fit="contain" — the photo shows *whole*, never cropped, over a blurred zoomed
 *     copy of itself. Use where cropping would be harmful (e.g. a tall portrait).
 *
 * The frame's size comes from the aspect utility in `className` (e.g.
 * `aspect-[4/3]`); Image uses `fill`, so the frame must be sized — every call
 * site passes an aspect class. `sizes` tunes which srcset width the browser picks.
 */
export function SmartImage({
  src,
  alt,
  ar: _ar = "16:10",
  fit = "cover",
  className = "",
  imgClassName = "",
  sizes = "(max-width: 768px) 100vw, 720px",
  priority = false,
}: {
  src: string;
  alt: string;
  /** retained for call-site compatibility; not currently used */
  ar?: string;
  fit?: "cover" | "contain";
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
}) {
  if (fit === "contain") {
    return (
      <div className={`relative overflow-hidden bg-stone-100 ${className}`}>
        {/* Blurred, zoomed fill so the frame never shows blank bars (decorative). */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover scale-110 blur-2xl opacity-50"
        />
        {/* The whole photo, never cropped. */}
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-contain ${imgClassName}`}
        />
      </div>
    );
  }

  // Default: edge-to-edge cover crop, centred. No matte, no bars.
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover ${imgClassName}`}
      />
    </div>
  );
}
