import type { ArticleWithAuthor, HallOfFame, Author } from "./db";
import { parseGallery } from "./db";
import { absoluteUrl, SITE_NAME, SITE_URL, SITE_DESCRIPTION } from "./site";
import { DESK_NAMES, type DeskSlug } from "./desks";

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "NewsMediaOrganization",
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    logo: absoluteUrl("/logo.png"),
  };
}

export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

function approxWordCount(md: string | null | undefined): number | undefined {
  if (!md) return undefined;
  // Strip code blocks, links syntax, headings/markers, then count whitespace-separated tokens.
  const text = md
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)]\([^)]*\)/g, "$1")
    .replace(/[#>*_~\-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!text) return undefined;
  return text.split(/\s+/).length;
}

export function articleLd(article: ArticleWithAuthor) {
  const galleryUrls = parseGallery(article.gallery_json).map((g) => absoluteUrl(g.url));
  const images = [
    article.hero_image_url ? absoluteUrl(article.hero_image_url) : null,
    ...galleryUrls,
  ].filter((x): x is string => !!x);
  const sponsored = !!article.is_sponsored;
  const deskName = DESK_NAMES[article.desk as DeskSlug] || article.desk;
  const wordCount = approxWordCount(article.body_md);

  return {
    "@context": "https://schema.org",
    // Sponsored content uses generic Article (Google's policy for paid posts)
    "@type": sponsored ? "Article" : "NewsArticle",
    ...(sponsored
      ? {
          sponsor: {
            "@type": "Organization",
            name: article.sponsor_name || "Sponsor",
            ...(article.sponsor_url ? { url: article.sponsor_url } : {}),
          },
        }
      : {}),
    headline: article.title,
    description: article.excerpt || undefined,
    image: images.length ? images : undefined,
    datePublished: article.published_at || article.created_at,
    dateModified: article.updated_at,
    inLanguage: "en",
    isAccessibleForFree: true,
    articleSection: deskName,
    keywords: [deskName, "Indian diaspora", "NRI"].join(", "),
    ...(wordCount ? { wordCount } : {}),
    author: article.author_name
      ? {
          "@type": "Person",
          name: article.author_name,
          url: article.author_slug ? absoluteUrl(`/author/${article.author_slug}`) : undefined,
        }
      : undefined,
    publisher: {
      "@type": "NewsMediaOrganization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/logo.png"),
        width: 600,
        height: 60,
      },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(`/article/${article.slug}`) },
  };
}

export function personLd(p: HallOfFame | Author, kind: "hall-of-fame" | "author") {
  const url = absoluteUrl(kind === "hall-of-fame" ? `/hall-of-fame/${p.slug}` : `/author/${p.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: p.name,
    url,
    image: p.photo_url ? absoluteUrl(p.photo_url) : undefined,
    description: p.bio || undefined,
    ...("country" in p && p.country ? { nationality: p.country } : {}),
    ...("honorific" in p && p.honorific ? { jobTitle: p.honorific } : {}),
  };
}

export function breadcrumbLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: it.name,
      item: absoluteUrl(it.url),
    })),
  };
}
