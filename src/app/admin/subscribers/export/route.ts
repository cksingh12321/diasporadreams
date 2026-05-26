import { auth } from "@/lib/auth";
import { getAllSubscribers } from "@/lib/db";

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

  const subs = await getAllSubscribers();
  const headers = ["id", "email", "name", "source", "subscribed_at"];
  const lines = [headers.join(",")];
  for (const s of subs) {
    lines.push([
      csvEscape(s.id),
      csvEscape(s.email),
      csvEscape(s.name),
      csvEscape(s.source),
      csvEscape(s.subscribed_at),
    ].join(","));
  }
  const body = lines.join("\n");
  const today = new Date().toISOString().slice(0, 10);
  return new Response(body, {
    status: 200,
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": `attachment; filename="diaspora-dreams-subscribers-${today}.csv"`,
    },
  });
}
