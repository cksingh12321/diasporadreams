import { notFound } from "next/navigation";
import { getHallOfFame } from "@/lib/db";
import { HallOfFameForm } from "@/components/admin/HallOfFameForm";

export const dynamic = "force-dynamic";

export default async function EditHallOfFamePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const inductee = await getHallOfFame(Number(id));
  if (!inductee) notFound();
  return (
    <div>
      <h1 className="font-display font-black text-3xl mb-6">Edit inductee</h1>
      <HallOfFameForm inductee={inductee} />
    </div>
  );
}
