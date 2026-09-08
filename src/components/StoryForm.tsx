"use client";

/**
 * Diaspora Voices submission form.
 *
 * Reuses the contact-form server action (submitInquiry) with a fixed
 * category "diaspora-voices" and source "diaspora-voices", so submissions
 * land in the existing /admin/inquiries inbox — protected by the same
 * honeypot + content spam filter. Structured fields (where they're writing
 * from) are packed into the `message` field so no DB schema change is needed.
 *
 * Editorially gated: nothing here publishes automatically. The newsroom reads
 * and edits before anything runs.
 */
import { useActionState } from "react";
import { submitInquiry, type ContactState } from "@/lib/contact-actions";

const initial: ContactState = {};

export function StoryForm() {
  const [state, action, pending] = useActionState(submitInquiry, initial);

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

  // Pack the structured fields into the message before submit.
  function packMessage(form: HTMLFormElement) {
    const from = (form.elements.namedItem("from") as HTMLInputElement)?.value || "—";
    const story = (form.elements.namedItem("story") as HTMLTextAreaElement)?.value || "";
    const packed = [`Writing from: ${from}`, "", "--- Story ---", story].join("\n");
    const messageField = form.elements.namedItem("message") as HTMLTextAreaElement;
    if (messageField) messageField.value = packed;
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

      {/* Consent — required. Grants DD the right to edit and publish. */}
      <label className="flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          required
          className="mt-1 h-4 w-4 shrink-0 accent-[#b03a2e]"
        />
        <span className="text-sm text-neutral-700">
          <span className="text-accent">*</span> This is my own story, and I give Diaspora Dreams
          permission to edit it and publish it with my name. I understand it may be edited for
          length and clarity, and that not every story can be published.
        </span>
      </label>

      {/* Newsletter opt-in — unchecked by default. */}
      <label className="flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          name="subscribe"
          value="on"
          className="mt-1 h-4 w-4 shrink-0 accent-[#b03a2e]"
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
          disabled={pending}
          className="bg-ink text-paper rounded-full px-6 py-2.5 hover:bg-accent disabled:opacity-60 font-semibold whitespace-nowrap"
        >
          {pending ? "Sending…" : "Share my story →"}
        </button>
      </div>
    </form>
  );
}
