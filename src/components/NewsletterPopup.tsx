"use client";

import { useActionState, useEffect, useState } from "react";
import { subscribeNewsletter, type SubscribeState } from "@/lib/newsletter-actions";
import { LEAD_MAGNET } from "@/lib/site";

/**
 * NewsletterPopup — a small, dismissible bottom-corner slide-in that invites
 * readers to The Monthly. Deliberately NOT a full-screen interstitial: a
 * corner card that never blocks content, so it stays clear of Google's
 * intrusive-interstitial penalty (which would hurt the exact rankings we work
 * for) and doesn't ambush a first-time reader.
 *
 * Engagement-gated (shows after a dwell OR a scroll, whichever comes first) and
 * shown ONCE — a localStorage flag suppresses it forever after the reader
 * dismisses or subscribes. Reuses the same subscribeNewsletter server action as
 * every other signup surface (Beehiiv sync + welcome email + newsroom alert),
 * tagged source "popup".
 */
const KEY = "dd_nl_popup_v3";
const DWELL_MS = 8_000; // show after 8s on site …
const SCROLL_FRAC = 0.35; // … or once the reader is ~a third down a page
const SNOOZE_DISMISS = 4 * 60 * 60 * 1000; // dismissers: re-ask after ~4 hours
const SNOOZE_SUBSCRIBE = 30 * 24 * 60 * 60 * 1000; // subscribers: leave alone a month

const initial: SubscribeState = {};

export function NewsletterPopup() {
  const [mounted, setMounted] = useState(false); // gates the entrance transition
  const [visible, setVisible] = useState(false);
  const [closed, setClosed] = useState(false);
  const [state, action, pending] = useActionState(subscribeNewsletter, initial);

  // Snooze window (stored as an expiry timestamp): subscribers are left alone
  // for a month, dismissers re-asked after a few hours. Outside the window it
  // shows again on the next page load.
  useEffect(() => {
    try {
      if (Date.now() < Number(localStorage.getItem(KEY) || 0)) return; // still snoozed
    } catch {
      /* private mode — just proceed */
    }
    let fired = false;
    const reveal = () => {
      if (fired) return;
      fired = true;
      setVisible(true);
      requestAnimationFrame(() => setMounted(true));
      cleanup();
    };
    // Robust scroll read across browsers/layouts.
    const scrolledEnough = () => {
      const y = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
      const max = (document.documentElement.scrollHeight || document.body.scrollHeight) - window.innerHeight;
      return max > 200 && y / max >= SCROLL_FRAC;
    };
    const onScroll = () => {
      if (scrolledEnough()) reveal();
    };
    const timer = window.setTimeout(reveal, DWELL_MS); // fallback dwell
    window.addEventListener("scroll", onScroll, { passive: true });
    if (scrolledEnough()) reveal(); // already scrolled on load
    function cleanup() {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    }
    return cleanup;
  }, []);

  // A successful subscribe → leave them alone for a month.
  useEffect(() => {
    if (state.ok) {
      try {
        localStorage.setItem(KEY, String(Date.now() + SNOOZE_SUBSCRIBE));
      } catch {
        /* ignore */
      }
    }
  }, [state.ok]);

  const dismiss = () => {
    try {
      localStorage.setItem(KEY, String(Date.now() + SNOOZE_DISMISS));
    } catch {
      /* ignore */
    }
    setMounted(false);
    window.setTimeout(() => setClosed(true), 200);
  };

  if (!visible || closed) return null;

  return (
    <div
      role="dialog"
      aria-label="Subscribe to The Monthly newsletter"
      className={`fixed z-50 bottom-4 right-4 left-4 sm:left-auto sm:w-[380px] font-sans-ui
        transition-all duration-300 ease-out
        ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
    >
      <div
        className="relative border border-rule rounded-2xl shadow-[0_12px_40px_rgba(20,16,12,0.22)] overflow-hidden"
        style={{ backgroundColor: "#f7f2e9" }}
      >
        {/* brand accent bar */}
        <div className="h-1.5 bg-accent" />
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss"
          className="absolute top-3 right-3 w-7 h-7 grid place-items-center rounded-full text-neutral-500 hover:bg-ink hover:text-paper transition-colors text-lg leading-none"
        >
          ×
        </button>

        <div className="p-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-ink text-paper px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.15em]">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            The Monthly
          </span>

          {state.ok ? (
            <div className="mt-3">
              <p className="font-display font-bold text-lg text-ink leading-snug">{state.message}</p>
              <p className="mt-1.5 text-sm text-neutral-600">Your handbook is ready — grab it here:</p>
              <a
                href={LEAD_MAGNET.path}
                target="_blank"
                rel="noopener"
                className="mt-2.5 inline-block bg-accent text-paper rounded-full px-4 py-2.5 hover:bg-ink font-semibold text-sm"
              >
                Download the handbook ↓
              </a>
            </div>
          ) : (
            <>
              <h2 className="mt-3 font-display font-black text-2xl leading-tight tracking-tight text-ink">
                The OCI Holder&rsquo;s 2026 Handbook &mdash; free.
              </h2>
              <p className="mt-1.5 text-sm text-neutral-600 leading-relaxed">
                Join <em>The Monthly</em> and we&rsquo;ll send you our 14-page guide to property, tax,
                inheritance, returning &amp; schooling in India. One email a month after that. Free.
              </p>

              <form action={action} className="mt-4 flex flex-col gap-2">
                <input type="hidden" name="source" value="popup" />
                {/* honeypot */}
                <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
                <input
                  type="text"
                  name="name"
                  placeholder="First name (optional)"
                  autoComplete="given-name"
                  aria-label="First name (optional)"
                  className="w-full bg-paper border border-rule rounded-full px-4 py-2.5 outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 text-sm"
                />
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="you@somewhere.com"
                  autoComplete="email"
                  className="w-full bg-paper border border-rule rounded-full px-4 py-2.5 outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 text-sm"
                />
                <button
                  type="submit"
                  disabled={pending}
                  className="bg-ink text-paper rounded-full px-4 py-2.5 hover:bg-accent disabled:opacity-60 font-semibold text-sm"
                >
                  {pending ? "Sending…" : "Get the handbook →"}
                </button>
              </form>
              {state.error && <p className="mt-2 text-xs text-accent">{state.error}</p>}
              <p className="mt-2.5 text-[11px] text-neutral-400">
                Free PDF. One email a month. Unsubscribe any time.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
