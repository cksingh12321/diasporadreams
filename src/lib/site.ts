export const SITE_URL = (process.env.SITE_URL || "http://localhost:3000").replace(/\/$/, "");
export const SITE_NAME = process.env.SITE_NAME || "Diaspora Dreams";
export const SITE_TAGLINE = "Building Bridges Across Nations";

/** Primary contact inbox — shown on Contact, Privacy, and Terms. */
export const CONTACT_EMAIL = "diasporadream24@gmail.com";

/**
 * The subscriber lead magnet — a 14-page distilled PDF of the OCI's Guide
 * series, given free to everyone who joins The Monthly. Served as a static
 * asset from /public/downloads (committed to git). Single source of truth for
 * every signup surface and the welcome email; swap the file + these strings to
 * change the offer. See scripts/build-oci-handbook.mjs.
 */
export const LEAD_MAGNET = {
  title: "The OCI Holder's 2026 Handbook",
  path: "/downloads/oci-holders-2026-handbook.pdf",
} as const;
export const SITE_DESCRIPTION =
  "Diaspora Dreams — building bridges across nations. An editorial publication for the Indian diaspora: long-form journalism, interviews, and reportage from the desks of News, Politics, Business, Visas & Law, Interviews, Culture, Travel, and Study Abroad.";

/**
 * Social media profile URLs for Diaspora Dreams.
 * Set each URL only when the account exists. Empty strings are hidden
 * everywhere (header, footer, "Follow us" rail). Update here in one place.
 */
export const SOCIAL = {
  x: "",
  instagram: "https://www.instagram.com/diaspora_dreams_/",
  facebook: "",
  linkedin: "https://www.linkedin.com/company/diasporadream/",
  youtube: "",
};
export type SocialPlatform = keyof typeof SOCIAL;

export function absoluteUrl(path: string): string {
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
