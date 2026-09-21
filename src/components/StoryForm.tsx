"use client";

/**
 * Diaspora Voices submission form.
 *
 * Reuses the contact-form server action (submitInquiry) with a fixed
 * category "diaspora-voices" and source "diaspora-voices", so submissions
 * land in the existing /admin/inquiries inbox — protected by the same
 * honeypot + content spam filter.
 *
 * Photos: readers can attach images. Each pick uploads to /api/story-upload
 * (public, guarded: images only, 8 MB each) and returns a Blob URL; only the
 * URLs travel with the form (packed into `message`), so there's no server-
 * action body-size limit. Structured fields + photo links are packed into the
 * `message` field so no DB schema change is needed.
 *
 * Editorially gated: nothing here publishes automatically.
 */
import { useActionState, useState } from "react";
import { submitInquiry, type ContactState } from "@/lib/contact-actions";

const initial: ContactState = {};
const MAX_PHOTOS = 10;

type Photo = { url: string; name: string };

export function StoryForm() {
  const [state, action, pending] = useActionState(submitInquiry, initial);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [uploading, setUploading] = useState(0);
  const [photoError, setPhotoError] = useState<string | null>(null);

  if (state.ok) {
    return (
      <div className="border border-rule rounded-md p-8 text-center bg-paper">
        <p className="font-display font-bold text-2xl text-accent">
          Thank you — your story is with our editors.
        </p>
        <p className="mt-3 text-sm font-sans-ui text-neutral-600 leading-relaxed max-w-md mx-auto">
          We read every submission. If we&apos;d like to publish yours, we&apos;ll email
          you first — with any light edits — before it goes live. Thank you for
          trusting us with it.
        </p>
      </div>
    );
  }

  async function onPickPhotos(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || []);
    e.target.value = ""; // allow re-picking the same file
    if (!files.length) return;
    setPhotoError(null);

    const room = MAX_PHOTOS - photos.length;
    if (room <= 0) {
      setPhotoError(`You can attach up to ${MAX_PHOTOS} photos.`);
      return;
    }
    const toUpload = files.slice(0, room);
    if (files.length > room) {
      setPhotoError(`Only the first ${room} photo(s) were added — ${MAX_PHOTOS} is the limit.`);
    }

    for (const file of toUpload) {
      if (!file.type.startsWith("image/")) {
        setPhotoError("Please choose image files only.");
        continue;
      }
      setUploading((n) => n + 1);
      try {
        const fd = new FormData();
        fd.append("file", file, file.name);
        const res = await fetch("/api/story-upload", { method: "POST", body: fd });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Upload failed");
        setPhotos((prev) => [...prev, { url: data.url, name: file.name }]);
      } catch (err) {
        setPhotoError((err as Error).message);
      } finally {
        setUploading((n) => n - 1);
      }
    }
  }

  function removePhoto(url: string) {
    setPhotos((prev) => prev.filter((p) => p.url !== url));
  }

  // Pack structured fields + photo links into the message before submit.
  function packMessage(form: HTMLFormElement) {
    const from = (form.elements.namedItem("from") as HTMLInputElement)?.value || "—";
    const story = (form.elements.namedItem("story") as HTMLTextAreaElement)?.value || "";
    const parts = [`Writing from: ${from}`, "", "--- Story ---", story];
    if (photos.length) {
      parts.push("", `--- Photos (${photos.length}) ---`, ...photos.map((p) => p.url));
    }
    const messageField = form.elements.namedItem("message") as HTMLTextAreaElement;
    if (messageField) messageField.value = parts.join("\n");
  }

  return (
    <form
      action={action}
      onSubmit={(e) => packMessage(e.currentTarget)}
      className="space-y-5 font-sans-ui"
    >
      <input type="hidden" name="category" value="diaspora-voices" />
      <input type="hidden" name="source" value="diaspora-voices" />
      {/* honeypot */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      {/* packed payload — written by packMessage() on submit */}
      <input type="hidden" name="message" defaultValue="" />

      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm">Your name <span className="text-accent">*</span> <span className="text-neutral-500">(for the byline)</span></span>
          <input
            type="text"
            name="name"
            required
            autoComplete="name"
            className="mt-1 w-full border border-rule px-3 py-2 rounded-md outline-none focus:border-accent"
          />
        </label>
        <label className="block">
          <span className="text-sm">Email <span className="text-accent">*</span></span>
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            className="mt-1 w-full border border-rule px-3 py-2 rounded-md outline-none focus:border-accent"
          />
        </label>
      </div>

      <label className="block">
        <span className="text-sm">Where you&apos;re writing from</span>
        <input
          type="text"
          name="from"
          placeholder="e.g. Toronto, originally from Ludhiana"
          className="mt-1 w-full border border-rule px-3 py-2 rounded-md outline-none focus:border-accent"
        />
      </label>

      <label className="block">
        <span className="text-sm">A title for your story <span className="text-neutral-500">(optional — we can help)</span></span>
        <input
          type="text"
          name="subject"
          maxLength={200}
          placeholder="What you'd call it"
          className="mt-1 w-full border border-rule px-3 py-2 rounded-md outline-none focus:border-accent"
        />
      </label>

      <label className="block">
        <span className="text-sm">Your story <span className="text-accent">*</span></span>
        <textarea
          name="story"
          required
          rows={10}
          maxLength={6000}
          placeholder="Tell it in your own words — no need to polish. A few hundred words is plenty. Pick one of the prompts above, or just start where the story starts."
          className="mt-1 w-full border border-rule px-3 py-2 rounded-md outline-none focus:border-accent"
        />
      </label>

      {/* Photos — optional, up to MAX_PHOTOS, uploaded to /api/story-upload */}
      <div className="block">
        <span className="text-sm">
          Photos <span className="text-neutral-500">(optional — the family, the object, the place; up to {MAX_PHOTOS})</span>
        </span>
        {photos.length > 0 && (
          <div className="mt-2 grid grid-cols-3 sm:grid-cols-4 gap-3">
            {photos.map((p) => (
              <div key={p.url} className="relative group">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.url}
                  alt={p.name}
                  className="w-full h-24 object-cover rounded-md border border-rule"
                />
                <button
                  type="button"
                  onClick={() => removePhoto(p.url)}
                  aria-label={`Remove ${p.name}`}
                  className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-ink text-paper text-sm leading-none flex items-center justify-center shadow hover:bg-accent"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
        {photos.length < MAX_PHOTOS && (
          <label className="mt-2 inline-flex items-center gap-2 text-sm border border-rule px-4 py-2 rounded-md cursor-pointer hover:border-accent">
            {uploading > 0 ? `Uploading… (${uploading})` : (photos.length ? "Add more photos" : "Add photos")}
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={onPickPhotos}
              className="hidden"
              disabled={uploading > 0}
            />
          </label>
        )}
        {photoError && <p className="mt-1 text-sm text-accent">{photoError}</p>}
        <p className="mt-1 text-xs text-neutral-500">
          JPEG, PNG, WebP or GIF, up to 8&nbsp;MB each. Please only upload photos you have the right to share.
        </p>
      </div>

      {/* Consent — required. Grants DD the right to edit and publish. */}
      <label className="flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          required
          className="mt-1 h-4 w-4 shrink-0 accent-[#c62f20]"
        />
        <span className="text-sm text-neutral-700">
          <span className="text-accent">*</span> This is my own story, and the photos are mine to share.
          I give Diaspora Dreams permission to edit and publish them with my name. I understand it may be
          edited for length and clarity, and that not every story can be published.
        </span>
      </label>

      {/* Newsletter opt-in — unchecked by default. */}
      <label className="flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          name="subscribe"
          value="on"
          className="mt-1 h-4 w-4 shrink-0 accent-[#c62f20]"
        />
        <span className="text-sm text-neutral-700">
          Also add me to <em>The Monthly</em> — one email a month with the cover story,
          an interview, and the diaspora news you missed. Unsubscribe any time.
        </span>
      </label>

      {state.error && <p className="text-sm text-accent">{state.error}</p>}

      <div className="flex items-center justify-between gap-4 flex-wrap">
        <p className="text-xs font-sans-ui text-neutral-500 max-w-md leading-relaxed">
          We only use your email to reply about your story (and, if you tick the box, the
          newsletter). We never share it. See our{" "}
          <a href="/privacy" className="underline underline-offset-2 hover:text-accent">
            Privacy Policy
          </a>.
        </p>
        <button
          type="submit"
          disabled={pending || uploading > 0}
          className="bg-ink text-paper rounded-full px-6 py-2.5 hover:bg-accent disabled:opacity-60 font-semibold whitespace-nowrap"
        >
          {pending ? "Sending…" : uploading > 0 ? "Uploading photos…" : "Share my story →"}
        </button>
      </div>
    </form>
  );
}
