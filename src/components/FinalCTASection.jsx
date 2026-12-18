import { ArrowRight } from "lucide-react";
import Container from "./Container";
import PrimaryButton from "./PrimaryButton";
import SecondaryButton from "./SecondaryButton";

export default function FinalCTASection({ primaryHref = "/contact#enquiry-form" }) {
  return (
    <section
      data-nav-section="/contact"
      className="relative overflow-hidden bg-navy py-20 text-white sm:py-24"
    >
      <div className="bg-engineering-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -bottom-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-magenta/20 blur-[110px]"
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold tracking-[0.16em] text-magenta-accent uppercase">
            Ready to Build
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Have an Idea? Let&apos;s Build Something Great.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            Tell us about your business challenge. Let&apos;s explore how
            technology can help you move forward.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <PrimaryButton href={primaryHref} className="px-7 py-3.5 text-sm sm:text-base">
              Start Your Project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </PrimaryButton>
            <SecondaryButton
              href="/contact#enquiry-form"
              variant="dark"
              className="px-7 py-3.5 text-sm sm:text-base"
            >
              Book a Discovery Call
            </SecondaryButton>
          </div>
        </div>
      </Container>
    </section>
  );
}
