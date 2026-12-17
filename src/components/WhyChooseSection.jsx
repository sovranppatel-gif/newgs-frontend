"use client";

import { motion } from "framer-motion";
import { differentiators } from "@/data/process";
import Container from "./Container";
import SectionHeading from "./SectionHeading";
import IconResolver from "./IconResolver";

export default function WhyChooseSection() {
  return (
    <section className="border-t border-line bg-white py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Why Grow Skills Tech"
          title="A Technology Partner Focused on Your Business Success."
          description="We combine structured engineering practices with commercial clarity so your software stays dependable as your business scales."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {differentiators.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.38, delay: idx * 0.05 }}
              className="rounded-2xl border border-line bg-white p-6 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-white">
                  <IconResolver name={item.iconName} className="h-5 w-5" />
                </span>
                <span className="font-heading text-sm font-extrabold text-magenta/70">
                  {item.number}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-bold text-navy">{item.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
