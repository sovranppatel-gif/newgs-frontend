"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, Monitor } from "lucide-react";
import Badge from "./Badge";

export default function ProjectCard({ project, index = 0 }) {
  const detailHref = `/portfolio/${project.slug}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group flex h-full flex-col overflow-hidden rounded-[3px] border border-line bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-navy/30 hover:shadow-lg"
    >
      {/* Thumbnail Area (16:10 consistent ratio) */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-navy">
        {project.thumbnail ? (
          <Image
            src={project.thumbnail}
            alt={`${project.name} project preview`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          /* Honest Architectural Placeholder — clearly identified, never pretending to be a fake screenshot */
          <div className="bg-engineering-grid relative flex h-full w-full flex-col justify-between p-5 text-white">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[2px] border border-navy-border bg-navy-elevated px-2.5 py-1 text-[11px] font-medium text-white/80">
                <Monitor className="h-3.5 w-3.5 shrink-0 text-magenta-accent" aria-hidden="true" />
                Visual Placeholder
              </span>
              <span className="min-w-0 truncate rounded-[2px] bg-white/10 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-white/75 uppercase">
                {project.ownershipType}
              </span>
            </div>

            <div>
              <p className="font-heading text-xl font-bold tracking-tight text-white">
                {project.name}
              </p>
              <p className="mt-1 text-xs text-white/65">
                {project.websiteUrl
                  ? project.websiteUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
                  : "Screenshot asset pending"}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="magenta">{project.category}</Badge>
          </div>

          <h3 className="mt-3.5 text-xl font-bold text-navy group-hover:text-magenta transition-colors">
            <Link href={detailHref}>{project.name}</Link>
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            {project.description}
          </p>

          {/* Technology tags rendered ONLY when verified */}
          {Array.isArray(project.technologies) && project.technologies.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-[2px] border border-line bg-offwhite px-2.5 py-1 text-xs font-medium text-charcoal"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <Link
            href={detailHref}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-magenta transition-colors hover:text-magenta-accent"
          >
            Explore Project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          {project.websiteUrl ? (
            <a
              href={project.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-[3px] border border-line px-3 py-1.5 text-xs font-semibold text-charcoal transition-colors hover:border-navy/30 hover:bg-offwhite hover:text-navy"
            >
              Visit Site
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <span className="text-xs font-medium text-muted">
              Private / Reference
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
