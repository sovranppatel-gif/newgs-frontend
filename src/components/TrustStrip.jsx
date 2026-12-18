import { trustStripTechnologies } from "@/data/technologies";
import Container from "./Container";

export default function TrustStrip() {
  return (
    <section
      aria-label="Technology foundations"
      className="border-b border-line bg-offwhite py-12 sm:py-14"
    >
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-sm">
            <p className="text-xs font-bold tracking-[0.14em] text-magenta uppercase">
              Engineering Foundations
            </p>
            <h2 className="mt-1.5 text-lg font-bold text-navy sm:text-xl">
              Technology Built on Modern Foundations.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2.5 lg:max-w-3xl lg:justify-end">
            {trustStripTechnologies.map((tech) => (
              <div
                key={tech.name}
                className="inline-flex items-center gap-2 rounded-[3px] border border-line bg-white px-3.5 py-2 text-xs font-semibold text-navy shadow-2xs sm:text-sm"
              >
                <span
                  className="h-2 w-2 rounded-full bg-navy/40"
                  aria-hidden="true"
                />
                <span>{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
