import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// AI answer-engine crawlers, named explicitly so the site's opt-in is
// unambiguous. The wildcard rule already allows them; these lines exist
// to signal intent to engines that check for their own user-agent.
//   GPTBot / OAI-SearchBot — OpenAI (ChatGPT training + ChatGPT Search)
//   PerplexityBot          — Perplexity
//   ClaudeBot              — Anthropic (Claude)
//   Google-Extended        — Google (Gemini / AI Overviews grounding)
//   CCBot                  — Common Crawl (feeds many AI indexes)
//   Applebot-Extended      — Apple Intelligence
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "PerplexityBot",
  "ClaudeBot",
  "Google-Extended",
  "CCBot",
  "Applebot-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/admin", "/api"] },
      ...AI_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: ["/admin", "/api"],
      })),
    ],
    sitemap: [`${SITE_URL}/sitemap.xml`, `${SITE_URL}/news-sitemap.xml`],
    host: SITE_URL,
  };
}
