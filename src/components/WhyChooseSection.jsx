"use client";

import { motion } from "framer-motion";
import { differentiators } from "@/data/process";
import Container from "./Container";
import SectionHeading from "./SectionHeading";
import IconResolver from "./IconResolver";

export default function WhyChooseSection() {
  return (
    <section
      data-nav-section="/portfolio"
      className="relative overflow-hidden border-y border-navy-border bg-navy py-20 text-white sm:py-24"
    >
      <div
        className="bg-engineering-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <Container className="relative">
        <SectionHeading
          eyebrow="Why Grow Skills Tech"
          title="A Technology Partner Focused on Your Business Success."
          description="We combine structured engineering practices with commercial clarity so your software stays dependable as your business scales."
          theme="dark"
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {differentiators.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.38, delay: idx * 0.05 }}
              className="group rounded-[3px] border border-navy-border bg-navy-elevated/80 p-6 transition-all duration-200 hover:border-magenta-accent/60 hover:bg-navy-elevated sm:p-7"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="font-heading text-lg font-extrabold tracking-tight text-white/45 transition-colors group-hover:text-magenta-accent">
                    {item.number}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-[3px] border border-navy-border bg-navy text-magenta-accent">
                    <IconResolver name={item.iconName} className="h-4 w-4" />
                  </span>
                </div>
                <span
                  className="h-px w-6 bg-magenta-accent/60 transition-all duration-200 group-hover:w-10 group-hover:bg-magenta-accent"
                  aria-hidden="true"
                />
              </div>

              <h3 className="mt-5 text-lg font-bold text-white">{item.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/70">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
