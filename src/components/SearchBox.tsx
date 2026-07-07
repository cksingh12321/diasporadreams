"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect, FormEvent } from "react";

// The current query is supplied by the server via `initial` (the /search page
// reads it from searchParams and passes it down). We deliberately DON'T call
// useSearchParams() here: this box lives in the site header on every page, and
// that hook would opt every otherwise-static page out of ISR caching (forcing a
// Suspense boundary / dynamic render). The header box just starts empty.
export function SearchBox({ initial = "" }: { initial?: string }) {
  const router = useRouter();
  const [q, setQ] = useState(initial);

  useEffect(() => {
    setQ(initial);
  }, [initial]);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = q.trim();
    if (!trimmed) return;
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  }

  return (
    <form onSubmit={onSubmit} className="ml-auto flex items-center">
      <div className="relative">
        <svg
          aria-hidden
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.3-4.3" />
        </svg>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search…"
          aria-label="Search articles"
          className="bg-paper border border-rule rounded-full pl-8 pr-3 py-1 text-sm w-44 focus:outline-none focus:border-ink focus:ring-2 focus:ring-ink/10"
        />
      </div>
    </form>
  );
}
