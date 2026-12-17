import { industries } from "@/data/industries";
import { buildPageMetadata } from "@/lib/seo";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import IndustryCard from "@/components/IndustryCard";
import FinalCTASection from "@/components/FinalCTASection";

export const metadata = buildPageMetadata({
  title: "Industries We Serve | Global Software & AI Solutions",
  description:
    "Explore the industries Grow Skills Tech Pvt. Ltd. builds software solutions for: Healthcare, Retail & eCommerce, FinTech, EdTech, Manufacturing, Logistics, Real Estate, and Professional Services.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Technology Solutions Across Industries."
        description="We apply clean software architecture, modern web/mobile engineering, and practical AI automation across diverse industry verticals."
        breadcrumbs={[{ label: "Industries" }]}
      />

      <section className="bg-offwhite py-16 sm:py-20">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry, idx) => (
              <IndustryCard key={industry.id} industry={industry} index={idx} />
            ))}
          </div>
        </Container>
      </section>

      <FinalCTASection />
    </>
  );
}
