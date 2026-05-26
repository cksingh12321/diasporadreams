import Link from "next/link";
import type { HallOfFame } from "@/lib/db";

export function HallOfFameRail({ inductees }: { inductees: HallOfFame[] }) {
  if (!inductees.length) return null;

  return (
    <section>
      <div className="flex items-baseline justify-between border-b-2 border-ink pb-2 mb-6">
        <h2 className="font-display font-black text-2xl">Hall of Fame</h2>
        <Link href="/hall-of-fame" className="eyebrow">All inductees →</Link>
      </div>

      {/* Horizontal scroll on mobile, grid on desktop */}
      <ul className="grid grid-flow-col auto-cols-[70%] sm:auto-cols-[40%] md:grid-flow-row md:grid-cols-3 lg:grid-cols-6 gap-6 overflow-x-auto md:overflow-visible pb-2 snap-x snap-mandatory md:snap-none scroll-pl-4">
        {inductees.map((h) => (
          <li key={h.id} className="snap-start">
            <Link href={`/hall-of-fame/${h.slug}`} className="block group text-center">
              {h.photo_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={h.photo_url}
                  alt={h.name}
                  className="w-28 h-28 lg:w-32 lg:h-32 rounded-full object-cover mx-auto border border-rule group-hover:border-accent transition"
                />
              ) : (
                <div className="w-28 h-28 lg:w-32 lg:h-32 rounded-full bg-[#f1ece0] border border-rule flex items-center justify-center mx-auto">
                  <span className="font-display text-3xl text-neutral-400">{h.name.charAt(0)}</span>
                </div>
              )}
              <p className="font-display font-bold mt-3 leading-tight group-hover:text-accent">
                {h.name}
              </p>
              <p className="text-xs font-sans-ui text-neutral-500 mt-1">
                {[h.honorific, h.country].filter(Boolean).join(" · ")}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
