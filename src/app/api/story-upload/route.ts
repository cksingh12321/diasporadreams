import { NextResponse } from "next/server";
import crypto from "node:crypto";
import path from "node:path";
import fs from "node:fs/promises";
import { put } from "@vercel/blob";

/**
 * PUBLIC (unauthenticated) image upload for Diaspora Voices reader submissions.
 *
 * Unlike /api/upload (admin-only), this is open so readers can attach photos to
 * their story. It is deliberately narrow to limit abuse:
 *   - images only (JPEG/PNG/WebP/GIF)
 *   - 8 MB per file
 *   - one file per request (the form uploads each pick sequentially; the client
 *     caps the number per submission)
 * Files land under voices/ in Vercel Blob (public). If this is ever abused,
 * gate it behind a short-lived token or add per-IP rate limiting.
 */
const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
const MAX_BYTES = 8 * 1024 * 1024;

export async function POST(req: Request) {
  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
  }
  if (!ALLOWED.has(file.type)) {
    return NextResponse.json(
      { error: "Please upload an image (JPEG, PNG, WebP or GIF)." },
      { status: 400 }
    );
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json(
      { error: "That image is over 8 MB — please compress it and try again." },
      { status: 400 }
    );
  }

  const ext =
    file.type === "image/jpeg" ? "jpg" :
    file.type === "image/png" ? "png" :
    file.type === "image/webp" ? "webp" : "gif";
  const id = crypto.randomBytes(8).toString("hex");
  const filename = `${Date.now()}-${id}.${ext}`;

  if (process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      const blob = await put(`voices/${filename}`, file, {
        access: "public",
        contentType: file.type,
      });
      return NextResponse.json({ url: blob.url });
    } catch (err) {
      return NextResponse.json(
        { error: `Upload failed: ${(err as Error).message}` },
        { status: 500 }
      );
    }
  }

  // Dev fallback: local disk.
  const buf = Buffer.from(await file.arrayBuffer());
  const dir = path.join(process.cwd(), "public", "uploads", "voices");
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, filename), buf);
  return NextResponse.json({ url: `/uploads/voices/${filename}` });
}
