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
    to: email,
    su: subject,
  });

  // Direct Gmail compose URL — opens a draft in the browser reliably.
  // mailto: alone often does nothing when no desktop mail app is configured.
  const href = `https://mail.google.com/mail/?${params.toString()}`;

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
