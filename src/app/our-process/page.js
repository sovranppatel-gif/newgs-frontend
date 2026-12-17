import { buildPageMetadata } from "@/lib/seo";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import ProcessTimeline from "@/components/ProcessTimeline";
import WhyChooseSection from "@/components/WhyChooseSection";
import FinalCTASection from "@/components/FinalCTASection";

export const metadata = buildPageMetadata({
  title: "Our Process | From Idea to Production. Built with Clarity.",
  description:
    "Discover Grow Skills Tech Pvt. Ltd.'s six-step software engineering process: Discovery & Strategy, Planning & Architecture, UI/UX Design, Development, Testing & Deployment, and Ongoing Support.",
  path: "/our-process",
});

export default function OurProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Delivery Methodology"
        title="From Idea to Production. Built with Clarity."
        description="A structured six-stage software engineering lifecycle designed for predictable milestones, clean code quality, and smooth remote collaboration."
        breadcrumbs={[{ label: "Our Process" }]}
      />

      <section className="bg-navy py-16 text-white sm:py-20 border-t border-navy-border">
        <Container>
          <ProcessTimeline />
        </Container>
      </section>

      <WhyChooseSection />

      <FinalCTASection />
    </>
  );
}
