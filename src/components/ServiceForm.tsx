"use client";

/**
 * Purpose-built form for the Diaspora Services pages.
 *
 * Unlike the general ContactForm, this form is pre-tagged with a fixed
 * category (e.g. "ask-newsroom" or "grievance") and shows custom copy
 * matched to its purpose. Submissions land in the same /admin/inquiries
 * inbox, filterable by category.
 */
import { useActionState } from "react";
import { submitInquiry, type ContactState } from "@/lib/contact-actions";

const initial: ContactState = {};

export function ServiceForm({
  category,
  source,
  subjectPlaceholder,
  messagePlaceholder,
  buttonLabel = "Send",
  confirmationTitle,
  confirmationDetail,
}: {
  category: "ask-newsroom" | "grievance";
  source: string;
  subjectPlaceholder: string;
  messagePlaceholder: string;
  buttonLabel?: string;
  confirmationTitle: string;
  confirmationDetail: string;
}) {
  const [state, action, pending] = useActionState(submitInquiry, initial);

  if (state.ok) {
    return (
      <div className="border border-rule rounded-md p-8 text-center bg-paper">
        <p className="font-display font-bold text-2xl text-accent">{confirmationTitle}</p>
        <p className="mt-3 text-sm font-sans-ui text-neutral-600 leading-relaxed">
          {confirmationDetail}
        </p>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-5 font-sans-ui">
      <input type="hidden" name="category" value={category} />
      <input type="hidden" name="source" value={source} />
      {/* honeypot */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm">Your name <span className="text-neutral-500">(optional)</span></span>
          <input
            type="text"
            name="name"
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
        <span className="text-sm">Subject</span>
        <input
          type="text"
          name="subject"
          maxLength={200}
          placeholder={subjectPlaceholder}
          className="mt-1 w-full border border-rule px-3 py-2 rounded-md outline-none focus:border-accent"
        />
      </label>

      <label className="block">
        <span className="text-sm">Details <span className="text-accent">*</span></span>
        <textarea
          name="message"
          required
          rows={9}
          maxLength={5000}
          placeholder={messagePlaceholder}
          className="mt-1 w-full border border-rule px-3 py-2 rounded-md outline-none focus:border-accent"
        />
      </label>

      {state.error && <p className="text-sm text-accent">{state.error}</p>}

      <div className="flex items-center justify-between gap-4 flex-wrap">
        <p className="text-xs font-sans-ui text-neutral-500 max-w-md leading-relaxed">
          Your submission goes only to the Diaspora Dreams editorial inbox. We never
          share contact details with third parties, including the Government of India.
          See our{" "}
          <a href="/privacy" className="underline underline-offset-2 hover:text-accent">
            Privacy Policy
          </a>.
        </p>
        <button
          type="submit"
          disabled={pending}
          className="bg-ink text-paper rounded-full px-6 py-2.5 hover:bg-accent disabled:opacity-60 font-semibold whitespace-nowrap"
        >
          {pending ? "Sending…" : buttonLabel}
        </button>
      </div>
    </form>
  );
}
