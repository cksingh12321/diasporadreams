"use client";

import { useState, useCallback, useEffect } from "react";
import Cropper, { type Area } from "react-easy-crop";

export type AspectPreset = "free" | "16:10" | "4:3" | "1:1" | "3:4";

const PRESETS: { label: string; value: AspectPreset; ratio: number | undefined }[] = [
  { label: "Free",       value: "free",   ratio: undefined },
  { label: "16:10 wide", value: "16:10",  ratio: 16 / 10 },
  { label: "4:3 cover",  value: "4:3",    ratio: 4 / 3 },
  { label: "1:1 square", value: "1:1",    ratio: 1 },
  { label: "3:4 portrait", value: "3:4",  ratio: 3 / 4 },
];

/** Crop a source image (object-URL or remote URL) to the given pixel area, return a JPEG Blob */
async function cropToBlob(
  imageSrc: string,
  area: Area,
  maxWidth = 2000,
  quality = 0.88
): Promise<Blob> {
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.crossOrigin = "anonymous";
    el.onload = () => resolve(el);
    el.onerror = reject;
    el.src = imageSrc;
  });

  // Scale down very large images so output is reasonable
  const scale = area.width > maxWidth ? maxWidth / area.width : 1;
  const outW = Math.round(area.width * scale);
  const outH = Math.round(area.height * scale);

  const canvas = document.createElement("canvas");
  canvas.width = outW;
  canvas.height = outH;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D context unavailable");
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, area.x, area.y, area.width, area.height, 0, 0, outW, outH);

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("toBlob failed"))),
      "image/jpeg",
      quality
    );
  });
}

export function CropDialog({
  file,
  defaultAspect = "16:10",
  onCancel,
  onConfirm,
}: {
  file: File;
  defaultAspect?: AspectPreset;
  onCancel: () => void;
  onConfirm: (blob: Blob, suggestedName: string) => void | Promise<void>;
}) {
  const [src, setSrc] = useState<string>("");
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [aspect, setAspect] = useState<AspectPreset>(defaultAspect);
  const [pixelArea, setPixelArea] = useState<Area | null>(null);
  const [working, setWorking] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    const url = URL.createObjectURL(file);
    setSrc(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const onComplete = useCallback((_: Area, areaPx: Area) => {
    setPixelArea(areaPx);
  }, []);

  const ratio = PRESETS.find((p) => p.value === aspect)?.ratio;

  async function confirm() {
    if (!pixelArea) return;
    setWorking(true);
    setErr(null);
    try {
      const blob = await cropToBlob(src, pixelArea);
      const baseName = file.name.replace(/\.[^.]+$/, "") || "cropped";
      await onConfirm(blob, `${baseName}.jpg`);
    } catch (e) {
      setErr((e as Error).message || "Could not crop image");
    } finally {
      setWorking(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" role="dialog" aria-modal>
      <div className="bg-paper rounded-lg shadow-xl max-w-3xl w-full overflow-hidden flex flex-col">
        <header className="flex items-center justify-between px-5 py-3 border-b border-rule">
          <h3 className="font-display font-black text-xl">Crop &amp; adjust</h3>
          <button
            type="button"
            onClick={onCancel}
            className="text-sm font-sans-ui text-neutral-500 hover:text-accent"
          >
            ✕ Close
          </button>
        </header>

        {/* Crop surface */}
        <div className="relative bg-neutral-900" style={{ height: "min(60vh, 480px)" }}>
          {src && (
            <Cropper
              image={src}
              crop={crop}
              zoom={zoom}
              aspect={ratio}
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onCropComplete={onComplete}
              showGrid
              restrictPosition
            />
          )}
        </div>

        {/* Controls */}
        <div className="px-5 py-4 flex flex-wrap items-center gap-4 border-t border-rule font-sans-ui">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs uppercase tracking-wider text-neutral-500">Ratio</span>
            {PRESETS.map((p) => (
              <button
                key={p.value}
                type="button"
                onClick={() => setAspect(p.value)}
                className={`text-xs px-3 py-1 rounded-full border ${aspect === p.value ? "bg-ink text-paper border-ink" : "border-rule hover:border-ink"}`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 ml-auto">
            <span className="text-xs uppercase tracking-wider text-neutral-500">Zoom</span>
            <input
              type="range"
              min={1}
              max={4}
              step={0.05}
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              className="w-40 accent-accent"
            />
          </label>
        </div>

        {err && <p className="px-5 pb-2 text-sm text-accent">{err}</p>}

        <footer className="px-5 py-3 border-t border-rule flex items-center justify-between gap-2 bg-paper">
          <p className="text-xs text-neutral-500">
            Drag to position. Use the slider or trackpad to zoom. Choose an aspect ratio above.
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 border border-rule hover:border-accent text-sm rounded-full"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={confirm}
              disabled={working || !pixelArea}
              className="px-5 py-2 bg-ink text-paper hover:bg-accent disabled:opacity-60 text-sm font-semibold rounded-full"
            >
              {working ? "Cropping…" : "Crop & upload →"}
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
