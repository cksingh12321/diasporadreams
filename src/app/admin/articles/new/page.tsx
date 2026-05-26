import { getAllAuthors } from "@/lib/db";
import { ArticleForm } from "@/components/admin/ArticleForm";

export const dynamic = "force-dynamic";

export default async function NewArticlePage() {
  const authors = await getAllAuthors();
  return (
    <div>
      <h1 className="font-display font-black text-3xl mb-6">New article</h1>
      <ArticleForm authors={authors} />
    </div>
  );
}
