/**
 * Google News sitemap.
 *
 * Per Google's spec (https://support.google.com/news/publisher-center/answer/9606710):
 *  • Articles must be ≤ 2 days old
 *  • At most 1,000 URLs
 *  • Each URL needs `<news:publication>`, `<news:publication_date>`, `<news:title>`
 *  • Sponsored / paid content must be excluded
 *
 * Cached for 10 minutes so Googlebot fetches a warm response. Newly published
 * articles surface in this sitemap within 10 minutes of publish.
 */
import { db } from "@/lib/db";
import { absoluteUrl, SITE_NAME } from "@/lib/site";

export const revalidate = 600;

function escapeXml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const cutoff = new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString();

  // Google News policy excludes both paid posts and aggregation. We treat our
  // wire-style "News in Brief" summaries as aggregation (is_brief = 1) and
  // keep them OUT of the news sitemap — only original reporting goes here.
  const rs = await db.execute({
    sql: `SELECT slug, title, published_at
          FROM articles
          WHERE status = 'published'
            AND is_sponsored = 0
            AND is_brief = 0
            AND published_at IS NOT NULL
            AND published_at >= ?
          ORDER BY published_at DESC
          LIMIT 1000`,
    args: [cutoff],
  });

  const items = rs.rows
    .map((r) => {
      const row = r as unknown as { slug: string; title: string; published_at: string };
      const url = absoluteUrl(`/article/${row.slug}`);
      const pubDate = new Date(row.published_at).toISOString();
      const title = escapeXml(row.title);
      return `  <url>
    <loc>${url}</loc>
    <news:news>
      <news:publication>
        <news:name>${escapeXml(SITE_NAME)}</news:name>
        <news:language>en</news:language>
      </news:publication>
      <news:publication_date>${pubDate}</news:publication_date>
      <news:title>${title}</news:title>
    </news:news>
  </url>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${items}
</urlset>`;

  return new Response(xml, {
    status: 200,
    headers: {
      "content-type": "application/xml; charset=utf-8",
      "cache-control": "public, max-age=600, s-maxage=600",
    },
  });
}
