import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";
import { FESTIVAL_INTRO, FESTIVALS, OTHER_FAITHS } from "@/lib/festivals";
import { SITE_NAME } from "@/lib/site";

// Static topic page (ISR safety net); content is config-driven, no DB calls.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: `Festivals of India: a diaspora guide — ${SITE_NAME}`,
  description:
    "A guide to the festivals of India for the diaspora: Diwali, Holi, Navratri, Onam, Chhath, Raksha Bandhan, Ganesh Chaturthi, Baisakhi and more — what each festival is, why it is celebrated, how it is celebrated, and how to keep it alive abroad.",
  alternates: { canonical: "/festivals" },
};

export default function FestivalsPage() {
  return (
    <div className="max-w-5xl mx-auto">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", url: "/" },
          { name: "Festivals of India", url: "/festivals" },
        ])}
      />

      {/* Hero */}
      <header className="bg-ink text-paper rounded-xl px-6 md:px-12 py-10 md:py-14 mb-10">
        <p className="font-sans-ui text-[10px] uppercase tracking-[0.25em] font-semibold text-paper/70">
          A Diaspora Dreams guide · Young Diasporas
        </p>
        <h1 className="font-display font-black text-4xl md:text-6xl mt-2 leading-[1.05]">
          Festivals of India
        </h1>
        <p className="mt-3 font-sans-ui text-sm uppercase tracking-[0.2em] text-accent">
          Why we celebrate, how we celebrate, and how to keep it far from home
        </p>
        <div className="mt-5 space-y-3 max-w-2xl text-paper/85 leading-relaxed text-[15px]">
          {FESTIVAL_INTRO.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </header>

      {/* Seasons */}
      {FESTIVALS.map((group) => (
        <section key={group.season} className="mb-14">
          <div className="rule-bottom pb-2 mb-6">
            <h2 className="font-display font-black text-2xl">{group.season}</h2>
            <p className="text-sm font-sans-ui text-neutral-600 mt-1">{group.blurb}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {group.festivals.map((f) => (
              <article
                key={f.name}
                className="border border-rule rounded-xl p-5 md:p-6 bg-paper flex flex-col"
              >
                <div className="flex items-baseline justify-between gap-3 flex-wrap">
                  <h3 className="font-display font-black text-xl leading-tight">{f.name}</h3>
                  <span className="font-sans-ui text-[11px] uppercase tracking-wider text-accent font-semibold">
                    {f.faith}
                  </span>
                </div>
                {f.aka && (
                  <p className="font-sans-ui text-xs text-neutral-500 italic mt-0.5">{f.aka}</p>
                )}
                <p className="font-sans-ui text-[11px] uppercase tracking-wider text-neutral-500 mt-2">
                  {f.when}
                </p>

                <dl className="mt-4 space-y-3 text-[14px] leading-relaxed">
                  <div>
                    <dt className="font-sans-ui text-[10px] uppercase tracking-[0.15em] font-bold text-neutral-500">
                      Why it&apos;s celebrated
                    </dt>
                    <dd className="mt-0.5 text-ink/90">{f.why}</dd>
                  </div>
                  <div>
                    <dt className="font-sans-ui text-[10px] uppercase tracking-[0.15em] font-bold text-neutral-500">
                      How it&apos;s celebrated
                    </dt>
                    <dd className="mt-0.5 text-ink/90">{f.how}</dd>
                  </div>
                  <div>
                    <dt className="font-sans-ui text-[10px] uppercase tracking-[0.15em] font-bold text-accent">
                      Far from home
                    </dt>
                    <dd className="mt-0.5 text-ink/90">{f.diaspora}</dd>
                  </div>
                </dl>

                {f.articleSlug && (
                  <Link
                    href={`/article/${f.articleSlug}`}
                    className="mt-4 inline-block font-sans-ui text-sm font-semibold text-accent hover:underline underline-offset-2"
                  >
                    Read the full guide →
                  </Link>
                )}
              </article>
            ))}
          </div>
        </section>
      ))}

      {/* The many faiths of India */}
      <section className="mb-14">
        <div className="rule-bottom pb-2 mb-6">
          <h2 className="font-display font-black text-2xl">The many faiths of India</h2>
          <p className="text-sm font-sans-ui text-neutral-600 mt-1">
            India is not one faith, and neither is its festival year. These are kept across the
            country and carried by their own diasporas.
          </p>
        </div>
        <ul className="divide-y divide-rule border-y border-rule">
          {OTHER_FAITHS.map((f) => (
            <li key={f.name} className="py-4">
              <div className="flex items-baseline justify-between gap-3 flex-wrap">
                <span className="font-display font-bold text-lg">{f.name}</span>
                <span className="font-sans-ui text-[11px] uppercase tracking-wider text-neutral-500">
                  {f.when}
                </span>
              </div>
              <p className="text-[14px] text-ink/90 mt-1 leading-relaxed">{f.why}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Closing */}
      <section className="border-t border-rule pt-8 text-center">
        <p className="text-sm font-sans-ui text-neutral-600 max-w-2xl mx-auto leading-relaxed">
          We&apos;re writing a full guide to each festival — for the next generation and the
          parents raising them abroad — on our{" "}
          <Link
            href="/desk/young-diasporas"
            className="underline underline-offset-2 hover:text-accent"
          >
            Young Diasporas
          </Link>{" "}
          desk. Dates move with the moon each year; a panchang gives the exact day.
        </p>
      </section>
    </div>
  );
}
