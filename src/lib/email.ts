import nodemailer from "nodemailer";
import { CONTACT_EMAIL, SITE_URL, SITE_NAME, SITE_TAGLINE, LEAD_MAGNET } from "./site";

/**
 * Sends contact-form submissions to the newsroom inbox via Gmail SMTP.
 *
 * Requires two env vars (set in Vercel + .env.local):
 *   GMAIL_USER         — the Gmail address that sends (e.g. diasporadream24@gmail.com)
 *   GMAIL_APP_PASSWORD — a Google "App Password" (NOT the account password)
 *
 * If either is missing it logs a warning and no-ops, so the contact form
 * keeps working (the message is still saved to the admin inbox) even when
 * email isn't configured.
 */
export async function sendInquiryNotification(opts: {
  name?: string | null;
  email: string;
  subject?: string | null;
  message: string;
  category: string;
}): Promise<void> {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) {
    console.warn("[email] GMAIL_USER/GMAIL_APP_PASSWORD not set — skipping email notification");
    return;
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });

  // Diaspora Voices reader-story submissions get a distinct, actionable alert
  // so they don't read as generic "enquiries" in the newsroom inbox.
  const isStory = opts.category === "diaspora-voices";
  const subjectLine = isStory
    ? `New Diaspora Voices story${opts.subject ? `: ${opts.subject}` : ""} — from ${opts.name || "a reader"}`
    : `New ${opts.category} enquiry${opts.subject ? `: ${opts.subject}` : ""} — Diaspora Dreams`;
  const body = [
    isStory ? "A reader has shared a story for DIASPORA VOICES — read it below." : null,
    isStory ? "To run it: edit it, publish as an article, then add its slug to src/lib/diaspora-voices.ts." : null,
    isStory ? "————————————————" : null,
    `Category: ${opts.category}`,
    `Name:     ${opts.name || "—"}`,
    `Email:    ${opts.email}`,
    opts.subject ? `Subject:  ${opts.subject}` : null,
    "",
    isStory ? "Story:" : "Message:",
    opts.message,
    "",
    "————————————————",
    "Sent from the diasporadreams.com contact form.",
    "Reply directly to this email to respond to the sender.",
  ]
    .filter((l) => l !== null)
    .join("\n");

  await transporter.sendMail({
    from: `"Diaspora Dreams" <${user}>`,
    to: CONTACT_EMAIL,
    replyTo: opts.email,
    subject: subjectLine,
    text: body,
  });
}

/**
 * Sends a welcome email to a NEW newsletter subscriber via Gmail SMTP.
 *
 * This is the site's own confirmation, sent the moment someone subscribes —
 * independent of Beehiiv (whose Welcome Email automation was never enabled, so
 * subscribers were getting nothing). The monthly issues themselves still go out
 * from Beehiiv when an issue is sent; this only covers the instant welcome.
 *
 * No-ops (with a warning) if GMAIL_USER / GMAIL_APP_PASSWORD are unset, so a
 * missing config never breaks signup. Callers wrap this in try/catch too.
 */
