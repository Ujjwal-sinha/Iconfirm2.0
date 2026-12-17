import AboutPanels from "@/components/AboutPanels";
import CtaButton from "@/components/CtaButton";
import DatesTable from "@/components/DatesTable";
import DecadeCelebration from "@/components/DecadeCelebration";
import HomeHero from "@/components/HomeHero";
import HomeSpinObserver from "@/components/HomeSpinObserver";
import IndustryBanner from "@/components/IndustryBanner";
import SectionHeading from "@/components/SectionHeading";
import SponsorsSection from "@/components/SponsorsSection";
import LazyThemeCards from "@/components/LazyThemeCards";
import WelcomeSection from "@/components/WelcomeSection";
import { site } from "@/lib/content";

export default function Home() {
  return (
    <>
      <HomeSpinObserver />
      <div data-home-section>
        <HomeHero />
      </div>

      <div data-home-section>
        <WelcomeSection />
      </div>

      <div data-home-section>
        <AboutPanels />
      </div>

      <div data-home-section>
        <DecadeCelebration />
      </div>

      <section
        id="themes"
        data-home-section
        className="section-pad bg-white/60"
      >
        <div className="container-site">
          <SectionHeading
            eyebrow="Key Thematic Areas"
            title="Conference Themes"
            description={`${site.shortName} will cover a broad range of research areas in metallurgy and materials science, bringing together fundamental research, advanced manufacturing, computational approaches, and industrial applications. The conference will focus on the following six thematic areas.`}
          />
          <LazyThemeCards />
        </div>
      </section>

      <section data-home-section className="section-pad">
        <div className="container-site">
          <SectionHeading
            eyebrow={site.shortName}
            title="Important Dates"
            description="Key milestones for abstract submission, acceptance, and registration."
          />
          <DatesTable />
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <CtaButton href="/abstract-submission">Submit Abstract</CtaButton>
            <CtaButton href="/registration" variant="secondary">
              Registration
            </CtaButton>
          </div>
        </div>
      </section>

      <div data-home-section>
        <SponsorsSection />
      </div>

      <div data-home-section>
        <IndustryBanner />
      </div>
    </>
  );
}
