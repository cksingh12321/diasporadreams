/**
 * Optional Cloudinary subject-aware smart-cropping.
 *
 * When CLOUDINARY_CLOUD_NAME is set, smartCrop() returns a Cloudinary "fetch"
 * URL that crops the (remote) source image to the requested aspect ratio using
 * content-aware gravity (g_auto) — it keeps the face/subject and trims the rest,
 * yielding a clean horizontal crop. It does NOT invent any pixels (no generative
 * AI), so it stays honest for documentary and news photos.
 *
 * If the env var is unset, smartCrop() returns the original URL unchanged and
 * <SmartImage> falls back to its blurred-frame (whole-image) treatment.
 *
 * Setup: create a free Cloudinary account, then set CLOUDINARY_CLOUD_NAME to the
 * account's "cloud name". (Fetch transformations need only the cloud name — no
 * API key. Ensure "Strict transformations" is OFF in Cloudinary settings.)
 */
const CLOUD = process.env.CLOUDINARY_CLOUD_NAME;

/**
 * @param src   remote image URL (Wikimedia, Unsplash, blob, …)
 * @param ar    target aspect ratio, e.g. "16:10" or "4:3"
 * @param width target pixel width
 */
export function smartCrop(src: string, ar = "16:10", width = 1000): string {
  if (!CLOUD || !src || src.includes("res.cloudinary.com")) return src;
  const transform = `c_fill,g_auto,ar_${ar},w_${width},q_auto,f_auto`;
  return `https://res.cloudinary.com/${CLOUD}/image/fetch/${transform}/${encodeURIComponent(src)}`;
}

export const cloudinaryEnabled = (): boolean => !!CLOUD;
