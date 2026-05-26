"use client";

import { useRef, useState } from "react";
import { CropDialog } from "./CropDialog";
import type { GalleryItem } from "@/lib/gallery";

export function GalleryEditor({
  name,
  defaultValue,
}: {
  name: string;
  defaultValue?: GalleryItem[];
}) {
  const [items, setItems] = useState<GalleryItem[]>(defaultValue || []);
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  function onPick(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    setError(null);
    setPendingFile(f);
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
      setItems((prev) => [...prev, { url: data.url, caption: "" }]);
      setPendingFile(null);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setUploading(false);
    }
  }

  function setCaption(idx: number, caption: string) {
    setItems((prev) => prev.map((it, i) => (i === idx ? { ...it, caption } : it)));
  }
  function remove(idx: number) {
    setItems((prev) => prev.filter((_, i) => i !== idx));
  }
  function move(idx: number, dir: -1 | 1) {
    const next = idx + dir;
    if (next < 0 || next >= items.length) return;
    setItems((prev) => {
      const copy = [...prev];
      const [it] = copy.splice(idx, 1);
      copy.splice(next, 0, it);
      return copy;
    });
  }

  return (
    <div>
      {/* Hidden field that the form action reads */}
      <input type="hidden" name={name} value={JSON.stringify(items)} />

      <div className="flex flex-wrap items-center gap-2 mb-2">
        <span className="text-sm">Photo gallery</span>
        <span className="text-xs text-neutral-500 flex-1">
          Optional extra photos shown after the article body. Add as many as you like — crop each one.
        </span>
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          className="text-xs font-sans-ui border border-rule px-3 py-1 rounded-full hover:border-accent disabled:opacity-60"
        >
          {uploading ? "Uploading…" : "+ Add photo"}
        </button>
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onPick} />
      </div>

      {error && <p className="text-sm text-accent mb-2">{error}</p>}

      {items.length === 0 ? (
        <p className="text-sm text-neutral-500 font-sans-ui border border-dashed border-rule rounded-md p-6 text-center">
          No gallery photos yet. Click <strong>+ Add photo</strong> to attach one.
        </p>
      ) : (
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {items.map((it, idx) => (
            <li key={it.url + idx} className="border border-rule rounded-md p-2 bg-paper">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={it.url} alt="" className="w-full aspect-[16/10] object-cover rounded" />
              <input
                type="text"
                value={it.caption || ""}
                onChange={(e) => setCaption(idx, e.target.value)}
                placeholder="Caption (optional)"
                className="mt-2 w-full text-sm border border-rule px-2 py-1 rounded focus:border-accent outline-none"
              />
              <div className="mt-2 flex items-center gap-2 text-xs font-sans-ui">
                <button type="button" onClick={() => move(idx, -1)} disabled={idx === 0} className="px-2 py-0.5 border border-rule rounded hover:border-ink disabled:opacity-40" aria-label="Move up">↑</button>
                <button type="button" onClick={() => move(idx, +1)} disabled={idx === items.length - 1} className="px-2 py-0.5 border border-rule rounded hover:border-ink disabled:opacity-40" aria-label="Move down">↓</button>
                <span className="text-neutral-500 ml-1">#{idx + 1}</span>
                <button type="button" onClick={() => remove(idx)} className="ml-auto text-accent hover:underline">Remove</button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {pendingFile && (
        <CropDialog
          file={pendingFile}
          defaultAspect="16:10"
          onCancel={() => setPendingFile(null)}
          onConfirm={uploadBlob}
        />
      )}
    </div>
  );
}
