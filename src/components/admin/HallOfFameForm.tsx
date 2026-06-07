"use client";

import { useActionState } from "react";
import { saveHallOfFame } from "@/app/admin/actions";
import { ImageUploader } from "./ImageUploader";
import type { HallOfFame } from "@/lib/db";
import { HOF_CATEGORIES } from "@/lib/hall-of-fame-categories";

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

      {/* Editorial classification — determines whether this is in the working Hall or the Founders' Roll */}
      <fieldset className="border border-rule rounded-md p-4 bg-stone-50">
        <legend className="px-2 text-xs font-sans-ui font-semibold uppercase tracking-wider text-neutral-700">
          Editorial classification
        </legend>
        <div className="grid sm:grid-cols-2 gap-4">
          <label className="block">
            <span className="text-sm">Category</span>
            <select
              name="category"
              defaultValue={inductee?.category || ""}
              className="mt-1 w-full border border-rule px-3 py-2 outline-none focus:border-accent bg-paper"
            >
              <option value="">— Select category —</option>
              {HOF_CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
            <span className="text-[11px] text-neutral-500 mt-1 block">
              Founders&apos; Roll = static archive of universally-known names. Other categories = working Hall of Fame.
            </span>
          </label>
          <label className="block">
            <span className="text-sm">Cohort year <span className="text-neutral-500">(Hall of Fame only)</span></span>
            <input
              type="number"
              name="cohort_year"
              defaultValue={inductee?.cohort_year ?? ""}
              placeholder="e.g. 2026"
              className="mt-1 w-full border border-rule px-3 py-2 outline-none focus:border-accent"
            />
          </label>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 mt-4">
          <label className="block">
            <span className="text-sm">Field</span>
            <input
              name="field"
              defaultValue={inductee?.field || ""}
              placeholder="e.g. Surgeon, Poet, Organiser"
              className="mt-1 w-full border border-rule px-3 py-2 outline-none focus:border-accent"
            />
          </label>
          <label className="block">
            <span className="text-sm">Born</span>
            <input
              type="number"
              name="birth_year"
              defaultValue={inductee?.birth_year ?? ""}
              placeholder="e.g. 1948"
              className="mt-1 w-full border border-rule px-3 py-2 outline-none focus:border-accent"
            />
          </label>
          <label className="block">
            <span className="text-sm">Died <span className="text-neutral-500">(if posthumous)</span></span>
            <input
              type="number"
              name="death_year"
              defaultValue={inductee?.death_year ?? ""}
              placeholder="e.g. 2017"
              className="mt-1 w-full border border-rule px-3 py-2 outline-none focus:border-accent"
            />
          </label>
        </div>

        <label className="inline-flex items-center gap-2 mt-4">
          <input
            type="checkbox"
            name="is_posthumous"
            defaultChecked={!!inductee?.is_posthumous}
            className="accent-accent"
          />
          <span className="text-sm">Posthumous induction</span>
        </label>
      </fieldset>

      <label className="block">
        <span className="text-sm">Citation (Markdown) <span className="text-neutral-500">— the editorial argument for inclusion. 400–600 words.</span></span>
        <textarea
          name="citation"
          defaultValue={inductee?.citation || ""}
          rows={12}
          placeholder="Make the case. Why are they here. Why now. What no other publication has said about them."
          className="mt-1 w-full border border-rule px-3 py-2 outline-none focus:border-accent font-mono text-sm"
        />
      </label>

      <label className="block">
        <span className="text-sm">Biography (Markdown) <span className="text-neutral-500">— optional, used as fallback when no citation</span></span>
        <textarea
          name="bio"
          defaultValue={inductee?.bio || ""}
          rows={6}
          className="mt-1 w-full border border-rule px-3 py-2 outline-none focus:border-accent font-mono text-sm"
        />
      </label>

      <label className="block">
        <span className="text-sm">Related article slugs <span className="text-neutral-500">(comma-separated, optional)</span></span>
        <input
          name="related_article_slugs"
          defaultValue={inductee?.related_article_slugs || ""}
          placeholder="oci-property-rights-india-2026-guide, …"
          className="mt-1 w-full border border-rule px-3 py-2 outline-none focus:border-accent font-mono text-xs"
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
