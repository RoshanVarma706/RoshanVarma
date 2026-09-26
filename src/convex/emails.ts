"use node";

import { action } from "./_generated/server";
import { v } from "convex/values";
import { internal } from "./_generated/api";

/** All contact-form messages are emailed here. */
const NOTIFY_EMAIL = "roshanvarma706@gmail.com";
// Resend's free-tier test sender works without domain verification.
// Swap to your own verified domain later, e.g. "Portfolio <hi@roshanvarma.dev>".
const FROM = "Portfolio Contact <onboarding@resend.dev>";

// Abuse guard: this action is publicly callable, so bound the notification
// volume per sender identity per day. 20/day leaves plenty of room for
// legitimate repeat visitors and manual testing while still capping abuse.
const MAX_PER_EMAIL_PER_DAY = 20;

/**
 * Sends the contact-form notification email to Roshan immediately (no
 * scheduler hop, which can lag seconds-to-minutes on the free tier). The
 * client calls this fire-and-forget right after the message is stored, so
 * mail typically goes out within a second or two.
 *
 * To keep it fast AND safe it is rate-limited per sender email; the message
 * itself is already durably stored by `portfolio.sendMessage`.
 */
export const sendContactNotification = action({
  args: {
    name: v.string(),
    email: v.string(),
    subject: v.optional(v.string()),
    body: v.string(),
  },
  handler: async (ctx, args) => {
    // ---- abuse guard: max N notification emails per sender per day ----
    const dayAgo = Date.now() - 24 * 60 * 60 * 1000;
    const recent = await ctx.runQuery(internal.emailHelpers.countRecentForEmail, {
      email: args.email.trim().toLowerCase(),
      since: dayAgo,
    });
    if (recent >= MAX_PER_EMAIL_PER_DAY) {
      // Silently skip extra notifications; the messages are still stored
      // and visible in the signed-in dashboard.
      console.warn(
        `[emails] Rate limit hit for ${args.email} — notification skipped`,
      );
      return { sent: false as const, reason: "rate_limited" as const };
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.warn(
        "[emails] RESEND_API_KEY is not set — message saved but no email " +
          "was sent. Set it with: bunx convex env set RESEND_API_KEY re_...",
      );
      return { sent: false as const, reason: "missing_key" as const };
    }

    const subject = args.subject
      ? `Portfolio message: ${args.subject}`
      : `New portfolio message from ${args.name}`;

    const text = [
      `New message from your portfolio contact form`,
      ``,
      `Name:    ${args.name}`,
      `Email:   ${args.email}`,
      `Subject: ${args.subject || "(none)"}`,
      ``,
      `Message:`,
      args.body,
    ].join("\n");

    const html = `
      <div style="font-family:ui-sans-serif,system-ui,sans-serif;max-width:560px">
        <h2 style="margin:0 0 4px;font-size:16px">New portfolio message</h2>
        <p style="margin:0 0 16px;color:#666;font-size:13px">
          Sent from the contact form on roshan's data dashboard
        </p>
        <table style="font-size:13px;color:#111">
          <tr><td style="padding:2px 12px 2px 0;color:#666">Name</td><td><strong>${escapeHtml(args.name)}</strong></td></tr>
          <tr><td style="padding:2px 12px 2px 0;color:#666">Email</td><td><a href="mailto:${escapeHtml(args.email)}">${escapeHtml(args.email)}</a></td></tr>
          <tr><td style="padding:2px 12px 2px 0;color:#666">Subject</td><td>${escapeHtml(args.subject || "(none)")}</td></tr>
        </table>
        <hr style="border:none;border-top:1px solid #eee;margin:16px 0" />
        <p style="white-space:pre-wrap;font-size:14px;line-height:1.6">${escapeHtml(args.body)}</p>
      </div>
    `;

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: FROM,
        to: [NOTIFY_EMAIL],
        // Reply goes straight to the recruiter's inbox.
        reply_to: args.email,
        subject,
        text,
        html,
      }),
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      throw new Error(
        `[emails] Resend send failed (${response.status}): ${detail}`,
      );
    }

    const result = (await response.json()) as { id?: string };
    console.log(
      `[emails] Contact notification sent to ${NOTIFY_EMAIL} (id: ${result.id ?? "unknown"})`,
    );

    return { sent: true as const };
  },
});

/** Escapes user-provided text before it is interpolated into the HTML email. */
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// ---------------------------------------------------------------------------
// The rate-limit helper query lives in emailHelpers.ts (queries can't run in
// this "use node" module — actions only).
// ---------------------------------------------------------------------------
