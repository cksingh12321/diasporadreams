import Link from "next/link";
import type { HallOfFame } from "@/lib/db";

export function HallOfFameCard({ h }: { h: HallOfFame }) {
  return (
    <Link
      href={`/hall-of-fame/${h.slug}`}
      className="block group rule-top pt-3"
    >
      <div className="flex items-start gap-3">
        {h.photo_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={h.photo_url} alt={h.name} className="w-16 h-16 object-cover rounded-full flex-shrink-0" />
        ) : (
          <div className="w-16 h-16 rounded-full bg-rule flex items-center justify-center font-display text-lg flex-shrink-0">
            {h.name.charAt(0)}
          </div>
        )}
        <div>
          <p className="eyebrow">Hall of Fame</p>
          <p className="font-display font-bold text-lg leading-snug group-hover:text-accent">{h.name}</p>
          <p className="text-xs font-sans-ui text-neutral-600">
            {[h.honorific, h.country].filter(Boolean).join(" · ")}
          </p>
        </div>
      </div>
    </Link>
  );
}
