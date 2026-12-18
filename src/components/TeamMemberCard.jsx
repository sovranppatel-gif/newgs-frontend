"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { siteConfig } from "@/data/site";

function getRoleInitials(designation = "") {
  const words = designation
    .replace(/\(.*?\)/g, "")
    .replace(/&/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
  }
  return (words[0]?.slice(0, 2) || "GS").toUpperCase();
}

export function TeamPortraitPlaceholder({
  designation,
  slotTag,
  compact = false,
}) {
  const initials = getRoleInitials(designation);

  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-navy p-2.5 text-white sm:p-3">
      {/* Subtle nested architectural frame */}
      <div
        className="pointer-events-none absolute inset-2 border border-white/10"
        aria-hidden="true"
      />
      <div className="relative z-10 flex flex-1 items-center justify-center">
        <svg
          viewBox="0 0 80 88"
          className={compact ? "h-14 w-14 text-white/20" : "h-24 w-24 text-white/20"}
          fill="none"
          aria-hidden="true"
        >
          <circle cx="40" cy="28" r="15" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M14 78c0-14.359 11.641-26 26-26s26 11.641 26 26"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      </div>
      <p className="relative z-10 border-t border-white/10 pt-2 text-center font-heading text-[10px] font-semibold tracking-[0.16em] text-white/60 uppercase">
        {initials} • {slotTag}
      </p>
    </div>
  );
}

export default function TeamMemberCard({ member, index = 0 }) {
  const isVerified = member?.verified === true;
  const isSample = !isVerified && member?.isSample === true;

  if (!member || !member.active || !member.name || (!isVerified && !isSample)) {
    return null;
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group flex h-full flex-col overflow-hidden rounded-[3px] border border-line bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-navy/30 hover:shadow-md"
    >
      {/* Consistent 4:5 Portrait Container */}
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[2px] border-b border-line bg-navy">
        {member.image ? (
          <Image
            src={member.image}
            alt={`${member.name} — ${member.designation} at ${siteConfig.shortName}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <TeamPortraitPlaceholder
            designation={member.designation}
            slotTag={isSample ? "SAMPLE PROFILE" : "PROFILE"}
          />
        )}

        {isSample && (
          <span className="absolute top-2.5 right-2.5 z-20 rounded-[2px] border border-magenta-accent/50 bg-navy/90 px-2 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase">
            {member.sampleLabel || "Sample Profile"}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-bold tracking-[0.12em] text-magenta uppercase">
              {member.department}
            </span>
            {isSample && (
              <span className="rounded-[2px] border border-line bg-offwhite px-2 py-0.5 text-[10px] font-semibold text-charcoal">
                {member.sampleLabel || "Sample Profile"}
              </span>
            )}
          </div>

          <h4 className="mt-2.5 text-lg font-bold text-navy">{member.name}</h4>
          <p className="mt-0.5 text-xs font-bold tracking-wider text-magenta uppercase">
            {member.designation}
          </p>

          {member.shortBio && (
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {member.shortBio}
            </p>
          )}
        </div>

        {isVerified && member.linkedIn && (
          <div className="mt-5 border-t border-line pt-3.5">
            <a
              href={member.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`LinkedIn profile for ${member.name}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-magenta transition-colors hover:text-magenta-accent"
            >
              LinkedIn Profile
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </motion.article>
  );
}
