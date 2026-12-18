"use client";

import { useState } from "react";
import { ownershipCategories } from "@/data/projects";
import ProjectCard from "./ProjectCard";

function matchesCategory(project, category) {
  if (!project.published) return false;
  if (category === "All") return true;
  if (category === "Selected Work") return Boolean(project.featured);
  return project.ownershipType === category;
}

export default function ProjectGrid({ items = [], showFilters = true }) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const visibleProjects = items.filter((project) =>
    matchesCategory(project, selectedCategory)
  );

  return (
    <div>
      {showFilters && (
        <div
          role="tablist"
          aria-label="Filter projects by ownership category"
          className="mb-8 flex flex-wrap gap-2"
        >
          {ownershipCategories.map((category) => {
            const active = selectedCategory === category;
            const count = items.filter((project) =>
              matchesCategory(project, category)
            ).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex items-center gap-2 rounded-[3px] border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? "border-navy bg-navy text-white"
                    : "border-line bg-white text-charcoal hover:border-navy/30 hover:bg-offwhite"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-[2px] px-1.5 py-0.5 text-[11px] ${
                    active ? "bg-white/20 text-white" : "bg-offwhite text-muted"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {visibleProjects.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      ) : (
        <div className="rounded-[3px] border border-dashed border-line bg-offwhite p-10 text-center">
          <p className="font-heading text-base font-bold text-navy">
            No published entries currently listed under &ldquo;{selectedCategory}&rdquo;
          </p>
          <p className="mx-auto mt-2 max-w-lg text-sm text-muted">
            Projects are only assigned to specific ownership categories once verified
            and approved for public disclosure. View &ldquo;All&rdquo; or &ldquo;Selected Work&rdquo;
            to inspect our portfolio entries.
          </p>
        </div>
      )}
    </div>
  );
}