export async function sendWelcomeEmail(opts: {
  email: string;
  name?: string | null;
}): Promise<void> {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) {
    console.warn("[email] GMAIL_USER/GMAIL_APP_PASSWORD not set — skipping welcome email");
    return;
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });

  const firstName = (opts.name || "").trim().split(/\s+/)[0];
  const greeting = firstName ? `Hi ${firstName},` : "Hi there,";
  const handbookUrl = `${SITE_URL}${LEAD_MAGNET.path}`;

  const text = [
    greeting,
    "",
    `Thanks for subscribing to ${SITE_NAME} — long-form journalism for the Indian diaspora worldwide.`,
    "",
    `First, your welcome gift: ${LEAD_MAGNET.title} — our 14-page guide to buying property, tax, inheritance, returning, and educating a child in India, distilled from our reporting and sourced to the primary law. Download it here:`,
    handbookUrl,
    "",
    "Then, once a month, The Monthly brings you three things you won't find on the site: The Letter (a short editor's essay, newsletter-only), the five-minute Brief (what actually mattered for people like you, and what to ignore), and Deadline Watch (the visa, OCI, tax and remittance changes that affect you, flagged before you miss them). One email a month, no spam, and you can unsubscribe any time.",
    "",
    "Explore the site while you wait for the first dispatch:",
    SITE_URL,
    "",
    "Warmly,",
    "The Editor",
    `${SITE_NAME} — ${SITE_TAGLINE}`,
    "",
    "————————————————",
    `You're receiving this because you subscribed at ${SITE_URL.replace(/^https?:\/\//, "")}. To unsubscribe, just reply to this email and say the word.`,
  ].join("\n");

  const html = `<!doctype html><html><body style="margin:0;background:#f3ead8;padding:24px 0;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#1a1a1a;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">
    <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background:#fbf9f5;border:1px solid #e3ddd1;border-radius:12px;overflow:hidden;">
      <tr><td style="padding:32px 36px 20px;text-align:center;border-bottom:1px solid #e3ddd1;">
        <div style="font-family:Georgia,'Times New Roman',serif;font-size:28px;font-weight:900;letter-spacing:-0.5px;color:#1a1a1a;">${SITE_NAME}</div>
        <div style="color:#b03a2e;font-size:13px;font-weight:600;margin-top:4px;">${SITE_TAGLINE}</div>
      </td></tr>
      <tr><td style="padding:32px 36px;font-size:16px;line-height:1.65;color:#2b2b2b;">
        <p style="margin:0 0 16px;">${greeting}</p>
        <p style="margin:0 0 16px;">Thanks for subscribing to <em>${SITE_NAME}</em> — long-form journalism for the Indian diaspora worldwide.</p>
        <p style="margin:0 0 8px;">First, your welcome gift:</p>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3ead8;border:1px solid #e3ddd1;border-radius:10px;margin:0 0 20px;"><tr><td style="padding:20px 22px;">
          <div style="font-family:Georgia,'Times New Roman',serif;font-weight:900;font-size:19px;color:#1a1a1a;line-height:1.2;">${LEAD_MAGNET.title}</div>
          <p style="margin:8px 0 16px;font-size:14px;line-height:1.55;color:#4a4034;">A 14-page field guide to buying property, tax, inheritance, returning, and educating a child in India — distilled from our reporting and sourced to the primary law.</p>
          <a href="${handbookUrl}" style="display:inline-block;background:#b03a2e;color:#fbf9f5;text-decoration:none;font-weight:700;font-size:15px;padding:12px 26px;border-radius:8px;">Download the handbook (PDF) &darr;</a>
        </td></tr></table>
        <p style="margin:0 0 16px;">Then, once a month, <strong>The Monthly</strong> brings you three things you won't find on the site: <strong>The Letter</strong>, a short editor's essay written only for subscribers; <strong>the five-minute Brief</strong>, what actually mattered for people like you and what to ignore; and <strong>Deadline Watch</strong>, the visa, OCI, tax and remittance changes that affect you — flagged before you miss them. One email a month, no spam, unsubscribe any time.</p>
        <p style="margin:20px 0 0;">
          <a href="${SITE_URL}" style="color:#b03a2e;text-decoration:underline;font-weight:600;font-size:15px;">Explore the site while you wait &rarr;</a>
        </p>
        <p style="margin:20px 0 0;color:#2b2b2b;">Warmly,<br>The Editor<br><span style="color:#6b6b6b;">${SITE_NAME}</span></p>
      </td></tr>
      <tr><td style="padding:18px 36px 28px;border-top:1px solid #e3ddd1;font-size:12px;line-height:1.5;color:#8a8378;">
        You're receiving this because you subscribed at <a href="${SITE_URL}" style="color:#b03a2e;">${SITE_URL.replace(/^https?:\/\//, "")}</a>. To unsubscribe, just reply to this email and say the word.
      </td></tr>
    </table>
  </td></tr></table>
</body></html>`;

  await transporter.sendMail({
    from: `"${SITE_NAME}" <${user}>`,
    to: opts.email,
    subject: `Welcome to ${SITE_NAME} — you're on the list`,
    text,
    html,
  });
}

/**
 * Alerts the newsroom inbox (CONTACT_EMAIL) that someone new joined the
 * newsletter list. Fires alongside the subscriber's welcome email — new
 * signups and reactivations only, so a re-submit by an active subscriber
 * doesn't ping you. Same no-op-when-unconfigured contract as the others.
 */
export async function sendSubscriberAlert(opts: {
  email: string;
  name?: string | null;
  source?: string | null;
  totalActive?: number | null;
  rejoined?: boolean;
}): Promise<void> {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) {
    console.warn("[email] GMAIL_USER/GMAIL_APP_PASSWORD not set — skipping subscriber alert");
    return;
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });

  const body = [
    opts.rejoined ? "A past subscriber rejoined The Monthly." : "A new reader joined The Monthly.",
    "",
    `Email:  ${opts.email}`,
    `Name:   ${opts.name || "—"}`,
    `Source: ${opts.source || "—"}`,
    typeof opts.totalActive === "number" ? `Active subscribers: ${opts.totalActive}` : null,
    "",
    "————————————————",
    `Manage the list: ${SITE_URL}/admin/subscribers`,
  ]
    .filter((l) => l !== null)
    .join("\n");

  await transporter.sendMail({
    from: `"${SITE_NAME}" <${user}>`,
    to: CONTACT_EMAIL,
    subject: `${opts.rejoined ? "Rejoined" : "New"} subscriber: ${opts.email} — ${SITE_NAME}`,
    text: body,
  });
}
