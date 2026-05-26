import { notFound } from "next/navigation";
import { getArticleAdmin, getAllAuthors } from "@/lib/db";
import { ArticleForm } from "@/components/admin/ArticleForm";

export const dynamic = "force-dynamic";

export default async function EditArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const article = await getArticleAdmin(Number(id));
  if (!article) notFound();
  const authors = await getAllAuthors();
  return (
    <div>
      <h1 className="font-display font-black text-3xl mb-6">Edit article</h1>
      <ArticleForm article={article} authors={authors} />
    </div>
  );
}
