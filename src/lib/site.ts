export const SITE_URL = (process.env.SITE_URL || "http://localhost:3000").replace(/\/$/, "");
export const SITE_NAME = process.env.SITE_NAME || "Diaspora Dreams";
export const SITE_TAGLINE = "Building Bridges Across Nations";
export const SITE_DESCRIPTION =
  "Diaspora Dreams — building bridges across nations. An editorial publication for the Indian diaspora: long-form journalism, interviews, and reportage from the desks of News, Politics, Business, Visas & Law, Interviews, Culture, Travel, and Study Abroad.";

/**
 * Social media profile URLs for Diaspora Dreams.
 * Set each URL only when the account exists. Empty strings are hidden
 * everywhere (header, footer, "Follow us" rail). Update here in one place.
 */
export const SOCIAL = {
  x: "",          // e.g. "https://x.com/diasporadreams"
  instagram: "",  // e.g. "https://instagram.com/diasporadreams"
  facebook: "",   // e.g. "https://facebook.com/diasporadreams"
  linkedin: "",   // e.g. "https://linkedin.com/company/diasporadreams"
  youtube: "",    // e.g. "https://youtube.com/@diasporadreams"
};
export type SocialPlatform = keyof typeof SOCIAL;

export function absoluteUrl(path: string): string {
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
