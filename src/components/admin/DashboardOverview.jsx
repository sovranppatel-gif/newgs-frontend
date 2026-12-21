"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  BarChart3,
  CalendarClock,
  Globe2,
  Inbox,
  Layers,
  Loader2,
  RefreshCw,
} from "lucide-react";
import {
  fetchDashboardStats,
  fetchRecentEnquiries,
} from "@/lib/adminApi";
import {
  EnquiryPriorityBadge,
  EnquiryStatusBadge,
  formatEnquiryBudget,
} from "./StatusBadge";

function formatDate(iso) {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatMonthLabel(ym) {
  if (!ym || !ym.includes("-")) return ym || "";
  const [y, m] = ym.split("-");
  const date = new Date(Date.UTC(Number(y), Number(m) - 1, 1));
  return date.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function DashboardOverview() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [stats, setStats] = useState(null);
  const [recentEnquiries, setRecentEnquiries] = useState([]);

  const loadDashboard = async () => {
    setLoading(true);
    setError("");
    const [statsRes, recentRes] = await Promise.all([
      fetchDashboardStats(),
      fetchRecentEnquiries(8),
    ]);

    if (!statsRes.ok || !recentRes.ok) {
      setError(
        statsRes.message ||
          recentRes.message ||
          "Unable to load live CRM dashboard data from MongoDB."
      );
      setLoading(false);
      return;
    }

    setStats(statsRes);
    setRecentEnquiries(recentRes.enquiries || []);
    setLoading(false);
  };

  useEffect(() => {
    let active = true;
    Promise.all([fetchDashboardStats(), fetchRecentEnquiries(8)]).then(
      ([statsRes, recentRes]) => {
        if (!active) return;
        if (!statsRes.ok || !recentRes.ok) {
          setError(
            statsRes.message ||
              recentRes.message ||
              "Unable to load live CRM dashboard data from MongoDB."
          );
          setLoading(false);
          return;
        }
        setStats(statsRes);
        setRecentEnquiries(recentRes.enquiries || []);
        setLoading(false);
      }
    );
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="flex items-center gap-3 rounded-[3px] border border-line bg-white p-8 text-sm text-muted">
        <Loader2 className="h-4 w-4 animate-spin text-magenta" aria-hidden="true" />
        Loading real-time enquiry statistics from MongoDB...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-[3px] border border-red-200 bg-red-50 p-5 text-sm text-red-900 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
            <div>
              <p className="font-semibold">Unable to Load Dashboard Data</p>
              <p className="mt-1 text-xs leading-relaxed">{error}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={loadDashboard}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-[3px] border border-red-300 bg-white px-3 py-1.5 text-xs font-semibold text-red-900 hover:bg-red-100"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            Retry
          </button>
        </div>
      </div>
    );
  }

  const summary = stats?.summary || {};
  const kpis = [
    { label: "Total Enquiries", value: summary.totalEnquiries ?? 0, accent: "navy" },
    { label: "New Enquiries", value: summary.newEnquiries ?? 0, accent: "magenta" },
    { label: "Contacted", value: summary.contacted ?? 0 },
    { label: "In Discussion", value: summary.inDiscussion ?? 0 },
    { label: "Proposal Sent", value: summary.proposalSent ?? 0 },
    { label: "Won", value: summary.won ?? 0, accent: "emerald" },
    { label: "Lost", value: summary.lost ?? 0 },
  ];

  const byService = stats?.enquiriesByService || [];
  const byCountry = stats?.enquiriesByCountry || [];
  const monthlyTrend = stats?.monthlyTrend || [];
  const latestFollowUps = stats?.latestFollowUps || [];
  const maxServiceCount = Math.max(1, ...byService.map((s) => s.count));
  const maxCountryCount = Math.max(1, ...byCountry.map((c) => c.count));
  const maxMonthCount = Math.max(1, ...monthlyTrend.map((m) => m.count));

  return (
    <div className="space-y-6">
      {/* Top Action Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-medium text-muted">
          Live database metrics aggregated directly from MongoDB{" "}
          <span className="font-semibold text-navy">ProjectEnquiry</span> records.
        </p>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={loadDashboard}
            className="inline-flex items-center gap-1.5 rounded-[3px] border border-line bg-white px-3 py-1.5 text-xs font-semibold text-charcoal hover:border-navy/30 hover:text-navy"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            Refresh
          </button>
          <Link
            href="/master-admin/enquiries"
            className="inline-flex items-center gap-1.5 rounded-[3px] bg-navy px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-magenta"
          >
            All Enquiries
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* 7 KPI Cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-7">
        {kpis.map((item) => (
          <div
            key={item.label}
            className={`rounded-[3px] border p-4 ${
              item.accent === "navy"
                ? "border-navy bg-navy text-white"
                : "border-line bg-white"
            }`}
          >
            <p
              className={`text-[11px] font-bold tracking-wider uppercase ${
                item.accent === "navy" ? "text-white/70" : "text-muted"
              }`}
            >
              {item.label}
            </p>
            <p
              className={`mt-2 font-heading text-2xl font-extrabold ${
                item.accent === "navy"
                  ? "text-white"
                  : item.accent === "magenta"
                    ? "text-magenta"
                    : item.accent === "emerald"
                      ? "text-emerald-700"
                      : "text-navy"
              }`}
            >
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* Analytics Row: Monthly Trend + By Service + By Country */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Monthly Enquiry Trend */}
        <div className="rounded-[3px] border border-line bg-white p-5">
          <div className="flex items-center justify-between gap-2 border-b border-line pb-3">
            <h2 className="flex items-center gap-2 text-sm font-bold text-navy">
              <BarChart3 className="h-4 w-4 text-magenta" aria-hidden="true" />
              Monthly Enquiry Trend
            </h2>
            <span className="text-[11px] font-medium text-muted">Last 6 months</span>
          </div>

          {monthlyTrend.length === 0 ? (
            <p className="py-10 text-center text-xs text-muted">
              No enquiry records in MongoDB yet.
            </p>
          ) : (
            <div className="mt-5 space-y-3">
              {monthlyTrend.map((item) => {
                const widthPct = Math.max(
                  6,
                  Math.round((item.count / maxMonthCount) * 100)
                );
                return (
                  <div key={item.month}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-charcoal">
                        {formatMonthLabel(item.month)}
                      </span>
                      <span className="font-bold text-navy">{item.count}</span>
                    </div>
                    <div className="mt-1 h-2 w-full overflow-hidden rounded-[2px] bg-offwhite">
                      <div
                        className="h-full bg-magenta"
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Enquiries by Service */}
        <div className="rounded-[3px] border border-line bg-white p-5">
          <div className="flex items-center justify-between gap-2 border-b border-line pb-3">
            <h2 className="flex items-center gap-2 text-sm font-bold text-navy">
              <Layers className="h-4 w-4 text-magenta" aria-hidden="true" />
              Enquiries by Service
            </h2>
          </div>

          {byService.length === 0 ? (
            <p className="py-10 text-center text-xs text-muted">
              No service distribution data recorded yet.
            </p>
          ) : (
            <div className="mt-5 space-y-3">
              {byService.map((item) => {
                const widthPct = Math.max(
                  6,
                  Math.round((item.count / maxServiceCount) * 100)
                );
                return (
                  <div key={item.service}>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="truncate font-medium text-charcoal">
                        {item.service}
                      </span>
                      <span className="shrink-0 font-bold text-navy">
                        {item.count}
                      </span>
                    </div>
                    <div className="mt-1 h-2 w-full overflow-hidden rounded-[2px] bg-offwhite">
                      <div
                        className="h-full bg-navy"
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Enquiries by Country */}
        <div className="rounded-[3px] border border-line bg-white p-5">
          <div className="flex items-center justify-between gap-2 border-b border-line pb-3">
            <h2 className="flex items-center gap-2 text-sm font-bold text-navy">
              <Globe2 className="h-4 w-4 text-magenta" aria-hidden="true" />
              Enquiries by Country
            </h2>
          </div>

          {byCountry.length === 0 ? (
            <p className="py-10 text-center text-xs text-muted">
              No country breakdown recorded yet.
            </p>
          ) : (
            <div className="mt-5 space-y-3">
              {byCountry.map((item) => {
                const widthPct = Math.max(
                  6,
                  Math.round((item.count / maxCountryCount) * 100)
                );
                return (
                  <div key={item.country}>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="truncate font-medium text-charcoal">
                        {item.country}
                      </span>
                      <span className="shrink-0 font-bold text-navy">
                        {item.count}
                      </span>
                    </div>
                    <div className="mt-1 h-2 w-full overflow-hidden rounded-[2px] bg-offwhite">
                      <div
                        className="h-full bg-magenta-accent"
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Row: Recent Enquiries + Latest Follow-ups */}
      <div className="grid gap-6 xl:grid-cols-12">
        {/* Recent Enquiries */}
        <div className="overflow-hidden rounded-[3px] border border-line bg-white xl:col-span-8">
          <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
            <h2 className="flex items-center gap-2 text-sm font-bold text-navy">
              <Inbox className="h-4 w-4 text-magenta" aria-hidden="true" />
              Recent Project Enquiries
            </h2>
            <Link
              href="/master-admin/enquiries"
              className="text-xs font-semibold text-magenta hover:text-magenta-accent"
            >
              Manage All
            </Link>
          </div>

          {recentEnquiries.length === 0 ? (
            <div className="p-10 text-center">
              <p className="text-sm font-semibold text-navy">
                No Enquiries Received Yet
              </p>
              <p className="mx-auto mt-1.5 max-w-md text-xs text-muted">
                Submissions from the public corporate contact form will appear here automatically once saved in MongoDB.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-line bg-offwhite text-[11px] font-bold tracking-wider text-muted uppercase">
                    <th className="px-4 py-3">Ref ID</th>
                    <th className="px-4 py-3">Client / Company</th>
                    <th className="px-4 py-3">Service</th>
                    <th className="px-4 py-3">Budget</th>
                    <th className="px-4 py-3">Priority</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Received</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {recentEnquiries.map((item) => (
                    <tr
                      key={item._id}
                      className="transition-colors hover:bg-offwhite/70"
                    >
                      <td className="px-4 py-3 font-mono text-xs font-semibold text-navy">
                        <Link
                          href={`/master-admin/enquiries/${item._id}`}
                          className="hover:text-magenta hover:underline"
                        >
                          {item.referenceId}
                        </Link>
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-semibold text-navy">{item.fullName}</p>
                        <p className="text-xs text-muted">
                          {item.companyName ? `${item.companyName} • ` : ""}
                          {item.country}
                        </p>
                      </td>
                      <td className="px-4 py-3 text-xs text-charcoal">
                        {item.serviceRequired}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-xs font-medium text-navy">
                        {formatEnquiryBudget(item)}
                      </td>
                      <td className="px-4 py-3">
                        <EnquiryPriorityBadge priority={item.priority} />
                      </td>
                      <td className="px-4 py-3">
                        <EnquiryStatusBadge status={item.status} />
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-xs text-muted">
                        {formatDate(item.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Latest Follow-ups */}
        <div className="rounded-[3px] border border-line bg-white xl:col-span-4">
          <div className="border-b border-line px-5 py-4">
            <h2 className="flex items-center gap-2 text-sm font-bold text-navy">
              <CalendarClock className="h-4 w-4 text-magenta" aria-hidden="true" />
              Latest Follow-ups
            </h2>
          </div>

          {latestFollowUps.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-sm font-semibold text-navy">No Follow-ups Logged</p>
              <p className="mt-1.5 text-xs text-muted">
                Follow-up schedules and call outcomes added inside enquiry records will appear here.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-line">
              {latestFollowUps.map((item) => (
                <li key={item.followUpId} className="p-4">
                  <div className="flex items-center justify-between gap-2">
                    <Link
                      href={`/master-admin/enquiries/${item.enquiryId}`}
                      className="text-xs font-bold text-navy hover:text-magenta hover:underline"
                    >
                      {item.referenceId}
                      {item.companyName ? ` — ${item.companyName}` : ""}
                    </Link>
                    <span className="rounded-[2px] border border-line bg-offwhite px-2 py-0.5 text-[10px] font-semibold text-charcoal">
                      {item.communicationType}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-charcoal line-clamp-2">
                    {item.summary}
                  </p>
                  <p className="mt-1.5 text-[11px] text-muted">
                    Scheduled: {formatDate(item.scheduledAt)} • By {item.createdByName}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
