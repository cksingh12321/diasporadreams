import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import path from "node:path";
import fs from "node:fs/promises";
import crypto from "node:crypto";
import { put } from "@vercel/blob";

const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
const MAX_BYTES = 8 * 1024 * 1024;

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
  }
  if (!ALLOWED.has(file.type)) {
    return NextResponse.json({ error: `Unsupported type: ${file.type}` }, { status: 400 });
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: `File too large (>${MAX_BYTES} bytes)` }, { status: 400 });
  }

  const ext =
    file.type === "image/jpeg" ? "jpg" :
    file.type === "image/png" ? "png" :
    file.type === "image/webp" ? "webp" : "gif";
  const id = crypto.randomBytes(8).toString("hex");
  const filename = `${Date.now()}-${id}.${ext}`;

  // Production: Vercel Blob (when BLOB_READ_WRITE_TOKEN is configured)
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      const blob = await put(`uploads/${filename}`, file, {
        access: "public",
        contentType: file.type,
      });
      return NextResponse.json({ url: blob.url });
    } catch (err) {
      return NextResponse.json(
        { error: `Vercel Blob upload failed: ${(err as Error).message}` },
        { status: 500 }
      );
    }
  }

  // Dev: write to local disk
  const buf = Buffer.from(await file.arrayBuffer());
  const uploadsDir = path.join(process.cwd(), "public", "uploads");
  await fs.mkdir(uploadsDir, { recursive: true });
  await fs.writeFile(path.join(uploadsDir, filename), buf);
  return NextResponse.json({ url: `/uploads/${filename}` });
}
