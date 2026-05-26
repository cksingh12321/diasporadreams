export const SITE_URL = (process.env.SITE_URL || "http://localhost:3000").replace(/\/$/, "");
export const SITE_NAME = process.env.SITE_NAME || "Diaspora Dreams";
export const SITE_TAGLINE = "Building Bridges Across Nations";
export const SITE_DESCRIPTION =
  "Diaspora Dreams — building bridges across nations. An editorial publication for the Indian diaspora: long-form journalism, interviews, and reportage from the desks of News, Politics, Business, Visas & Law, Interviews, Culture, Travel, and Study Abroad.";

export function absoluteUrl(path: string): string {
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
