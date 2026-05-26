import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getHallOfFameBySlug } from "@/lib/db";
import { renderMarkdown } from "@/lib/markdown";
import { JsonLd } from "@/components/JsonLd";
import { personLd, breadcrumbLd } from "@/lib/jsonld";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const h = await getHallOfFameBySlug(slug);
  if (!h) return {};
  return {
    title: `${h.name} — Hall of Fame`,
    description: h.bio || `${h.name} — Hall of Fame inductee on Diasporadream`,
    alternates: { canonical: `/hall-of-fame/${h.slug}` },
  };
}

export default async function HallOfFameDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const h = await getHallOfFameBySlug(slug);
  if (!h) notFound();
  const bioHtml = h.bio ? renderMarkdown(h.bio) : "";

  return (
    <article className="max-w-prose mx-auto">
      <JsonLd
        data={[
          personLd(h, "hall-of-fame"),
          breadcrumbLd([
            { name: "Home", url: "/" },
            { name: "Hall of Fame", url: "/hall-of-fame" },
            { name: h.name, url: `/hall-of-fame/${h.slug}` },
          ]),
        ]}
      />
      <p className="eyebrow text-center">
        <Link href="/hall-of-fame" className="hover:text-accent">Hall of Fame</Link>
      </p>
      <h1 className="font-display font-black text-5xl text-center mt-2">{h.name}</h1>
      <p className="text-center text-sm font-sans-ui text-neutral-600 mt-2">
        {[h.honorific, h.country].filter(Boolean).join(" · ")}
      </p>
      <div className="flex justify-center my-8">
        {h.photo_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={h.photo_url} alt={h.name} className="w-48 h-48 object-cover rounded-full" />
        ) : (
          <div
            className="w-48 h-48 rounded-full bg-[#f1ece0] border border-rule flex items-center justify-center"
            aria-label="Portrait placeholder"
            role="img"
          >
            <div className="text-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                className="w-10 h-10 mx-auto text-neutral-400"
              >
                <circle cx="12" cy="9" r="3.5" />
                <path d="M5 20c1-3.5 4-5 7-5s6 1.5 7 5" />
              </svg>
              <p className="eyebrow mt-1 text-neutral-400">Portrait</p>
            </div>
          </div>
        )}
      </div>
      {bioHtml ? (
        <div className="prose-article mt-8" dangerouslySetInnerHTML={{ __html: bioHtml }} />
      ) : (
        <p className="mt-8 text-center text-neutral-500 font-sans-ui">No biography on record yet.</p>
      )}
    </article>
  );
}
