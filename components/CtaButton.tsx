import Link from "next/link";

type CtaButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "outline";
  external?: boolean;
};

export default function CtaButton({
  href,
  children,
  variant = "primary",
  external = false,
}: CtaButtonProps) {
  const classes =
    variant === "primary"
      ? "bg-[var(--accent)] text-white hover:bg-[#9a7009]"
      : variant === "secondary"
        ? "bg-white text-[var(--primary)] hover:bg-[var(--accent-soft)]"
        : variant === "outline"
          ? "border border-[var(--primary)]/25 bg-white text-[var(--primary)] hover:bg-[var(--primary)]/5"
          : "border border-white/35 bg-white/10 text-white backdrop-blur-sm hover:bg-white/18";

  const className = `inline-flex w-full items-center justify-center rounded-xl px-6 py-3 text-base font-bold tracking-wide transition sm:w-auto ${classes}`;

  const isMail = href.startsWith("mailto:");

  if (external || isMail) {
    return (
      <a
        href={href}
        target={external && !isMail ? "_blank" : undefined}
        rel={external && !isMail ? "noreferrer" : undefined}
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
