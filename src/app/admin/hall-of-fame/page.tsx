import Link from "next/link";
import { getAllHallOfFame } from "@/lib/db";
import { deleteHallOfFame } from "../actions";

export const dynamic = "force-dynamic";

export default async function AdminHallOfFame() {
  const inductees = await getAllHallOfFame();
  return (
    <div>
      <div className="flex items-baseline justify-between mb-6">
        <h1 className="font-display font-black text-3xl">Hall of Fame</h1>
        <Link href="/admin/hall-of-fame/new" className="bg-ink text-paper px-4 py-2 hover:bg-accent font-sans-ui text-sm">+ New inductee</Link>
      </div>

      {inductees.length === 0 ? (
        <p className="text-neutral-500 font-sans-ui">No inductees yet.</p>
      ) : (
        <ul className="divide-y divide-rule">
          {inductees.map((h) => (
            <li key={h.id} className="py-4 flex items-center gap-4">
              {h.photo_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={h.photo_url} alt={h.name} className="w-12 h-12 rounded-full object-cover" />
              ) : (
                <div className="w-12 h-12 rounded-full bg-rule flex items-center justify-center font-display">
                  {h.name.charAt(0)}
                </div>
              )}
              <div className="flex-1">
                <Link href={`/admin/hall-of-fame/${h.id}/edit`} className="font-display font-semibold hover:text-accent">
                  {h.name}
                </Link>
                <p className="text-xs font-sans-ui text-neutral-500">
                  {[h.honorific, h.country].filter(Boolean).join(" · ") || "—"} · order {h.display_order}
                </p>
              </div>
              <div className="flex gap-3 text-xs font-sans-ui">
                <Link href={`/hall-of-fame/${h.slug}`} className="hover:text-accent">View</Link>
                <Link href={`/admin/hall-of-fame/${h.id}/edit`} className="hover:text-accent">Edit</Link>
                <form action={deleteHallOfFame}>
                  <input type="hidden" name="id" value={h.id} />
                  <button className="text-accent hover:underline">Delete</button>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
