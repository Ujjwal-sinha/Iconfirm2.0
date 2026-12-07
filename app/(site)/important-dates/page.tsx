import type { Metadata } from "next";
import CtaButton from "@/components/CtaButton";
import DatesTable from "@/components/DatesTable";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Important Dates",
};

export default function ImportantDatesPage() {
  return (
    <>
      <PageHero
        title="Important Dates"
        subtitle={`Stay updated with all key deadlines and milestones of ${site.shortName}.`}
        image="/images/campus-2-web.jpg"
      />

      <section className="section-pad">
        <div className="container-site">
          <SectionHeading
            eyebrow="Conference Timeline"
            title="Key Milestones"
            description="Authors and participants are advised to follow the schedule carefully."
          />
          <DatesTable />
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <CtaButton href="/abstract-submission">Call for Papers</CtaButton>
            <CtaButton href="/registration" variant="secondary">
              Registration
            </CtaButton>
          </div>
        </div>
      </section>
    </>
  );
}
