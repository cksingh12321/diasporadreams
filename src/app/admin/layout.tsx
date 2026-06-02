import Link from "next/link";
import { auth } from "@/lib/auth";
import { logoutAction } from "./actions";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  const loggedIn = !!session?.user;

  return (
    <div className="min-h-screen bg-paper">
      <div className="max-w-6xl mx-auto px-4 py-4 rule-bottom flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        {/* Wordmark — compact on mobile so the nav fits below it */}
        <Link
          href="/admin"
          className="font-display font-black text-xl md:text-2xl flex items-baseline gap-1.5 md:gap-2 leading-none flex-wrap"
        >
          <span>Diaspora</span>
          <span className="text-accent text-sm md:text-base" aria-hidden>✦</span>
          <span className="italic">Dreams</span>
          <span className="text-accent ml-1 text-sm md:text-base">/ Editor</span>
        </Link>

        {/* Nav — horizontally scrolls on small phones rather than wrapping into the wordmark */}
        <nav className="flex items-center gap-3 md:gap-4 text-sm font-sans-ui overflow-x-auto -mx-4 px-4 md:mx-0 md:px-0 md:overflow-visible whitespace-nowrap">
          <Link href="/" className="hover:text-accent shrink-0">View site</Link>
          {loggedIn && (
            <>
              <Link href="/admin/articles" className="hover:text-accent shrink-0">Articles</Link>
              <Link href="/admin/authors" className="hover:text-accent shrink-0">Authors</Link>
              <Link href="/admin/hall-of-fame" className="hover:text-accent shrink-0">Hall of Fame</Link>
              <Link href="/admin/subscribers" className="hover:text-accent shrink-0">Subscribers</Link>
              <Link href="/admin/inquiries" className="hover:text-accent shrink-0">Inbox</Link>
              <form action={logoutAction} className="shrink-0">
                <button className="hover:text-accent">
                  <span className="md:hidden">Logout</span>
                  <span className="hidden md:inline">Logout ({session.user?.email})</span>
                </button>
              </form>
            </>
          )}
        </nav>
      </div>
      <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
    </div>
  );
}
