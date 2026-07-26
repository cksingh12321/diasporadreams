/**
 * SmartImage — renders an article photo inside a fixed-aspect frame.
 *
 * Two modes:
 *   fit="cover"  (default) — the photo fills the frame edge-to-edge, cropped to
 *     the frame's aspect (centred). This is the clean, international-newsroom look
 *     used on cards and grids — no grey matte, no letterbox bars. Our heroes are
 *     standardised to 1600×900 landscape, so the crop only ever trims a sliver.
 *   fit="contain" — the photo shows *whole*, never cropped, with a blurred zoomed
 *     copy of itself filling the leftover space so there are no blank bars. Use
 *     this only where cropping would be harmful (e.g. a tall portrait lead image).
 *
 * Depends only on the original image URL (no external transform service), so a
 * photo can never go missing or get cropped wrong.
 *
 *   <SmartImage src={url} alt={title} className="aspect-[16/10] rounded-md" />
 */
export function SmartImage({
  src,
  alt,
  ar: _ar = "16:10",
  fit = "cover",
  className = "",
  imgClassName = "",
}: {
  src: string;
  alt: string;
  /** retained for call-site compatibility; not currently used */
  ar?: string;
  fit?: "cover" | "contain";
  className?: string;
  imgClassName?: string;
}) {
  if (fit === "contain") {
    return (
      <div className={`relative overflow-hidden bg-stone-100 ${className}`}>
        {/* Blurred, zoomed fill so the frame never shows blank bars. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover scale-110 blur-2xl opacity-50"
        />
        {/* The whole photo, never cropped. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          className={`relative h-full w-full object-contain ${imgClassName}`}
        />
      </div>
    );
  }

  // Default: edge-to-edge cover crop, centred. No matte, no bars.
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
