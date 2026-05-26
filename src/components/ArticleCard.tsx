import Link from "next/link";
import type { ArticleWithAuthor } from "@/lib/db";
import { PhotoFrame } from "./PhotoFrame";
import { DeskBadge } from "./DeskBadge";

type Size = "lead" | "medium" | "small";

export function ArticleCard({ a, size = "medium" }: { a: ArticleWithAuthor; size?: Size }) {
  const titleClass =
    size === "lead"
      ? "font-display font-black text-3xl md:text-4xl leading-[1.05]"
      : size === "medium"
      ? "font-display font-black text-xl md:text-2xl leading-[1.1]"
      : "font-display font-bold text-lg leading-[1.15]";

  const aspect = size === "small" ? "4/3" : "16/10";

  return (
    <article className="group">
      <Link href={`/article/${a.slug}`} className="block overflow-hidden mb-3 rounded-md">
        <div className="overflow-hidden">
          {a.hero_image_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={a.hero_image_url}
              alt={a.title}
              className={`w-full h-auto object-cover ${aspect === "4/3" ? "aspect-[4/3]" : "aspect-[16/10]"} group-hover:scale-[1.03] transition-transform duration-500`}
            />
          ) : (
            <PhotoFrame aspect={aspect} />
          )}
        </div>
      </Link>

      <DeskBadge desk={a.desk} />

      <h3 className={`${titleClass} mt-2`}>
        <Link href={`/article/${a.slug}`} className="group-hover:text-accent transition-colors">
          {a.title}
        </Link>
      </h3>

      {a.excerpt && size !== "small" && (
        <p className="mt-2 text-neutral-700 leading-snug text-[15px]">{a.excerpt}</p>
      )}

      <div className="mt-3 text-xs font-sans-ui text-neutral-500 flex flex-wrap items-center gap-x-2">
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
        {a.published_at && (
          <>
            {a.author_name && <span aria-hidden>·</span>}
            <time dateTime={a.published_at}>
              {new Date(a.published_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
            </time>
          </>
        )}
      </div>
    </article>
  );
}
