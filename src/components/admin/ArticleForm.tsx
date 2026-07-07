"use client";

import { useActionState, useRef } from "react";
import { saveArticle } from "@/app/admin/actions";
import { DESKS } from "@/lib/desks";
import { REGIONS, parseRegions } from "@/lib/regions";
import { ImageUploader } from "./ImageUploader";
import { BodyEditor } from "./BodyEditor";
import { GalleryEditor } from "./GalleryEditor";
import { parseGallery } from "@/lib/gallery";
import type { Article, Author } from "@/lib/db";

export function ArticleForm({
  article,
  authors,
}: {
  article?: Article;
  authors: Author[];
}) {
  const [state, action, pending] = useActionState(saveArticle, {});
  const editing = !!article;
  const currentRegions = parseRegions(article?.regions);
  const formRef = useRef<HTMLFormElement>(null);

  async function handlePreview() {
    const formEl = formRef.current;
    if (!formEl) return;
    // Open the tab synchronously (inside the click gesture) so the popup isn't
    // blocked, then fill it with a server-rendered preview of the CURRENT,
    // unsaved form content. Nothing is written to the database.
    const w = window.open("", "_blank");
    try {
      const res = await fetch("/admin/articles/preview", {
        method: "POST",
        body: new FormData(formEl),
      });
      const html = await res.text();
      if (w) {
        w.document.open();
        w.document.write(html);
        w.document.close();
      }
    } catch {
      if (w) w.close();
    }
  }

  return (
    <form ref={formRef} action={action} className="space-y-5 font-sans-ui">
      {editing && <input type="hidden" name="id" value={article!.id} />}

      <label className="block">
        <span className="text-sm">Title</span>
        <input
          name="title"
          defaultValue={article?.title}
          required
          className="mt-1 w-full border border-rule px-3 py-2 outline-none focus:border-accent font-display text-lg"
        />
      </label>

      <div className="grid sm:grid-cols-3 gap-4">
        <label className="block sm:col-span-1">
          <span className="text-sm">Desk</span>
          <select
            name="desk"
            defaultValue={article?.desk || "news"}
            className="mt-1 w-full border border-rule px-3 py-2 outline-none focus:border-accent bg-paper"
          >
            {DESKS.map((d) => (
              <option key={d.slug} value={d.slug}>{d.name}</option>
            ))}
          </select>
        </label>

        <label className="block sm:col-span-1">
          <span className="text-sm">Author</span>
          <select
            name="author_id"
            defaultValue={article?.author_id ?? ""}
            className="mt-1 w-full border border-rule px-3 py-2 outline-none focus:border-accent bg-paper"
          >
            <option value="">— No byline —</option>
            {authors.map((a) => (
              <option key={a.id} value={a.id}>{a.name}</option>
            ))}
          </select>
        </label>

        <label className="block sm:col-span-1">
          <span className="text-sm">Status</span>
          <select
            name="status"
            defaultValue={article?.status || "draft"}
            className="mt-1 w-full border border-rule px-3 py-2 outline-none focus:border-accent bg-paper"
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </label>
      </div>

      <label className="block">
        <span className="text-sm">URL slug <span className="text-neutral-500">(optional — auto-generated from title)</span></span>
        <input
          name="slug"
          defaultValue={article?.slug || ""}
          className="mt-1 w-full border border-rule px-3 py-2 outline-none focus:border-accent"
        />
      </label>

      <ImageUploader name="hero_image_url" defaultValue={article?.hero_image_url} label="Hero image" />

      <label className="block">
        <span className="text-sm">Hero caption</span>
        <input
          name="hero_caption"
          defaultValue={article?.hero_caption || ""}
          className="mt-1 w-full border border-rule px-3 py-2 outline-none focus:border-accent"
        />
      </label>

      <label className="block">
        <span className="text-sm">Excerpt / dek <span className="text-neutral-500">(optional — first 240 chars used if blank)</span></span>
        <textarea
          name="excerpt"
          defaultValue={article?.excerpt || ""}
          rows={3}
          className="mt-1 w-full border border-rule px-3 py-2 outline-none focus:border-accent"
        />
      </label>

      <BodyEditor name="body_md" defaultValue={article?.body_md} />

      <GalleryEditor name="gallery_json" defaultValue={parseGallery(article?.gallery_json || null)} />

      {/* Region facet — a piece can belong to several regions, or none */}
      <fieldset className="border border-rule rounded-md p-4">
        <legend className="px-2 text-xs font-sans-ui font-semibold uppercase tracking-wider text-neutral-600">
          Regions <span className="normal-case font-normal text-neutral-400">(where in the diaspora — pick any that apply, or none)</span>
        </legend>
        <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
          {REGIONS.map((r) => (
            <label key={r.slug} className="inline-flex items-start gap-2">
              <input
                type="checkbox"
                name="regions"
                value={r.slug}
                defaultChecked={currentRegions.includes(r.slug)}
                className="mt-1 accent-accent"
              />
              <span className="text-sm">
                <strong>{r.name}</strong>
                <span className="block text-xs text-neutral-500">{r.tagline}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-wrap items-center gap-6">
        <label className="inline-flex items-center gap-2">
          <input
            type="checkbox"
            name="is_cover"
            defaultChecked={!!article?.is_cover}
            className="accent-accent"
          />
          <span className="text-sm">Cover story <span className="text-neutral-500">(replaces any current cover)</span></span>
        </label>
        <label className="inline-flex items-center gap-2">
          <input
            type="checkbox"
            name="is_in_conversation"
            defaultChecked={!!article?.is_in_conversation}
            className="accent-accent"
          />
          <span className="text-sm">In Conversation</span>
        </label>
        <label className="inline-flex items-center gap-2">
          <input
            type="checkbox"
            name="is_brief"
            defaultChecked={!!article?.is_brief}
            className="accent-neutral-600"
          />
          <span className="text-sm">
            <strong>In Brief</strong> <span className="text-neutral-500">(wire-style summary of other publications&apos; reporting — kept out of the news sitemap and clearly labelled to readers)</span>
          </span>
        </label>
      </div>

      {/* Sponsored content block — IAB native ad standards require clear disclosure */}
      <fieldset className="border border-rule rounded-md p-4 bg-[#fffaf0]">
        <legend className="px-2 text-xs font-sans-ui font-semibold uppercase tracking-wider text-amber-700">
          Sponsored content
        </legend>
        <label className="inline-flex items-center gap-2">
          <input
            type="checkbox"
            name="is_sponsored"
            defaultChecked={!!article?.is_sponsored}
            className="accent-amber-600"
          />
          <span className="text-sm">
            This is a <strong>paid post</strong> by a sponsor (excluded from Cover, Latest, In Conversation and Related; shown in &ldquo;From our partners&rdquo;)
          </span>
        </label>
        <div className="grid sm:grid-cols-2 gap-4 mt-3">
          <label className="block">
            <span className="text-xs text-neutral-600">Sponsor name</span>
            <input
              name="sponsor_name"
              defaultValue={article?.sponsor_name || ""}
              placeholder="e.g. Acme Visa Services"
              className="mt-1 w-full border border-rule px-3 py-2 outline-none focus:border-accent"
            />
          </label>
          <label className="block">
            <span className="text-xs text-neutral-600">Sponsor URL</span>
            <input
              name="sponsor_url"
              defaultValue={article?.sponsor_url || ""}
              type="url"
              placeholder="https://sponsor.example"
              className="mt-1 w-full border border-rule px-3 py-2 outline-none focus:border-accent"
            />
          </label>
        </div>
        <p className="mt-2 text-xs text-neutral-600">
          Outbound links to the sponsor are tagged <code className="bg-rule px-1">rel=&quot;sponsored noopener&quot;</code> for SEO compliance.
          A &ldquo;Paid post&rdquo; banner and disclosure are auto-added to the article.
        </p>
      </fieldset>

      {state?.error && <p className="text-sm text-accent">{state.error}</p>}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="bg-ink text-paper px-5 py-2 hover:bg-accent disabled:opacity-60"
        >
          {pending ? "Saving…" : editing ? "Save changes" : "Create article"}
        </button>
        <button
          type="button"
          onClick={handlePreview}
          className="px-5 py-2 border border-rule hover:border-accent font-semibold"
        >
          Preview ↗
        </button>
        <a href="/admin/articles" className="px-5 py-2 border border-rule hover:border-accent">Cancel</a>
      </div>
      <p className="text-xs text-neutral-500">
        <strong>Preview</strong> opens your <strong>current edits</strong> in a new tab — no need to
        save first. Nothing is published; it just shows how the article reads, with your photos in place.
      </p>
    </form>
  );
}
