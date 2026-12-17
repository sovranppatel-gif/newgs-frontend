"use client";

import { motion } from "framer-motion";
import { processSteps } from "@/data/process";

export default function ProcessTimeline() {
  return (
    <div className="relative">
      {/* Desktop Horizontal Connector Line */}
      <div
        className="pointer-events-none absolute top-7 right-8 left-8 hidden h-px bg-navy-border lg:block"
        aria-hidden="true"
      />

      <div className="grid gap-6 lg:grid-cols-6 lg:gap-4">
        {processSteps.map((item, idx) => (
          <motion.div
            key={item.step}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: idx * 0.06 }}
            className="relative flex gap-4 lg:flex-col lg:gap-0"
          >
            {/* Mobile Vertical Connector */}
            {idx < processSteps.length - 1 && (
              <div
                className="absolute top-14 bottom-[-24px] left-7 w-px bg-navy-border lg:hidden"
                aria-hidden="true"
              />
            )}

            {/* Step Number Node */}
            <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-navy-border bg-navy-elevated font-heading text-base font-extrabold text-white shadow-sm">
              <span className="text-magenta-accent">{item.step}</span>
            </div>

            {/* Step Card */}
            <div className="flex-1 rounded-2xl border border-navy-border bg-navy-elevated/80 p-5 lg:mt-5">
              <h3 className="text-base font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-white/70 sm:text-sm">
                {item.summary}
              </p>
              <ul className="mt-3.5 space-y-1.5 border-t border-navy-border pt-3">
                {item.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-start gap-2 text-xs text-white/65"
                  >
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-magenta-accent"
                      aria-hidden="true"
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
