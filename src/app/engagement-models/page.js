import { engagementModels } from "@/data/engagements";
import { faqs } from "@/data/faq";
import { buildPageMetadata } from "@/lib/seo";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import EngagementCard from "@/components/EngagementCard";
import FAQAccordion from "@/components/FAQAccordion";
import SectionHeading from "@/components/SectionHeading";
import FinalCTASection from "@/components/FinalCTASection";

export const metadata = buildPageMetadata({
  title: "Engagement Models | Flexible Software Collaboration",
  description:
    "Work with Grow Skills Tech Pvt. Ltd. via Fixed-Price Projects, Hourly Development, Dedicated Developers, or Monthly Retainers tailored to your roadmap.",
  path: "/engagement-models",
});

export default function EngagementModelsPage() {
  return (
    <>
      <PageHero
        eyebrow="Engagement Models"
        title="Flexible Ways to Work Together."
        description="Every product stage requires a different commercial and delivery rhythm. Choose an engagement structure built around transparency and clarity."
        breadcrumbs={[{ label: "Engagement Models" }]}
      />

      <section className="bg-offwhite py-16 sm:py-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {engagementModels.map((model) => (
              <EngagementCard key={model.id} model={model} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Common Questions"
            title="Engagement & Estimation FAQ."
          />
          <div className="mt-10 max-w-4xl">
            <FAQAccordion items={faqs.slice(3, 10)} />
          </div>
        </Container>
      </section>

      <FinalCTASection />
    </>
  );
}
