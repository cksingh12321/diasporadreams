import nodemailer from "nodemailer";
import { CONTACT_EMAIL } from "./site";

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

  const subjectLine = `New ${opts.category} enquiry${opts.subject ? `: ${opts.subject}` : ""} — Diaspora Dreams`;
  const body = [
    `Category: ${opts.category}`,
    `Name:     ${opts.name || "—"}`,
    `Email:    ${opts.email}`,
    opts.subject ? `Subject:  ${opts.subject}` : null,
    "",
    "Message:",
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
