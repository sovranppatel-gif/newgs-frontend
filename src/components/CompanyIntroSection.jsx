import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe2, Shield, Sparkles } from "lucide-react";
import { siteConfig } from "@/data/site";
import Container from "./Container";
import SectionHeading from "./SectionHeading";
import PrimaryButton from "./PrimaryButton";
import SecondaryButton from "./SecondaryButton";

const pillars = [
  {
    title: "Company Mission",
    text: "Help ambitious startups, growing businesses, and enterprises turn operational challenges into reliable, scalable digital products.",
  },
  {
    title: "Business Approach",
    text: "Start with business outcomes and user workflows first, keeping scope, milestones, and technical trade-offs transparent from day one.",
  },
  {
    title: "Technology Capabilities",
    text: "Full-stack JavaScript (React, Next.js, Node.js), Python, PostgreSQL, MongoDB, Docker, cloud deployments, and practical AI automation.",
  },
  {
    title: "Development Philosophy",
    text: "Clean, modular codebases with clear boundaries, thorough validation, and maintainable documentation rather than brittle shortcuts.",
  },
  {
    title: "Communication Approach",
    text: "Structured remote collaboration tailored to clients across the USA, UK, Canada, Australia, UAE, Europe, and Singapore.",
  },
  {
    title: "Commitment to Quality",
    text: "Accessibility, responsive cross-device craftsmanship, and rigorous pre-release checks built into every engineering milestone.",
  },
];

export default function CompanyIntroSection({ bgClass = "bg-white" }) {
  return (
    <section data-nav-section="/about" className={`${bgClass} py-20 sm:py-24`}>
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="About Grow Skills Tech"
              title="Engineering Digital Progress with Purpose."
              description="Grow Skills Tech Pvt. Ltd. is an India-based software development and AI solutions company partnering with businesses across global markets."
            />

            <div className="mt-6 rounded-[3px] border border-line bg-white p-6">
              <div className="flex items-center gap-2.5 text-sm font-bold text-navy">
                <Globe2 className="h-5 w-5 text-magenta" aria-hidden="true" />
                <span>Global Collaboration from India</span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                We collaborate remotely with founders, product teams, agencies,
                and enterprises in the {siteConfig.targetMarkets.join(", ")}.
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {siteConfig.targetMarkets.map((market) => (
                  <span
                    key={market}
                    className="rounded-[2px] border border-line bg-offwhite px-2.5 py-1 text-xs font-semibold text-charcoal"
                  >
                    {market}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <PrimaryButton href="/about">
                Explore Our Company
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </PrimaryButton>
              <SecondaryButton href="/our-process">
                See Our Process
              </SecondaryButton>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-[3px] border border-line bg-white p-5 transition-colors hover:border-navy/25"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-magenta"
                    aria-hidden="true"
                  />
                  <h3 className="text-base font-bold text-navy">
                    {pillar.title}
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {pillar.text}
                </p>
              </div>
            ))}

            <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-4 rounded-[3px] border border-navy/15 bg-navy p-5 text-white">
              <div className="flex items-center gap-3">
                <Shield className="h-5 w-5 shrink-0 text-magenta-accent" aria-hidden="true" />
                <p className="text-sm font-medium text-white/90">
                  {siteConfig.tagline}
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-magenta-accent uppercase hover:text-white"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Start a conversation
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
