import { ArrowRight, CheckCircle2, Globe2, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import CompanyIntroSection from "@/components/CompanyIntroSection";
import WhyChooseSection from "@/components/WhyChooseSection";
import FinalCTASection from "@/components/FinalCTASection";
import PrimaryButton from "@/components/PrimaryButton";

export const metadata = buildPageMetadata({
  title: "About Us | India-Based Global Software Engineering Partner",
  description:
    "Learn about Grow Skills Tech Pvt. Ltd. — an India-based software development and AI solutions company serving startups, businesses, and enterprises worldwide.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Grow Skills Tech Pvt. Ltd."
        title="Engineering Digital Progress with Purpose."
        description="An India-based software engineering and AI solutions company helping startups, growing businesses, and enterprises build dependable digital products."
        breadcrumbs={[{ label: "About Us" }]}
      />

      <CompanyIntroSection />

      <section className="border-t border-line bg-offwhite py-16 sm:py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-[3px] border border-line bg-white p-7">
              <div className="flex items-center gap-2.5">
                <Globe2 className="h-5 w-5 text-magenta" aria-hidden="true" />
                <h2 className="text-xl font-bold text-navy">
                  International Market Readiness
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                We collaborate seamlessly with remote founders, product managers,
                and engineering stakeholders across key global business regions.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {siteConfig.targetMarkets.map((market) => (
                  <span
                    key={market}
                    className="rounded-[2px] border border-line bg-offwhite px-3 py-1.5 text-xs font-semibold text-navy"
                  >
                    {market}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-[3px] border border-line bg-white p-7">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-magenta" aria-hidden="true" />
                <h2 className="text-xl font-bold text-navy">
                  Who We Partner With
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Our engineering workflows adapt cleanly across early-stage product
                builds and established enterprise modernization initiatives.
              </p>
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {siteConfig.targetClients.map((clientType) => (
                  <li
                    key={clientType}
                    className="flex items-center gap-2 text-sm font-medium text-charcoal"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-magenta"
                      aria-hidden="true"
                    />
                    <span>{clientType}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <WhyChooseSection />

      {/* Engineering Careers Anchor for Footer Link */}
      <section id="careers" className="border-t border-line bg-offwhite py-16 sm:py-20">
        <Container>
          <div className="flex flex-col justify-between gap-6 rounded-[3px] border border-line bg-white p-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.14em] text-magenta uppercase">
                Careers &amp; Collaboration
              </p>
              <h2 className="mt-2 text-2xl font-bold text-navy">
                Engineering Culture Built on Craft &amp; Ownership.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                We value engineers, product designers, and problem-solvers who
                care about clean architecture, reliable code, and clear client
                communication. Reach out directly if you would like to share
                your portfolio or engineering background.
              </p>
            </div>
            <div className="shrink-0">
              <PrimaryButton href={`mailto:${siteConfig.contact.email}?subject=Engineering%20Application%20-%20Grow%20Skills%20Tech`}>
                Send Your Profile
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </PrimaryButton>
            </div>
          </div>
        </Container>
      </section>

      <FinalCTASection />
    </>
  );
}
