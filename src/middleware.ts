import NextAuth from "next-auth";
import { NextResponse } from "next/server";
import { authConfig } from "@/lib/auth.config";

const { auth } = NextAuth(authConfig);

// Production lives at diasporadream.com. The legacy diasporadreams.vercel.app
// hostname still resolves and serves the same Vercel deployment — Vercel can't
// fully disable a project's default *.vercel.app URL. We 308-redirect it to
// the canonical custom domain so search engines, bookmarks, and stray inbound
// links land where the publication actually lives.
//
// Preview deployments (diasporadreams-<branch>-<hash>.vercel.app) are NOT
// affected — only the exact production fallback hostname is rewritten.
const CANONICAL_HOST = "diasporadream.com";
const LEGACY_HOSTS = new Set(["diasporadreams.vercel.app"]);

export default auth((req) => {
  const host = (req.headers.get("host") || "").toLowerCase();
  if (LEGACY_HOSTS.has(host)) {
    const url = req.nextUrl.clone();
    url.host = CANONICAL_HOST;
    url.protocol = "https:";
    url.port = "";
    return NextResponse.redirect(url, 308);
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
