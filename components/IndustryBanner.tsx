import { site } from "@/lib/content";
import CtaButton from "./CtaButton";

type IndustryBannerProps = {
  showActions?: boolean;
};

export default function IndustryBanner({
  showActions = true,
}: IndustryBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[var(--primary-deep)] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_20%,rgba(184,134,11,0.28),transparent_34%),radial-gradient(circle_at_88%_10%,rgba(255,255,255,0.08),transparent_28%)]" />
      <div className="container-site relative py-14 sm:py-16">
        <div className="mx-auto max-w-4xl text-center">
          <div className="text-xs font-semibold tracking-[0.28em] uppercase text-[var(--accent-soft)]">
            Industry Engagement
          </div>
          <h2 className="display-font mt-4 text-3xl font-semibold sm:text-4xl md:text-5xl">
            {site.industryHeadline}
          </h2>
          <p className="mt-4 text-base leading-8 text-white/80 sm:text-lg">
            {site.industrySubline}
          </p>
          {showActions ? (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <CtaButton href="/sponsorships" variant="secondary">
                Sponsorship Opportunities
              </CtaButton>
              <CtaButton href="/contact" variant="ghost">
                Partner With Us
              </CtaButton>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
