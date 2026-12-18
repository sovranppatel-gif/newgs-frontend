import { ShieldCheck } from "lucide-react";
import { testimonials, trustStandards } from "@/data/testimonials";
import Container from "./Container";
import SectionHeading from "./SectionHeading";
import TestimonialCard from "./TestimonialCard";

export default function TestimonialsSection({ bgClass = "bg-white" }) {
  const hasVerifiedTestimonials = Array.isArray(testimonials) && testimonials.length > 0;

  return (
    <section
      data-nav-section="/about"
      className={`border-y border-line ${bgClass} py-20 sm:py-24`}
    >
      <Container>
        <SectionHeading
          eyebrow="Client Feedback"
          title="What Our Clients Say."
          description={
            hasVerifiedTestimonials
              ? "Approved perspectives from teams we have collaborated with."
              : "We uphold strict honesty in representation: client feedback is published here only after explicit client verification and approval."
          }
        />

        {hasVerifiedTestimonials ? (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((item) => (
              <TestimonialCard key={item.id} testimonial={item} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-[3px] border border-line bg-white p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[3px] bg-magenta/10 text-magenta">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-navy">
                  Verified Client Reviews Policy
                </h3>
                <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-muted">
                  Grow Skills Tech Pvt. Ltd. never publishes placeholder or
                  unverified testimonials. As approved client reviews are cleared
                  for public release or connected through a CMS, they render
                  automatically in this section.
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-4 border-t border-line pt-6 md:grid-cols-3">
              {trustStandards.map((standard) => (
                <div
                  key={standard.title}
                  className="rounded-[3px] border border-line bg-offwhite/70 p-4"
                >
                  <p className="font-heading text-sm font-bold text-navy">
                    {standard.title}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {standard.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
