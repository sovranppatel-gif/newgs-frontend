import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, CheckCircle2, ExternalLink, Info, Monitor } from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import { buildPageMetadata } from "@/lib/seo";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import Badge from "@/components/Badge";
import PrimaryButton from "@/components/PrimaryButton";
import FinalCTASection from "@/components/FinalCTASection";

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

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <PageHero
        eyebrow={project.category}
        title={project.name}
        description={project.description}
        breadcrumbs={[
          { label: "Our Work", href: "/portfolio" },
          { label: project.name },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3">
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
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Portfolio
          </Link>
        </div>
      </PageHero>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Main Content */}
            <div className="space-y-8 lg:col-span-8">
              {/* Visual Preview or Explicit Placeholder */}
              <div className="overflow-hidden rounded-2xl border border-line bg-navy">
                {project.thumbnail ? (
                  <div className="relative aspect-[16/9] w-full">
                    <Image
                      src={project.thumbnail}
                      alt={`${project.name} screenshot`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="bg-engineering-grid flex aspect-[16/9] flex-col justify-between p-6 text-white sm:p-8">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 rounded-lg border border-navy-border bg-navy-elevated px-3 py-1.5 text-xs font-semibold text-white/85">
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
                        Verified product screenshots can be attached via{" "}
                        <code className="rounded bg-white/10 px-1.5 py-0.5 text-white">
                          src/data/projects.js
                        </code>
                        . No synthetic screenshot has been fabricated.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <h2 className="text-2xl font-bold text-navy">
                  Project Overview
                </h2>
                <p className="mt-3 text-base leading-relaxed text-charcoal">
                  {project.fullDescription}
                </p>
              </div>

              {project.highlights && project.highlights.length > 0 && (
                <div>
                  <h3 className="text-lg font-bold text-navy">
                    Key Focus Areas
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm text-charcoal sm:text-base"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-magenta"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Sidebar Metadata */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-2xl border border-line bg-offwhite p-6">
                <h3 className="text-base font-bold text-navy">
                  Project Metadata
                </h3>
                <dl className="mt-4 space-y-4 text-sm">
                  <div>
                    <dt className="text-xs font-bold tracking-wider text-muted uppercase">
                      Classification
                    </dt>
                    <dd className="mt-1 font-semibold text-navy">
                      {project.ownershipType}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold tracking-wider text-muted uppercase">
                      Category
                    </dt>
                    <dd className="mt-1 text-charcoal">{project.category}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold tracking-wider text-muted uppercase">
                      Status
                    </dt>
                    <dd className="mt-1 text-charcoal">{project.projectStatus}</dd>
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
                          className="inline-flex items-center gap-1 font-semibold text-magenta hover:underline"
                        >
                          {project.websiteUrl}
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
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
                    <dd className="mt-1">
                      {Array.isArray(project.technologies) &&
                      project.technologies.length > 0 ? (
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
              </div>

              {project.verificationNote && (
                <div className="rounded-2xl border border-line bg-white p-5 text-xs leading-relaxed text-muted">
                  <div className="flex items-center gap-2 font-bold text-navy">
                    <Info className="h-4 w-4 text-magenta" aria-hidden="true" />
                    <span>Verification Note</span>
                  </div>
                  <p className="mt-2">{project.verificationNote}</p>
                </div>
              )}
            </aside>
          </div>
        </Container>
      </section>

      <FinalCTASection />
    </>
  );
}
