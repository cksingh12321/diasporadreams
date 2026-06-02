import { auth } from "@/lib/auth";
import { getAllInquiries } from "@/lib/db";

export const dynamic = "force-dynamic";

function csvEscape(value: string | number | null | undefined): string {
  if (value === null || value === undefined) return "";
  const s = String(value);
  if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

export async function GET() {
  const session = await auth();
  if (!session?.user) return new Response("Unauthorized", { status: 401 });

  const items = await getAllInquiries();
  const headers = ["id", "created_at", "category", "name", "email", "subject", "message", "source"];
  const lines = [headers.join(",")];
  for (const i of items) {
    lines.push([
      csvEscape(i.id),
      csvEscape(i.created_at),
      csvEscape(i.category),
      csvEscape(i.name),
      csvEscape(i.email),
      csvEscape(i.subject),
      csvEscape(i.message),
      csvEscape(i.source),
    ].join(","));
  }
  const body = lines.join("\n");
  const today = new Date().toISOString().slice(0, 10);
  return new Response(body, {
    status: 200,
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": `attachment; filename="diaspora-dreams-inquiries-${today}.csv"`,
    },
  });
}
