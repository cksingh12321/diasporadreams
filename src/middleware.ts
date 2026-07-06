import NextAuth from "next-auth";
import { NextResponse } from "next/server";
import { authConfig } from "@/lib/auth.config";

const { auth } = NextAuth(authConfig);

// Production lives at the canonical apex diasporadreams.com. Every other host
// that serves this deployment — the old diasporadream.com domain (kept alive as
// a redirect through Nov 2026), the www variants, and the legacy *.vercel.app
// fallback — is 308-redirected to the canonical domain so search engines,
// bookmarks, and stray inbound links all consolidate on one address.
//
// Preview deployments (diasporadreams-<branch>-<hash>.vercel.app) are NOT
// affected — only the exact hosts listed below are rewritten.
const CANONICAL_HOST = "diasporadreams.com";
const LEGACY_HOSTS = new Set([
  "diasporadream.com",
  "www.diasporadream.com",
  "www.diasporadreams.com",
  "diasporadreams.vercel.app",
]);

// Short, memorable links for social-share cards (where a long /article/<slug>
// URL is unwieldy). Each redirects to its full article. Temporary (307) so a
// short slug can be repointed to a newer piece later.
const SHORT_LINKS: Record<string, string> = {
  "/greencard": "/article/us-july-2026-visa-bulletin-eb2-eb5-unavailable-indians",
};

export default auth((req) => {
  const host = (req.headers.get("host") || "").toLowerCase();
  if (LEGACY_HOSTS.has(host)) {
    const url = req.nextUrl.clone();
    url.host = CANONICAL_HOST;
    url.protocol = "https:";
    url.port = "";
    // 301 (not 308) so Google Search Console's Change of Address tool, which
    // looks for a classic permanent redirect, recognises the domain move.
    return NextResponse.redirect(url, 301);
  }

  const shortTarget = SHORT_LINKS[req.nextUrl.pathname.replace(/\/+$/, "")];
  if (shortTarget) {
    const url = req.nextUrl.clone();
    // Pin to the canonical host so the short link never hops through the
    // legacy domain (which is only alive until Nov 2026).
    url.host = CANONICAL_HOST;
    url.protocol = "https:";
    url.port = "";
    url.pathname = shortTarget;
    url.search = "";
    return NextResponse.redirect(url, 307);
  }
  // Non-matching hosts fall through; the authorized callback in authConfig
  // handles /admin auth and returns true for everything else.
});

export const config = {
  // Run on all routes — needed for the host-redirect to fire on every page
  // visit, not just /admin. Excludes Next.js internals and static assets.
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|news-sitemap.xml).*)",
  ],
};
