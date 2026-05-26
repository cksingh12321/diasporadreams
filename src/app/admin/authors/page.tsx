import Link from "next/link";
import { getAllAuthors } from "@/lib/db";
import { deleteAuthor } from "../actions";

export const dynamic = "force-dynamic";

export default async function AdminAuthors() {
  const authors = await getAllAuthors();
  return (
    <div>
      <div className="flex items-baseline justify-between mb-6">
        <h1 className="font-display font-black text-3xl">Authors</h1>
        <Link href="/admin/authors/new" className="bg-ink text-paper px-4 py-2 hover:bg-accent font-sans-ui text-sm">+ New author</Link>
      </div>

      {authors.length === 0 ? (
        <p className="text-neutral-500 font-sans-ui">No authors yet.</p>
      ) : (
        <ul className="divide-y divide-rule">
          {authors.map((a) => (
            <li key={a.id} className="py-4 flex items-center gap-4">
              {a.photo_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={a.photo_url} alt={a.name} className="w-12 h-12 rounded-full object-cover" />
              ) : (
                <div className="w-12 h-12 rounded-full bg-rule flex items-center justify-center font-display">
                  {a.name.charAt(0)}
                </div>
              )}
              <div className="flex-1">
                <Link href={`/admin/authors/${a.id}/edit`} className="font-display font-semibold hover:text-accent">
                  {a.name}
                </Link>
                <p className="text-xs font-sans-ui text-neutral-500">/author/{a.slug}</p>
              </div>
              <div className="flex gap-3 text-xs font-sans-ui">
                <Link href={`/author/${a.slug}`} className="hover:text-accent">View</Link>
                <Link href={`/admin/authors/${a.id}/edit`} className="hover:text-accent">Edit</Link>
                <form action={deleteAuthor}>
                  <input type="hidden" name="id" value={a.id} />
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
