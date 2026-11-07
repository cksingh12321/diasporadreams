import type { Metadata } from "next";
import Link from "next/link";
import { getFoundersRoll } from "@/lib/db";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";
import { SITE_NAME } from "@/lib/site";

// Cached render (ISR): generated once, served as static HTML to every reader
// and crawler, then refreshed at most every 5 min. Was force-dynamic — a server
// function ran on every hit and burned Vercel Fluid Active CPU. Admin publishes
// call revalidatePath for instant updates; this TTL is the safety net for
// direct-to-Turso script publishes.
export const revalidate = 86400;

export const metadata: Metadata = {
  title: `The Founders' Roll — ${SITE_NAME}`,
  description:
    "An acknowledgement of the figures of the Indian diaspora whose recognition is already universal. The Founders' Roll is the public record — distinct from the Diaspora Dreams Hall of Fame, which honours figures whose work has not yet had the recognition it deserves.",
  alternates: { canonical: "/hall-of-fame/founders-roll" },
};

export default async function FoundersRollPage() {
  const roll = await getFoundersRoll();

  return (
    <div className="max-w-5xl mx-auto">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", url: "/" },
          { name: "Hall of Fame", url: "/hall-of-fame" },
          { name: "Founders' Roll", url: "/hall-of-fame/founders-roll" },
        ])}
      />

      {/* Hero — stone tone, archival feel, distinct from the Hall's dark ink treatment */}
      <header className="bg-stone-100 border border-stone-200 rounded-xl px-6 md:px-12 py-10 md:py-14 mb-12">
        <p className="font-sans-ui text-[10px] uppercase tracking-[0.25em] font-semibold text-stone-600">
          Archive · The public record
        </p>
        <h1 className="font-display font-black text-4xl md:text-6xl mt-2 leading-[1.05] text-ink">
          The Founders&apos; Roll
        </h1>
        <p className="mt-5 text-neutral-700 leading-relaxed max-w-2xl text-[15px]">
          Before the Hall of Fame begins, we acknowledge the figures of the
          Indian diaspora whose recognition is already universal. The
          Founders&apos; Roll is the public record. It is not the Hall of Fame;
          the Hall of Fame begins with the figures who do not yet have it.
        </p>
        <p className="mt-4 text-xs font-sans-ui text-stone-600">
          The Roll is a static archive — no annual additions. Editorial work on
          new inductees is concentrated on the{" "}
          <Link href="/hall-of-fame" className="underline underline-offset-2 hover:text-accent">
            working Hall of Fame
          </Link>
          .
        </p>
      </header>

      {/* Inaugural Class teaser — the formal unveiling of the Roll's founding
          cohort. No year fixed. */}
      <div className="border border-stone-200 bg-stone-50 rounded-xl px-6 md:px-10 py-8 md:py-9 mb-12 text-center">
        <p className="font-sans-ui text-[10px] uppercase tracking-[0.25em] font-semibold text-accent">
          Coming soon
        </p>
        <h2 className="font-display font-black text-2xl md:text-3xl mt-2 text-ink">
          The Inaugural Class
        </h2>
        <p className="mt-3 text-sm text-neutral-600 max-w-xl mx-auto leading-relaxed">
          The founding cohort of the Founders&apos; Roll will be unveiled in full
          shortly.
        </p>
      </div>

      {roll.length === 0 ? (
        <div className="border border-dashed border-rule rounded-md py-12 text-center">
          <p className="font-display font-bold text-xl text-neutral-700">
            The Founders&apos; Roll is being assembled.
          </p>
          <p className="mt-3 text-sm font-sans-ui text-neutral-500 max-w-lg mx-auto leading-relaxed">
            Twenty figures will populate this archive as the inaugural set of
            entries. The Roll will then be closed, with no annual additions.
          </p>
          <Link
            href="/hall-of-fame"
            className="mt-5 inline-block text-sm font-sans-ui font-semibold text-accent hover:text-ink"
          >
            See the Hall of Fame →
          </Link>
        </div>
      ) : (
        <>
          <p className="font-sans-ui text-xs text-neutral-500 mb-6 uppercase tracking-wider">
            {roll.length} {roll.length === 1 ? "figure" : "figures"} on record
          </p>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {roll.map((h) => (
              <li key={h.id}>
                <Link
                  href={`/hall-of-fame/${h.slug}`}
                  className="group block border border-rule rounded-md overflow-hidden hover:border-ink transition-colors"
                >
                  {h.photo_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={h.photo_url}
                      alt={h.name}
                      className="w-full aspect-[4/5] object-cover object-top"
                    />
                  ) : (
                    <div className="w-full aspect-[4/5] bg-stone-100 flex items-center justify-center font-display text-5xl text-neutral-400">
                      {h.name.charAt(0)}
                    </div>
                  )}
                  <div className="px-4 py-3">
                    <p className="font-sans-ui text-[10px] uppercase tracking-[0.18em] font-semibold text-stone-600">
                      Founders&apos; Roll
                    </p>
                    <p className="font-display font-bold text-lg mt-1 group-hover:text-accent transition-colors">
                      {h.name}
                    </p>
                    <p className="text-xs font-sans-ui text-neutral-500 mt-1">
                      {[h.field, h.country].filter(Boolean).join(" · ")}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
