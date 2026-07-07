"use server";

import { z } from "zod";
import { insertSubscriber, getSubscriberByEmail, deleteSubscriber, getSubscriberCount } from "./db";
import { syncSubscriberToBeehiiv } from "./beehiiv";
import { sendWelcomeEmail, sendSubscriberAlert } from "./email";
import { auth } from "./auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const SubscribeSchema = z.object({
  email: z.string().trim().toLowerCase().email("Please enter a valid email"),
  name: z.string().trim().max(100).optional().nullable(),
  source: z.string().max(40).optional().nullable(),
  // honeypot — bots fill hidden fields, humans don't
  website: z.string().max(0, "spam").optional().nullable().or(z.literal("")),
});

export type SubscribeState = {
  ok?: boolean;
  error?: string;
  message?: string;
};

export async function subscribeNewsletter(
  _prev: SubscribeState | undefined,
  formData: FormData
): Promise<SubscribeState> {
  const raw = {
    email: String(formData.get("email") || ""),
    name: (formData.get("name") as string) || null,
    source: (formData.get("source") as string) || null,
    website: (formData.get("website") as string) || "",
  };

  const parsed = SubscribeSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "Invalid input" };
  }
  const data = parsed.data;

  // Honeypot tripped — pretend it worked, don't insert
  if (data.website && data.website.length > 0) {
    return { ok: true, message: "Thanks — you're on the list." };
  }

  const existing = await getSubscriberByEmail(data.email);
  await insertSubscriber(data.email, data.name || null, data.source || null);

  // Push to Beehiiv (the platform that sends the newsletter). Non-blocking:
  // a sync failure must never break signup — the email is already saved above.
  try {
    await syncSubscriberToBeehiiv(data.email, data.source || null);
  } catch (e) {
    console.error("[newsletter] Beehiiv sync failed:", e);
  }

  // Send an immediate welcome email from the site (Gmail SMTP), independent of
  // Beehiiv. Only for genuinely new signups and reactivations — not for someone
  // already actively subscribed (they'd get a duplicate on every re-submit).
  // Non-blocking: a send failure must never break signup.
  const alreadyActive = existing && !existing.unsubscribed_at;
  if (!alreadyActive) {
    try {
      await sendWelcomeEmail({ email: data.email, name: data.name || null });
    } catch (e) {
      console.error("[newsletter] welcome email failed:", e);
    }
    // Alert the newsroom inbox too — same new-or-rejoined gate, non-blocking.
    try {
      await sendSubscriberAlert({
        email: data.email,
        name: data.name || null,
        source: data.source || null,
        totalActive: await getSubscriberCount().catch(() => null),
        rejoined: !!existing,
      });
    } catch (e) {
      console.error("[newsletter] subscriber alert failed:", e);
    }
  }

  if (existing && !existing.unsubscribed_at) {
    return { ok: true, message: "You're already on the list. See you next month." };
  }

  return {
    ok: true,
    message: existing
      ? "Welcome back — check your inbox for a welcome. The Monthly lands once a month."
      : "Thanks — check your inbox for a welcome. The Monthly lands once a month.",
  };
}

async function requireAdmin() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");
}

export async function removeSubscriber(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (!id) return;
  await deleteSubscriber(id);
  revalidatePath("/admin/subscribers");
  redirect("/admin/subscribers");
}
