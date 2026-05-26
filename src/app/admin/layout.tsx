import Link from "next/link";
import { auth } from "@/lib/auth";
import { logoutAction } from "./actions";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  const loggedIn = !!session?.user;

  return (
    <div className="min-h-screen bg-paper">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between rule-bottom">
        <Link href="/admin" className="font-display font-black text-2xl flex items-baseline gap-2 leading-none">
          <span>Diaspora</span>
          <span className="text-accent text-base" aria-hidden>✦</span>
          <span className="italic">Dreams</span>
          <span className="text-accent ml-1">/ Editor</span>
        </Link>
        <nav className="flex items-center gap-4 text-sm font-sans-ui">
          <Link href="/" className="hover:text-accent">View site</Link>
          {loggedIn && (
            <>
              <Link href="/admin/articles" className="hover:text-accent">Articles</Link>
              <Link href="/admin/authors" className="hover:text-accent">Authors</Link>
              <Link href="/admin/hall-of-fame" className="hover:text-accent">Hall of Fame</Link>
              <Link href="/admin/subscribers" className="hover:text-accent">Subscribers</Link>
              <form action={logoutAction}>
                <button className="hover:text-accent">Logout ({session.user?.email})</button>
              </form>
            </>
          )}
        </nav>
      </div>
      <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
    </div>
  );
}
