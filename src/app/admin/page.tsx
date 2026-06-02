import Link from "next/link";
import { getDashboardCounts } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const { articleCount, publishedCount, authorCount, hofCount, subCount, inquiryCount, unreadInquiryCount } = await getDashboardCounts();

  const cards = [
    { label: "Articles", value: `${publishedCount} / ${articleCount}`, hint: "published / total", href: "/admin/articles" },
    { label: "Authors", value: String(authorCount), hint: "in the byline directory", href: "/admin/authors" },
    { label: "Hall of Fame", value: String(hofCount), hint: "inductees", href: "/admin/hall-of-fame" },
    { label: "Subscribers", value: String(subCount), hint: "on The Monthly", href: "/admin/subscribers" },
    { label: "Inbox", value: `${unreadInquiryCount} / ${inquiryCount}`, hint: "unread / total", href: "/admin/inquiries" },
  ];

  return (
    <div>
      <h1 className="font-display font-black text-3xl mb-6">Newsroom</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((c) => (
          <Link
            key={c.label}
            href={c.href}
            className="block border border-rule p-6 hover:border-accent transition"
          >
            <p className="eyebrow">{c.label}</p>
            <p className="font-display font-black text-4xl mt-2">{c.value}</p>
            <p className="text-xs font-sans-ui text-neutral-500 mt-1">{c.hint}</p>
          </Link>
        ))}
      </div>
      <div className="mt-10 grid sm:grid-cols-3 gap-4 font-sans-ui text-sm">
        <Link href="/admin/articles/new" className="border border-ink px-4 py-3 text-center hover:bg-ink hover:text-paper transition">+ New article</Link>
        <Link href="/admin/authors/new" className="border border-ink px-4 py-3 text-center hover:bg-ink hover:text-paper transition">+ New author</Link>
        <Link href="/admin/hall-of-fame/new" className="border border-ink px-4 py-3 text-center hover:bg-ink hover:text-paper transition">+ New inductee</Link>
      </div>
    </div>
  );
}
