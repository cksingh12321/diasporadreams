"use client";

/**
 * Pitch form for /write-for-us.
 *
 * Structured fields (desk, country, bio, sample) are packed into the
 * inquiry's `message` field with clear headers so the editor's inbox
 * shows a readable pitch — without requiring a new DB schema.
 *
 * Category is fixed to "pitch"; the existing /admin/inquiries inbox
 * surfaces them.
 */
import { useActionState, useRef } from "react";
import { submitInquiry, type ContactState } from "@/lib/contact-actions";
import { DESKS } from "@/lib/desks";

const initial: ContactState = {};

export function PitchForm() {
  const [state, action, pending] = useActionState(submitInquiry, initial);
  const formRef = useRef<HTMLFormElement>(null);

  if (state.ok) {
    return (
      <div className="border border-rule rounded-md p-8 text-center bg-paper">
        <p className="font-display font-bold text-2xl text-accent">
          Thanks — your pitch is with the editor.
        </p>
        <p className="mt-3 text-sm font-sans-ui text-neutral-600 leading-relaxed max-w-md mx-auto">
          We read every pitch and aim to reply within 14 days. If we don&apos;t
          come back to you in that window, please assume it&apos;s a no for now —
          and pitch us again on the next one.
        </p>
      </div>
    );
  }

  // Client-side: pack the structured fields into the textarea before submit.
  function packMessage(form: HTMLFormElement) {
    const country = (form.elements.namedItem("country") as HTMLInputElement)?.value || "—";
    const desk = (form.elements.namedItem("desk") as HTMLSelectElement)?.value || "—";
    const pitch = (form.elements.namedItem("pitch") as HTMLTextAreaElement)?.value || "";
    const bio = (form.elements.namedItem("bio") as HTMLTextAreaElement)?.value || "—";
    const sample = (form.elements.namedItem("sample") as HTMLInputElement)?.value || "—";

    const packed = [
      `Country of residence: ${country}`,
      `Desk: ${desk}`,
      `Writing sample: ${sample}`,
      "",
      "--- Pitch ---",
      pitch,
      "",
      "--- About the writer ---",
      bio,
    ].join("\n");

    const messageField = form.elements.namedItem("message") as HTMLTextAreaElement;
    if (messageField) messageField.value = packed;
  }

  return (
    <form
      ref={formRef}
      action={action}
      onSubmit={(e) => packMessage(e.currentTarget)}
      className="space-y-5 font-sans-ui"
    >
      <input type="hidden" name="category" value="pitch" />
      <input type="hidden" name="source" value="write-for-us" />
      {/* honeypot */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      {/* packed payload — written by packMessage() on submit */}
      <input type="hidden" name="message" defaultValue="" />

      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm">Your name <span className="text-accent">*</span></span>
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

      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm">Country of residence <span className="text-accent">*</span></span>
          <input
            type="text"
            name="country"
            required
            placeholder="e.g. United Kingdom, Toronto, Sydney"
            className="mt-1 w-full border border-rule px-3 py-2 rounded-md outline-none focus:border-accent"
          />
        </label>
        <label className="block">
          <span className="text-sm">Which desk <span className="text-accent">*</span></span>
          <select
            name="desk"
            required
            defaultValue=""
            className="mt-1 w-full border border-rule px-3 py-2 rounded-md outline-none focus:border-accent bg-paper"
          >
            <option value="" disabled>Choose a desk…</option>
            {DESKS.map((d) => (
              <option key={d.slug} value={d.slug}>{d.name}</option>
            ))}
            <option value="not-sure">Not sure — open to suggestion</option>
          </select>
        </label>
      </div>

      <label className="block">
        <span className="text-sm">One-line pitch <span className="text-accent">*</span></span>
        <input
          type="text"
          name="subject"
          required
          maxLength={200}
          placeholder="The headline you'd hope to see, in one sharp line"
          className="mt-1 w-full border border-rule px-3 py-2 rounded-md outline-none focus:border-accent"
        />
      </label>

      <label className="block">
        <span className="text-sm">Pitch <span className="text-accent">*</span></span>
        <textarea
          name="pitch"
          required
          rows={8}
          maxLength={4000}
          placeholder="Tell us what the piece is, why it matters, what's new about it, and who it's for. 150–400 words is plenty. If you have sources lined up or interviews already done, mention them."
          className="mt-1 w-full border border-rule px-3 py-2 rounded-md outline-none focus:border-accent"
        />
      </label>

      <label className="block">
        <span className="text-sm">About you <span className="text-neutral-500">(short bio)</span></span>
        <textarea
          name="bio"
          rows={3}
          maxLength={1000}
          placeholder="2–3 sentences: where you live, what you do, why this piece. If you have credentials relevant to the topic, this is the place."
          className="mt-1 w-full border border-rule px-3 py-2 rounded-md outline-none focus:border-accent"
        />
      </label>

      <label className="block">
        <span className="text-sm">Link to a writing sample <span className="text-neutral-500">(optional)</span></span>
        <input
          type="url"
          name="sample"
          placeholder="https://… a published piece, blog, Substack, LinkedIn article"
          className="mt-1 w-full border border-rule px-3 py-2 rounded-md outline-none focus:border-accent"
        />
      </label>

      {state.error && <p className="text-sm text-accent">{state.error}</p>}

      <div className="flex items-center justify-between gap-4 flex-wrap">
        <p className="text-xs font-sans-ui text-neutral-500 max-w-md leading-relaxed">
          By sending this pitch you confirm that the work is yours, that it has
          not been written or substantially assisted by generative AI, and that
          it has not been published elsewhere. See our{" "}
          <a href="/privacy" className="underline underline-offset-2 hover:text-accent">
            Privacy Policy
          </a>.
        </p>
        <button
          type="submit"
          disabled={pending}
          className="bg-ink text-paper rounded-full px-6 py-2.5 hover:bg-accent disabled:opacity-60 font-semibold whitespace-nowrap"
        >
          {pending ? "Sending…" : "Send pitch →"}
        </button>
      </div>
    </form>
  );
}
