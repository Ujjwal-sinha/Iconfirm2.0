import { inKindSupport, sponsorshipPackages } from "@/lib/content";

export default function SponsorPackages() {
  return (
    <div className="space-y-8">
      <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
        {sponsorshipPackages.map((pack) => (
          <article
            key={pack.tier}
            className="surface-card rounded-[24px] p-6"
          >
            <div
              className="mb-4 inline-flex rounded-lg px-4 py-1.5 text-xs font-bold tracking-[0.16em] uppercase text-white"
              style={{ background: pack.accent }}
            >
              {pack.tier}
            </div>
            <div className="display-font text-2xl font-semibold text-[var(--primary)] sm:text-3xl">
              {pack.amount}
            </div>
            <ul className="mt-5 space-y-3 text-[0.98rem] leading-7 text-[var(--muted)]">
              {pack.benefits.map((benefit) => (
                <li key={benefit} className="flex gap-2">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <article className="mesh-panel rounded-[24px] border border-[var(--line)] p-5 sm:p-8">
        <h3 className="display-font text-xl font-semibold text-[var(--primary)] sm:text-2xl">
          In-Kind Support — Contribution by Agreement
        </h3>
        <ul className="mt-5 grid gap-3 lg:grid-cols-2">
          {inKindSupport.map((item) => (
            <li
              key={item}
              className="rounded-xl bg-white/85 px-4 py-3 text-[0.98rem] leading-7 text-[var(--muted)]"
            >
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-5 text-[0.98rem] font-semibold text-[var(--primary)]">
          Sponsorship amounts are inclusive of 18% GST.
        </p>
      </article>
    </div>
  );
}
