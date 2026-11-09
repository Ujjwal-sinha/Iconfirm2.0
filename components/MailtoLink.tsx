"use client";

import { site } from "@/lib/content";

type MailtoLinkProps = {
  children: React.ReactNode;
  className?: string;
  subject?: string;
  email?: string;
};

function buildMailto(email: string, subject?: string) {
  if (!subject) return `mailto:${email}`;
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}

function buildGmailCompose(email: string, subject?: string) {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: email,
  });
  if (subject) params.set("su", subject);
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export default function MailtoLink({
  children,
  className = "",
  subject = `${site.shortName} Enquiry`,
  email = site.email,
}: MailtoLinkProps) {
  const mailtoHref = buildMailto(email, subject);
  const gmailHref = buildGmailCompose(email, subject);

  return (
    <a
      href={mailtoHref}
      className={className}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();

        // Open Gmail compose in the same user gesture so browsers don't block it.
        // Also fire mailto for devices/apps that handle it.
        window.open(gmailHref, "_blank", "noopener,noreferrer");
        window.location.href = mailtoHref;
      }}
    >
      {children}
    </a>
  );
}
