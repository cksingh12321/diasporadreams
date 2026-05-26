import slugify from "slugify";

export function toSlug(input: string): string {
  return slugify(input, { lower: true, strict: true, trim: true });
}

export function uniqueSlug(base: string, exists: (slug: string) => boolean): string {
  const root = toSlug(base) || "untitled";
  if (!exists(root)) return root;
  let i = 2;
  while (exists(`${root}-${i}`)) i++;
  return `${root}-${i}`;
}
