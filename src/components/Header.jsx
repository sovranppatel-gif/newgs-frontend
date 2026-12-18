"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import DesktopNavigation from "./DesktopNavigation";
import MobileNavigation from "./MobileNavigation";
import ServicesMegaMenu from "./ServicesMegaMenu";
import PrimaryButton from "./PrimaryButton";

export default function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [megaMenuPath, setMegaMenuPath] = useState(null);
  const [mobileMenuPath, setMobileMenuPath] = useState(null);
  const [scrollSpy, setScrollSpy] = useState({ section: "/", progress: 0.1 });
  const headerRef = useRef(null);
  const openedByClickRef = useRef(false);
  const hoverOpenedAtRef = useRef(0);

  const megaMenuOpen = megaMenuPath === pathname;
  const mobileMenuOpen = mobileMenuPath === pathname;

  const closeMegaMenu = () => {
    openedByClickRef.current = false;
    setMegaMenuPath(null);
  };

  const openMegaMenuByHover = () => {
    if (megaMenuPath !== pathname) {
      hoverOpenedAtRef.current = Date.now();
      openedByClickRef.current = false;
      setMegaMenuPath(pathname);
    }
  };

  const toggleMegaMenuByClick = () => {
    if (megaMenuPath !== pathname) {
      openedByClickRef.current = true;
      setMegaMenuPath(pathname);
      return;
    }

    // If hover just opened the menu right before the pointer click, keep it pinned open.
    if (!openedByClickRef.current && Date.now() - hoverOpenedAtRef.current < 450) {
      openedByClickRef.current = true;
      return;
    }

    closeMegaMenu();
  };

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const HEADER_OFFSET = 96;
    let rafId = 0;

    const measureSectionProgress = () => {
      rafId = 0;
      const nodes = Array.from(document.querySelectorAll("[data-nav-section]"));
      if (nodes.length === 0) return;

      const scrollY = window.scrollY;
      const docEl = document.documentElement;
      const maxScroll = Math.max(0, docEl.scrollHeight - window.innerHeight);

      const ranges = [];
      for (const node of nodes) {
        const key = node.getAttribute("data-nav-section");
        if (!key) continue;
        const rect = node.getBoundingClientRect();
        const top = rect.top + scrollY;
        const bottom = rect.bottom + scrollY;
        const prev = ranges[ranges.length - 1];
        if (prev && prev.key === key) {
          prev.bottom = Math.max(prev.bottom, bottom);
        } else {
          ranges.push({ key, top, bottom });
        }
      }

      if (ranges.length === 0) return;

      const anchorY = scrollY + HEADER_OFFSET;
      let activeIdx = 0;
      for (let i = 0; i < ranges.length; i += 1) {
        if (anchorY >= ranges[i].top) {
          activeIdx = i;
        } else {
          break;
        }
      }

      const activeRange = ranges[activeIdx];
      const isLast = activeIdx === ranges.length - 1;
      const startY = activeRange.top;
      const endY = isLast
        ? Math.max(startY + 120, maxScroll + HEADER_OFFSET)
        : ranges[activeIdx + 1].top;

      let progress = (anchorY - startY) / Math.max(1, endY - startY);
      if (activeIdx === 0) {
        progress = Math.max(0.08, progress);
      }
      if (isLast && maxScroll > 0 && scrollY >= maxScroll - 2) {
        progress = 1;
      }
      const clampedProgress = Math.min(
        1,
        Math.max(0, Number(progress.toFixed(4)))
      );

      setScrollSpy((prev) =>
        prev.section === activeRange.key &&
        Math.abs(prev.progress - clampedProgress) < 0.002
          ? prev
          : { section: activeRange.key, progress: clampedProgress }
      );
    };

    const scheduleMeasure = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(measureSectionProgress);
    };

    scheduleMeasure();
    window.addEventListener("scroll", scheduleMeasure, { passive: true });
    window.addEventListener("resize", scheduleMeasure, { passive: true });
    window.addEventListener("hashchange", scheduleMeasure);

    let resizeObserver;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(scheduleMeasure);
      resizeObserver.observe(document.body);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleMeasure);
      window.removeEventListener("resize", scheduleMeasure);
      window.removeEventListener("hashchange", scheduleMeasure);
      if (resizeObserver) resizeObserver.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        openedByClickRef.current = false;
        setMegaMenuPath(null);
        setMobileMenuPath(null);
      }
    };
    const onClickOutside = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        openedByClickRef.current = false;
        setMegaMenuPath(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <header
      ref={headerRef}
      onMouseLeave={() => {
        if (!openedByClickRef.current) {
          setMegaMenuPath(null);
        }
      }}
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        isScrolled
          ? "border-b border-line bg-white/98 shadow-sm backdrop-blur-sm"
          : "border-b border-line/80 bg-white"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-magenta"
          aria-label={`${siteConfig.companyName} — Home`}
        >
          <Image
            src={siteConfig.logo.src}
            alt={siteConfig.logo.alt}
            width={168}
            height={56}
            priority
            className="h-10 w-auto sm:h-11"
          />
        </Link>

        <DesktopNavigation
          pathname={pathname}
          activeSection={pathname === "/" ? scrollSpy.section : null}
          sectionProgress={pathname === "/" ? scrollSpy.progress : 0}
          megaMenuOpen={megaMenuOpen}
          onToggleMegaMenu={toggleMegaMenuByClick}
          onOpenMegaMenu={openMegaMenuByHover}
          onCloseMegaMenu={closeMegaMenu}
        />

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <PrimaryButton href={siteConfig.primaryCta.href} className="px-4 py-2.5 text-xs sm:text-sm">
              {siteConfig.primaryCta.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </PrimaryButton>
          </div>

          <button
            type="button"
            onClick={() =>
              setMobileMenuPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-white text-navy transition-colors hover:bg-offwhite lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <ServicesMegaMenu
        isOpen={megaMenuOpen}
        onClose={closeMegaMenu}
        pathname={pathname}
      />

      <MobileNavigation
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuPath(null)}
        pathname={pathname}
        activeSection={pathname === "/" ? scrollSpy.section : null}
        sectionProgress={pathname === "/" ? scrollSpy.progress : 0}
      />
    </header>
  );
}
