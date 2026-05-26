// Pure utility (no Node imports) — safe to import from client components.

export type GalleryItem = { url: string; caption?: string };

export function parseGallery(json: string | null | undefined): GalleryItem[] {
  if (!json) return [];
  try {
    const arr = JSON.parse(json);
    if (!Array.isArray(arr)) return [];
    return arr
      .filter((x) => x && typeof x.url === "string")
      .map((x) => ({ url: String(x.url), caption: x.caption ? String(x.caption) : undefined }));
  } catch {
    return [];
  }
}
