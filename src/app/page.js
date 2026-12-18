import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { projects } from "@/data/projects";
import { caseStudies } from "@/data/caseStudies";
import { engagementModels } from "@/data/engagements";
import { faqs } from "@/data/faq";
import { buildPageMetadata } from "@/lib/seo";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import HeroSection from "@/components/HeroSection";
import TrustStrip from "@/components/TrustStrip";
import ServiceCard from "@/components/ServiceCard";
import IndustryCard from "@/components/IndustryCard";
import ProjectGrid from "@/components/ProjectGrid";
import CaseStudyCard from "@/components/CaseStudyCard";
import WhyChooseSection from "@/components/WhyChooseSection";
import ProcessTimeline from "@/components/ProcessTimeline";
import OurTeamSection from "@/components/OurTeamSection";
import TechnologyGroup from "@/components/TechnologyGroup";
import EngagementCard from "@/components/EngagementCard";
import CompanyIntroSection from "@/components/CompanyIntroSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQAccordion from "@/components/FAQAccordion";
import FinalCTASection from "@/components/FinalCTASection";
import ContactSection from "@/components/ContactSection";

export const metadata = buildPageMetadata({
  title: "Grow Skills Tech Pvt. Ltd. | Global Software Development & AI Solutions",
  description:
    "We Engineer Digital Products. We Build Business Solutions. We Power Growth. Custom software, web platforms, mobile apps, AI automation, and cloud engineering for global businesses.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      {/* SECTION 1: PREMIUM HERO SECTION */}
      <HeroSection />

      {/* SECTION 2: TRUST & TECHNOLOGY STRIP */}
      <TrustStrip />

      {/* SECTION 3: SERVICES */}
      <section data-nav-section="/services" className="bg-white py-20 sm:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Our Services"
              title="Technology Solutions Designed Around Your Business."
              description="We combine engineering expertise, modern technologies, and business-focused thinking to build digital solutions that solve real problems."
            />
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-magenta transition-colors hover:text-magenta-accent"
            >
              All Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, idx) => (
              <ServiceCard key={service.id} service={service} index={idx} />
            ))}
          </div>
        </Container>
      </section>

      {/* SECTION 4: INDUSTRIES WE SERVE */}
      <section
        data-nav-section="/industries"
        className="border-y border-line bg-offwhite py-20 sm:py-24"
      >
        <Container>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Industries We Serve"
              title="Technology Solutions Across Industries."
              description="Domain-adaptable software engineering structured to serve diverse commercial, operational, and customer-facing sectors."
            />
            <Link
              href="/industries"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-magenta transition-colors hover:text-magenta-accent"
            >
              Explore Industries
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry, idx) => (
              <IndustryCard key={industry.id} industry={industry} index={idx} />
            ))}
          </div>
        </Container>
      </section>

      {/* SECTION 5: FEATURED WORK / PORTFOLIO */}
      <section data-nav-section="/portfolio" className="bg-white py-20 sm:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Portfolio"
              title="Selected Digital Products & Projects."
              description="Explore a selection of software products and digital solutions connected with our engineering work."
            />
            <Link
              href="/portfolio"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-magenta transition-colors hover:text-magenta-accent"
            >
              View Full Portfolio
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10">
            <ProjectGrid items={projects} showFilters={true} />
          </div>
        </Container>
      </section>

      {/* SECTION 6: CASE STUDIES */}
      <section
        data-nav-section="/portfolio"
        className="border-t border-line bg-offwhite py-20 sm:py-24"
      >
        <Container>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Case Studies"
              title="Real Problems. Thoughtful Engineering."
              description="Architectural breakdowns examining project challenges, engineering approaches, and verified deliverables."
            />
            <Link
              href="/case-studies"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-magenta transition-colors hover:text-magenta-accent"
            >
              All Case Studies
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {caseStudies.map((study) => (
              <CaseStudyCard key={study.id} study={study} />
            ))}
          </div>
        </Container>
      </section>

      {/* SECTION 7: WHY CHOOSE GROW SKILLS TECH */}
      <WhyChooseSection />

      {/* SECTION 8: OUR DEVELOPMENT PROCESS */}
      <section
        data-nav-section="/portfolio"
        className="border-b border-line bg-offwhite py-20 sm:py-24"
      >
        <Container>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Delivery Process"
              title="From Idea to Production. Built with Clarity."
              description="A disciplined six-stage engineering workflow designed to minimize risk and keep international stakeholders aligned."
            />
            <Link
              href="/our-process"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-magenta transition-colors hover:text-magenta-accent"
            >
              Detailed Process
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12">
            <ProcessTimeline />
          </div>
        </Container>
      </section>

      {/* SECTION 9: OUR TEAM */}
      <OurTeamSection />

      {/* SECTION 10: TECHNOLOGY STACK */}
      <section
        data-nav-section="/about"
        className="border-b border-line bg-offwhite py-20 sm:py-24"
      >
        <Container>
          <SectionHeading
            eyebrow="Technology Stack"
            title="Engineering with the Right Technologies."
            description="We build with proven, maintainable frameworks, databases, AI integrations, and container infrastructure suited to your workload."
          />

          <div className="mt-10">
            <TechnologyGroup />
          </div>
        </Container>
      </section>

      {/* SECTION 11: ENGAGEMENT MODELS */}
      <section data-nav-section="/about" className="border-b border-line bg-white py-20 sm:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Engagement Models"
              title="Flexible Ways to Work Together."
              description="Choose a collaboration model aligned with your product stage, scope clarity, and ongoing engineering needs."
            />
            <Link
              href="/engagement-models"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-magenta transition-colors hover:text-magenta-accent"
            >
              Compare Models
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {engagementModels.map((model) => (
              <EngagementCard key={model.id} model={model} />
            ))}
          </div>
        </Container>
      </section>

      {/* SECTION 12: COMPANY INTRODUCTION */}
      <CompanyIntroSection bgClass="bg-offwhite" />

      {/* SECTION 13: TESTIMONIALS */}
      <TestimonialsSection bgClass="bg-white" />

      {/* SECTION 14: FAQ */}
      <section data-nav-section="/about" className="bg-offwhite py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="FAQ"
                title="Frequently Asked Questions."
                description="Clear answers on how we work with international startups, businesses, and enterprises."
              />
            </div>

            <div className="lg:col-span-8">
              <FAQAccordion items={faqs} />
            </div>
          </div>
        </Container>
      </section>

      {/* SECTION 14: FINAL CTA */}
      <FinalCTASection primaryHref="#enquiry-form" />

      {/* SECTION 15: CONTACT SECTION */}
      <ContactSection />
    </>
  );
}
