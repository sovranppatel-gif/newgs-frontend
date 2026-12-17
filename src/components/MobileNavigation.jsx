"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ArrowRight, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/data/site";
import { services } from "@/data/services";
import PrimaryButton from "./PrimaryButton";

export default function MobileNavigation({ isOpen, onClose, pathname }) {
  const [servicesExpanded, setServicesExpanded] = useState(false);

  const isRouteActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-x-0 top-[72px] bottom-0 z-50 overflow-y-auto border-t border-line bg-white lg:hidden"
        >
          <div className="mx-auto flex max-w-2xl flex-col px-4 py-6 sm:px-6">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-bold tracking-[0.14em] text-muted uppercase">
                Navigation
              </span>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-muted hover:bg-offwhite hover:text-navy"
              >
                Close
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile links" className="flex flex-col divide-y divide-line">
              {siteConfig.navigation.map((item) => {
                const active = isRouteActive(item.href);

                if (item.hasMegaMenu) {
                  return (
                    <div key={item.href} className="py-2">
                      <div className="flex items-center justify-between">
                        <Link
                          href={item.href}
                          onClick={onClose}
                          aria-current={active ? "page" : undefined}
                          className={`py-2.5 text-base font-semibold ${
                            active ? "text-magenta" : "text-navy"
                          }`}
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setServicesExpanded((prev) => !prev)}
                          aria-expanded={servicesExpanded}
                          aria-controls="mobile-services-submenu"
                          aria-label="Toggle services submenu"
                          className="rounded-lg p-2 text-charcoal hover:bg-offwhite"
                        >
                          <ChevronDown
                            className={`h-5 w-5 transition-transform duration-200 ${
                              servicesExpanded ? "rotate-180" : ""
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </div>

                      {servicesExpanded && (
                        <div
                          id="mobile-services-submenu"
                          className="mt-1 mb-2 flex flex-col gap-1 border-l-2 border-magenta/30 pl-4"
                        >
                          {services.map((service) => (
                            <Link
                              key={service.id}
                              href={`/services/${service.slug}`}
                              onClick={onClose}
                              className="rounded-md py-2 text-sm font-medium text-charcoal hover:text-magenta"
                            >
                              {service.shortTitle}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    className={`py-4 text-base font-semibold transition-colors ${
                      active ? "text-magenta" : "text-navy hover:text-magenta"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-6 rounded-2xl border border-line bg-offwhite p-5">
              <p className="text-xs font-semibold tracking-wider text-magenta uppercase">
                Start a Conversation
              </p>
              <p className="mt-1 text-sm text-charcoal">
                Discuss custom software, web platforms, mobile apps, or AI workflows.
              </p>
              <div className="mt-4">
                <PrimaryButton
                  href={siteConfig.primaryCta.href}
                  onClick={onClose}
                  className="w-full"
                >
                  {siteConfig.primaryCta.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </PrimaryButton>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
