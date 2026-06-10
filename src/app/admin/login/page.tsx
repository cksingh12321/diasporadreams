"use client";

import { useActionState, useState } from "react";
import { loginAction } from "../actions";

export default function LoginPage() {
  const [state, action, pending] = useActionState(loginAction, {});
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="max-w-sm mx-auto py-10">
      <h1 className="font-display font-black text-3xl text-center">Editor login</h1>
      <p className="text-center text-sm font-sans-ui text-neutral-600 mt-2">
        Sign in to publish.
      </p>
      <form action={action} className="mt-6 space-y-4 font-sans-ui">
        <label className="block">
          <span className="text-sm">Email</span>
          <input
            type="email"
            name="email"
            required
            className="mt-1 w-full border border-rule px-3 py-2 focus:border-accent outline-none"
            autoComplete="email"
          />
        </label>
        <label className="block">
          <span className="text-sm">Password</span>
          <div className="mt-1 relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              required
              className="w-full border border-rule px-3 py-2 pr-12 focus:border-accent outline-none"
              autoComplete="current-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              className="absolute inset-y-0 right-0 px-3 flex items-center text-neutral-500 hover:text-ink focus:outline-none focus:text-ink"
            >
              {showPassword ? (
                // Eye-off icon (password visible — click to hide)
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5"
                  aria-hidden
                >
                  <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                  <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                  <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                  <line x1="2" y1="2" x2="22" y2="22" />
                </svg>
              ) : (
                // Eye icon (password hidden — click to show)
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5"
                  aria-hidden
                >
                  <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
          </div>
        </label>
        {state?.error && (
          <p className="text-sm text-accent">{state.error}</p>
        )}
        <button
          type="submit"
          disabled={pending}
          className="w-full bg-ink text-paper py-2 hover:bg-accent disabled:opacity-60"
        >
          {pending ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}
