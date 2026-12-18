import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";
import { getServiceBySlug, services } from "@/data/services";
import { buildPageMetadata, getServiceSchema } from "@/lib/seo";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import PrimaryButton from "@/components/PrimaryButton";
import SecondaryButton from "@/components/SecondaryButton";
import StructuredData from "@/components/StructuredData";
import FinalCTASection from "@/components/FinalCTASection";
import DetailPageSkeleton from "@/components/DetailPageSkeleton";

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return buildPageMetadata({
      title: "Service Not Found",
      description: "The requested service page could not be found.",
      path: `/services/${slug}`,
    });
  }

  return buildPageMetadata({
    title: service.title,
    description: service.heroSummary,
    path: `/services/${service.slug}`,
  });
}

async function ServiceDetailContent({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const otherServices = services.filter((item) => item.slug !== service.slug);

  return (
    <>
      <StructuredData data={getServiceSchema(service)} />

      <PageHero
        eyebrow={service.title}
        title={service.heroHeadline}
        description={service.heroSummary}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <PrimaryButton href={`/contact?service=${encodeURIComponent(service.title)}#enquiry-form`}>
            Discuss {service.shortTitle}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </PrimaryButton>
          <SecondaryButton href="/our-process" variant="dark">
            How We Deliver
          </SecondaryButton>
        </div>
      </PageHero>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Capabilities & Deliverables */}
            <div className="space-y-10 lg:col-span-8">
              <div>
                <h2 className="text-2xl font-bold text-navy">
                  Core Engineering Capabilities
                </h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {service.capabilities.map((capability) => (
                    <div
                      key={capability}
                      className="flex items-start gap-3 rounded-xl border border-line bg-offwhite/70 p-4"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-magenta"
                        aria-hidden="true"
                      />
                      <span className="text-sm font-medium text-charcoal">
                        {capability}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-navy">
                  Typical Deliverables
                </h2>
                <ul className="mt-5 space-y-3 rounded-2xl border border-line bg-white p-6">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-charcoal sm:text-base"
                    >
                      <Layers
                        className="mt-0.5 h-4 w-4 shrink-0 text-magenta"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar: Suitable For & Tech Stack */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-2xl border border-line bg-offwhite p-6">
                <h3 className="text-base font-bold text-navy">
                  Best Suited For
                </h3>
                <ul className="mt-4 space-y-3">
                  {service.suitableFor.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-magenta"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-line bg-white p-6">
                <h3 className="text-base font-bold text-navy">
                  Technologies Applied
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {service.technologies.map((tech) => (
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

      {/* Related Services */}
      <section className="border-t border-line bg-offwhite py-16">
        <Container>
          <h2 className="text-xl font-bold text-navy">
            Explore Other Engineering Services
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {otherServices.map((item) => (
              <Link
                key={item.id}
                href={`/services/${item.slug}`}
                className="rounded-xl border border-line bg-white p-4 text-sm font-semibold text-navy transition-colors hover:border-magenta hover:text-magenta"
              >
                {item.shortTitle}
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <FinalCTASection />
    </>
  );
}

export default function ServiceDetailPage({ params }) {
  return (
    <Suspense fallback={<DetailPageSkeleton />}>
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}
