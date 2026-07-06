import { SITE_URL } from "./site";

/**
 * IndexNow — instant crawl notifications.
 *
 * When we publish or update a page we POST its URL to IndexNow, which fans it
 * out to Bing, Yandex and other participating engines so they recrawl within
 * hours instead of waiting for a scheduled sweep. Bing feeds ChatGPT Search
 * and Copilot, so this is the shortest path from "published" to "citable by
 * an AI answer engine".
 *
 * The key below is PUBLIC by design: it is also served verbatim at
 * INDEXNOW_KEY_LOCATION, and that public round-trip is exactly how IndexNow
 * proves we control the domain. It is not a secret — safe to commit.
 *
 * If you rotate the key you must change it in THREE places that must stay in
 * sync: this constant, the filename of public/<key>.txt, and the copy inside
 * scripts/indexnow-ping.mjs.
 */
export const INDEXNOW_KEY = "c2ca29b4360a2b60149f5cd2458bb9fa";
export const INDEXNOW_KEY_LOCATION = `${SITE_URL}/${INDEXNOW_KEY}.txt`;

// Only ever notify from the real production host. Dev (localhost) and Vercel
// preview deployments must never ping — the URLs aren't public and it would
// pollute the index / waste the daily quota.
const PROD_HOST = "diasporadreams.com";
const ENDPOINT = "https://api.indexnow.org/indexnow";

export type IndexNowResult = { ok: boolean; status?: number; count?: number; skipped?: string };

/**
 * Notify IndexNow that one or more URLs changed. Never throws — callers can
 * fire-and-forget. No-ops (returning a `skipped` reason) off production, when
 * a URL isn't on our own host, or when the list is empty.
 */
export async function pingIndexNow(urls: string | string[]): Promise<IndexNowResult> {
  let host: string;
  try {
    host = new URL(SITE_URL).host;
  } catch {
    return { ok: false, skipped: "bad-site-url" };
  }
  if (host !== PROD_HOST) return { ok: false, skipped: `non-prod-host:${host}` };

  // De-dupe and keep only absolute URLs on our own host (IndexNow rejects
  // mixed-host batches).
  const urlList = Array.from(
    new Set((Array.isArray(urls) ? urls : [urls]).filter((u) => typeof u === "string" && u.startsWith(SITE_URL)))
  );
  if (urlList.length === 0) return { ok: false, skipped: "no-eligible-urls" };

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host,
        key: INDEXNOW_KEY,
        keyLocation: INDEXNOW_KEY_LOCATION,
        urlList,
      }),
    });
    // IndexNow returns 200 (accepted) or 202 (accepted, pending validation).
    if (!res.ok) console.warn(`[indexnow] endpoint returned ${res.status} for ${urlList.length} url(s)`);
    return { ok: res.ok, status: res.status, count: urlList.length };
  } catch (e) {
    console.error("[indexnow] ping failed:", e);
    return { ok: false, skipped: "fetch-error" };
  }
}
