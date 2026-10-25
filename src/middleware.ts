import NextAuth from "next-auth";
import { NextResponse } from "next/server";
import { authConfig } from "@/lib/auth.config";

const { auth } = NextAuth(authConfig);

// Production lives at the canonical apex diasporadreams.com. The remaining hosts
// that can still reach this deployment — the www variant and the legacy
// *.vercel.app fallback — are 301-redirected to the canonical domain so search
// engines, bookmarks, and stray inbound links all consolidate on one address.
//
// The old diasporadream.com domain was retired on 2026-10-25: it detached when
// its (old) Vercel project was deleted — it now 404s at the edge and its DNS is
// left to lapse — so its host entries have been removed from the set below.
//
// Preview deployments (diasporadreams-<branch>-<hash>.vercel.app) are NOT
// affected — only the exact hosts listed below are rewritten.
const CANONICAL_HOST = "diasporadreams.com";
const LEGACY_HOSTS = new Set([
  "www.diasporadreams.com",
  "diasporadreams-three.vercel.app",
]);

// Short, memorable links for social-share cards (where a long /article/<slug>
// URL is unwieldy). Each redirects to its full article. Temporary (307) so a
// short slug can be repointed to a newer piece later.
const SHORT_LINKS: Record<string, string> = {
  "/greencard": "/article/us-july-2026-visa-bulletin-eb2-eb5-unavailable-indians",
  "/grammy": "/article/indian-diaspora-singers-grammy-2026-cultural-moment",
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
    // Pin to the canonical host so a short link never depends on a legacy host.
    url.host = CANONICAL_HOST;
    url.protocol = "https:";
    url.port = "";
    url.pathname = shortTarget;
    url.search = "";
    return NextResponse.redirect(url, 307);
  }

  // Gate the admin area. Because this middleware supplies its OWN function to
  // auth(), NextAuth does not auto-apply the authorized() callback — so the
  // check must be made explicitly here. req.auth is the decoded session,
  // populated by the auth() wrapper. Without this, /admin pages render for
  // anyone (the editor looked logged-in but uploads/saves 401'd on an expired
  // session). The login page itself stays open so people can sign in.
  const { pathname } = req.nextUrl;
  if (pathname.startsWith("/admin") && pathname !== "/admin/login" && !req.auth?.user) {
    const url = req.nextUrl.clone();
    // Pin to the canonical host so login never hops through the legacy domain.
    url.host = CANONICAL_HOST;
    url.protocol = "https:";
    url.port = "";
    url.pathname = "/admin/login";
    url.search = "";
    return NextResponse.redirect(url);
  }
});

export const config = {
  // Run on all routes — needed for the host-redirect to fire on every page
  // visit, not just /admin. Excludes Next.js internals and static assets.
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|news-sitemap.xml).*)",
  ],
};
