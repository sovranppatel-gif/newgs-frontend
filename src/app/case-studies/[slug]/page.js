import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ExternalLink } from "lucide-react";
import { caseStudies, getCaseStudyBySlug } from "@/data/caseStudies";
import { buildPageMetadata } from "@/lib/seo";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import PrimaryButton from "@/components/PrimaryButton";
import FinalCTASection from "@/components/FinalCTASection";
import DetailPageSkeleton from "@/components/DetailPageSkeleton";

export function generateStaticParams() {
  return caseStudies.map((study) => ({
    slug: study.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) {
    return buildPageMetadata({
      title: "Case Study Not Found",
      description: "The requested case study could not be found.",
      path: `/case-studies/${slug}`,
    });
  }

  return buildPageMetadata({
    title: `${study.title} | Case Study`,
    description: study.projectBackground,
    path: `/case-studies/${study.slug}`,
  });
}

async function CaseStudyDetailContent({ params }) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  return (
    <>
      <PageHero
        eyebrow={study.category}
        title={study.title}
        description={study.projectBackground}
        breadcrumbs={[
          { label: "Case Studies", href: "/case-studies" },
          { label: study.projectRef },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          {study.websiteUrl && (
            <PrimaryButton
              href={study.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Live Platform
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </PrimaryButton>
          )}
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All Case Studies
          </Link>
        </div>
      </PageHero>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              <div className="rounded-2xl border border-line bg-offwhite p-6 sm:p-7">
                <h2 className="text-xl font-bold text-navy">
                  Business Challenge
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal sm:text-base">
                  {study.businessChallenge}
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-navy">Our Approach</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal sm:text-base">
                  {study.approach}
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-navy">
                  Solution Architecture
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal sm:text-base">
                  {study.solutionArchitecture}
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-navy">
                  Development Process
                </h2>
                <ol className="mt-4 space-y-2.5">
                  {study.developmentProcess.map((step, index) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 rounded-xl border border-line bg-offwhite/60 p-3.5 text-sm text-charcoal"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-navy text-xs font-bold text-white">
                        {index + 1}
                      </span>
                      <span className="pt-0.5">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-2xl border border-line bg-white p-6">
                <h2 className="text-xl font-bold text-navy">
                  Outcomes &amp; Delivery Summary
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                  {study.outcomes}
                </p>
              </div>
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-2xl border border-line bg-offwhite p-6">
                <h3 className="text-base font-bold text-navy">Deliverables</h3>
                <ul className="mt-4 space-y-2.5">
                  {study.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-charcoal"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-magenta"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-line bg-white p-6">
                <h3 className="text-base font-bold text-navy">
                  Technologies Used
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {study.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-line bg-offwhite px-3 py-1.5 text-xs font-semibold text-navy"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <FinalCTASection />
    </>
  );
}

export default function CaseStudyDetailPage({ params }) {
  return (
    <Suspense fallback={<DetailPageSkeleton />}>
      <CaseStudyDetailContent params={params} />
    </Suspense>
  );
}
