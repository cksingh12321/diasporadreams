import type { MetadataRoute } from "next";
import { getAllPublishedSlugs, getAllAuthors, getAllHallOfFame } from "@/lib/db";
import { DESKS } from "@/lib/desks";
import { REGIONS } from "@/lib/regions";
import { COUNTRIES } from "@/lib/countries";
import { getCountryCounts } from "@/lib/db";
import { absoluteUrl } from "@/lib/site";

// Cache the sitemap for an hour. Long enough that crawlers (including
// Googlebot) get a fast, predictable response even on cold-start; short
// enough that newly-published articles surface in the sitemap quickly.
export const revalidate = 86400;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: absoluteUrl("/about"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/contact"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/hall-of-fame"), lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: absoluteUrl("/festivals"), lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/books"), lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    { url: absoluteUrl("/diaspora-voices"), lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    { url: absoluteUrl("/sponsored"), lastModified: now, changeFrequency: "weekly", priority: 0.3 },
    { url: absoluteUrl("/commission"), lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: absoluteUrl("/advertise"), lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: absoluteUrl("/search"), lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  for (const d of DESKS) {
    entries.push({
      url: absoluteUrl(`/desk/${d.slug}`),
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.8,
    });
  }

  entries.push({
    url: absoluteUrl("/region"),
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.6,
  });
  for (const r of REGIONS) {
    entries.push({
      url: absoluteUrl(`/region/${r.slug}`),
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.7,
    });
  }

  // Country landing pages — only those that actually have tagged articles.
  const countryCounts = await getCountryCounts();
  for (const c of COUNTRIES) {
    if ((countryCounts[c.slug] || 0) > 0) {
      entries.push({
        url: absoluteUrl(`/country/${c.slug}`),
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.6,
      });
    }
  }

  const [articles, authors, hof] = await Promise.all([
    getAllPublishedSlugs(),
    getAllAuthors(),
    getAllHallOfFame(),
  ]);

  for (const a of articles) {
    entries.push({
      url: absoluteUrl(`/article/${a.slug}`),
      lastModified: new Date(a.updated_at),
      changeFrequency: "weekly",
      priority: 0.6,
    });
  }

  for (const au of authors) {
    entries.push({
      url: absoluteUrl(`/author/${au.slug}`),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    });
  }

  for (const h of hof) {
    entries.push({
      url: absoluteUrl(`/hall-of-fame/${h.slug}`),
      lastModified: new Date(h.inducted_at),
      changeFrequency: "monthly",
      priority: 0.5,
    });
  }

  return entries;
}
