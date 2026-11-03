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
      ? "bg-[var(--accent)] text-white hover:bg-[#a84c1e]"
      : variant === "secondary"
        ? "bg-white text-[var(--primary)] hover:bg-[var(--accent-soft)]"
        : variant === "outline"
          ? "border border-[var(--primary)]/20 bg-white text-[var(--primary)] hover:bg-[var(--primary)]/5"
        : "border border-white/40 bg-white/10 text-white backdrop-blur hover:bg-white/20";

  const className = `inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition ${classes}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={className}>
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
