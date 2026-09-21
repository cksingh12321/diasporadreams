"use client";

import { useActionState } from "react";
import { subscribeNewsletter, type SubscribeState } from "@/lib/newsletter-actions";
import { LEAD_MAGNET } from "@/lib/site";

const initial: SubscribeState = {};

export function NewsletterBanner({ source = "homepage" }: { source?: string }) {
  const [state, action, pending] = useActionState(subscribeNewsletter, initial);

  return (
    <section
      className="relative my-14 py-16 -mx-4 px-4 overflow-hidden rounded-2xl"
      style={{
        backgroundImage:
          "radial-gradient(60% 80% at 20% 0%, rgba(198,47,32,0.10) 0%, transparent 70%), radial-gradient(60% 80% at 90% 100%, rgba(20,83,45,0.08) 0%, transparent 70%), linear-gradient(180deg, #fbf6ec 0%, #f3ead8 100%)",
      }}
    >
      {/* Decorative star */}
      <span aria-hidden className="absolute top-6 right-8 text-accent text-3xl opacity-30 select-none">✦</span>
      <span aria-hidden className="absolute bottom-8 left-10 text-ink text-2xl opacity-10 select-none">✦</span>

      <div className="max-w-3xl mx-auto text-center relative">
        <span className="inline-flex items-center gap-2 rounded-full bg-ink text-paper px-3 py-1 text-[11px] font-sans-ui font-semibold uppercase tracking-[0.15em]">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          The Monthly
        </span>
        <h2 className="font-display font-black text-4xl md:text-6xl mt-4 leading-[1.02] tracking-tight">
          The diaspora,<br className="hidden sm:inline" /> once a month.
        </h2>
        <p className="mt-4 text-neutral-700 max-w-xl mx-auto leading-relaxed">
          Subscribe and we&rsquo;ll send you <strong>{LEAD_MAGNET.title}</strong> free — our 14-page
          guide to property, tax, inheritance, returning &amp; schooling in India. Then, once a month:
          The Letter, a five-minute Brief, and Deadline Watch. No spam. Unsubscribe any time.
        </p>

        {state.ok ? (
          <div className="mt-8 flex flex-col items-center gap-4">
            <div className="inline-flex items-center gap-3 bg-paper border border-rule rounded-full px-6 py-3 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <p className="font-display font-bold text-lg text-ink">{state.message}</p>
            </div>
            <a
              href={LEAD_MAGNET.path}
              target="_blank"
              rel="noopener"
              className="inline-block bg-accent text-paper rounded-full px-6 py-3 font-semibold hover:bg-ink shadow-sm"
            >
              Download your handbook ↓
            </a>
          </div>
        ) : (
          <form action={action} className="mt-8 flex flex-col sm:flex-row gap-2 max-w-lg mx-auto font-sans-ui">
            <input type="hidden" name="source" value={source} />
            {/* honeypot */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden
            />
            <input
              type="text"
              name="name"
              placeholder="Your name (optional)"
              autoComplete="name"
              className="flex-1 bg-paper border border-rule rounded-full px-4 py-3 outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 text-base"
            />
            <input
              type="email"
              name="email"
              required
              placeholder="you@somewhere.com"
              autoComplete="email"
              className="flex-1 bg-paper border border-rule rounded-full px-4 py-3 outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 text-base"
            />
            <button
              type="submit"
              disabled={pending}
              className="bg-ink text-paper rounded-full px-6 py-3 hover:bg-accent disabled:opacity-60 font-semibold text-base whitespace-nowrap shadow-sm hover:shadow-md hover:-translate-y-0.5"
            >
              {pending ? "Subscribing…" : "Subscribe →"}
            </button>
          </form>
        )}
        {state.error && <p className="mt-3 text-sm text-accent">{state.error}</p>}
        <p className="mt-4 text-xs font-sans-ui text-neutral-500">
          By subscribing you agree to receive monthly emails. We never share your address.{" "}
          <a href="/privacy" className="underline underline-offset-2 hover:text-accent">
            Privacy Policy
          </a>.
        </p>
      </div>
    </section>
  );
}

export function NewsletterMini({ source = "footer" }: { source?: string }) {
  const [state, action, pending] = useActionState(subscribeNewsletter, initial);

  return (
    <div>
      <p className="eyebrow mb-2">The Monthly</p>
      <p className="text-sm text-neutral-600 mb-3">
        Subscribe for a free 14-page OCI handbook, then one email a month.
      </p>

      {state.ok ? (
        <div>
          <p className="text-sm text-accent font-semibold">{state.message}</p>
          <a
            href={LEAD_MAGNET.path}
            target="_blank"
            rel="noopener"
            className="mt-1.5 inline-block text-sm font-semibold underline underline-offset-2 hover:text-accent"
          >
            Download your handbook ↓
          </a>
        </div>
      ) : (
        <form action={action} className="flex flex-col gap-2 font-sans-ui">
          <input type="hidden" name="source" value={source} />
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden
          />
          <input
            type="email"
            name="email"
            required
            placeholder="you@somewhere.com"
            autoComplete="email"
            className="bg-paper border border-rule px-2 py-1.5 outline-none focus:border-accent text-sm"
          />
          <button
            type="submit"
            disabled={pending}
            className="bg-ink text-paper px-3 py-1.5 hover:bg-accent disabled:opacity-60 text-sm font-semibold"
          >
            {pending ? "…" : "Subscribe"}
          </button>
        </form>
      )}
      {state.error && <p className="mt-1 text-xs text-accent">{state.error}</p>}
    </div>
  );
}

/**
 * Compact inline newsletter form — a single email field + button on one
 * row. Used inside the mid-article InlineNewsletterCTA. No heading of its
 * own; the surrounding block supplies the copy.
 */
export function InlineNewsletter({ source = "article-inline" }: { source?: string }) {
  const [state, action, pending] = useActionState(subscribeNewsletter, initial);

  if (state.ok) {
    return (
      <p className="text-sm text-accent font-semibold font-sans-ui">{state.message}</p>
    );
  }

  return (
    <form action={action} className="font-sans-ui">
      <input type="hidden" name="source" value={source} />
      {/* honeypot */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="flex gap-2">
        <input
          type="email"
          name="email"
          required
          placeholder="you@somewhere.com"
          autoComplete="email"
          className="flex-1 bg-paper border border-rule px-3 py-2 outline-none focus:border-accent text-sm rounded-md"
        />
        <button
          type="submit"
          disabled={pending}
          className="bg-ink text-paper px-4 py-2 hover:bg-accent disabled:opacity-60 text-sm font-semibold rounded-md whitespace-nowrap"
        >
          {pending ? "…" : "Subscribe →"}
        </button>
      </div>
      {state.error && <p className="mt-1 text-xs text-accent">{state.error}</p>}
    </form>
  );
}
