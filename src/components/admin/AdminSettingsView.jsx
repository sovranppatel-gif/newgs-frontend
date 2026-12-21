"use client";

import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Database,
  FileLock2,
  Layers,
  Loader2,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { fetchApiHealth } from "@/lib/adminApi";

const FUTURE_MODULES = [
  "Employee Management",
  "Student CRM",
  "Project Management",
  "Client Management",
  "Website CMS",
  "Automated Reports & SMTP Notifications",
];

export default function AdminSettingsView() {
  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchApiHealth().then((res) => {
      if (!active) return;
      setHealth(res);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Live System Health */}
      <div className="rounded-[3px] border border-line bg-white p-6">
        <h2 className="flex items-center gap-2 text-base font-bold text-navy">
          <Database className="h-4 w-4 text-magenta" aria-hidden="true" />
          Backend &amp; MongoDB Connection Diagnostics
        </h2>

        {loading ? (
          <div className="mt-4 flex items-center gap-2 text-xs text-muted">
            <Loader2 className="h-4 w-4 animate-spin text-magenta" aria-hidden="true" />
            Checking /api/health...
          </div>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div className="rounded-[3px] border border-line bg-offwhite p-4">
              <p className="text-[11px] font-bold tracking-wider text-muted uppercase">
                MongoDB State
              </p>
              <p className="mt-2 flex items-center gap-1.5 text-sm font-bold text-navy">
                {health?.database?.connected ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                ) : (
                  <XCircle className="h-4 w-4 text-red-600" aria-hidden="true" />
                )}
                {health?.database?.state || "disconnected"}
              </p>
            </div>

            <div className="rounded-[3px] border border-line bg-offwhite p-4">
              <p className="text-[11px] font-bold tracking-wider text-muted uppercase">
                JWT Security Config
              </p>
              <p className="mt-2 flex items-center gap-1.5 text-sm font-bold text-navy">
                {health?.authConfigured ? (
                  <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                ) : (
                  <XCircle className="h-4 w-4 text-red-600" aria-hidden="true" />
                )}
                {health?.authConfigured ? "Configured" : "Not Configured"}
              </p>
            </div>

            <div className="rounded-[3px] border border-line bg-offwhite p-4">
              <p className="text-[11px] font-bold tracking-wider text-muted uppercase">
                CRM API Status
              </p>
              <p className="mt-2 text-sm font-bold text-navy">
                {health?.ok ? "Operational" : "Degraded / Disconnected"}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Attachment & Security Policies */}
      <div className="rounded-[3px] border border-line bg-white p-6">
        <h2 className="flex items-center gap-2 text-base font-bold text-navy">
          <FileLock2 className="h-4 w-4 text-magenta" aria-hidden="true" />
          Attachment &amp; Session Controls
        </h2>
        <ul className="mt-4 space-y-2 text-xs leading-relaxed text-charcoal sm:text-sm">
          <li>
            • Allowed project brief formats: <span className="font-semibold text-navy">PDF, DOC, DOCX, TXT</span> (MIME &amp; extension validated).
          </li>
          <li>
            • Uploaded files are stored in a private server directory outside public static routes and assigned random UUID filenames.
          </li>
          <li>
            • Attachment downloads require an active <span className="font-semibold text-navy">HttpOnly JWT session</span> and are logged in the enquiry audit trail.
          </li>
          <li>
            • State-changing admin actions require CSRF token verification and strict CORS origin matching.
          </li>
        </ul>
      </div>

      {/* Modular Roadmap (Pending Future Phases) */}
      <div className="rounded-[3px] border border-line bg-white p-6">
        <h2 className="flex items-center gap-2 text-base font-bold text-navy">
          <Layers className="h-4 w-4 text-magenta" aria-hidden="true" />
          Modular CRM Roadmap (Pending Future Phases)
        </h2>
        <p className="mt-1 text-xs text-muted">
          These modules are planned for separately approved phases and are intentionally inactive right now.
        </p>
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {FUTURE_MODULES.map((mod) => (
            <div
              key={mod}
              className="flex items-center justify-between rounded-[3px] border border-line bg-offwhite px-3.5 py-2.5 text-xs font-medium text-charcoal"
            >
              <span>{mod}</span>
              <span className="rounded-[2px] border border-line bg-white px-2 py-0.5 text-[10px] font-semibold text-muted uppercase">
                Pending
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
