import { siteConfig } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";

export const metadata = buildPageMetadata({
  title: "Terms & Conditions",
  description:
    "Terms of Service governing use of the Grow Skills Tech Pvt. Ltd. corporate website.",
  path: "/terms-of-service",
});

export default function TermsOfServicePage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        description={`Terms governing access to and use of the ${siteConfig.companyName} corporate website.`}
        breadcrumbs={[{ label: "Terms & Conditions" }]}
      />

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="max-w-3xl space-y-8 text-sm leading-relaxed text-charcoal sm:text-base">
            <div>
              <h2 className="text-xl font-bold text-navy">
                1. Website Purpose
              </h2>
              <p className="mt-2.5 text-muted">
                This website provides corporate information about the software
                development, AI integration, design, and engineering services of{" "}
                {siteConfig.companyName}. Content on this website is provided for
                general informational purposes and does not constitute a binding
                commercial offer.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-navy">
                2. Project Engagements
              </h2>
              <p className="mt-2.5 text-muted">
                All software engineering engagements, deliverables, timelines,
                intellectual property ownership terms, and payment schedules are
                governed exclusively by separate written statements of work or
                master service agreements executed by both parties.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-navy">
                3. Intellectual Property &amp; Third-Party Links
              </h2>
              <p className="mt-2.5 text-muted">
                Brand marks, visual assets, and copy published on this site
                belong to {siteConfig.companyName} or their respective owners.
                External project links open third-party websites over which we
                exercise no ongoing operational control once delivered or
                maintained independently.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-navy">
                4. Contact
              </h2>
              <p className="mt-2.5 text-muted">
                Questions regarding these terms can be directed to{" "}
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="font-semibold text-magenta underline"
                >
                  {siteConfig.contact.email}
                </a>
                .
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
