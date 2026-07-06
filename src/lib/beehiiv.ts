/**
 * Syncs newsletter signups to Beehiiv (the email platform that actually
 * sends "The Monthly"). The website form stays the source of truth UI;
 * each signup is also written to our DB (safety net) and pushed here.
 *
 * Requires two env vars (set in Vercel once the Beehiiv publication exists):
 *   BEEHIIV_API_KEY         — an API key from Beehiiv → Settings → API
 *   BEEHIIV_PUBLICATION_ID  — the publication id, format "pub_xxxxxxxx-..."
 *
 * If either is missing it logs a warning and no-ops, so signups keep
 * working (saved to /admin/subscribers) even before Beehiiv is connected.
 */
export async function syncSubscriberToBeehiiv(
  email: string,
  source?: string | null
): Promise<void> {
  const apiKey = process.env.BEEHIIV_API_KEY;
  const pubId = process.env.BEEHIIV_PUBLICATION_ID;
  if (!apiKey || !pubId) {
    console.warn("[beehiiv] BEEHIIV_API_KEY/BEEHIIV_PUBLICATION_ID not set — skipping sync");
    return;
  }

  const res = await fetch(
    `https://api.beehiiv.com/v2/publications/${pubId}/subscriptions`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        reactivate_existing: true,
        send_welcome_email: true,
        utm_source: source || "diasporadreams.com",
        referring_site: "diasporadreams.com",
      }),
    }
  );

  if (!res.ok) {
    const txt = await res.text().catch(() => "");
    throw new Error(`Beehiiv ${res.status}: ${txt.slice(0, 200)}`);
  }
}
