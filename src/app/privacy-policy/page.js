import { siteConfig } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy Policy for Grow Skills Tech Pvt. Ltd. explaining how business enquiry information is handled.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description={`How ${siteConfig.companyName} collects, uses, and protects information submitted through our corporate website.`}
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="prose-like max-w-3xl space-y-8 text-sm leading-relaxed text-charcoal sm:text-base">
            <div>
              <h2 className="text-xl font-bold text-navy">
                1. Information We Collect
              </h2>
              <p className="mt-2.5 text-muted">
                When you submit a project enquiry or discovery call request on
                this website, we collect only the contact and project details you
                voluntarily provide, such as your name, business email, company
                name, country, phone number, project scope, and optional brief
                attachments.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-navy">
                2. How We Use Submitted Information
              </h2>
              <p className="mt-2.5 text-muted">
                Information submitted through our enquiry channels is used solely
                to evaluate your project request, communicate with you regarding
                requested software engineering services, and prepare technical
                or commercial proposals. We do not sell, rent, or distribute
                client contact details to third-party data brokers.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-navy">
                3. Confidentiality &amp; NDAs
              </h2>
              <p className="mt-2.5 text-muted">
                We treat client project briefs as confidential. If your project
                requires formal legal protection prior to sharing proprietary
                specifications, please request a mutual Non-Disclosure Agreement
                (NDA) before sending sensitive documentation.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-navy">
                4. Data Retention &amp; Contact
              </h2>
              <p className="mt-2.5 text-muted">
                You may request access, correction, or deletion of your enquiry
                records at any time by writing to{" "}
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
