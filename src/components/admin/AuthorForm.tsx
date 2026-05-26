"use client";

import { useActionState } from "react";
import { saveAuthor } from "@/app/admin/actions";
import { ImageUploader } from "./ImageUploader";
import type { Author } from "@/lib/db";

export function AuthorForm({ author }: { author?: Author }) {
  const [state, action, pending] = useActionState(saveAuthor, {});
  const editing = !!author;

  return (
    <form action={action} className="space-y-5 font-sans-ui max-w-2xl">
      {editing && <input type="hidden" name="id" value={author!.id} />}

      <label className="block">
        <span className="text-sm">Name</span>
        <input
          name="name"
          defaultValue={author?.name}
          required
          className="mt-1 w-full border border-rule px-3 py-2 outline-none focus:border-accent font-display text-lg"
        />
      </label>

      <label className="block">
        <span className="text-sm">URL slug <span className="text-neutral-500">(optional)</span></span>
        <input
          name="slug"
          defaultValue={author?.slug || ""}
          className="mt-1 w-full border border-rule px-3 py-2 outline-none focus:border-accent"
        />
      </label>

      <ImageUploader name="photo_url" defaultValue={author?.photo_url} label="Headshot" defaultAspect="1:1" />

      <label className="block">
        <span className="text-sm">Bio</span>
        <textarea
          name="bio"
          defaultValue={author?.bio || ""}
          rows={6}
          className="mt-1 w-full border border-rule px-3 py-2 outline-none focus:border-accent"
        />
      </label>

      {state?.error && <p className="text-sm text-accent">{state.error}</p>}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={pending}
          className="bg-ink text-paper px-5 py-2 hover:bg-accent disabled:opacity-60"
        >
          {pending ? "Saving…" : editing ? "Save changes" : "Create author"}
        </button>
        <a href="/admin/authors" className="px-5 py-2 border border-rule hover:border-accent">Cancel</a>
      </div>
    </form>
  );
}
