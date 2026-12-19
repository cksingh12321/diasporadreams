import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// AI answer-engine crawlers we welcome — they cite and link back, driving real
// discovery. Named explicitly so the opt-in is unambiguous (the wildcard rule
// already allows them).
//   GPTBot / OAI-SearchBot — OpenAI (ChatGPT training + ChatGPT Search)
//   PerplexityBot          — Perplexity
//   ClaudeBot              — Anthropic (Claude)
//   Google-Extended        — Google (Gemini / AI Overviews grounding); a policy
//                            signal on Googlebot, not a separate crawler
//   Applebot-Extended      — Apple Intelligence; a policy signal on Applebot,
//                            not a separate crawler
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "PerplexityBot",
  "ClaudeBot",
  "Google-Extended",
  "Applebot-Extended",
];

// Paths no crawler should fetch. /search is force-dynamic — it renders (with a
// DB query) on every request and is noindex anyway, so letting crawlers hit it
// only burns Fluid Active CPU for pages that will never be indexed.
const DISALLOW = ["/admin", "/api", "/search"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: DISALLOW },
      ...AI_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: DISALLOW,
      })),
      // CCBot (Common Crawl) is a bulk dataset scraper: no referral traffic, no
      // direct discovery, periodic heavy sweeps. Not worth the serverless CPU.
      { userAgent: "CCBot", disallow: "/" },
    ],
    sitemap: [`${SITE_URL}/sitemap.xml`, `${SITE_URL}/news-sitemap.xml`],
    host: SITE_URL,
  };
}
