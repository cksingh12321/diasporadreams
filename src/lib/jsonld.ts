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

export function articleLd(article: ArticleWithAuthor) {
  const galleryUrls = parseGallery(article.gallery_json).map((g) => absoluteUrl(g.url));
  const images = [
    article.hero_image_url ? absoluteUrl(article.hero_image_url) : null,
    ...galleryUrls,
  ].filter((x): x is string => !!x);
  const sponsored = !!article.is_sponsored;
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
    articleSection: DESK_NAMES[article.desk as DeskSlug] || article.desk,
    author: article.author_name
      ? {
          "@type": "Person",
          name: article.author_name,
          url: article.author_slug ? absoluteUrl(`/author/${article.author_slug}`) : undefined,
        }
      : undefined,
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: { "@type": "ImageObject", url: absoluteUrl("/logo.png") },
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
