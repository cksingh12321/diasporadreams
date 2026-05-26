import type { Metadata } from "next";
import Link from "next/link";
import { getAllHallOfFame } from "@/lib/db";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Hall of Fame",
  description: "Diasporadream's Hall of Fame — figures of the Indian diaspora honoured for their contributions.",
  alternates: { canonical: "/hall-of-fame" },
};

export default async function HallOfFameIndex() {
  const all = await getAllHallOfFame();

  return (
    <div>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", url: "/" },
          { name: "Hall of Fame", url: "/hall-of-fame" },
        ])}
      />
      <header className="rule-bottom pb-8 mb-10 text-center">
        <p className="eyebrow">Diasporadream</p>
        <h1 className="font-display font-black text-5xl mt-1">Hall of Fame</h1>
        <p className="mt-3 text-neutral-600 max-w-2xl mx-auto">
          Figures of the Indian diaspora whose work, lives, and ideas have shaped our communities
          across continents.
        </p>
      </header>

      {all.length === 0 ? (
        <p className="text-center text-neutral-500 font-sans-ui">No inductees yet.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {all.map((h) => (
            <Link key={h.id} href={`/hall-of-fame/${h.slug}`} className="block group">
              <div className="flex items-start gap-4">
                {h.photo_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={h.photo_url} alt={h.name} className="w-20 h-20 object-cover rounded-full flex-shrink-0" />
                ) : (
                  <div className="w-20 h-20 rounded-full bg-rule flex items-center justify-center font-display text-2xl flex-shrink-0">
                    {h.name.charAt(0)}
                  </div>
                )}
                <div>
                  <p className="eyebrow">Inductee</p>
                  <h2 className="font-display font-bold text-xl group-hover:text-accent leading-snug">{h.name}</h2>
                  <p className="text-xs font-sans-ui text-neutral-600 mt-1">
                    {[h.honorific, h.country].filter(Boolean).join(" · ")}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
