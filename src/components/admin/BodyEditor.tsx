"use client";

import { useRef, useState } from "react";
import { CropDialog } from "./CropDialog";

type PendingFigure = { url: string; alt: string; caption: string };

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
  // After a successful upload, holds the URL so the user can write
  // alt text and a caption before the figure is inserted.
  const [pendingFigure, setPendingFigure] = useState<PendingFigure | null>(null);
  const [showUrlForm, setShowUrlForm] = useState(false);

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

  function buildFigure(f: PendingFigure): string {
    const altAttr = f.alt.replace(/"/g, "&quot;");
    const cap = f.caption.trim();
    return (
      `<figure>\n` +
      `<img src="${f.url}" alt="${altAttr}" />\n` +
      (cap ? `<figcaption>${cap}</figcaption>\n` : ``) +
      `</figure>`
    );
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
      const guessedAlt = filename.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
      setPendingFile(null);
      // Pop the caption form pre-filled with a sensible alt-text guess.
      setPendingFigure({ url: data.url, alt: guessedAlt, caption: "" });
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setUploading(false);
    }
  }

  function confirmFigure() {
    if (!pendingFigure) return;
    insertAtCursor(buildFigure(pendingFigure));
    setPendingFigure(null);
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 mb-1">
        <span className="text-sm">Body (Markdown)</span>
        <span className="text-xs text-neutral-500 flex-1">
          Use <strong>+ Insert figure</strong> to drop a captioned photo
          anywhere in the body. Place the cursor where you want it first.
        </span>
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          className="text-xs font-sans-ui border border-rule px-3 py-1 hover:border-accent disabled:opacity-60 rounded-full"
        >
          {uploading ? "Uploading…" : "+ Insert figure"}
        </button>
        <button
          type="button"
          onClick={() => setShowUrlForm(true)}
          className="text-xs font-sans-ui border border-rule px-3 py-1 hover:border-accent rounded-full"
        >
          + Insert from URL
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

      {/* Caption form for uploaded figures */}
      {pendingFigure && (
        <FigureCaptionDialog
          figure={pendingFigure}
          onChange={setPendingFigure}
          onCancel={() => setPendingFigure(null)}
          onConfirm={confirmFigure}
        />
      )}

      {/* URL + caption form for external images */}
      {showUrlForm && (
        <UrlFigureDialog
          onCancel={() => setShowUrlForm(false)}
          onConfirm={(f) => {
            insertAtCursor(buildFigure(f));
            setShowUrlForm(false);
          }}
        />
      )}
    </div>
  );
}

function FigureCaptionDialog({
  figure,
  onChange,
  onCancel,
  onConfirm,
}: {
  figure: PendingFigure;
  onChange: (f: PendingFigure) => void;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-ink/55 backdrop-blur-sm px-4">
      <div className="bg-paper rounded-md shadow-2xl max-w-lg w-full p-5 font-sans-ui">
        <p className="font-display font-bold text-xl mb-1">Add caption</p>
        <p className="text-xs text-neutral-500 mb-4">
          The caption appears beneath the photo. Include the photographer
          attribution at the end — e.g. <em>Photo: Name / Source.</em>
        </p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={figure.url}
          alt=""
          className="w-full max-h-56 object-cover rounded-md border border-rule mb-4"
        />
        <label className="block mb-3">
          <span className="text-xs">Alt text (for screen readers)</span>
          <input
            type="text"
            value={figure.alt}
            onChange={(e) => onChange({ ...figure, alt: e.target.value })}
            className="mt-1 w-full border border-rule px-3 py-2 outline-none focus:border-accent rounded-md text-sm"
            placeholder="Describe what is in the photo"
          />
        </label>
        <label className="block mb-4">
          <span className="text-xs">Caption (optional)</span>
          <textarea
            value={figure.caption}
            onChange={(e) => onChange({ ...figure, caption: e.target.value })}
            rows={3}
            className="mt-1 w-full border border-rule px-3 py-2 outline-none focus:border-accent rounded-md text-sm"
            placeholder="e.g. The Indira Gandhi International Airport. Photo: Zoshua Colah / Unsplash."
          />
        </label>
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-sm border border-rule hover:border-accent rounded-md"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-2 text-sm bg-ink text-paper hover:bg-accent rounded-md font-semibold"
          >
            Insert figure
          </button>
        </div>
      </div>
    </div>
  );
}

function UrlFigureDialog({
  onCancel,
  onConfirm,
}: {
  onCancel: () => void;
  onConfirm: (f: PendingFigure) => void;
}) {
  const [url, setUrl] = useState("");
  const [alt, setAlt] = useState("");
  const [caption, setCaption] = useState("");
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-ink/55 backdrop-blur-sm px-4">
      <div className="bg-paper rounded-md shadow-2xl max-w-lg w-full p-5 font-sans-ui">
        <p className="font-display font-bold text-xl mb-1">Insert figure from URL</p>
        <p className="text-xs text-neutral-500 mb-4">
          Paste an image URL (Unsplash, Wikimedia, or our own Vercel Blob).
          Add a caption with photographer credit.
        </p>
        <label className="block mb-3">
          <span className="text-xs">Image URL</span>
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="mt-1 w-full border border-rule px-3 py-2 outline-none focus:border-accent rounded-md text-sm font-mono"
            placeholder="https://images.unsplash.com/photo-…"
            autoFocus
          />
        </label>
        {url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={url}
            alt=""
            className="w-full max-h-48 object-cover rounded-md border border-rule mb-3"
          />
        )}
        <label className="block mb-3">
          <span className="text-xs">Alt text</span>
          <input
            type="text"
            value={alt}
            onChange={(e) => setAlt(e.target.value)}
            className="mt-1 w-full border border-rule px-3 py-2 outline-none focus:border-accent rounded-md text-sm"
            placeholder="Describe what is in the photo"
          />
        </label>
        <label className="block mb-4">
          <span className="text-xs">Caption (optional)</span>
          <textarea
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            rows={3}
            className="mt-1 w-full border border-rule px-3 py-2 outline-none focus:border-accent rounded-md text-sm"
            placeholder="e.g. Toronto skyline. Photo: Biha / Wikimedia Commons, CC BY-SA 4.0."
          />
        </label>
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-sm border border-rule hover:border-accent rounded-md"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onConfirm({ url, alt, caption })}
            disabled={!url}
            className="px-4 py-2 text-sm bg-ink text-paper hover:bg-accent rounded-md font-semibold disabled:opacity-50"
          >
            Insert figure
          </button>
        </div>
      </div>
    </div>
  );
}
