import { permanentRedirect, notFound } from "next/navigation";
import { getArticleBySlug } from "@/lib/db";

/**
 * Catch-all for legacy WordPress URLs.
 *
 * The old diasporadream.com (WordPress) used `https://diasporadream.com/<slug>/`
 * for articles. The new site uses `/article/<slug>/`. When someone hits the
 * old URL — via a Google search result, a backlink, a bookmark — we look up
 * the slug in our DB and 308-redirect to the new canonical URL.
 *
 * Anything that isn't a known article slug 404s as usual.
 *
 * Note: This route only matches single-segment paths that don't match any
 * static folder (admin, api, article, author, desk, hall-of-fame, search,
 * sitemap.xml, robots.txt). Next.js routing precedence handles that.
 */
export default async function WordpressSlugRedirect({
  params,
}: {
  params: Promise<{ wpSlug: string }>;
}) {
  const { wpSlug } = await params;

  // Defensive: skip obvious file-like paths (.xml, .ico, .txt) and case variants
  if (/[A-Z]/.test(wpSlug) || wpSlug.includes(".")) notFound();

  const article = await getArticleBySlug(wpSlug);
  if (article) {
    permanentRedirect(`/article/${wpSlug}`);
  }
  notFound();
}
