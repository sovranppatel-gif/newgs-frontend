import Image from "next/image";
import { siteConfig } from "@/data/site";
import Container from "@/components/Container";

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label="Loading page content"
      className="min-h-[70vh] bg-offwhite"
    >
      {/* Navy Brand Loader Band */}
      <div className="relative overflow-hidden border-b border-navy-border bg-navy py-16 text-white sm:py-20">
        <div
          className="bg-engineering-grid pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <Container className="relative flex flex-col items-center justify-center text-center">
          <div className="inline-flex rounded-[4px] border border-line bg-white px-4 py-2.5 shadow-sm">
            <Image
              src={siteConfig.logo.src}
              alt={siteConfig.logo.alt}
              width={148}
              height={49}
              priority
              className="h-8 w-auto"
            />
          </div>

          <div className="mt-6 flex items-center gap-2.5">
            <span
              className="h-2.5 w-2.5 animate-ping rounded-full bg-magenta-accent"
              aria-hidden="true"
            />
            <p className="text-xs font-bold tracking-[0.16em] text-white/85 uppercase">
              Loading Workspace
            </p>
          </div>

          <div
            className="mt-4 h-1 w-48 overflow-hidden rounded-full bg-white/15"
            aria-hidden="true"
          >
            <div className="h-full w-1/2 animate-pulse rounded-full bg-gradient-to-r from-magenta to-magenta-accent" />
          </div>
        </Container>
      </div>

      {/* Subtle Content Skeleton */}
      <Container className="py-12 sm:py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              className="rounded-[3px] border border-line bg-white p-6"
            >
              <div className="h-3 w-20 animate-pulse rounded bg-offwhite" />
              <div className="mt-4 h-5 w-3/4 animate-pulse rounded bg-offwhite" />
              <div className="mt-3 h-3 w-full animate-pulse rounded bg-offwhite" />
              <div className="mt-2 h-3 w-5/6 animate-pulse rounded bg-offwhite" />
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
