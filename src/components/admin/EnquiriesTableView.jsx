"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  Filter,
  Loader2,
  Paperclip,
  RefreshCw,
  Search,
  X,
} from "lucide-react";
import {
  fetchAdminAssignees,
  fetchAdminEnquiries,
  updateAdminEnquiry,
} from "@/lib/adminApi";
import { useAdminAuth } from "./AdminAuthProvider";
import {
  EnquiryPriorityBadge,
  EnquiryStatusBadge,
  formatEnquiryBudget,
  resolveEnquiryCurrency,
} from "./StatusBadge";

const STATUS_OPTIONS = [
  "New",
  "Contacted",
  "Discussion",
  "Proposal Sent",
  "Won",
  "Lost",
];

function formatDate(iso) {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function EnquiriesTableView() {
  const { csrfToken } = useAdminAuth();

  const [searchInput, setSearchInput] = useState("");
  const [filters, setFilters] = useState({
    page: 1,
    limit: 15,
    search: "",
    status: "",
    currency: "",
    country: "",
    service: "",
    dateFrom: "",
    dateTo: "",
    sortOrder: "desc",
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionNotice, setActionNotice] = useState("");
  const [updatingId, setUpdatingId] = useState("");
  const [enquiries, setEnquiries] = useState([]);
  const [admins, setAdmins] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 15,
    total: 0,
    totalPages: 1,
  });
  const [filterOptions, setFilterOptions] = useState({
    statuses: STATUS_OPTIONS,
    currencies: ["USD", "INR"],
    countries: [],
    services: [],
  });

  const loadData = useCallback(async (activeFilters) => {
    setLoading(true);
    setError("");
    const [enqRes, adminRes] = await Promise.all([
      fetchAdminEnquiries(activeFilters),
      fetchAdminAssignees(),
    ]);

    if (!enqRes.ok) {
      setError(enqRes.message || "Unable to load project enquiries.");
      setLoading(false);
      return;
    }

    setEnquiries(enqRes.enquiries || []);
    setPagination(
      enqRes.pagination || { page: 1, limit: 15, total: 0, totalPages: 1 }
    );
    if (enqRes.filterOptions) {
      setFilterOptions(enqRes.filterOptions);
    }
    if (adminRes.ok && Array.isArray(adminRes.admins)) {
      setAdmins(adminRes.admins);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadData(filters);
    }, 0);
    return () => clearTimeout(timer);
  }, [filters, loadData]);

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    setFilters((prev) => ({
      ...prev,
      page: 1,
      search: searchInput.trim(),
    }));
  };

  const resetAllFilters = () => {
    setSearchInput("");
    setFilters({
      page: 1,
      limit: 15,
      search: "",
      status: "",
      currency: "",
      country: "",
      service: "",
      dateFrom: "",
      dateTo: "",
      sortOrder: "desc",
    });
  };

  const handleInlineUpdate = async (enquiryId, patch) => {
    setUpdatingId(enquiryId);
    setActionNotice("");
    const res = await updateAdminEnquiry(enquiryId, patch, csrfToken);
    setUpdatingId("");

    if (!res.ok || !res.enquiry) {
      setError(res.message || "Unable to update enquiry.");
      return;
    }

    setEnquiries((prev) =>
      prev.map((item) => (item._id === enquiryId ? res.enquiry : item))
    );
    setActionNotice(`Updated ${res.enquiry.referenceId}.`);
  };

  const hasActiveFilters = Boolean(
    filters.search ||
      filters.status ||
      filters.currency ||
      filters.country ||
      filters.service ||
      filters.dateFrom ||
      filters.dateTo
  );

  return (
    <div className="space-y-5">
      {/* Search & Filters Bar */}
      <div className="rounded-[3px] border border-line bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
          <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-navy uppercase">
            <Filter className="h-4 w-4 text-magenta" aria-hidden="true" />
            Search &amp; Filter Enquiries
          </div>
          <div className="flex items-center gap-2">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex items-center gap-1 rounded-[3px] border border-line px-2.5 py-1 text-xs font-semibold text-charcoal hover:bg-offwhite"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                Clear Filters
              </button>
            )}
            <button
              type="button"
              onClick={() => loadData(filters)}
              className="inline-flex items-center gap-1.5 rounded-[3px] border border-line px-3 py-1 text-xs font-semibold text-navy hover:bg-offwhite"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Refresh
            </button>
          </div>
        </div>

        <form onSubmit={handleSearchSubmit} className="mt-4 grid gap-3 md:grid-cols-12">
          <div className="md:col-span-5">
            <label htmlFor="enq-search" className="sr-only">
              Search by name, email, company, or reference ID
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                id="enq-search"
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search name, email, company, or ref ID..."
                className="w-full rounded-[3px] border border-line bg-white py-2 pr-3 pl-9 text-xs text-navy placeholder:text-muted focus:border-magenta focus:outline-none sm:text-sm"
              />
            </div>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="enq-status" className="sr-only">
              Filter by status
            </label>
            <select
              id="enq-status"
              value={filters.status}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  page: 1,
                  status: e.target.value,
                }))
              }
              className="w-full rounded-[3px] border border-line bg-white px-3 py-2 text-xs text-navy focus:border-magenta focus:outline-none sm:text-sm"
            >
              <option value="">All Statuses</option>
              {(filterOptions.statuses || STATUS_OPTIONS).map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="enq-country" className="sr-only">
              Filter by country
            </label>
            <select
              id="enq-country"
              value={filters.country}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  page: 1,
                  country: e.target.value,
                }))
              }
              className="w-full rounded-[3px] border border-line bg-white px-3 py-2 text-xs text-navy focus:border-magenta focus:outline-none sm:text-sm"
            >
              <option value="">All Countries</option>
              {(filterOptions.countries || []).map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3 flex gap-2">
            <label htmlFor="enq-service" className="sr-only">
              Filter by service
            </label>
            <select
              id="enq-service"
              value={filters.service}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  page: 1,
                  service: e.target.value,
                }))
              }
              className="w-full rounded-[3px] border border-line bg-white px-3 py-2 text-xs text-navy focus:border-magenta focus:outline-none sm:text-sm"
            >
              <option value="">All Services</option>
              {(filterOptions.services || []).map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="shrink-0 rounded-[3px] bg-navy px-4 py-2 text-xs font-semibold text-white hover:bg-magenta"
            >
              Search
            </button>
          </div>

          {/* Date Range + Currency + Sort */}
          <div className="md:col-span-3 flex items-center gap-2">
            <label htmlFor="enq-currency" className="shrink-0 text-[11px] font-semibold text-muted">
              Currency:
            </label>
            <select
              id="enq-currency"
              value={filters.currency}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  page: 1,
                  currency: e.target.value,
                }))
              }
              className="w-full rounded-[3px] border border-line bg-white px-2.5 py-1.5 text-xs text-navy focus:border-magenta focus:outline-none"
            >
              <option value="">All Currencies</option>
              {(filterOptions.currencies || ["USD", "INR"]).map((curr) => (
                <option key={curr} value={curr}>
                  {curr}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3 flex items-center gap-2">
            <label htmlFor="enq-from" className="shrink-0 text-[11px] font-semibold text-muted">
              From:
            </label>
            <input
              id="enq-from"
              type="date"
              value={filters.dateFrom}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  page: 1,
                  dateFrom: e.target.value,
                }))
              }
              className="w-full rounded-[3px] border border-line bg-white px-2.5 py-1.5 text-xs text-navy focus:border-magenta focus:outline-none"
            />
          </div>

          <div className="md:col-span-3 flex items-center gap-2">
            <label htmlFor="enq-to" className="shrink-0 text-[11px] font-semibold text-muted">
              To:
            </label>
            <input
              id="enq-to"
              type="date"
              value={filters.dateTo}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  page: 1,
                  dateTo: e.target.value,
                }))
              }
              className="w-full rounded-[3px] border border-line bg-white px-2.5 py-1.5 text-xs text-navy focus:border-magenta focus:outline-none"
            />
          </div>

          <div className="md:col-span-3 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() =>
                setFilters((prev) => ({
                  ...prev,
                  page: 1,
                  sortOrder: prev.sortOrder === "desc" ? "asc" : "desc",
                }))
              }
              className="inline-flex items-center gap-1.5 rounded-[3px] border border-line bg-offwhite px-3 py-1.5 text-xs font-semibold text-navy hover:border-navy/30"
            >
              <ArrowUpDown className="h-3.5 w-3.5 text-magenta" aria-hidden="true" />
              Received:{" "}
              {filters.sortOrder === "desc" ? "Newest First" : "Oldest First"}
            </button>
          </div>
        </form>
      </div>

      {actionNotice && (
        <div
          role="status"
          className="rounded-[3px] border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-900"
        >
          {actionNotice}
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-[3px] border border-red-200 bg-red-50 p-4 text-xs text-red-900"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {/* Enquiries Table */}
      <div className="overflow-hidden rounded-[3px] border border-line bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-5 py-3.5">
          <p className="text-xs font-semibold text-navy">
            Showing {enquiries.length} of {pagination.total} enquiries
          </p>
          <p className="text-xs text-muted">
            Page {pagination.page} of {pagination.totalPages}
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center gap-2 p-12 text-sm text-muted">
            <Loader2 className="h-4 w-4 animate-spin text-magenta" aria-hidden="true" />
            Loading enquiries...
          </div>
        ) : enquiries.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-sm font-bold text-navy">
              {hasActiveFilters
                ? "No Matching Enquiries Found"
                : "No Project Enquiries Recorded Yet"}
            </p>
            <p className="mx-auto mt-1.5 max-w-md text-xs text-muted">
              {hasActiveFilters
                ? "Try clearing or adjusting your search query and filters."
                : "Enquiries submitted through the public Contact form are stored in MongoDB and listed here."}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[980px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-line bg-offwhite text-[11px] font-bold tracking-wider text-muted uppercase">
                  <th className="px-4 py-3">Reference ID</th>
                  <th className="px-4 py-3">Client Name</th>
                  <th className="px-4 py-3">Company</th>
                  <th className="px-4 py-3">Country</th>
                  <th className="px-4 py-3">Service</th>
                  <th className="px-4 py-3">Budget</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Received Date</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {enquiries.map((item) => (
                  <tr
                    key={item._id}
                    className="transition-colors hover:bg-offwhite/65"
                  >
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-navy">
                      <div className="flex items-center gap-1.5">
                        <Link
                          href={`/master-admin/enquiries/${item._id}`}
                          className="hover:text-magenta hover:underline"
                        >
                          {item.referenceId}
                        </Link>
                        {Array.isArray(item.attachments) &&
                          item.attachments.length > 0 && (
                            <Paperclip
                              className="h-3.5 w-3.5 text-muted"
                              title="Includes project brief attachment"
                              aria-label="Has attachment"
                            />
                          )}
                      </div>
                      <div className="mt-1 flex items-center gap-1.5">
                        <EnquiryPriorityBadge priority={item.priority} />
                      </div>
                    </td>

                    <td className="px-4 py-3">
                      <p className="font-semibold text-navy">{item.fullName}</p>
                      <p className="text-xs text-muted">{item.businessEmail}</p>
                    </td>

                    <td className="px-4 py-3 text-xs font-medium text-charcoal">
                      {item.companyName || "—"}
                    </td>

                    <td className="px-4 py-3 text-xs text-charcoal">
                      {item.country}
                    </td>

                    <td className="px-4 py-3 text-xs text-charcoal">
                      <p className="font-medium text-navy">
                        {item.serviceRequired}
                      </p>
                      {admins.length > 0 && (
                        <select
                          aria-label={`Assign ${item.referenceId}`}
                          disabled={updatingId === item._id}
                          value={item.assignedTo?._id || item.assignedTo?.id || ""}
                          onChange={(e) =>
                            handleInlineUpdate(item._id, {
                              assignedTo: e.target.value || null,
                            })
                          }
                          className="mt-1 rounded-[2px] border border-line bg-offwhite px-1.5 py-0.5 text-[11px] text-charcoal focus:border-magenta focus:outline-none"
                        >
                          <option value="">Unassigned</option>
                          {admins.map((adminItem) => (
                            <option key={adminItem.id} value={adminItem.id}>
                              {adminItem.fullName}
                            </option>
                          ))}
                        </select>
                      )}
                    </td>

                    <td className="px-4 py-3 whitespace-nowrap text-xs font-medium text-navy">
                      <span>{formatEnquiryBudget(item)}</span>
                      {resolveEnquiryCurrency(item) && (
                        <span className="ml-1.5 inline-block rounded-[2px] border border-line bg-offwhite px-1.5 py-0.5 text-[10px] font-bold text-charcoal">
                          {resolveEnquiryCurrency(item)}
                        </span>
                      )}
                    </td>

                    <td className="px-4 py-3">
                      <div className="space-y-1">
                        <EnquiryStatusBadge status={item.status} />
                        <select
                          aria-label={`Update status for ${item.referenceId}`}
                          disabled={updatingId === item._id}
                          value={item.status}
                          onChange={(e) =>
                            handleInlineUpdate(item._id, {
                              status: e.target.value,
                            })
                          }
                          className="block rounded-[2px] border border-line bg-white px-2 py-1 text-[11px] font-medium text-navy focus:border-magenta focus:outline-none"
                        >
                          {STATUS_OPTIONS.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>
                    </td>

                    <td className="px-4 py-3 whitespace-nowrap text-xs text-muted">
                      {formatDate(item.createdAt)}
                    </td>

                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <Link
                        href={`/master-admin/enquiries/${item._id}`}
                        className="inline-flex items-center gap-1.5 rounded-[3px] border border-line bg-white px-3 py-1.5 text-xs font-semibold text-navy transition-colors hover:border-magenta hover:text-magenta"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination Footer */}
        {pagination.totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-line bg-offwhite/60 px-5 py-3">
            <p className="text-xs text-muted">
              Page {pagination.page} of {pagination.totalPages} ({pagination.total} total)
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={pagination.page <= 1}
                onClick={() =>
                  setFilters((prev) => ({ ...prev, page: prev.page - 1 }))
                }
                className="inline-flex items-center gap-1 rounded-[3px] border border-line bg-white px-3 py-1.5 text-xs font-semibold text-navy hover:bg-offwhite disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Previous
              </button>
              <button
                type="button"
                disabled={pagination.page >= pagination.totalPages}
                onClick={() =>
                  setFilters((prev) => ({ ...prev, page: prev.page + 1 }))
                }
                className="inline-flex items-center gap-1 rounded-[3px] border border-line bg-white px-3 py-1.5 text-xs font-semibold text-navy hover:bg-offwhite disabled:cursor-not-allowed disabled:opacity-50"
              >
                Next
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
