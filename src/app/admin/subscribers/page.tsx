import Link from "next/link";
import { getAllSubscribers, getSubscriberCount } from "@/lib/db";
import { removeSubscriber } from "@/lib/newsletter-actions";

export const dynamic = "force-dynamic";

export default async function AdminSubscribers() {
  const [subs, count] = await Promise.all([getAllSubscribers(), getSubscriberCount()]);

  return (
    <div>
      <div className="flex items-baseline justify-between mb-6">
        <div>
          <h1 className="font-display font-black text-3xl">Newsletter subscribers</h1>
          <p className="text-sm font-sans-ui text-neutral-600 mt-1">
            <strong>{count}</strong> {count === 1 ? "person is" : "people are"} subscribed to The Monthly.
          </p>
        </div>
        <a
          href="/admin/subscribers/export"
          className="bg-ink text-paper px-4 py-2 hover:bg-accent font-sans-ui text-sm"
          download
        >
          ↓ Export CSV
        </a>
      </div>

      {subs.length === 0 ? (
        <div className="border border-rule p-10 text-center text-neutral-500 font-sans-ui">
          No subscribers yet.{" "}
          <Link href="/" className="underline">View the homepage</Link> to test the signup form.
        </div>
      ) : (
        <table className="w-full text-sm font-sans-ui">
          <thead className="rule-bottom text-left">
            <tr className="text-xs uppercase tracking-wider text-neutral-500">
              <th className="py-2 pr-2">Email</th>
              <th className="py-2 px-2">Name</th>
              <th className="py-2 px-2">Source</th>
              <th className="py-2 px-2">Subscribed</th>
              <th className="py-2 pl-2 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {subs.map((s) => (
              <tr key={s.id} className="border-b border-rule">
                <td className="py-2 pr-2">
                  <a href={`mailto:${s.email}`} className="hover:text-accent">{s.email}</a>
                </td>
                <td className="py-2 px-2">{s.name || "—"}</td>
                <td className="py-2 px-2 text-xs text-neutral-600">{s.source || "—"}</td>
                <td className="py-2 px-2 text-xs text-neutral-500">
                  {new Date(s.subscribed_at).toLocaleString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </td>
                <td className="py-2 pl-2 text-right">
                  <form action={removeSubscriber} className="inline">
                    <input type="hidden" name="id" value={s.id} />
                    <button
                      className="text-xs text-accent hover:underline"
                      title="Remove subscriber"
                    >
                      Remove
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
