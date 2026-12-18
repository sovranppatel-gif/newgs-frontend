"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import IconResolver from "./IconResolver";

export default function ServiceCard({ service, index = 0 }) {
  const numberLabel = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[3px] border border-line bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-navy/30 hover:shadow-md"
    >
      <div>
        {/* Structured Top Header Band */}
        <div className="flex items-center justify-between border-b border-line bg-offwhite/75 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <span className="font-heading text-xs font-extrabold tracking-wider text-magenta">
              {numberLabel}
            </span>
            <span className="h-3 w-px bg-line" aria-hidden="true" />
            <span className="text-[10px] font-bold tracking-[0.14em] text-muted uppercase">
              {service.shortTitle}
            </span>
          </div>

          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] bg-navy text-white transition-colors duration-200 group-hover:bg-magenta">
            <IconResolver name={service.iconName} className="h-4 w-4" />
          </div>
        </div>

        {/* Body */}
        <div className="p-6 sm:px-6 sm:pt-6 sm:pb-5">
          <h3 className="text-lg font-bold tracking-tight text-navy transition-colors group-hover:text-magenta">
            {service.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            {service.shortDescription}
          </p>
        </div>
      </div>

      {/* Bottom Action Footer */}
      <div className="border-t border-line px-6 py-4">
        <Link
          href={`/services/${service.slug}`}
          className="flex items-center justify-between text-xs font-bold tracking-[0.12em] text-navy uppercase transition-colors group-hover:text-magenta"
        >
          <span>Explore Service</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>

      {/* Subtle Bottom Magenta Hover Rule */}
      <span
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-left scale-x-0 bg-magenta transition-transform duration-300 group-hover:scale-x-100"
        aria-hidden="true"
      />
    </motion.article>
  );
}
