"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import IconResolver from "./IconResolver";

export default function ServicesMegaMenu({ isOpen, onClose, pathname }) {
  if (!isOpen) return null;

  return (
    <div
      id="services-mega-menu"
      role="region"
      aria-label="Services menu"
      className="absolute left-0 right-0 top-full z-50 border-b border-line bg-white shadow-xl"
    >
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4 lg:border-r lg:border-line lg:pr-8">
            <p className="text-xs font-bold tracking-[0.14em] text-magenta uppercase">
              Engineering Services
            </p>
            <h3 className="mt-2 text-xl font-bold text-navy">
              End-to-End Digital Product &amp; AI Engineering
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-muted">
              From custom enterprise software and full-stack web platforms to
              intelligent business automation, built in India for global teams.
            </p>
            <div className="mt-5 flex flex-col gap-2.5">
              <Link
                href="/services"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-magenta transition-colors hover:text-magenta-accent"
              >
                Explore all services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/our-process"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-charcoal transition-colors hover:text-navy"
              >
                View our 6-step delivery process
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
            {services.map((service) => {
              const href = `/services/${service.slug}`;
              const isActive = pathname === href;
              return (
                <Link
                  key={service.id}
                  href={href}
                  onClick={onClose}
                  className={`group rounded-[3px] border p-4 transition-all ${
                    isActive
                      ? "border-magenta/40 bg-magenta/[0.04]"
                      : "border-line bg-offwhite/60 hover:border-navy/25 hover:bg-white hover:shadow-sm"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] bg-navy text-white transition-colors group-hover:bg-magenta">
                      <IconResolver name={service.iconName} className="h-4 w-4" />
                    </span>
                    <span className="font-heading text-sm font-bold text-navy group-hover:text-magenta">
                      {service.shortTitle}
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-muted">
                    {service.megaMenuDescription}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
