import { ArrowRight, BookOpen, Calendar, Clock } from "lucide-react";
import { insights } from "@/data/insights";
import { buildPageMetadata, getArticleSchema } from "@/lib/seo";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import Badge from "@/components/Badge";
import StructuredData from "@/components/StructuredData";
import FinalCTASection from "@/components/FinalCTASection";
import PrimaryButton from "@/components/PrimaryButton";

export const metadata = buildPageMetadata({
  title: "Insights | Software Engineering, Architecture & AI Perspectives",
  description:
    "Technical perspectives from Grow Skills Tech Pvt. Ltd. on custom software architecture, practical AI automation, and modern web engineering.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <>
      {insights.map((article) => (
        <StructuredData key={article.slug} data={getArticleSchema(article)} />
      ))}

      <PageHero
        eyebrow="Engineering Insights"
        title="Technical Perspectives & Architecture Notes."
        description="Practical engineering guides on software architecture, AI workflow integration, and building reliable digital platforms."
        breadcrumbs={[{ label: "Insights" }]}
      />

      <section className="bg-offwhite py-16 sm:py-20">
        <Container>
          <div className="grid gap-6 lg:grid-cols-3">
            {insights.map((article) => (
              <article
                key={article.slug}
                className="flex h-full flex-col justify-between rounded-2xl border border-line bg-white p-6 sm:p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant="magenta">{article.category}</Badge>
                    <span className="inline-flex items-center gap-1 text-xs text-muted">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {article.readTime}
                    </span>
                  </div>

                  <h2 className="mt-4 text-xl font-bold leading-snug text-navy">
                    {article.title}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {article.summary}
                  </p>

                  <div className="mt-5 border-t border-line pt-4">
                    <p className="text-xs font-bold tracking-wider text-navy uppercase">
                      Key Takeaways
                    </p>
                    <ul className="mt-2.5 space-y-2">
                      {article.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs leading-relaxed text-charcoal sm:text-sm"
                        >
                          <BookOpen
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-magenta"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-xs text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {article.publishedAt}
                  </span>
                  <span className="font-semibold text-navy">
                    Grow Skills Tech Editorial
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-line bg-white p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h3 className="text-lg font-bold text-navy">
                Have a specific architecture or AI integration question?
              </h3>
              <p className="mt-1 text-sm text-muted">
                Schedule a discovery call to discuss your system requirements
                with our engineering team.
              </p>
            </div>
            <PrimaryButton href="/contact#enquiry-form" className="shrink-0">
              Book a Discovery Call
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </PrimaryButton>
          </div>
        </Container>
      </section>

      <FinalCTASection />
    </>
  );
}
