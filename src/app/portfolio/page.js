import { projects } from "@/data/projects";
import { buildPageMetadata } from "@/lib/seo";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import ProjectGrid from "@/components/ProjectGrid";
import FinalCTASection from "@/components/FinalCTASection";

export const metadata = buildPageMetadata({
  title: "Our Work & Portfolio | Selected Digital Products & Projects",
  description:
    "Explore selected digital products and software projects including Shivora Jewel, SP Computers, Viklang Sewa Sansthan, FutureForge, Maaadagency, PrivateNoukri, and SugarFlow ERP.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Selected Digital Products & Projects."
        description="Explore a selection of software products and digital solutions connected with our engineering work, categorized transparently by verified ownership status."
        breadcrumbs={[{ label: "Our Work" }]}
      />

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <ProjectGrid items={projects} showFilters={true} />
        </Container>
      </section>

      <FinalCTASection />
    </>
  );
}
