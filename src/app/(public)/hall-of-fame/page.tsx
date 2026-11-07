import type { Metadata } from "next";
import Link from "next/link";
import { getWorkingHallOfFame, getFoundersRoll, type HallOfFame } from "@/lib/db";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";
import { HOF_CATEGORY_BY_SLUG, WORKING_HALL_CATEGORIES, type HallOfFameCategory } from "@/lib/hall-of-fame-categories";
import { SITE_NAME } from "@/lib/site";

// Cached render (ISR): generated once, served as static HTML to every reader
// and crawler, then refreshed at most every 5 min. Was force-dynamic — a server
// function ran on every hit and burned Vercel Fluid Active CPU. Admin publishes
// call revalidatePath for instant updates; this TTL is the safety net for
// direct-to-Turso script publishes.
export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Hall of Fame — ${SITE_NAME}`,
  description:
    "The Diaspora Dreams Hall of Fame honours figures of the Indian diaspora whose work the wider public has not yet adequately recognised. The Founders' Roll, separately, acknowledges the household names whose recognition is already universal.",
  alternates: { canonical: "/hall-of-fame" },
};

export default async function HallOfFameIndex() {
  const [working, foundersRoll] = await Promise.all([
    getWorkingHallOfFame(),
    getFoundersRoll(),
  ]);

  // Group working inductees by cohort year (descending)
  const byCohort = new Map<number, HallOfFame[]>();
  for (const h of working) {
    const year = h.cohort_year ?? 0;
    if (!byCohort.has(year)) byCohort.set(year, []);
    byCohort.get(year)!.push(h);
  }
  const cohortYears = Array.from(byCohort.keys()).sort((a, b) => b - a);

  return (
    <div className="max-w-5xl mx-auto">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", url: "/" },
          { name: "Hall of Fame", url: "/hall-of-fame" },
        ])}
      />

      {/* Hero — warm brand-red gradient (matches the Series section flags) */}
      <header
        className="text-paper rounded-xl px-6 md:px-12 py-10 md:py-14 mb-12"
        style={{ background: "linear-gradient(135deg,#c62f20 0%,#5e1c14 100%)" }}
      >
        <p className="font-sans-ui text-[10px] uppercase tracking-[0.25em] font-semibold text-paper/70">
          A Diaspora Dreams editorial honour
        </p>
        <h1 className="font-display font-black text-4xl md:text-6xl mt-2 leading-[1.05]">
          The Hall of Fame
        </h1>
        <p className="mt-5 text-paper/85 leading-relaxed max-w-2xl text-[15px]">
          Each year, the Diaspora Dreams Hall of Fame honours a small cohort of
          figures of the Indian diaspora whose work has not yet had the public
          recognition it deserves. Inductees are selected by the editorial team
          across five categories — bridge builders, quiet builders, cultural
          custodians, pioneers, and figures of the long-tail diaspora — on the
          strength of their work and the depth of the under-coverage. Citations
          are reported, not bios.
        </p>
        {foundersRoll.length > 0 && (
          <p className="mt-4 text-xs font-sans-ui text-paper/70">
            See also the{" "}
            <Link href="/hall-of-fame/founders-roll" className="underline underline-offset-2 hover:text-accent">
              Founders&apos; Roll
            </Link>
            {" "}— our acknowledgement of the diaspora figures whose recognition is already universal.
          </p>
        )}
      </header>

      {/* The cohorts */}
      {working.length === 0 ? (
        <section className="border border-dashed border-rule rounded-md py-14 text-center mb-12">
          <p className="font-display font-bold text-2xl text-neutral-700">
            Inaugural Class of 2027 — coming soon.
          </p>
          <p className="mt-3 text-sm font-sans-ui text-neutral-500 max-w-xl mx-auto leading-relaxed">
            The first cohort of inductees is being researched. The class will be
            announced as a cover-story feature later this year, with reported
            citations for every name in it.
          </p>
          {foundersRoll.length > 0 && (
            <Link
              href="/hall-of-fame/founders-roll"
              className="mt-6 inline-block text-sm font-sans-ui font-semibold text-accent hover:text-ink"
            >
              In the meantime, see the Founders&apos; Roll →
            </Link>
          )}
        </section>
      ) : (
        cohortYears.map((year) => {
          const inductees = byCohort.get(year) || [];
          return (
            <section key={year} className="mb-14">
              <div className="rule-bottom pb-3 mb-6">
                <h2 className="font-display font-black text-3xl">
                  {year > 0 ? `Class of ${year}` : "Inducted"}
                </h2>
                <p className="font-sans-ui text-xs text-neutral-500 mt-1">
                  {inductees.length} {inductees.length === 1 ? "inductee" : "inductees"}
                </p>
              </div>
              <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {inductees.map((h) => (
                  <InducteeCard key={h.id} h={h} />
                ))}
              </ul>
            </section>
          );
        })
      )}

      {/* Category guide (always visible — sets editorial expectation) */}
      <section className="mb-14 border-t border-rule pt-10">
        <h2 className="font-display font-black text-2xl mb-4">The five categories</h2>
        <p className="text-sm font-sans-ui text-neutral-600 mb-6 max-w-2xl">
          The editorial logic the Hall is selected against:
        </p>
        <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-5">
          {WORKING_HALL_CATEGORIES.map((c) => (
            <div key={c.slug}>
              <dt className="font-display font-bold text-lg">{c.name}</dt>
              <dd className="text-sm text-neutral-700 leading-relaxed mt-1">{c.description}</dd>
            </div>
          ))}
        </dl>
      </section>

      {foundersRoll.length > 0 && (
        <section className="border-t border-rule pt-8 text-center">
          <p className="eyebrow mb-2">Archive</p>
          <h2 className="font-display font-black text-2xl">The Founders&apos; Roll</h2>
          <p className="mt-3 text-sm font-sans-ui text-neutral-600 max-w-xl mx-auto">
            The household names of the diaspora — acknowledged separately because their
            recognition is already universal. {foundersRoll.length} figures on record.
          </p>
          <Link
            href="/hall-of-fame/founders-roll"
            className="mt-5 inline-block font-sans-ui text-sm font-semibold text-accent hover:text-ink"
          >
            Open the Founders&apos; Roll →
          </Link>
        </section>
      )}
    </div>
  );
}

function InducteeCard({ h }: { h: HallOfFame }) {
  const catMeta = h.category ? HOF_CATEGORY_BY_SLUG[h.category as HallOfFameCategory] : null;
  return (
    <li>
      <Link href={`/hall-of-fame/${h.slug}`} className="group block border border-rule rounded-md overflow-hidden hover:border-ink transition-colors">
        {h.photo_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={h.photo_url} alt={h.name} className="w-full aspect-[4/5] object-cover object-top" />
        ) : (
          <div className="w-full aspect-[4/5] bg-[#f1ece0] flex items-center justify-center font-display text-5xl text-neutral-400">
            {h.name.charAt(0)}
          </div>
        )}
        <div className="px-4 py-3">
          {catMeta && (
            <p className="font-sans-ui text-[10px] uppercase tracking-[0.18em] font-semibold text-accent">
              {catMeta.shortName}
            </p>
          )}
          <p className="font-display font-bold text-lg mt-1 group-hover:text-accent transition-colors">
            {h.name}
          </p>
          <p className="text-xs font-sans-ui text-neutral-500 mt-1">
            {[h.field, h.country].filter(Boolean).join(" · ")}
          </p>
        </div>
      </Link>
    </li>
  );
}
