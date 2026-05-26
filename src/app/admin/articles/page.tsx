import Link from "next/link";
import { getAllArticlesAdmin } from "@/lib/db";
import { deleteArticle } from "../actions";
import { DESK_NAMES, type DeskSlug } from "@/lib/desks";

export const dynamic = "force-dynamic";

export default async function AdminArticles() {
  const articles = await getAllArticlesAdmin();

  return (
    <div>
      <div className="flex items-baseline justify-between mb-6">
        <h1 className="font-display font-black text-3xl">Articles</h1>
        <Link href="/admin/articles/new" className="bg-ink text-paper px-4 py-2 hover:bg-accent font-sans-ui text-sm">+ New article</Link>
      </div>

      {articles.length === 0 ? (
        <p className="text-neutral-500 font-sans-ui">No articles yet.</p>
      ) : (
        <table className="w-full text-sm font-sans-ui">
          <thead className="rule-bottom text-left">
            <tr className="text-xs uppercase tracking-wider text-neutral-500">
              <th className="py-2 pr-2">Title</th>
              <th className="py-2 px-2">Desk</th>
              <th className="py-2 px-2">Author</th>
              <th className="py-2 px-2">Status</th>
              <th className="py-2 px-2">Flags</th>
              <th className="py-2 px-2">Updated</th>
              <th className="py-2 pl-2 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {articles.map((a) => (
              <tr key={a.id} className="border-b border-rule">
                <td className="py-2 pr-2">
                  <Link href={`/admin/articles/${a.id}/edit`} className="font-display font-semibold hover:text-accent">
                    {a.title}
                  </Link>
                </td>
                <td className="py-2 px-2">{DESK_NAMES[a.desk as DeskSlug] || a.desk}</td>
                <td className="py-2 px-2">{a.author_name || "—"}</td>
                <td className="py-2 px-2">
                  <span className={a.status === "published" ? "text-green-700" : "text-neutral-500"}>{a.status}</span>
                </td>
                <td className="py-2 px-2 text-xs">
                  {a.is_cover ? <span className="bg-accent text-paper px-1 mr-1">cover</span> : null}
                  {a.is_in_conversation ? <span className="bg-ink text-paper px-1">interview</span> : null}
                </td>
                <td className="py-2 px-2 text-xs text-neutral-500">
                  {new Date(a.updated_at).toLocaleDateString("en-GB")}
                </td>
                <td className="py-2 pl-2 text-right">
                  <div className="inline-flex gap-2">
                    {a.status === "published" && (
                      <Link href={`/article/${a.slug}`} className="text-xs hover:text-accent">View</Link>
                    )}
                    <Link href={`/admin/articles/${a.id}/edit`} className="text-xs hover:text-accent">Edit</Link>
                    <form action={deleteArticle}>
                      <input type="hidden" name="id" value={a.id} />
                      <button className="text-xs text-accent hover:underline">Delete</button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
