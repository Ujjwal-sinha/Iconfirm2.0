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
  const name = escapeHtml(input.name);
  const title = escapeHtml(input.title);
  const theme = escapeHtml(input.theme);
  const conferenceId = escapeHtml(input.conferenceId);
  const paperId = escapeHtml(input.paperId);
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
    `${site.dates} · ${site.venueShort}`,
    "",
    site.departmentShort,
    site.institute,
  ]
    .filter((line) => line !== "")
    .join("\n");

  const html = `<!DOCTYPE html>
<html>
  <body style="margin:0;padding:0;background:#f4f7fb;font-family:Arial,sans-serif;color:#102033;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f7fb;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:12px;overflow:hidden;">
            <tr>
              <td style="background:#0a3d62;padding:20px 24px;color:#ffffff;">
                <div style="font-size:12px;letter-spacing:0.14em;text-transform:uppercase;opacity:0.8;">${escapeHtml(site.shortName)}</div>
                <div style="font-size:20px;font-weight:700;margin-top:6px;">${escapeHtml(input.headline)}</div>
              </td>
            </tr>
            <tr>
              <td style="padding:24px;">
                <p style="margin:0 0 12px;">Dear ${name},</p>
                <p style="margin:0 0 16px;line-height:1.5;">${escapeHtml(input.body)}</p>
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f7f3e8;border-radius:8px;">
                  <tr><td style="padding:14px 16px;font-size:13px;color:#5c4a12;">Conference ID</td></tr>
                  <tr><td style="padding:0 16px 8px;font-family:monospace;font-size:16px;font-weight:700;">${conferenceId}</td></tr>
                  <tr><td style="padding:8px 16px 0;font-size:13px;color:#5c4a12;">Paper ID</td></tr>
                  <tr><td style="padding:0 16px 14px;font-family:monospace;font-size:16px;font-weight:700;">${paperId}</td></tr>
                </table>
                <p style="margin:16px 0 4px;"><strong>Title:</strong> ${title}</p>
                <p style="margin:0 0 16px;"><strong>Theme:</strong> ${theme}</p>
                ${note ? `<p style="margin:0 0 16px;padding:12px 14px;background:#f7f3e8;border-radius:8px;font-size:13px;line-height:1.5;"><strong>Note:</strong> ${escapeHtml(note)}</p>` : ""}
                <p style="margin:0;font-size:13px;line-height:1.5;color:#4b5563;">${escapeHtml(site.dates)} · ${escapeHtml(site.venueShort)}</p>
              </td>
            </tr>
            <tr>
              <td style="padding:0 24px 20px;font-size:12px;color:#6b7280;line-height:1.5;">
                ${escapeHtml(site.departmentShort)}<br />
                ${escapeHtml(site.institute)}
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { text, html };
}

export function sendPaperShortlisted(input: PaperDecisionMailInput): Promise<EmailSendResult> {
  const body = `Your abstract has been shortlisted for ${site.shortName}.`;
  const content = letter({ ...input, headline: "Abstract shortlisted", body });
  return sendEmail({
    template: "screening_update",
    to: input.to,
    subject: `${site.shortName}: abstract shortlisted — ${input.paperId}`,
    html: content.html,
    text: content.text,
    conferenceId: input.conferenceId,
    paperId: input.paperId,
  });
}

export function sendPaperRejected(input: PaperDecisionMailInput): Promise<EmailSendResult> {
  const body = `Your abstract was not shortlisted for ${site.shortName}.`;
  const content = letter({ ...input, headline: "Abstract not shortlisted", body });
  return sendEmail({
    template: "rejection",
    to: input.to,
    subject: `${site.shortName}: abstract decision — ${input.paperId}`,
    html: content.html,
    text: content.text,
    conferenceId: input.conferenceId,
    paperId: input.paperId,
  });
}
