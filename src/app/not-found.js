import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Compass,
  FolderGit2,
  Mail,
} from "lucide-react";
import Container from "@/components/Container";
import PrimaryButton from "@/components/PrimaryButton";
import SecondaryButton from "@/components/SecondaryButton";

export const metadata = {
  title: "404 — Page Not Found",
  description:
    "The page you requested could not be found on Grow Skills Tech Pvt. Ltd.",
  robots: {
    index: false,
    follow: false,
  },
};

const QUICK_ROUTES = [
  {
    title: "Engineering Services",
    description:
      "Custom software, web & mobile development, AI automation, UI/UX design, and Cloud & DevOps.",
    href: "/services",
    icon: Compass,
  },
  {
    title: "Selected Portfolio",
    description:
      "Explore client platforms and in-house software systems built by our engineering team.",
    href: "/portfolio",
    icon: FolderGit2,
  },
  {
    title: "Case Studies",
    description:
      "Review solution architectures, technical challenges, and engineering deliverables.",
    href: "/case-studies",
    icon: Briefcase,
  },
  {
    title: "Project Enquiry",
    description:
      "Share your requirements, preferred currency, and timeline with our engineering team.",
    href: "/contact#enquiry-form",
    icon: Mail,
  },
];

export default function NotFound() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-28">
        <div
          className="bg-engineering-grid pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-28 right-0 h-80 w-80 rounded-full bg-magenta/20 blur-[120px]"
          aria-hidden="true"
        />

        <Container className="relative">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-[3px] border border-navy-border bg-navy-elevated px-3.5 py-1.5 text-xs font-bold tracking-[0.16em] text-white/90 uppercase">
              <span
                className="h-1.5 w-1.5 rounded-full bg-magenta-accent"
                aria-hidden="true"
              />
              Error 404 • Page Not Found
            </p>

            <p className="mt-6 font-heading text-6xl font-extrabold tracking-tight text-white/20 sm:text-7xl">
              404
            </p>

            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              The Page You&apos;re Looking For Doesn&apos;t Exist.
            </h1>

            <p className="mt-4 text-base leading-relaxed text-white/75 sm:text-lg">
              This route may have been moved, renamed, or entered incorrectly.
              Use the navigation below to continue exploring Grow Skills Tech.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <PrimaryButton href="/" className="px-6 py-3">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to Homepage
              </PrimaryButton>
              <SecondaryButton
                href="/contact#enquiry-form"
                variant="dark"
                className="px-6 py-3"
              >
                Book a Discovery Call
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </SecondaryButton>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-offwhite py-16 sm:py-20">
        <Container>
          <p className="text-xs font-bold tracking-[0.14em] text-magenta uppercase">
            Helpful Destinations
          </p>
          <h2 className="mt-2 text-2xl font-bold text-navy">
            Continue Exploring Grow Skills Tech
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {QUICK_ROUTES.map((route) => {
              const Icon = route.icon;
              return (
                <Link
                  key={route.href}
                  href={route.href}
                  className="group flex flex-col justify-between rounded-[3px] border border-line bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-navy/30 hover:shadow-md"
                >
                  <div>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-line bg-offwhite text-magenta transition-colors group-hover:bg-magenta group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-base font-bold text-navy transition-colors group-hover:text-magenta">
                      {route.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {route.description}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-magenta">
                    Explore
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
