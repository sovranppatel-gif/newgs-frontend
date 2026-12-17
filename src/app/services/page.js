import { services } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import ServiceCard from "@/components/ServiceCard";
import TechnologyGroup from "@/components/TechnologyGroup";
import SectionHeading from "@/components/SectionHeading";
import FinalCTASection from "@/components/FinalCTASection";

export const metadata = buildPageMetadata({
  title: "Services | Custom Software, Web, Mobile, AI & Cloud Engineering",
  description:
    "Explore software engineering services from Grow Skills Tech Pvt. Ltd.: custom software, web development, mobile apps, AI automation, UI/UX design, and Cloud & DevOps.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Engineering Services"
        title="Technology Solutions Designed Around Your Business."
        description="We combine engineering expertise, modern technologies, and business-focused thinking to build digital solutions that solve real problems."
        breadcrumbs={[{ label: "Services" }]}
      />

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, idx) => (
              <ServiceCard key={service.id} service={service} index={idx} />
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-offwhite py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Technology Capabilities"
            title="Engineering with the Right Technologies."
            description="Select a category below to explore the core technologies we use across our service lines."
          />
          <div className="mt-10">
            <TechnologyGroup />
          </div>
        </Container>
      </section>

      <FinalCTASection />
    </>
  );
}
