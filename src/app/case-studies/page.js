import { caseStudies } from "@/data/caseStudies";
import { buildPageMetadata } from "@/lib/seo";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import CaseStudyCard from "@/components/CaseStudyCard";
import FinalCTASection from "@/components/FinalCTASection";

export const metadata = buildPageMetadata({
  title: "Case Studies | Real Problems. Thoughtful Engineering.",
  description:
    "Explore software architecture breakdowns, engineering approaches, and verified deliverables across Grow Skills Tech Pvt. Ltd. case studies.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Case Studies"
        title="Real Problems. Thoughtful Engineering."
        description="Structured breakdowns of business challenges, system architecture, technologies, and deliverables — presented without fabricated metrics."
        breadcrumbs={[{ label: "Case Studies" }]}
      />

      <section className="bg-offwhite py-16 sm:py-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {caseStudies.map((study) => (
              <CaseStudyCard key={study.id} study={study} />
            ))}
          </div>
        </Container>
      </section>

      <FinalCTASection />
    </>
  );
}
