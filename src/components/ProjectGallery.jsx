"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, ImageOff, X } from "lucide-react";

function normalizeGalleryItems(thumbnail, gallery = [], projectName = "Project") {
  const items = [];
  const seen = new Set();

  const pushItem = (entry, fallbackLabel) => {
    if (!entry) return;
    const src = typeof entry === "string" ? entry : entry.src;
    if (!src || seen.has(src)) return;
    seen.add(src);
    items.push({
      src,
      alt:
        (typeof entry === "object" && entry.alt) ||
        `${projectName} — ${fallbackLabel}`,
      caption: (typeof entry === "object" && entry.caption) || fallbackLabel,
    });
  };

  if (thumbnail) {
    pushItem(thumbnail, "Primary Preview");
  }

  if (Array.isArray(gallery)) {
    gallery.forEach((entry, idx) => {
      pushItem(entry, `Screen ${idx + 1}`);
    });
  }

  return items;
}

export default function ProjectGallery({
  projectName,
  thumbnail = null,
  gallery = [],
}) {
  const items = normalizeGalleryItems(thumbnail, gallery, projectName);
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    if (activeIndex === null) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      } else if (event.key === "ArrowRight" && items.length > 1) {
        setActiveIndex((prev) => (prev + 1) % items.length);
      } else if (event.key === "ArrowLeft" && items.length > 1) {
        setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, items.length]);

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-line bg-offwhite p-8 text-center sm:p-10">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-white text-muted">
          <ImageOff className="h-5 w-5" aria-hidden="true" />
        </div>
        <h3 className="mt-4 text-base font-bold text-navy">
          Project Screenshots Pending
        </h3>
        <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-muted">
          Verified interface screenshots for {projectName} have not been
          published yet. Placeholder visuals are shown instead of fabricated
          mockups.
        </p>
      </div>
    );
  }

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, idx) => (
          <button
            key={item.src}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`View ${item.caption} for ${projectName}`}
            className="group relative overflow-hidden rounded-xl border border-line bg-offwhite text-left transition-all hover:border-navy/30 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-magenta"
          >
            <div className="relative aspect-[16/10] w-full bg-navy/5">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-md bg-navy/85 px-2 py-1 text-[11px] font-medium text-white opacity-90 transition-opacity group-hover:opacity-100">
                <Expand className="h-3 w-3" aria-hidden="true" />
                View
              </span>
            </div>
            <div className="border-t border-line bg-white px-3.5 py-2.5">
              <p className="truncate text-xs font-semibold text-navy">
                {item.caption}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${projectName} screenshot preview`}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-navy/85 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-navy-border bg-navy text-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-navy-border px-4 py-3 sm:px-6">
              <div>
                <p className="text-sm font-bold text-white">{projectName}</p>
                <p className="text-xs text-white/65">
                  {activeItem.caption} ({activeIndex + 1} of {items.length})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close screenshot preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-navy-border bg-navy-elevated text-white hover:bg-magenta"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-black/30">
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain p-2"
              />
            </div>

            {items.length > 1 && (
              <div className="flex items-center justify-between border-t border-navy-border px-4 py-3 sm:px-6">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev - 1 + items.length) % items.length)
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-navy-border bg-navy-elevated px-3.5 py-2 text-xs font-semibold text-white hover:border-magenta-accent"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev + 1) % items.length)
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-navy-border bg-navy-elevated px-3.5 py-2 text-xs font-semibold text-white hover:border-magenta-accent"
                >
                  Next
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
