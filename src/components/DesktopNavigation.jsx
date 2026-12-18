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
    <nav aria-label="Main navigation" className="hidden items-center gap-0.5 lg:flex xl:gap-1">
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
                className={`inline-flex items-center gap-1 whitespace-nowrap rounded-[3px] px-2.5 py-2 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-magenta xl:px-3 xl:text-sm ${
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
            onClick={onCloseMegaMenu}
            aria-current={active ? "page" : undefined}
            className={`whitespace-nowrap rounded-[3px] px-2.5 py-2 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-magenta xl:px-3 xl:text-sm ${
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
