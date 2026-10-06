import Link from "next/link";
import type { ArticleWithAuthor } from "@/lib/db";
import { PhotoFrame } from "./PhotoFrame";
import { DeskBadge } from "./DeskBadge";
import { SmartImage } from "./SmartImage";

type Size = "lead" | "medium" | "small";

export function ArticleCard({
  a,
  size = "medium",
  imgAspect,
}: {
  a: ArticleWithAuthor;
  size?: Size;
  /** Override the photo frame's aspect (e.g. "aspect-square" for a taller card). */
  imgAspect?: string;
}) {
  const sponsored = !!a.is_sponsored;
  const brief = !!a.is_brief;

  const titleClass =
    size === "lead"
      ? "font-display font-black text-3xl md:text-4xl leading-[1.05]"
      : size === "medium"
      ? "font-display font-black text-xl md:text-2xl leading-[1.1]"
      : "font-display font-bold text-lg leading-[1.15]";

  const aspect = size === "small" ? "4/3" : "16/10";
  const imgAspectClass = imgAspect ?? (aspect === "4/3" ? "aspect-[4/3]" : "aspect-[16/10]");

  return (
    <article className="group relative">
      {/* Sponsored ribbon (placed over the image, matches IAB native disclosure) */}
      {sponsored && (
        <span className="absolute top-2 left-2 z-10 inline-flex items-center gap-1 rounded-full bg-amber-700 text-paper px-2 py-0.5 text-[10px] font-sans-ui font-semibold uppercase tracking-[0.15em] shadow-sm">
          Paid Post
        </span>
      )}

      <Link href={`/article/${a.slug}`} className="block overflow-hidden mb-3 rounded-md">
        <div className="overflow-hidden">
          {a.hero_image_url ? (
            <SmartImage
              src={a.hero_image_url}
              alt={a.title}
              ar={aspect === "4/3" ? "4:3" : "16:10"}
              className={imgAspectClass}
              imgClassName="group-hover:scale-[1.03] transition-transform duration-500"
            />
          ) : (
            <PhotoFrame aspect={aspect} />
          )}
        </div>
      </Link>

      {sponsored ? (
        <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-sans-ui font-semibold uppercase tracking-wider bg-amber-100 text-amber-800">
          Sponsored · {a.sponsor_name || "Partner content"}
        </span>
      ) : (
        <span className="inline-flex items-center gap-2 flex-wrap">
          <DeskBadge desk={a.desk} />
          {brief && (
            <span className="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-sans-ui font-semibold uppercase tracking-wider bg-neutral-200 text-neutral-700">
              In Brief
            </span>
          )}
        </span>
      )}

      <h3 className={`${titleClass} mt-2`}>
        <Link href={`/article/${a.slug}`} className="group-hover:text-accent transition-colors">
          {a.title}
        </Link>
      </h3>

      {a.excerpt && size !== "small" && (
        <p className="mt-2 text-neutral-700 leading-snug text-[15px]">{a.excerpt}</p>
      )}

      <div className="mt-3 text-xs font-sans-ui text-neutral-500 flex flex-wrap items-center gap-x-2">
        {sponsored ? (
          <span>Paid post by <span className="font-medium text-neutral-700">{a.sponsor_name || "Partner"}</span></span>
        ) : (
          <>
            {a.author_name && (
              <>
                <span>By </span>
                {a.author_slug ? (
                  <Link href={`/author/${a.author_slug}`} className="hover:text-accent font-medium text-neutral-700">
                    {a.author_name}
                  </Link>
                ) : (
                  <span className="font-medium text-neutral-700">{a.author_name}</span>
                )}
              </>
            )}
            {/* Publication date is intentionally hidden on listing cards
                (Economist-style timeless teasers). The date is preserved in the
                article page's JSON-LD, OpenGraph and the news sitemap for SEO. */}
          </>
        )}
      </div>
    </article>
  );
}
