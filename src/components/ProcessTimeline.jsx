"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { processSteps } from "@/data/process";

export default function ProcessTimeline() {
  const [activeStep, setActiveStep] = useState(processSteps[0]?.step || "01");

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
      {processSteps.map((item, idx) => {
        const isActive = activeStep === item.step;

        return (
          <motion.button
            key={item.step}
            type="button"
            onClick={() => setActiveStep(item.step)}
            aria-pressed={isActive}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[3px] border p-5 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-magenta ${
              isActive
                ? "border-magenta/60 bg-white shadow-lg lg:-translate-y-1"
                : "border-line bg-white hover:border-navy/30 hover:shadow-sm"
            }`}
          >
            {/* Active Stage Top Accent Rule */}
            <span
              className={`pointer-events-none absolute top-0 right-0 left-0 h-[2px] transition-opacity duration-200 ${
                isActive ? "bg-magenta opacity-100" : "bg-navy/20 opacity-0 group-hover:opacity-100"
              }`}
              aria-hidden="true"
            />

            <div>
              {/* Stage Header */}
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-[2px] font-heading text-xs font-extrabold transition-colors ${
                    isActive
                      ? "bg-navy text-white"
                      : "border border-line bg-offwhite text-navy group-hover:bg-navy group-hover:text-white"
                  }`}
                >
                  {item.step}
                </span>
                <span
                  className={`text-[10px] font-bold tracking-[0.14em] uppercase ${
                    isActive ? "text-magenta" : "text-muted"
                  }`}
                >
                  Stage {item.step}
                </span>
              </div>

              <h3 className="mt-4 text-base font-bold leading-snug text-navy">
                {item.title}
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-muted">
                {item.summary}
              </p>
            </div>

            <div className="mt-4 border-t border-line pt-3">
              <ul className="space-y-1.5">
                {item.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-start gap-2 text-[11px] leading-snug text-charcoal"
                  >
                    <span
                      className={`mt-1.5 h-1 w-1 shrink-0 rounded-full ${
                        isActive ? "bg-magenta" : "bg-navy/40"
                      }`}
                      aria-hidden="true"
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
