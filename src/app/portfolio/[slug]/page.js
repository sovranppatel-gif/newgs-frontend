import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  FileText,
  Info,
  Layers,
  Monitor,
  Target,
} from "lucide-react";
import {
  getProjectBySlug,
  getRelatedProjects,
  projects,
} from "@/data/projects";
import { caseStudies } from "@/data/caseStudies";
import { buildPageMetadata } from "@/lib/seo";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import Badge from "@/components/Badge";
import PrimaryButton from "@/components/PrimaryButton";
import SecondaryButton from "@/components/SecondaryButton";
import ProjectGallery from "@/components/ProjectGallery";
import ProjectCard from "@/components/ProjectCard";
import SectionHeading from "@/components/SectionHeading";
import FinalCTASection from "@/components/FinalCTASection";
import DetailPageSkeleton from "@/components/DetailPageSkeleton";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return buildPageMetadata({
      title: "Project Not Found",
      description: "The requested portfolio project could not be found.",
      path: `/portfolio/${slug}`,
    });
  }

  return buildPageMetadata({
    title: `${project.name} | Portfolio`,
    description: project.description,
    path: `/portfolio/${project.slug}`,
  });
}

async function ProjectDetailContent({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const linkedCaseStudy =
    caseStudies.find(
      (study) => study.projectRef.toLowerCase() === project.name.toLowerCase()
    ) || null;

  const businessObjective =
    project.businessObjective || linkedCaseStudy?.businessChallenge || null;
  const solutionOverview =
    project.solutionOverview ||
    linkedCaseStudy?.solutionArchitecture ||
    null;
  const keyFeatures =
    (Array.isArray(project.keyFeatures) && project.keyFeatures.length > 0
      ? project.keyFeatures
      : project.highlights) || [];
  const hasTechnologies =
    Array.isArray(project.technologies) && project.technologies.length > 0;
  const relatedProjects = getRelatedProjects(project.slug, 3);

  return (
    <>
      {/* 1. PROJECT HERO */}
      <PageHero
        eyebrow={project.category}
        title={project.name}
        description={project.description}
        breadcrumbs={[
          { label: "Our Work", href: "/portfolio" },
          { label: project.name },
        ]}
      >
        <div className="mb-5 flex flex-wrap items-center gap-2.5">
          <Badge variant="magentaDark">{project.ownershipType}</Badge>
          <Badge variant="dark">{project.projectStatus}</Badge>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* 9. LIVE PROJECT CTA (only when verified URL exists) */}
          {project.websiteUrl && (
            <PrimaryButton
              href={project.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Live Website
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </PrimaryButton>
          )}
          {linkedCaseStudy && (
            <SecondaryButton
              href={`/case-studies/${linkedCaseStudy.slug}`}
              variant="dark"
            >
              Read Case Study
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </SecondaryButton>
          )}
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Portfolio
          </Link>
        </div>
      </PageHero>

      {/* MAIN TWO-COLUMN BODY + SIDEBAR */}
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Main Content Column */}
            <div className="space-y-12 lg:col-span-8">
              {/* Primary Visual Preview / Honest Placeholder */}
              <div className="overflow-hidden rounded-2xl border border-line bg-navy">
                {project.thumbnail ? (
                  <div className="relative aspect-[16/9] w-full">
                    <Image
                      src={project.thumbnail}
                      alt={`${project.name} preview`}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 800px"
                      className="object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="bg-engineering-grid flex aspect-[16/9] flex-col justify-between p-6 text-white sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-navy-border bg-navy-elevated px-3 py-1.5 text-xs font-semibold text-white/85">
                        <Monitor className="h-4 w-4 text-magenta-accent" aria-hidden="true" />
                        Visual Preview Placeholder
                      </span>
                      <Badge variant="magentaDark">{project.ownershipType}</Badge>
                    </div>
                    <div>
                      <p className="font-heading text-2xl font-bold sm:text-3xl">
                        {project.name}
                      </p>
                      <p className="mt-2 max-w-xl text-xs text-white/70 sm:text-sm">
                        {project.websiteUrl
                          ? `Verified domain: ${project.websiteUrl}`
                          : "Verified interface screenshot pending publication. No synthetic mockup has been generated."}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* 2. PROJECT OVERVIEW */}
              <div>
                <div className="flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-magenta uppercase">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>01 — Project Overview</span>
                </div>
                <h2 className="mt-2 text-2xl font-bold text-navy">
                  About {project.name}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-charcoal">
                  {project.fullDescription}
                </p>
              </div>

              {/* 3. BUSINESS OBJECTIVE / PROBLEM & 4. SOLUTION OVERVIEW */}
              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-line bg-offwhite p-6">
                  <div className="flex items-center gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy text-white">
                      <Target className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h2 className="text-lg font-bold text-navy">
                      Business Objective / Problem
                    </h2>
                  </div>
                  <p className="mt-3.5 text-sm leading-relaxed text-charcoal">
                    {businessObjective ||
                      "Detailed business requirement documentation for this project is pending formal release; no unverified operational claims have been added."}
                  </p>
                </div>

                <div className="rounded-2xl border border-line bg-offwhite p-6">
                  <div className="flex items-center gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-magenta text-white">
                      <Layers className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h2 className="text-lg font-bold text-navy">
                      Solution Overview
                    </h2>
                  </div>
                  <p className="mt-3.5 text-sm leading-relaxed text-charcoal">
                    {solutionOverview || project.description}
                  </p>
                  {linkedCaseStudy && (
                    <Link
                      href={`/case-studies/${linkedCaseStudy.slug}`}
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-magenta hover:text-magenta-accent"
                    >
                      Inspect Full Case Study Architecture
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>

              {/* 5. KEY FEATURES & MODULES */}
              <div>
                <div className="flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-magenta uppercase">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>02 — Capabilities</span>
                </div>
                <h2 className="mt-2 text-2xl font-bold text-navy">
                  Key Features &amp; Modules
                </h2>
                {keyFeatures.length > 0 ? (
                  <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
                    {keyFeatures.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-start gap-3 rounded-xl border border-line bg-offwhite/70 p-4"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-magenta"
                          aria-hidden="true"
                        />
                        <span className="text-sm font-medium text-charcoal">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-3 rounded-xl border border-dashed border-line bg-offwhite p-5 text-sm text-muted">
                    Detailed module specifications are pending publication.
                  </p>
                )}
              </div>

              {/* 6. TECHNOLOGY STACK */}
              <div>
                <div className="flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-magenta uppercase">
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                  <span>03 — Engineering</span>
                </div>
                <h2 className="mt-2 text-2xl font-bold text-navy">
                  Technology Stack
                </h2>
                {hasTechnologies ? (
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-line bg-offwhite px-3.5 py-2 text-sm font-semibold text-navy"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                ) : (
                  <div className="mt-4 rounded-xl border border-dashed border-line bg-offwhite p-5 text-sm text-muted">
                    Verified technology stack tags for {project.name} are pending
                    official confirmation and are intentionally not assumed.
                  </div>
                )}
              </div>

              {/* 7. PROJECT SCREENSHOTS GALLERY */}
              <div>
                <div className="flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-magenta uppercase">
                  <Monitor className="h-4 w-4" aria-hidden="true" />
                  <span>04 — Visual Showcase</span>
                </div>
                <h2 className="mt-2 text-2xl font-bold text-navy">
                  Project Screenshots Gallery
                </h2>
                <div className="mt-5">
                  <ProjectGallery
                    projectName={project.name}
                    thumbnail={project.thumbnail}
                    gallery={project.gallery}
                  />
                </div>
              </div>
            </div>

            {/* 8. PROJECT INFORMATION SIDEBAR */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="sticky top-24 space-y-6">
                <div className="rounded-2xl border border-line bg-offwhite p-6">
                  <h2 className="text-base font-bold text-navy">
                    Project Information
                  </h2>
                  <dl className="mt-4 space-y-4 text-sm">
                    <div>
                      <dt className="text-xs font-bold tracking-wider text-muted uppercase">
                        Ownership Classification
                      </dt>
                      <dd className="mt-1">
                        <Badge variant="magenta">{project.ownershipType}</Badge>
                      </dd>
                    </div>

                    <div>
                      <dt className="text-xs font-bold tracking-wider text-muted uppercase">
                        Category
                      </dt>
                      <dd className="mt-1 font-medium text-charcoal">
                        {project.category}
                      </dd>
                    </div>

                    <div>
                      <dt className="text-xs font-bold tracking-wider text-muted uppercase">
                        Project Status
                      </dt>
                      <dd className="mt-1 text-charcoal">
                        {project.projectStatus}
                      </dd>
                    </div>

                    <div>
                      <dt className="text-xs font-bold tracking-wider text-muted uppercase">
                        Website URL
                      </dt>
                      <dd className="mt-1">
                        {project.websiteUrl ? (
                          <a
                            href={project.websiteUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 break-all font-semibold text-magenta hover:underline"
                          >
                            {project.websiteUrl}
                            <ExternalLink
                              className="h-3.5 w-3.5 shrink-0"
                              aria-hidden="true"
                            />
                          </a>
                        ) : (
                          <span className="text-muted">Not publicly listed</span>
                        )}
                      </dd>
                    </div>

                    <div>
                      <dt className="text-xs font-bold tracking-wider text-muted uppercase">
                        Verified Technologies
                      </dt>
                      <dd className="mt-1.5">
                        {hasTechnologies ? (
                          <div className="flex flex-wrap gap-1.5">
                            {project.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md border border-line bg-white px-2.5 py-1 text-xs font-medium text-navy"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <span className="text-muted">
                            Pending technical asset confirmation
                          </span>
                        )}
                      </dd>
                    </div>
                  </dl>

                  {/* 9. LIVE PROJECT CTA IN SIDEBAR (only when verified URL exists) */}
                  <div className="mt-6 space-y-2.5 border-t border-line pt-5">
                    {project.websiteUrl && (
                      <PrimaryButton
                        href={project.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full"
                      >
                        Visit Live Project
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </PrimaryButton>
                    )}
                    <SecondaryButton
                      href={`/contact?service=${encodeURIComponent("Custom Software Development")}#enquiry-form`}
                      className="w-full"
                    >
                      Discuss a Similar Project
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </SecondaryButton>
                  </div>
                </div>

                {project.verificationNote && (
                  <div className="rounded-2xl border border-line bg-white p-5 text-xs leading-relaxed text-muted">
                    <div className="flex items-center gap-2 font-bold text-navy">
                      <Info
                        className="h-4 w-4 shrink-0 text-magenta"
                        aria-hidden="true"
                      />
                      <span>Verification Note</span>
                    </div>
                    <p className="mt-2">{project.verificationNote}</p>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* 10. RELATED PROJECTS */}
      <section className="border-t border-line bg-offwhite py-16 sm:py-20">
        <Container>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="More From Our Portfolio"
              title="Related Projects."
              description="Explore additional software products and digital platforms connected with Grow Skills Tech."
            />
            <Link
              href="/portfolio"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-magenta hover:text-magenta-accent"
            >
              View All Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {relatedProjects.map((related, idx) => (
              <ProjectCard key={related.id} project={related} index={idx} />
            ))}
          </div>
        </Container>
      </section>

      <FinalCTASection />
    </>
  );
}

export default function ProjectDetailPage({ params }) {
  return (
    <Suspense fallback={<DetailPageSkeleton />}>
      <ProjectDetailContent params={params} />
    </Suspense>
  );
}
