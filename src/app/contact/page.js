import { Suspense } from "react";
import { buildPageMetadata } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import ContactSection from "@/components/ContactSection";
import FAQAccordion from "@/components/FAQAccordion";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import { faqs } from "@/data/faq";

export const metadata = buildPageMetadata({
  title: "Contact Us | Book a Discovery Call",
  description:
    "Start a software engineering, web development, mobile app, or AI automation project with Grow Skills Tech Pvt. Ltd.",
  path: "/contact",
});

async function ContactSectionWithParams({ searchParams }) {
  const resolved = await searchParams;
  const defaultService =
    typeof resolved?.service === "string" ? resolved.service : "";
  const defaultEngagement =
    typeof resolved?.engagement === "string" ? resolved.engagement : "";

  return (
    <ContactSection
      defaultService={defaultService}
      defaultEngagement={defaultEngagement}
    />
  );
}

export default function ContactPage({ searchParams }) {
  return (
    <>
      <PageHero
        eyebrow="Contact & Discovery"
        title="Let's Discuss Your Next Digital Product."
        description="Tell us about your project requirements, timeline, and business objectives. We partner with startups, growing businesses, and enterprises globally."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <Suspense fallback={<ContactSection />}>
        <ContactSectionWithParams searchParams={searchParams} />
      </Suspense>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Before You Reach Out"
            title="Quick Answers for Prospective Partners."
          />
          <div className="mt-10 max-w-4xl">
            <FAQAccordion items={faqs.slice(0, 5)} />
          </div>
        </Container>
      </section>
    </>
  );
}
