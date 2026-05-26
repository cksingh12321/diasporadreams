import { notFound } from "next/navigation";
import { getAuthor } from "@/lib/db";
import { AuthorForm } from "@/components/admin/AuthorForm";

export const dynamic = "force-dynamic";

export default async function EditAuthorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const author = await getAuthor(Number(id));
  if (!author) notFound();
  return (
    <div>
      <h1 className="font-display font-black text-3xl mb-6">Edit author</h1>
      <AuthorForm author={author} />
    </div>
  );
}
