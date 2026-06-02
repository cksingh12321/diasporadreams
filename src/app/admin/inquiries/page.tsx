import { getAllInquiries, getInquiryCounts } from "@/lib/db";
import { setInquiryRead, removeInquiry } from "@/lib/contact-actions";

export const dynamic = "force-dynamic";

const CATEGORY_LABELS: Record<string, string> = {
  editorial: "Editorial",
  advertising: "Advertising",
  press: "Press",
  tip: "News tip",
  general: "General",
  other: "Other",
};

export default async function AdminInquiries() {
  const [items, counts] = await Promise.all([getAllInquiries(), getInquiryCounts()]);

  return (
    <div>
      <div className="flex items-baseline justify-between mb-6">
        <div>
          <h1 className="font-display font-black text-3xl">Inbox</h1>
          <p className="text-sm font-sans-ui text-neutral-600 mt-1">
            <strong className="text-accent">{counts.unread}</strong> unread of{" "}
            <strong>{counts.total}</strong> total inquiries.
          </p>
        </div>
        <a
          href="/admin/inquiries/export"
          className="bg-ink text-paper px-4 py-2 hover:bg-accent font-sans-ui text-sm"
          download
        >
          ↓ Export CSV
        </a>
      </div>

      {items.length === 0 ? (
        <div className="border border-rule p-10 text-center text-neutral-500 font-sans-ui">
          No inquiries yet. The inbox will populate when readers submit the{" "}
          <a href="/contact" className="underline">/contact</a> form.
        </div>
      ) : (
        <ul className="divide-y divide-rule">
          {items.map((i) => (
            <li key={i.id} className={`py-4 ${i.is_read ? "opacity-70" : ""}`}>
              <div className="flex items-baseline justify-between gap-3 mb-1">
                <div className="font-sans-ui text-sm flex items-baseline gap-2 flex-wrap">
                  {!i.is_read && (
                    <span className="inline-block bg-accent text-paper text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded">
                      New
                    </span>
                  )}
                  <span className="inline-block bg-rule text-ink text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded">
                    {CATEGORY_LABELS[i.category || "general"] || i.category}
                  </span>
                  <strong className="font-display font-bold text-base">{i.name || "Anonymous"}</strong>
                  <a href={`mailto:${i.email}`} className="text-neutral-600 hover:text-accent">
                    &lt;{i.email}&gt;
                  </a>
                </div>
                <time className="text-xs font-sans-ui text-neutral-500 shrink-0">
                  {new Date(i.created_at).toLocaleString("en-GB", {
                    day: "numeric", month: "short", year: "numeric",
                    hour: "2-digit", minute: "2-digit",
                  })}
                </time>
              </div>
              {i.subject && (
                <p className="font-display font-semibold mt-1 text-lg leading-snug">{i.subject}</p>
              )}
              <p className="text-sm font-sans-ui text-neutral-800 mt-2 whitespace-pre-wrap leading-relaxed">
                {i.message}
              </p>
              <div className="mt-3 flex items-center gap-3 text-xs font-sans-ui">
                <form action={setInquiryRead}>
                  <input type="hidden" name="id" value={i.id} />
                  <input type="hidden" name="read" value={i.is_read ? "0" : "1"} />
                  <button className="hover:text-accent">
                    {i.is_read ? "Mark unread" : "Mark read"}
                  </button>
                </form>
                <a href={`mailto:${i.email}?subject=Re: ${encodeURIComponent(i.subject || "Your message to Diaspora Dreams")}`} className="hover:text-accent">
                  Reply via email
                </a>
                <form action={removeInquiry} className="ml-auto">
                  <input type="hidden" name="id" value={i.id} />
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
