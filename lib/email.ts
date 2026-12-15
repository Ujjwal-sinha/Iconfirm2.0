import { Resend } from "resend";
import { site } from "@/lib/content";

export type EmailTemplate =
  | "submission_confirmation"
  | "screening_update"
  | "reviewer_assignment"
  | "revision_required"
  | "acceptance"
  | "rejection"
  | "payment_ack"
  | "payment_approved"
  | "payment_rejected"
  | "official_receipt"
  | "camera_ready_invite"
  | "camera_ready_correction"
  | "presentation_schedule"
  | "certificate";

export type EmailSendInput = {
  template: EmailTemplate;
  to: string;
  subject: string;
  html: string;
  text?: string;
  conferenceId?: string;
  paperId?: string;
  /** Send to the given address. Skips RESEND_TEST_TO. */
  direct?: boolean;
};

export type EmailSendResult = {
  template: EmailTemplate;
  to: string;
  conferenceId?: string;
  paperId?: string;
  status: "sent" | "skipped" | "failed";
  messageId?: string;
  error?: string;
};

function fromAddress() {
  const email = process.env.RESEND_FROM_EMAIL || site.email;
  return `${site.shortName} <${email}>`;
}

/** Resend's test sender. Works before the conference domain is verified. */
const RESEND_TEST_FROM = `${site.shortName} <onboarding@resend.dev>`;

function testRecipient() {
  return process.env.RESEND_TEST_TO?.trim() || "";
}

/**
 * Sends one workflow email via Resend.
 * Missing API key skips the send so local submit still succeeds.
 * Result shape matches a future EmailLog row (to, template, IDs, message id, status).
 */
export async function sendEmail(input: EmailSendInput): Promise<EmailSendResult> {
  const base = {
    template: input.template,
    to: input.to,
    conferenceId: input.conferenceId,
    paperId: input.paperId,
  };

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.warn("[email] skipped — RESEND_API_KEY is not set", base);
    return { ...base, status: "skipped", error: "RESEND_API_KEY is not set" };
  }

  const testTo = input.direct ? "" : testRecipient();
  const redirected = Boolean(testTo) && testTo.toLowerCase() !== input.to.toLowerCase();
  const to = testTo || input.to;
  const subject = redirected ? `[test for ${input.to}] ${input.subject}` : input.subject;
  const banner = redirected
    ? `Test delivery: this copy was sent to ${testTo} instead of ${input.to}.\n\n`
    : "";

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: testTo ? RESEND_TEST_FROM : fromAddress(),
      to,
      subject,
      html: redirected
        ? `<p style="font-family:Arial,sans-serif;font-size:13px;color:#5c4a12;background:#f7f3e8;padding:12px 16px;">Test delivery to ${testTo}. Intended recipient: ${input.to}.</p>${input.html}`
        : input.html,
      text: banner + (input.text ?? ""),
    });

    if (error) {
      console.error("[email] failed", base, error);
      return { ...base, status: "failed", error: error.message };
    }

    const result: EmailSendResult = {
      ...base,
      to,
      status: "sent",
      messageId: data?.id,
    };
    console.info("[email] sent", result);
    return result;
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown email error";
    console.error("[email] failed", base, err);
    return { ...base, status: "failed", error: message };
  }
}
