"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import IconResolver from "./IconResolver";

export default function ServiceCard({ service, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group flex h-full flex-col justify-between rounded-2xl border border-line bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-navy/25 hover:shadow-md sm:p-7"
    >
      <div>
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white transition-colors duration-200 group-hover:bg-magenta">
          <IconResolver name={service.iconName} className="h-5 w-5" />
        </div>

        <h3 className="mt-5 text-lg font-bold tracking-tight text-navy">
          {service.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-muted">
          {service.shortDescription}
        </p>
      </div>

      <div className="mt-6 border-t border-line pt-4">
        <Link
          href={`/services/${service.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-magenta transition-colors group-hover:text-magenta-accent"
        >
          Learn More
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </motion.article>
  );
}
