import { site } from "@/lib/content";
import { sendEmail, type EmailSendResult } from "@/lib/email";

export type PaperDecisionMailInput = {
  to: string;
  name: string;
  conferenceId: string;
  paperId: string;
  title: string;
  theme: string;
  note?: string;
};

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function letter(input: {
  name: string;
  conferenceId: string;
  paperId: string;
  title: string;
  theme: string;
  note?: string;
  headline: string;
  body: string;
}) {
  const note = input.note?.trim();
  const text = [
    `Dear ${input.name},`,
    "",
    input.body,
    `Conference ID: ${input.conferenceId}`,
    `Paper ID: ${input.paperId}`,
    `Title: ${input.title}`,
    `Theme: ${input.theme}`,
    note ? `Note: ${note}` : "",
    "",
    site.department,
    site.institute,
  ]
    .filter((line) => line !== "")
    .join("\n");

  const html = `<!DOCTYPE html>
<html>
  <body style="margin:0;padding:24px 12px;background:#f4f7fb;font-family:Arial,sans-serif;color:#102033;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
      <tr><td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#fff;border-radius:12px;overflow:hidden;">
          <tr><td style="background:#0a3d62;padding:20px 24px;color:#fff;">
            <div style="font-size:12px;letter-spacing:0.14em;text-transform:uppercase;opacity:0.8;">${escapeHtml(site.shortName)}</div>
            <div style="font-size:20px;font-weight:700;margin-top:6px;">${escapeHtml(input.headline)}</div>
          </td></tr>
          <tr><td style="padding:24px;">
            <p style="margin:0 0 12px;">Dear ${escapeHtml(input.name)},</p>
            <p style="margin:0 0 16px;line-height:1.5;">${escapeHtml(input.body)}</p>
            <p style="margin:0 0 4px;"><strong>Conference ID:</strong> ${escapeHtml(input.conferenceId)}</p>
            <p style="margin:0 0 4px;"><strong>Paper ID:</strong> ${escapeHtml(input.paperId)}</p>
            <p style="margin:0 0 4px;"><strong>Title:</strong> ${escapeHtml(input.title)}</p>
            <p style="margin:0 0 12px;"><strong>Theme:</strong> ${escapeHtml(input.theme)}</p>
            ${note ? `<p style="margin:0;padding:12px;background:#f7f3e8;border-radius:8px;"><strong>Note:</strong> ${escapeHtml(note)}</p>` : ""}
          </td></tr>
        </table>
      </td></tr>
    </table>
  </body>
</html>`;

  return { text, html };
}

export function sendPaperShortlisted(input: PaperDecisionMailInput): Promise<EmailSendResult> {
  const body = `Your abstract "${input.title}" has been shortlisted for ${site.shortName}.`;
  const content = letter({ ...input, headline: "Abstract shortlisted", body });
  return sendEmail({
    template: "screening_update",
    to: input.to,
    subject: `${site.shortName}: abstract shortlisted — ${input.paperId}`,
    html: content.html,
    text: content.text,
    conferenceId: input.conferenceId,
    paperId: input.paperId,
    direct: true,
  });
}

export function sendPaperRejected(input: PaperDecisionMailInput): Promise<EmailSendResult> {
  const body = `Your abstract "${input.title}" was not shortlisted for ${site.shortName}.`;
  const content = letter({ ...input, headline: "Abstract not shortlisted", body });
  return sendEmail({
    template: "rejection",
    to: input.to,
    subject: `${site.shortName}: abstract decision — ${input.paperId}`,
    html: content.html,
    text: content.text,
    conferenceId: input.conferenceId,
    paperId: input.paperId,
    direct: true,
  });
}
