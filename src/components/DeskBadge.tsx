import Link from "next/link";
import { DESK_BY_SLUG, type DeskSlug, isValidDesk, DESK_NAMES } from "@/lib/desks";

export function DeskBadge({
  desk,
  prefix,
  className = "",
}: {
  desk: string;
  prefix?: string;
  className?: string;
}) {
  const meta = isValidDesk(desk) ? DESK_BY_SLUG[desk as DeskSlug] : undefined;
  const name = meta?.name || DESK_NAMES[desk as DeskSlug] || desk;
  const bg = meta?.badgeBg || "bg-rule";
  const fg = meta?.badgeText || "text-ink";

  return (
    <Link
      href={`/desk/${desk}`}
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-sans-ui font-semibold uppercase tracking-wider ${bg} ${fg} hover:opacity-80 transition ${className}`}
    >
      {prefix && <span className="opacity-70 mr-1">{prefix}</span>}
      {name}
    </Link>
  );
}
