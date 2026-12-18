import Link from "next/link";
import Image from "next/image";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";
import { services } from "@/data/services";
import Container from "./Container";

export default function Footer() {
  return (
    <footer className="border-t border-navy-border bg-navy text-white">
      <Container className="py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand & Socials */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex rounded-[3px] bg-white px-3.5 py-2 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-magenta-accent"
              aria-label={siteConfig.companyName}
            >
              <Image
                src={siteConfig.logo.src}
                alt={siteConfig.logo.alt}
                width={156}
                height={52}
                className="h-10 w-auto"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              {siteConfig.companyName} is an India-based global software
              development and AI solutions company partnering with startups,
              growing businesses, and enterprises worldwide.
            </p>
            <p className="mt-3 text-xs font-medium text-white/60">
              {siteConfig.tagline}
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {siteConfig.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-[3px] border border-navy-border bg-navy-elevated px-3 py-1.5 text-xs font-medium text-white/85 transition-colors hover:border-magenta-accent hover:text-white"
                >
                  {social.name}
                  <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Company */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold tracking-[0.14em] text-white/55 uppercase">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/about"
                  className="text-white/80 transition-colors hover:text-white"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/our-process"
                  className="text-white/80 transition-colors hover:text-white"
                >
                  Our Process
                </Link>
              </li>
              <li>
                <Link
                  href="/engagement-models"
                  className="text-white/80 transition-colors hover:text-white"
                >
                  Engagement Models
                </Link>
              </li>
              <li>
                <Link
                  href="/about#careers"
                  className="text-white/80 transition-colors hover:text-white"
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-white/80 transition-colors hover:text-white"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-[0.14em] text-white/55 uppercase">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-white/80 transition-colors hover:text-white"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Explore & Verified Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-[0.14em] text-white/55 uppercase">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/industries"
                  className="text-white/80 transition-colors hover:text-white"
                >
                  Industries
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="text-white/80 transition-colors hover:text-white"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/case-studies"
                  className="text-white/80 transition-colors hover:text-white"
                >
                  Case Studies
                </Link>
              </li>
              <li>
                <Link
                  href="/insights"
                  className="text-white/80 transition-colors hover:text-white"
                >
                  Insights
                </Link>
              </li>
            </ul>

            <div className="mt-6 space-y-2 border-t border-navy-border pt-5 text-xs text-white/75">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-2 transition-colors hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-magenta-accent" aria-hidden="true" />
                <span>{siteConfig.contact.email}</span>
              </a>
              <a
                href={siteConfig.contact.phoneHref}
                className="flex items-center gap-2 transition-colors hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-magenta-accent" aria-hidden="true" />
                <span>{siteConfig.contact.phone}</span>
              </a>
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-magenta-accent" aria-hidden="true" />
                <span>{siteConfig.contact.country} (Serving Global Markets)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Discreet Academy Link */}
        <div className="mt-12 flex flex-col gap-4 border-t border-navy-border pt-8 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; 2026 {siteConfig.companyName} All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-service"
              className="transition-colors hover:text-white"
            >
              Terms &amp; Conditions
            </Link>
            {siteConfig.contact.academyUrl && (
              <a
                href={siteConfig.contact.academyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-white/50 transition-colors hover:text-white/85"
              >
                Academy
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </Container>
    </footer>
  );
}
