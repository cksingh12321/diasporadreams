"use client";

import { useRef, useState } from "react";
import { CropDialog } from "./CropDialog";

export function BodyEditor({
  name,
  defaultValue,
}: {
  name: string;
  defaultValue?: string;
}) {
  const ref = useRef<HTMLTextAreaElement | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pendingFile, setPendingFile] = useState<File | null>(null);

  function insertAtCursor(text: string) {
    const ta = ref.current;
    if (!ta) return;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const before = ta.value.slice(0, start);
    const after = ta.value.slice(end);
    const needsNewlineBefore = before.length > 0 && !before.endsWith("\n");
    const block = `${needsNewlineBefore ? "\n\n" : ""}${text}\n\n`;
    ta.value = before + block + after;
    const pos = before.length + block.length;
    ta.setSelectionRange(pos, pos);
    ta.focus();
    ta.dispatchEvent(new Event("input", { bubbles: true }));
  }

  function onPick(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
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
      const alt = filename.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
      insertAtCursor(`![${alt}](${data.url})`);
      setPendingFile(null);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 mb-1">
        <span className="text-sm">Body (Markdown)</span>
        <span className="text-xs text-neutral-500 flex-1">
          Insert as many photos as you like — they appear inline in the article body.
        </span>
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          className="text-xs font-sans-ui border border-rule px-3 py-1 hover:border-accent disabled:opacity-60 rounded-full"
        >
          {uploading ? "Uploading…" : "+ Insert photo"}
        </button>
        <button
          type="button"
          onClick={() => insertAtCursor("![alt text](https://…)")}
          className="text-xs font-sans-ui border border-rule px-3 py-1 hover:border-accent rounded-full"
        >
          + Image URL
        </button>
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onPick} />
      </div>
      <textarea
        ref={ref}
        name={name}
        defaultValue={defaultValue}
        rows={22}
        required
        className="w-full border border-rule px-3 py-2 outline-none focus:border-accent font-mono text-sm rounded-md"
      />
      {error && <p className="text-sm text-accent mt-1">{error}</p>}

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
