"use client";

import { useActionState } from "react";
import { submitInquiry, type ContactState } from "@/lib/contact-actions";

const initial: ContactState = {};

const CATEGORIES = [
  { value: "editorial",   label: "Editorial — story tips, corrections, letters" },
  { value: "advertising", label: "Advertising — sponsorships, partnerships" },
  { value: "press",       label: "Press — media inquiries" },
  { value: "tip",         label: "News tip" },
  { value: "general",     label: "General inquiry" },
  { value: "other",       label: "Other" },
];

export function ContactForm({ source = "contact" }: { source?: string }) {
  const [state, action, pending] = useActionState(submitInquiry, initial);

  if (state.ok) {
    return (
      <div className="border border-rule rounded-md p-8 text-center bg-paper">
        <p className="font-display font-bold text-2xl text-accent">{state.message}</p>
        <p className="mt-3 text-sm font-sans-ui text-neutral-600">
          We typically reply within a few business days.
        </p>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-5 font-sans-ui">
      <input type="hidden" name="source" value={source} />
      {/* honeypot */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm">Your name</span>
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
        <span className="text-sm">What is your inquiry about?</span>
        <select
          name="category"
          defaultValue="general"
          className="mt-1 w-full border border-rule px-3 py-2 rounded-md outline-none focus:border-accent bg-paper"
        >
          {CATEGORIES.map((c) => (
            <option key={c.value} value={c.value}>{c.label}</option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className="text-sm">Subject</span>
        <input
          type="text"
          name="subject"
          maxLength={200}
          placeholder="A one-line summary"
          className="mt-1 w-full border border-rule px-3 py-2 rounded-md outline-none focus:border-accent"
        />
      </label>

      <label className="block">
        <span className="text-sm">Message <span className="text-accent">*</span></span>
        <textarea
          name="message"
          required
          rows={8}
          maxLength={5000}
          placeholder="Tell us what's on your mind. Minimum 10 characters."
          className="mt-1 w-full border border-rule px-3 py-2 rounded-md outline-none focus:border-accent"
        />
      </label>

      {/* Opt-in only — unchecked by default. Ticking this is the reader's
          consent to be added to the newsletter; without it, the email is used
          solely to answer the enquiry. */}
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

      <div className="flex items-center justify-between gap-4">
        <p className="text-xs font-sans-ui text-neutral-500">
          By sending this, you agree we may contact you about your inquiry.
          We never share your details with anyone else. See our{" "}
          <a href="/privacy" className="underline underline-offset-2 hover:text-accent">
            Privacy Policy
          </a>.
        </p>
        <button
          type="submit"
          disabled={pending}
          className="bg-ink text-paper rounded-full px-6 py-2.5 hover:bg-accent disabled:opacity-60 font-semibold whitespace-nowrap"
        >
          {pending ? "Sending…" : "Send message →"}
        </button>
      </div>
    </form>
  );
}
