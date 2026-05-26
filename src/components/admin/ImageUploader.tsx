"use client";

import { useState } from "react";
import { CropDialog, type AspectPreset } from "./CropDialog";

export function ImageUploader({
  name,
  defaultValue,
  label = "Image URL",
  defaultAspect = "16:10",
}: {
  name: string;
  defaultValue?: string | null;
  label?: string;
  defaultAspect?: AspectPreset;
}) {
  const [url, setUrl] = useState(defaultValue || "");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pendingFile, setPendingFile] = useState<File | null>(null);

  function onPick(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = ""; // reset so picking the same file again still fires
    if (!file) return;
    setError(null);
    setPendingFile(file);
  }

  async function uploadBlob(blob: Blob, filename: string) {
    setUploading(true);
    setError(null);
    try {
      const fd = new FormData();
      fd.append("file", blob, filename);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      setUrl(data.url);
      setPendingFile(null);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      <label className="block text-sm mb-1">{label}</label>
      <div className="flex gap-2 items-center">
        <input
          type="text"
          name={name}
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="/uploads/… or https://…"
          className="flex-1 border border-rule px-3 py-2 outline-none focus:border-accent rounded-md"
        />
        <label className="text-xs font-sans-ui border border-rule px-3 py-2 cursor-pointer hover:border-accent rounded-md whitespace-nowrap">
          {uploading ? "Uploading…" : "Upload & crop"}
          <input type="file" accept="image/*" onChange={onPick} className="hidden" disabled={uploading} />
        </label>
      </div>
      {error && <p className="text-sm text-accent mt-1">{error}</p>}
      {url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={url} alt="preview" className="mt-2 max-h-48 border border-rule rounded-md" />
      )}

      {pendingFile && (
        <CropDialog
          file={pendingFile}
          defaultAspect={defaultAspect}
          onCancel={() => setPendingFile(null)}
          onConfirm={uploadBlob}
        />
      )}
    </div>
  );
}
