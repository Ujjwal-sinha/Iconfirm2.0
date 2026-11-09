"use client";

import { site } from "@/lib/content";

type MailtoLinkProps = {
  children: React.ReactNode;
  className?: string;
  subject?: string;
  email?: string;
};

export default function MailtoLink({
  children,
  className = "",
  subject = `${site.shortName} Enquiry`,
  email = site.email,
}: MailtoLinkProps) {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    tf: "cm",
    to: email,
    su: subject,
  });

  // Opens a Gmail compose draft in a new tab (works even without a desktop mail app).
  const href = `https://mail.google.com/mail/u/0/?${params.toString()}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}
