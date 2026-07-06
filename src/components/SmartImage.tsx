/**
 * SmartImage — shows a photo *whole* (never cropped) inside a fixed-aspect frame.
 *
 * The subject renders with object-contain, so nothing is ever cut off — portrait
 * or landscape, face high or low. A blurred, zoomed copy of the same image fills
 * the frame behind it, so there are no blank bars either. It depends only on the
 * original image URL (no external transform service), so it is 100% reliable —
 * a photo can never go missing or get cropped wrong.
 *
 * (An earlier version routed through Cloudinary smart-crop, but its free image-
 * fetch was intermittently throttled by the upstream image hosts, causing random
 * missing photos. Reliability wins.)
 *
 *   <SmartImage src={url} alt={title} className="aspect-[16/10] rounded-md" />
 */
export function SmartImage({
  src,
  alt,
  ar: _ar = "16:10",
  className = "",
  imgClassName = "",
}: {
  src: string;
  alt: string;
  /** retained for call-site compatibility; not currently used */
  ar?: string;
  className?: string;
  imgClassName?: string;
}) {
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
