"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Terminal,
  Workflow,
} from "lucide-react";
import Container from "./Container";
import PrimaryButton from "./PrimaryButton";
import SecondaryButton from "./SecondaryButton";
import { siteConfig } from "@/data/site";

export default function HeroSection() {
  return (
    <section
      data-nav-section="/"
      className="relative overflow-hidden bg-navy text-white"
    >
      {/* Subtle architectural grid & selective radial tone */}
      <div className="bg-engineering-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-magenta/15 blur-[120px]"
        aria-hidden="true"
      />

      <Container className="relative py-16 sm:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <p className="inline-flex items-center gap-2 rounded-full border border-navy-border bg-navy-elevated px-3.5 py-1.5 text-[11px] font-bold tracking-[0.14em] text-white/90 uppercase sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-magenta-accent" aria-hidden="true" />
              SOFTWARE DEVELOPMENT | AI SOLUTIONS | DIGITAL ENGINEERING
            </p>

            <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
              We Build Digital Solutions That Move Businesses Forward.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
              From custom software and intelligent applications to scalable
              digital platforms, we help businesses turn complex ideas into
              powerful technology solutions.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <PrimaryButton href="/contact#enquiry-form" className="px-6 py-3.5 text-sm sm:text-base">
                Book a Discovery Call
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </PrimaryButton>
              <SecondaryButton
                href="/portfolio"
                variant="dark"
                className="px-6 py-3.5 text-sm sm:text-base"
              >
                Explore Our Work
              </SecondaryButton>
            </div>

            <div className="mt-8 border-t border-navy-border pt-6">
              <p className="text-sm font-medium text-white/85">
                Your Technology Partner for Building and Scaling Digital Businesses.
              </p>
              <p className="mt-2 text-xs text-white/55">
                Serving {siteConfig.targetMarkets.join(" • ")}
              </p>
            </div>
          </motion.div>

          {/* Right Column: Product & Engineering Showcase Visual */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              {/* Primary SaaS Product Workspace Window */}
              <div className="rounded-[4px] border border-navy-border bg-navy-elevated p-4 shadow-2xl sm:p-5">
                {/* Window Header */}
                <div className="flex items-center justify-between border-b border-navy-border pb-3.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                    <span className="h-2.5 w-2.5 rounded-full bg-magenta-accent" />
                    <span className="ml-2 text-xs font-semibold text-white/80">
                      Product Engineering Workspace
                    </span>
                  </div>
                  <span className="rounded-[2px] border border-navy-border bg-navy px-2.5 py-1 text-[11px] font-medium text-white/70">
                    Concept Showcase
                  </span>
                </div>

                {/* Main Interface Body */}
                <div className="mt-4 grid gap-3 sm:grid-cols-12">
                  {/* Left Sidebar Mock */}
                  <div className="rounded-[3px] border border-navy-border bg-navy/80 p-3 sm:col-span-4">
                    <p className="text-[10px] font-bold tracking-wider text-white/50 uppercase">
                      Modules
                    </p>
                    <ul className="mt-2.5 space-y-2 text-xs">
                      <li className="flex items-center gap-2 rounded-[3px] bg-magenta/20 px-2.5 py-1.5 font-semibold text-white">
                        <Layers className="h-3.5 w-3.5 text-magenta-accent" aria-hidden="true" />
                        Core Platform
                      </li>
                      <li className="flex items-center gap-2 rounded-[3px] px-2.5 py-1.5 text-white/70">
                        <Bot className="h-3.5 w-3.5 text-white/60" aria-hidden="true" />
                        AI Workflows
                      </li>
                      <li className="flex items-center gap-2 rounded-[3px] px-2.5 py-1.5 text-white/70">
                        <Database className="h-3.5 w-3.5 text-white/60" aria-hidden="true" />
                        Data Layer
                      </li>
                      <li className="flex items-center gap-2 rounded-[3px] px-2.5 py-1.5 text-white/70">
                        <GitBranch className="h-3.5 w-3.5 text-white/60" aria-hidden="true" />
                        CI/CD Release
                      </li>
                    </ul>
                  </div>

                  {/* Right Dashboard Mock */}
                  <div className="space-y-3 sm:col-span-8">
                    {/* Code / API Architecture Snippet */}
                    <div className="rounded-[3px] border border-navy-border bg-navy/90 p-3.5">
                      <div className="flex items-center justify-between text-[11px] text-white/60">
                        <span className="inline-flex items-center gap-1.5 font-medium text-white/85">
                          <Terminal className="h-3.5 w-3.5 text-magenta-accent" aria-hidden="true" />
                          api/workflow-orchestrator.js
                        </span>
                        <span>Node.js + AI</span>
                      </div>
                      <pre className="mt-2.5 overflow-x-auto font-mono text-[11px] leading-relaxed text-white/75">
                        <code>{`const pipeline = defineWorkflow({
  trigger: "business.event",
  validate: schema.strict(),
  actions: ["enrichWithAI", "syncCRM"]
});`}</code>
                      </pre>
                    </div>

                    {/* Two Mini Architectural Cards */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-[3px] border border-navy-border bg-navy/80 p-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-medium text-white/65">
                            AI Automation
                          </span>
                          <Workflow className="h-4 w-4 text-magenta-accent" aria-hidden="true" />
                        </div>
                        <p className="mt-2 text-xs font-semibold text-white">
                          Structured LLM + WhatsApp Routing
                        </p>
                      </div>
                      <div className="rounded-[3px] border border-navy-border bg-navy/80 p-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-medium text-white/65">
                            Deployment
                          </span>
                          <Cpu className="h-4 w-4 text-white/70" aria-hidden="true" />
                        </div>
                        <p className="mt-2 text-xs font-semibold text-white">
                          Docker + Nginx + Cloud Ready
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Status Bar */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-[3px] border border-navy-border bg-navy/70 px-3.5 py-2.5 text-xs">
                  <div className="flex items-center gap-2 text-white/80">
                    <Code2 className="h-4 w-4 text-magenta-accent" aria-hidden="true" />
                    <span>Next.js • React • Node.js • Python • PostgreSQL</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-white/65">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    Modular Architecture
                  </span>
                </div>
              </div>

              {/* Secondary Highlight Cards (Clean non-overlapping row beneath workspace) */}
              <motion.div
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2"
              >
                <div className="rounded-[3px] border border-navy-border bg-navy-elevated/95 p-3.5 shadow-lg">
                  <p className="text-[10px] font-bold tracking-wider text-magenta-accent uppercase">
                    Business Systems
                  </p>
                  <p className="mt-1 text-xs font-semibold text-white">
                    Custom CRM, ERP &amp; Multi-Tenant SaaS
                  </p>
                </div>

                <div className="rounded-[3px] border border-navy-border bg-navy-elevated/95 p-3.5 shadow-lg">
                  <p className="text-[10px] font-bold tracking-wider text-white/60 uppercase">
                    Global Delivery
                  </p>
                  <p className="mt-1 text-xs font-semibold text-white">
                    Built in India for International Teams
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
