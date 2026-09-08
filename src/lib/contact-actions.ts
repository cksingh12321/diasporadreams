"use server";

import { z } from "zod";
import { insertInquiry, markInquiryRead, deleteInquiry, insertSubscriber, getSubscriberByEmail, getSubscriberCount } from "./db";
import { sendInquiryNotification, sendWelcomeEmail, sendSubscriberAlert } from "./email";
import { syncSubscriberToBeehiiv } from "./beehiiv";
import { auth } from "./auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const CATEGORIES = [
  "editorial",
  "advertising",
  "general",
  "press",
  "tip",
  "ask-newsroom",
  "grievance",
  "pitch",
  "diaspora-voices",
  "other",
] as const;

const InquirySchema = z.object({
  name: z.string().trim().max(120).optional().nullable(),
  email: z.string().trim().toLowerCase().email("Please enter a valid email"),
  subject: z.string().trim().max(200).optional().nullable(),
  message: z.string().trim().min(10, "Please write at least 10 characters").max(5000),
  category: z.enum(CATEGORIES).optional().default("general"),
  source: z.string().max(40).optional().nullable(),
  // newsletter opt-in — checkbox submits "on" only when the reader ticks it
  subscribe: z.string().optional().nullable(),
  // honeypot — bots fill hidden fields, humans don't
  website: z.string().max(0, "spam").optional().nullable().or(z.literal("")),
});

export type ContactState = {
  ok?: boolean;
  error?: string;
  message?: string;
};

// Content-based spam filter for the "Dear <your-site> Owner" contact-form spam
// wave. These bots leave the honeypot empty but inject a URL into the NAME field
// and use a templated "Dear … Owner/Administrator/Webmaster" subject. Real people
// never put a URL in their name. We deliberately do NOT scan the message body —
// legitimate press/advertising enquiries routinely include links there.
function looksLikeSpam(name: string | null, subject: string | null): boolean {
  if (name && /(https?:\/\/|www\.[a-z0-9-]+\.)/i.test(name)) return true;
  if (subject && /\bdear\b[\s\S]{0,80}\b(owner|administrator|webmaster)\b/i.test(subject)) return true;
  return false;
}

export async function submitInquiry(
  _prev: ContactState | undefined,
  formData: FormData
): Promise<ContactState> {
  const raw = {
    name: (formData.get("name") as string) || null,
    email: String(formData.get("email") || ""),
    subject: (formData.get("subject") as string) || null,
    message: String(formData.get("message") || ""),
    category: (formData.get("category") as string) || "general",
    source: (formData.get("source") as string) || null,
    subscribe: (formData.get("subscribe") as string) || "",
    website: (formData.get("website") as string) || "",
  };

  const parsed = InquirySchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "Invalid input" };
  }
  const data = parsed.data;

  // Honeypot tripped — pretend it worked, don't insert
  if (data.website && data.website.length > 0) {
    return { ok: true, message: "Thanks — we'll be in touch." };
  }

  // Content-based spam filter — silently drop, same behaviour as the honeypot
  if (looksLikeSpam(data.name || null, data.subject || null)) {
    return { ok: true, message: "Thanks — we'll be in touch." };
  }

  await insertInquiry(
    data.name || null,
    data.email,
    data.subject || null,
    data.message,
    data.category || "general",
    data.source || null
  );

  // Email the newsroom inbox. Non-blocking: a mail failure must never
  // break the user's submission (the message is already saved above).
  try {
    await sendInquiryNotification({
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message,
      category: data.category || "general",
    });
  } catch (e) {
    console.error("[contact] email notification failed:", e);
  }

  // Newsletter opt-in — ONLY when the reader ticked the consent checkbox.
  // Reuses the newsletter plumbing (Beehiiv + welcome email + newsroom alert),
  // tagged source "contact-form". Non-blocking: never breaks the enquiry.
  if (data.subscribe === "on") {
    try {
      const existing = await getSubscriberByEmail(data.email);
      await insertSubscriber(data.email, data.name || null, "contact-form");
      const alreadyActive = existing && !existing.unsubscribed_at;
      if (!alreadyActive) {
        try { await syncSubscriberToBeehiiv(data.email, "contact-form"); } catch (e) { console.error("[contact] beehiiv sync failed:", e); }
        try { await sendWelcomeEmail({ email: data.email, name: data.name || null }); } catch (e) { console.error("[contact] welcome email failed:", e); }
        try {
          await sendSubscriberAlert({
            email: data.email,
            name: data.name || null,
            source: "contact-form",
            totalActive: await getSubscriberCount().catch(() => null),
            rejoined: !!existing,
          });
        } catch (e) { console.error("[contact] subscriber alert failed:", e); }
      }
    } catch (e) {
      console.error("[contact] newsletter opt-in failed:", e);
    }
  }

  return {
    ok: true,
    message: "Thanks — we've received your message and will be in touch.",
  };
}

async function requireAdmin() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");
}

export async function setInquiryRead(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  const read = formData.get("read") === "1";
  if (!id) return;
  await markInquiryRead(id, read);
  revalidatePath("/admin/inquiries");
}

export async function removeInquiry(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (!id) return;
  await deleteInquiry(id);
  revalidatePath("/admin/inquiries");
  redirect("/admin/inquiries");
}
