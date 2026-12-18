"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/data/site";

export default function DesktopNavigation({
  pathname,
  activeSection,
  sectionProgress = 0,
  megaMenuOpen,
  onToggleMegaMenu,
  onOpenMegaMenu,
  onCloseMegaMenu,
}) {
  const isHomePage = pathname === "/";

  const isRouteActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const renderProgressLine = (visible) =>
    visible ? (
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2.5 bottom-0.5 left-2.5 h-[2.5px] overflow-hidden rounded-full bg-magenta/15 xl:right-3 xl:left-3"
      >
        <span
          className="block h-full w-full origin-left bg-gradient-to-r from-magenta to-magenta-accent"
          style={{ transform: `scaleX(${sectionProgress})` }}
        />
      </span>
    ) : null;

  return (
    <nav aria-label="Main navigation" className="hidden items-center gap-0.5 lg:flex xl:gap-1">
      {siteConfig.navigation.map((item) => {
        const routeActive = isRouteActive(item.href);
        const scrollActive = isHomePage && activeSection === item.href;
        const isHighlighted = isHomePage ? scrollActive : routeActive;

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
                className={`relative inline-flex items-center gap-1 whitespace-nowrap rounded-[3px] px-2.5 py-2 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-magenta xl:px-3 xl:text-sm ${
                  isHighlighted || megaMenuOpen
                    ? "bg-magenta/[0.05] font-semibold text-magenta"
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
                {renderProgressLine(scrollActive)}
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
            aria-current={routeActive ? "page" : undefined}
            className={`relative whitespace-nowrap rounded-[3px] px-2.5 py-2 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-magenta xl:px-3 xl:text-sm ${
              isHighlighted
                ? "bg-magenta/[0.05] font-semibold text-magenta"
                : "text-charcoal hover:bg-offwhite hover:text-navy"
            }`}
          >
            {item.label}
            {renderProgressLine(scrollActive)}
          </Link>
        );
      })}
    </nav>
  );
}
