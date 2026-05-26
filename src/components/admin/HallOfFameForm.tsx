"use client";

import { useActionState } from "react";
import { saveHallOfFame } from "@/app/admin/actions";
import { ImageUploader } from "./ImageUploader";
import type { HallOfFame } from "@/lib/db";

export function HallOfFameForm({ inductee }: { inductee?: HallOfFame }) {
  const [state, action, pending] = useActionState(saveHallOfFame, {});
  const editing = !!inductee;

  return (
    <form action={action} className="space-y-5 font-sans-ui max-w-2xl">
      {editing && <input type="hidden" name="id" value={inductee!.id} />}

      <label className="block">
        <span className="text-sm">Name</span>
        <input
          name="name"
          defaultValue={inductee?.name}
          required
          className="mt-1 w-full border border-rule px-3 py-2 outline-none focus:border-accent font-display text-lg"
        />
      </label>

      <div className="grid sm:grid-cols-3 gap-4">
        <label className="block sm:col-span-1">
          <span className="text-sm">Field / honorific</span>
          <input
            name="honorific"
            defaultValue={inductee?.honorific || ""}
            placeholder="e.g. Scientist, Politician"
            className="mt-1 w-full border border-rule px-3 py-2 outline-none focus:border-accent"
          />
        </label>
        <label className="block sm:col-span-1">
          <span className="text-sm">Country</span>
          <input
            name="country"
            defaultValue={inductee?.country || ""}
            placeholder="e.g. United States"
            className="mt-1 w-full border border-rule px-3 py-2 outline-none focus:border-accent"
          />
        </label>
        <label className="block sm:col-span-1">
          <span className="text-sm">Display order</span>
          <input
            type="number"
            name="display_order"
            defaultValue={inductee?.display_order ?? 0}
            className="mt-1 w-full border border-rule px-3 py-2 outline-none focus:border-accent"
          />
        </label>
      </div>

      <label className="block">
        <span className="text-sm">URL slug <span className="text-neutral-500">(optional)</span></span>
        <input
          name="slug"
          defaultValue={inductee?.slug || ""}
          className="mt-1 w-full border border-rule px-3 py-2 outline-none focus:border-accent"
        />
      </label>

      <ImageUploader name="photo_url" defaultValue={inductee?.photo_url} label="Portrait" defaultAspect="1:1" />

      <label className="block">
        <span className="text-sm">Biography (Markdown)</span>
        <textarea
          name="bio"
          defaultValue={inductee?.bio || ""}
          rows={12}
          className="mt-1 w-full border border-rule px-3 py-2 outline-none focus:border-accent font-mono text-sm"
        />
      </label>

      {state?.error && <p className="text-sm text-accent">{state.error}</p>}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={pending}
          className="bg-ink text-paper px-5 py-2 hover:bg-accent disabled:opacity-60"
        >
          {pending ? "Saving…" : editing ? "Save changes" : "Add inductee"}
        </button>
        <a href="/admin/hall-of-fame" className="px-5 py-2 border border-rule hover:border-accent">Cancel</a>
      </div>
    </form>
  );
}
