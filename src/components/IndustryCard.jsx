"use client";

import { motion } from "framer-motion";
import IconResolver from "./IconResolver";

export default function IndustryCard({ industry, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.38, delay: index * 0.04 }}
      className="flex h-full flex-col justify-between rounded-[3px] border border-line bg-white p-6 transition-all duration-200 hover:border-navy/25 hover:shadow-sm"
    >
      <div>
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[3px] border border-line bg-offwhite text-navy">
            <IconResolver name={industry.iconName} className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-navy">{industry.name}</h3>
        </div>

        <p className="mt-3.5 text-sm leading-relaxed text-muted">
          {industry.description}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {industry.focusAreas.map((area) => (
          <span
            key={area}
            className="rounded-[2px] border border-line/80 bg-offwhite px-2.5 py-1 text-[11px] font-medium text-charcoal"
          >
            {area}
          </span>
        ))}
      </div>
    </motion.article>
  );
}
