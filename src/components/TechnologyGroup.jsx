"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { technologyCategories } from "@/data/technologies";
import TechIcon from "./TechIcon";

export default function TechnologyGroup() {
  const [activeTab, setActiveTab] = useState(technologyCategories[0].id);
  const currentCategory =
    technologyCategories.find((cat) => cat.id === activeTab) ||
    technologyCategories[0];

  return (
    <div>
      {/* Category Tabs */}
      <div
        role="tablist"
        aria-label="Technology stack categories"
        className="flex flex-wrap gap-2 border-b border-line pb-4"
      >
        {technologyCategories.map((category) => {
          const isActive = category.id === activeTab;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`tech-panel-${category.id}`}
              id={`tech-tab-${category.id}`}
              onClick={() => setActiveTab(category.id)}
              className={`rounded-[3px] border px-4 py-2 text-sm font-semibold transition-all ${
                isActive
                  ? "border-navy bg-navy text-white shadow-sm"
                  : "border-line bg-white text-charcoal hover:border-navy/30 hover:text-navy"
              }`}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      {/* Active Category Panel */}
      <div
        id={`tech-panel-${currentCategory.id}`}
        role="tabpanel"
        aria-labelledby={`tech-tab-${currentCategory.id}`}
        className="mt-8"
      >
        <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          {currentCategory.description}
        </p>

        <motion.div
          key={currentCategory.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {currentCategory.items.map((tech) => (
            <div
              key={tech.name}
              className="rounded-[3px] border border-line bg-white p-6 transition-all hover:border-navy/25 hover:shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[3px] border border-line bg-offwhite">
                    <TechIcon name={tech.name} className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg font-bold text-navy">{tech.name}</h3>
                </div>
                <span className="shrink-0 rounded-[2px] border border-magenta/20 bg-magenta/[0.06] px-2.5 py-1 text-[11px] font-semibold text-magenta">
                  {tech.role}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {tech.detail}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
