import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";
import { FESTIVAL_INTRO, FESTIVALS, OTHER_FAITHS } from "@/lib/festivals";
import { SITE_NAME } from "@/lib/site";

// Static topic page (ISR safety net); content is config-driven, no DB calls.
export const revalidate = 604800;

export const metadata: Metadata = {
  title: `Festivals of India: a diaspora guide — ${SITE_NAME}`,
  description:
    "A guide to the festivals of India for the diaspora, with 2026 dates: Diwali, Holi, Navratri, Onam, Chhath, Raksha Bandhan, Ganesh Chaturthi, Baisakhi and more — what each festival is, why it is celebrated, how it is celebrated, and how to keep it alive abroad.",
  alternates: { canonical: "/festivals" },
};

export default function FestivalsPage() {
  const allFestivals = FESTIVALS.flatMap((g) => g.festivals);

  return (
    <div className="max-w-6xl mx-auto">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", url: "/" },
          { name: "Festivals of India", url: "/festivals" },
        ])}
      />

      {/* Hero — festive gradient */}
      <header
        className="rounded-xl px-6 md:px-12 py-10 md:py-14 mb-12 text-white"
        style={{ background: "linear-gradient(135deg,#f4a91f 0%,#e0561d 42%,#c62f20 78%,#8e2f8f 100%)" }}
      >
        <p className="font-sans-ui text-[10px] uppercase tracking-[0.25em] font-semibold text-white/80">
          A Diaspora Dreams guide · Young Diasporas
        </p>
        <h1 className="font-display font-black text-4xl md:text-6xl mt-2 leading-[1.05] drop-shadow-sm">
          Festivals of India
        </h1>
        <p className="mt-3 font-sans-ui text-sm uppercase tracking-[0.2em] text-white/90">
          Why we celebrate, how we celebrate, and how to keep it far from home
        </p>
        <div className="mt-5 space-y-3 max-w-2xl text-white/90 leading-relaxed text-[15px]">
          {FESTIVAL_INTRO.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </header>

      {/* Seasons */}
      {FESTIVALS.map((group) => (
        <section key={group.season} className="mb-14">
          <div
            className="pb-2 mb-6 border-b-2"
            style={{ borderColor: group.color }}
          >
            <h2
              className="font-display font-black text-2xl border-l-4 pl-3"
              style={{ borderColor: group.color }}
            >
              {group.season}
            </h2>
            <p className="text-sm font-sans-ui text-neutral-600 mt-1 pl-3">{group.blurb}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {group.festivals.map((f) => (
              <article
                key={f.name}
                className="border border-rule rounded-xl overflow-hidden bg-paper flex flex-col hover:shadow-md transition-shadow"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={f.image}
                  alt={f.name}
                  loading="lazy"
                  className="w-full aspect-[16/9] object-cover"
                />
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-baseline justify-between gap-3 flex-wrap">
                    <h3 className="font-display font-black text-xl leading-tight">{f.name}</h3>
                    <span
                      className="font-sans-ui text-[10px] uppercase tracking-wider font-bold"
                      style={{ color: group.color }}
                    >
                      {f.faith}
                    </span>
                  </div>
                  {f.aka && (
                    <p className="font-sans-ui text-xs text-neutral-500 italic mt-0.5">{f.aka}</p>
                  )}

                  <p
                    className="font-sans-ui text-sm font-bold mt-3"
                    style={{ color: group.color }}
                  >
                    {f.date2026}
                  </p>
                  <p className="font-sans-ui text-[11px] text-neutral-500 mt-0.5">{f.when}</p>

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
                      <dt
                        className="font-sans-ui text-[10px] uppercase tracking-[0.15em] font-bold"
                        style={{ color: group.color }}
                      >
                        Far from home
                      </dt>
                      <dd className="mt-0.5 text-ink/90">{f.diaspora}</dd>
                    </div>
                  </dl>

                  {f.articleSlug && (
                    <Link
                      href={`/article/${f.articleSlug}`}
                      className="mt-4 inline-block font-sans-ui text-sm font-semibold hover:underline underline-offset-2"
                      style={{ color: group.color }}
                    >
                      Read the full guide →
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}

      {/* The many faiths of India */}
      <section className="mb-12">
        <div className="pb-2 mb-6 border-b-2" style={{ borderColor: "#7c3aed" }}>
          <h2
            className="font-display font-black text-2xl border-l-4 pl-3"
            style={{ borderColor: "#7c3aed" }}
          >
            The many faiths of India
          </h2>
          <p className="text-sm font-sans-ui text-neutral-600 mt-1 pl-3">
            India is not one faith, and neither is its festival year. These are kept across the
            country and carried by their own diasporas.
          </p>
        </div>
        <ul className="divide-y divide-rule border-y border-rule">
          {OTHER_FAITHS.map((f) => (
            <li key={f.name} className="py-4">
              <div className="flex items-baseline justify-between gap-3 flex-wrap">
                <span className="font-display font-bold text-lg">{f.name}</span>
                <span
                  className="font-sans-ui text-[12px] font-semibold"
                  style={{ color: "#7c3aed" }}
                >
                  {f.date2026}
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
          desk. 2026 dates follow the panchang and can shift by a day; always confirm before you fast or travel.
        </p>

        {/* Image credits */}
        <details className="mt-6 text-left max-w-2xl mx-auto">
          <summary className="cursor-pointer font-sans-ui text-xs uppercase tracking-wider text-neutral-500 hover:text-accent">
            Image credits
          </summary>
          <ul className="mt-3 grid sm:grid-cols-2 gap-x-6 gap-y-1 text-[11px] text-neutral-500 font-sans-ui">
            {allFestivals.map((f) => (
              <li key={f.name}>
                <span className="font-semibold text-neutral-600">{f.name}:</span> {f.credit}
              </li>
            ))}
          </ul>
        </details>
      </section>
    </div>
  );
}
