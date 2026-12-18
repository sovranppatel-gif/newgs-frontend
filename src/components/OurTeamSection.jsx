"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import {
  getCoreSpecialistMembers,
  getExecutiveManagementMembers,
  getLeadershipProfile,
  teamSectionContent,
} from "@/data/team";
import { siteConfig } from "@/data/site";
import Container from "./Container";
import SectionHeading from "./SectionHeading";
import TeamMemberCard, { TeamPortraitPlaceholder } from "./TeamMemberCard";

function FeaturedFounderCard({ founder }) {
  if (!founder) return null;
  const isVerified = Boolean(founder.active && founder.verified && founder.name);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-[3px] border border-navy-border bg-navy text-white shadow-xl"
    >
      <div
        className="pointer-events-none absolute top-0 left-0 h-[2px] w-full bg-gradient-to-r from-magenta via-magenta-accent to-transparent"
        aria-hidden="true"
      />

      <div className="grid items-stretch lg:grid-cols-12">
        {/* Left: Large Editorial Portrait Frame */}
        <div className="relative flex items-center justify-center border-b border-navy-border bg-navy-elevated/45 p-6 sm:p-8 lg:col-span-4 lg:border-r lg:border-b-0">
          {/* Subtle corner accent frame */}
          <div
            className="pointer-events-none absolute top-4 left-4 h-7 w-7 border-t border-l border-magenta-accent/45"
            aria-hidden="true"
          />

          <div className="relative aspect-[4/5] w-full max-w-[280px] overflow-hidden rounded-[2px] border border-navy-border bg-navy">
            {founder.image ? (
              <Image
                src={founder.image}
                alt={`${founder.name} — ${founder.designation} at ${siteConfig.shortName}`}
                fill
                sizes="(max-width: 1024px) 280px, 340px"
                className="object-cover object-top"
              />
            ) : (
              <TeamPortraitPlaceholder
                designation={founder.designation}
                slotTag="LEADERSHIP"
              />
            )}
          </div>
        </div>

        {/* Right: Leadership Information */}
        <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-8 lg:p-12">
          <p className="inline-flex items-center gap-2.5 text-[11px] font-bold tracking-[0.16em] text-white/75 uppercase">
            <span className="inline-block h-px w-6 bg-magenta-accent" aria-hidden="true" />
            <span>LEADERSHIP &bull; FEATURED PROFILE</span>
          </p>

          <p className="mt-4 text-xs font-bold tracking-[0.14em] text-magenta-accent uppercase">
            {founder.designation}
          </p>

          <h3 className="mt-1.5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-[2.25rem]">
            {isVerified ? founder.name : "Profile Pending"}
          </h3>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            {founder.shortBio}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-navy-border pt-5">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-white/55 uppercase">
              {siteConfig.companyName} &bull; {siteConfig.contact.country}
            </p>

            {isVerified && founder.linkedIn && (
              <a
                href={founder.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`LinkedIn profile for ${founder.name}`}
                className="inline-flex items-center gap-1.5 rounded-[3px] border border-magenta-accent/45 bg-magenta/20 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-magenta"
              >
                LinkedIn Profile
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function CoFounderCard({ coFounder }) {
  if (!coFounder) return null;
  const isVerified = Boolean(
    coFounder.active && coFounder.verified && coFounder.name
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: 0.06 }}
      className="rounded-[3px] border border-line bg-offwhite p-6 sm:p-8"
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
        {/* Left: Dark Portrait Block */}
        <div className="relative aspect-[4/5] w-44 shrink-0 overflow-hidden rounded-[2px] border border-navy-border bg-navy sm:w-48">
          {coFounder.image ? (
            <Image
              src={coFounder.image}
              alt={`${coFounder.name} — ${coFounder.designation} at ${siteConfig.shortName}`}
              fill
              sizes="192px"
              className="object-cover object-top"
            />
          ) : (
            <TeamPortraitPlaceholder
              designation={coFounder.designation}
              slotTag="LEADERSHIP"
            />
          )}
        </div>

        {/* Right: Information */}
        <div className="flex-1">
          <p className="text-[11px] font-bold tracking-[0.14em] text-magenta uppercase">
            {coFounder.department}
          </p>
          <p className="mt-1 text-xs font-bold tracking-[0.12em] text-charcoal uppercase">
            {coFounder.designation}
          </p>

          <h3 className="mt-1.5 text-2xl font-bold tracking-tight text-navy sm:text-[1.75rem]">
            {isVerified ? coFounder.name : "Profile Pending"}
          </h3>

          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {coFounder.shortBio}
          </p>

          {isVerified && coFounder.linkedIn && (
            <div className="mt-4">
              <a
                href={coFounder.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`LinkedIn profile for ${coFounder.name}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-magenta transition-colors hover:text-magenta-accent"
              >
                LinkedIn Profile
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function ExecutiveCard({ member, index = 0 }) {
  const isVerified = member?.verified === true;
  const isSample = !isVerified && member?.isSample === true;

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="flex flex-col gap-5 rounded-[3px] border border-line bg-offwhite/70 p-5 transition-colors hover:border-navy/25 hover:bg-white sm:flex-row sm:items-center"
    >
      <div className="relative aspect-[4/5] w-28 shrink-0 overflow-hidden rounded-[2px] border border-navy-border bg-navy sm:w-32">
        {member.image ? (
          <Image
            src={member.image}
            alt={`${member.name} — ${member.designation} at ${siteConfig.shortName}`}
            fill
            sizes="128px"
            className="object-cover object-top"
          />
        ) : (
          <TeamPortraitPlaceholder
            designation={member.designation}
            slotTag={isSample ? "SAMPLE" : "EXEC"}
            compact={true}
          />
        )}
      </div>

      <div className="flex-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-bold tracking-[0.12em] text-magenta uppercase">
            {member.department}
          </span>
          {isSample && (
            <span className="rounded-[2px] border border-line bg-white px-2 py-0.5 text-[10px] font-semibold text-charcoal">
              {member.sampleLabel || "Sample Profile"}
            </span>
          )}
        </div>

        <h4 className="mt-2 text-lg font-bold text-navy">{member.name}</h4>
        <p className="mt-0.5 text-xs font-bold tracking-wider text-magenta uppercase">
          {member.designation}
        </p>

        {member.shortBio && (
          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            {member.shortBio}
          </p>
        )}

        {isVerified && member.linkedIn && (
          <div className="mt-3">
            <a
              href={member.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`LinkedIn profile for ${member.name}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-magenta hover:text-magenta-accent"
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

export default function OurTeamSection() {
  const founder = getLeadershipProfile("director-founder");
  const coFounder = getLeadershipProfile("co-founder");
  const executiveMembers = getExecutiveManagementMembers();
  const coreMembers = getCoreSpecialistMembers();

  return (
    <section
      id="our-team"
      data-nav-section="/#our-team"
      aria-labelledby="our-team-heading"
      className="scroll-mt-20 border-b border-line bg-white py-20 sm:py-24"
    >
      <Container>
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            headingId="our-team-heading"
            eyebrow={teamSectionContent.eyebrow}
            title={teamSectionContent.heading}
            description={teamSectionContent.description}
          />

          <p className="shrink-0 rounded-[3px] border border-line bg-offwhite px-4 py-2 text-xs font-bold tracking-wide text-navy sm:text-sm">
            {teamSectionContent.supportingStatement}
          </p>
        </div>

        {/* A & B: Featured Director & Founder + Light Co-Founder */}
        <div className="mt-12 space-y-6">
          <FeaturedFounderCard founder={founder} />
          <CoFounderCard coFounder={coFounder} />
        </div>

        {/* C: Executive Management (2-column horizontal cards) */}
        {executiveMembers.length > 0 && (
          <div className="mt-12">
            <h3 className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-navy uppercase">
              <span className="inline-block h-px w-6 bg-magenta" aria-hidden="true" />
              <span>Executive Management</span>
            </h3>

            <div className="mt-5 grid gap-6 md:grid-cols-2">
              {executiveMembers.map((member, idx) => (
                <ExecutiveCard key={member.id} member={member} index={idx} />
              ))}
            </div>
          </div>
        )}

        {/* D: Core Team & Specialists (4-column portrait cards) */}
        {coreMembers.length > 0 && (
          <div className="mt-12">
            <h3 className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-navy uppercase">
              <span className="inline-block h-px w-6 bg-magenta" aria-hidden="true" />
              <span>Core Team &amp; Specialists</span>
            </h3>

            <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {coreMembers.map((member, idx) => (
                <TeamMemberCard key={member.id} member={member} index={idx} />
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
