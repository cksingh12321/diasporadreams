"use client";

import { useActionState } from "react";
import { loginAction } from "../actions";

export default function LoginPage() {
  const [state, action, pending] = useActionState(loginAction, {});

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
          <input
            type="password"
            name="password"
            required
            className="mt-1 w-full border border-rule px-3 py-2 focus:border-accent outline-none"
            autoComplete="current-password"
          />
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
