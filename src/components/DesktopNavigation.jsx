"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/data/site";

export default function DesktopNavigation({
  pathname,
  megaMenuOpen,
  onToggleMegaMenu,
  onOpenMegaMenu,
  onCloseMegaMenu,
}) {
  const isRouteActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
      {siteConfig.navigation.map((item) => {
        const active = isRouteActive(item.href);

        if (item.hasMegaMenu) {
          return (
            <div
              key={item.href}
              className="relative"
              onMouseEnter={onOpenMegaMenu}
            >
              <button
                type="button"
                aria-expanded={megaMenuOpen}
                aria-controls="services-mega-menu"
                onClick={onToggleMegaMenu}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-magenta ${
                  active || megaMenuOpen
                    ? "text-magenta font-semibold"
                    : "text-charcoal hover:bg-offwhite hover:text-navy"
                }`}
              >
                {item.label}
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    megaMenuOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>
          );
        }

        return (
          <Link
            key={item.href}
            href={item.href}
            onMouseEnter={onCloseMegaMenu}
            aria-current={active ? "page" : undefined}
            className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-magenta ${
              active
                ? "text-magenta font-semibold bg-magenta/[0.05]"
                : "text-charcoal hover:bg-offwhite hover:text-navy"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
