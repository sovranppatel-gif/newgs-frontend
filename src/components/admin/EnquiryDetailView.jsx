"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  CalendarClock,
  CheckCircle2,
  Download,
  FileText,
  History,
  Loader2,
  Mail,
  MessageSquarePlus,
  Phone,
  Save,
} from "lucide-react";
import {
  addEnquiryFollowUp,
  addEnquiryNote,
  downloadEnquiryAttachment,
  fetchAdminAssignees,
  fetchAdminEnquiryById,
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

const PRIORITY_OPTIONS = ["Low", "Medium", "High", "Urgent"];

const FOLLOWUP_TYPES = ["Email", "Video Call", "Phone Call", "WhatsApp", "Other"];

function formatDateTime(iso) {
  if (!iso) return "—";
  return new Date(iso).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatBytes(bytes) {
  if (!bytes && bytes !== 0) return "—";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function EnquiryDetailView() {
  const params = useParams();
  const id = typeof params?.id === "string" ? params.id : "";
  const { csrfToken } = useAdminAuth();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [enquiry, setEnquiry] = useState(null);
  const [admins, setAdmins] = useState([]);

  const [statusValue, setStatusValue] = useState("New");
  const [priorityValue, setPriorityValue] = useState("Medium");
  const [assignedToValue, setAssignedToValue] = useState("");
  const [savingMeta, setSavingMeta] = useState(false);

  const [noteText, setNoteText] = useState("");
  const [savingNote, setSavingNote] = useState(false);

  const [followUpForm, setFollowUpForm] = useState({
    scheduledAt: "",
    communicationType: "Video Call",
    summary: "",
    outcome: "",
    nextAction: "",
    completed: false,
  });
  const [savingFollowUp, setSavingFollowUp] = useState(false);

  const [downloadingId, setDownloadingId] = useState("");
  const [feedback, setFeedback] = useState({ type: "", text: "" });

  const hydrateEnquiry = useCallback((doc) => {
    setEnquiry(doc);
    setStatusValue(doc.status || "New");
    setPriorityValue(doc.priority || "Medium");
    setAssignedToValue(doc.assignedTo?._id || doc.assignedTo?.id || "");
  }, []);

  useEffect(() => {
    if (!id) return;
    let active = true;
    Promise.all([fetchAdminEnquiryById(id), fetchAdminAssignees()]).then(
      ([enqRes, adminRes]) => {
        if (!active) return;
        if (!enqRes.ok || !enqRes.enquiry) {
          setError(enqRes.message || "Enquiry record not found.");
          setLoading(false);
          return;
        }
        hydrateEnquiry(enqRes.enquiry);
        if (adminRes.ok && Array.isArray(adminRes.admins)) {
          setAdmins(adminRes.admins);
        }
        setLoading(false);
      }
    );
    return () => {
      active = false;
    };
  }, [id, hydrateEnquiry]);

  const handleSaveCrmFields = async (event) => {
    event.preventDefault();
    setSavingMeta(true);
    setFeedback({ type: "", text: "" });

    const res = await updateAdminEnquiry(
      id,
      {
        status: statusValue,
        priority: priorityValue,
        assignedTo: assignedToValue || null,
      },
      csrfToken
    );

    setSavingMeta(false);
    if (!res.ok || !res.enquiry) {
      setFeedback({
        type: "error",
        text: res.message || "Unable to save CRM updates.",
      });
      return;
    }

    hydrateEnquiry(res.enquiry);
    setFeedback({ type: "success", text: "Enquiry status and CRM fields saved." });
  };

  const handleAddNote = async (event) => {
    event.preventDefault();
    if (!noteText.trim()) return;

    setSavingNote(true);
    setFeedback({ type: "", text: "" });

    const res = await addEnquiryNote(id, { note: noteText.trim() }, csrfToken);
    setSavingNote(false);

    if (!res.ok || !res.enquiry) {
      setFeedback({
        type: "error",
        text: res.message || "Unable to save internal note.",
      });
      return;
    }

    hydrateEnquiry(res.enquiry);
    setNoteText("");
    setFeedback({ type: "success", text: "Internal note added to enquiry." });
  };

  const handleAddFollowUp = async (event) => {
    event.preventDefault();
    if (!followUpForm.scheduledAt || !followUpForm.summary.trim()) {
      setFeedback({
        type: "error",
        text: "Please enter both follow-up date/time and summary.",
      });
      return;
    }

    setSavingFollowUp(true);
    setFeedback({ type: "", text: "" });

    const res = await addEnquiryFollowUp(id, followUpForm, csrfToken);
    setSavingFollowUp(false);

    if (!res.ok || !res.enquiry) {
      setFeedback({
        type: "error",
        text: res.message || "Unable to record follow-up entry.",
      });
      return;
    }

    hydrateEnquiry(res.enquiry);
    setFollowUpForm({
      scheduledAt: "",
      communicationType: "Video Call",
      summary: "",
      outcome: "",
      nextAction: "",
      completed: false,
    });
    setFeedback({ type: "success", text: "Follow-up logged in MongoDB." });
  };

  const handleDownload = async (attachment) => {
    setDownloadingId(attachment.id);
    setFeedback({ type: "", text: "" });
    const res = await downloadEnquiryAttachment(
      id,
      attachment.id,
      attachment.originalFilename
    );
    setDownloadingId("");
    if (!res.ok) {
      setFeedback({
        type: "error",
        text: res.message || "Attachment download failed.",
      });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center gap-3 rounded-[3px] border border-line bg-white p-8 text-sm text-muted">
        <Loader2 className="h-4 w-4 animate-spin text-magenta" aria-hidden="true" />
        Loading enquiry record...
      </div>
    );
  }

  if (error || !enquiry) {
    return (
      <div className="space-y-4">
        <Link
          href="/master-admin/enquiries"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:text-magenta"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Enquiries
        </Link>
        <div className="rounded-[3px] border border-red-200 bg-red-50 p-6 text-sm text-red-900">
          <div className="flex items-center gap-2 font-semibold">
            <AlertCircle className="h-4 w-4 text-red-600" aria-hidden="true" />
            {error || "Enquiry not found."}
          </div>
        </div>
      </div>
    );
  }

  const notes = [...(enquiry.internalNotes || [])].reverse();
  const followUps = [...(enquiry.followUps || [])].reverse();
  const auditLogs = [...(enquiry.auditLogs || [])].reverse();

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/master-admin/enquiries"
            className="inline-flex items-center gap-1.5 rounded-[3px] border border-line bg-white px-3 py-1.5 text-xs font-semibold text-navy hover:border-navy/30"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All Enquiries
          </Link>
          <span className="font-mono text-sm font-bold text-navy">
            {enquiry.referenceId}
          </span>
          <EnquiryStatusBadge status={enquiry.status} />
          <EnquiryPriorityBadge priority={enquiry.priority} />
        </div>
        <p className="text-xs text-muted">
          Received: {formatDateTime(enquiry.createdAt)}
        </p>
      </div>

      {feedback.text && (
        <div
          role="status"
          className={`flex items-center gap-2 rounded-[3px] border px-4 py-3 text-xs font-medium ${
            feedback.type === "error"
              ? "border-red-200 bg-red-50 text-red-900"
              : "border-emerald-200 bg-emerald-50 text-emerald-900"
          }`}
        >
          {feedback.type === "error" ? (
            <AlertCircle className="h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Main Column */}
        <div className="space-y-6 lg:col-span-8">
          {/* Client & Project Overview */}
          <div className="rounded-[3px] border border-line bg-white p-6">
            <h2 className="text-base font-bold text-navy">
              Client &amp; Project Requirements
            </h2>

            <dl className="mt-5 grid gap-4 border-t border-line pt-5 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-[11px] font-bold tracking-wider text-muted uppercase">
                  Client Name
                </dt>
                <dd className="mt-1 font-semibold text-navy">
                  {enquiry.fullName}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold tracking-wider text-muted uppercase">
                  Company / Project
                </dt>
                <dd className="mt-1 font-semibold text-navy">
                  {enquiry.companyName || "—"}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold tracking-wider text-muted uppercase">
                  Business Email
                </dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${enquiry.businessEmail}`}
                    className="inline-flex items-center gap-1.5 font-medium text-magenta hover:underline"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    {enquiry.businessEmail}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold tracking-wider text-muted uppercase">
                  Phone &amp; Country
                </dt>
                <dd className="mt-1 flex flex-wrap items-center gap-2 text-charcoal">
                  <a
                    href={`tel:${enquiry.phone}`}
                    className="inline-flex items-center gap-1 font-medium text-navy hover:text-magenta"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    {enquiry.phone}
                  </a>
                  <span className="text-muted">({enquiry.country})</span>
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold tracking-wider text-muted uppercase">
                  Service Required
                </dt>
                <dd className="mt-1 font-semibold text-navy">
                  {enquiry.serviceRequired}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold tracking-wider text-muted uppercase">
                  Project Type
                </dt>
                <dd className="mt-1 text-charcoal">{enquiry.projectType}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold tracking-wider text-muted uppercase">
                  Estimated Project Budget
                </dt>
                <dd className="mt-1 flex flex-wrap items-center gap-2 font-semibold text-navy">
                  <span>{formatEnquiryBudget(enquiry)}</span>
                  {resolveEnquiryCurrency(enquiry) && (
                    <span className="rounded-[2px] border border-line bg-offwhite px-2 py-0.5 text-[11px] font-bold text-charcoal">
                      {resolveEnquiryCurrency(enquiry)}
                    </span>
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold tracking-wider text-muted uppercase">
                  Expected Start &amp; Communication
                </dt>
                <dd className="mt-1 text-charcoal">
                  {enquiry.expectedStartDate || "Flexible"} •{" "}
                  {enquiry.preferredCommunication}
                </dd>
              </div>
            </dl>

            <div className="mt-6 border-t border-line pt-5">
              <p className="text-[11px] font-bold tracking-wider text-muted uppercase">
                Project Brief / Requirements
              </p>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-charcoal">
                {enquiry.projectDescription}
              </p>
            </div>
          </div>

          {/* Confidential Attachments */}
          <div className="rounded-[3px] border border-line bg-white p-6">
            <h2 className="flex items-center gap-2 text-base font-bold text-navy">
              <FileText className="h-4 w-4 text-magenta" aria-hidden="true" />
              Project Brief Attachments
            </h2>

            {!enquiry.attachments || enquiry.attachments.length === 0 ? (
              <p className="mt-3 text-xs text-muted">
                No brief document was attached to this enquiry.
              </p>
            ) : (
              <ul className="mt-4 space-y-2.5">
                {enquiry.attachments.map((att) => (
                  <li
                    key={att.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-[3px] border border-line bg-offwhite px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-navy">
                        {att.originalFilename}
                      </p>
                      <p className="text-xs text-muted">
                        {att.mimeType} • {formatBytes(att.fileSize)} • Uploaded{" "}
                        {formatDateTime(att.uploadedAt)}
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={downloadingId === att.id}
                      onClick={() => handleDownload(att)}
                      className="inline-flex items-center gap-1.5 rounded-[3px] bg-navy px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-magenta disabled:opacity-60"
                    >
                      {downloadingId === att.id ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                      ) : (
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      Download File
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Follow-ups */}
          <div className="rounded-[3px] border border-line bg-white p-6">
            <h2 className="flex items-center gap-2 text-base font-bold text-navy">
              <CalendarClock className="h-4 w-4 text-magenta" aria-hidden="true" />
              Follow-up History &amp; Scheduling
            </h2>

            <form
              onSubmit={handleAddFollowUp}
              className="mt-4 space-y-4 rounded-[3px] border border-line bg-offwhite/70 p-4"
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fu-date"
                    className="block text-[11px] font-bold tracking-wider text-navy uppercase"
                  >
                    Follow-up Date &amp; Time *
                  </label>
                  <input
                    id="fu-date"
                    type="datetime-local"
                    required
                    value={followUpForm.scheduledAt}
                    onChange={(e) =>
                      setFollowUpForm((prev) => ({
                        ...prev,
                        scheduledAt: e.target.value,
                      }))
                    }
                    className="mt-1 w-full rounded-[3px] border border-line bg-white px-3 py-2 text-xs text-navy focus:border-magenta focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="fu-channel"
                    className="block text-[11px] font-bold tracking-wider text-navy uppercase"
                  >
                    Channel
                  </label>
                  <select
                    id="fu-channel"
                    value={followUpForm.communicationType}
                    onChange={(e) =>
                      setFollowUpForm((prev) => ({
                        ...prev,
                        communicationType: e.target.value,
                      }))
                    }
                    className="mt-1 w-full rounded-[3px] border border-line bg-white px-3 py-2 text-xs text-navy focus:border-magenta focus:outline-none"
                  >
                    {FOLLOWUP_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="fu-summary"
                  className="block text-[11px] font-bold tracking-wider text-navy uppercase"
                >
                  Discussion / Call Summary *
                </label>
                <textarea
                  id="fu-summary"
                  rows={2}
                  required
                  value={followUpForm.summary}
                  onChange={(e) =>
                    setFollowUpForm((prev) => ({
                      ...prev,
                      summary: e.target.value,
                    }))
                  }
                  placeholder="Summarize call agenda, scope points, or client questions..."
                  className="mt-1 w-full rounded-[3px] border border-line bg-white px-3 py-2 text-xs text-navy focus:border-magenta focus:outline-none"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fu-outcome"
                    className="block text-[11px] font-bold tracking-wider text-navy uppercase"
                  >
                    Outcome
                  </label>
                  <input
                    id="fu-outcome"
                    type="text"
                    value={followUpForm.outcome}
                    onChange={(e) =>
                      setFollowUpForm((prev) => ({
                        ...prev,
                        outcome: e.target.value,
                      }))
                    }
                    placeholder="e.g., Requested technical proposal"
                    className="mt-1 w-full rounded-[3px] border border-line bg-white px-3 py-2 text-xs text-navy focus:border-magenta focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="fu-next"
                    className="block text-[11px] font-bold tracking-wider text-navy uppercase"
                  >
                    Next Action
                  </label>
                  <input
                    id="fu-next"
                    type="text"
                    value={followUpForm.nextAction}
                    onChange={(e) =>
                      setFollowUpForm((prev) => ({
                        ...prev,
                        nextAction: e.target.value,
                      }))
                    }
                    placeholder="e.g., Send architecture estimate by Friday"
                    className="mt-1 w-full rounded-[3px] border border-line bg-white px-3 py-2 text-xs text-navy focus:border-magenta focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="inline-flex items-center gap-2 text-xs text-charcoal">
                  <input
                    type="checkbox"
                    checked={followUpForm.completed}
                    onChange={(e) =>
                      setFollowUpForm((prev) => ({
                        ...prev,
                        completed: e.target.checked,
                      }))
                    }
                    className="h-4 w-4 rounded border-line text-magenta"
                  />
                  Mark follow-up as completed
                </label>
                <button
                  type="submit"
                  disabled={savingFollowUp}
                  className="inline-flex items-center gap-1.5 rounded-[3px] bg-magenta px-4 py-2 text-xs font-semibold text-white hover:bg-magenta-accent disabled:opacity-60"
                >
                  {savingFollowUp ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  ) : (
                    <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  Record Follow-up
                </button>
              </div>
            </form>

            {followUps.length === 0 ? (
              <p className="mt-4 text-xs text-muted">
                No follow-ups recorded for this enquiry yet.
              </p>
            ) : (
              <ul className="mt-4 space-y-3">
                {followUps.map((fu) => (
                  <li
                    key={fu._id}
                    className="rounded-[3px] border border-line bg-white p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-navy">
                        {fu.communicationType} • {formatDateTime(fu.scheduledAt)}
                      </span>
                      <span
                        className={`rounded-[2px] px-2 py-0.5 text-[10px] font-bold uppercase ${
                          fu.completed
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-800"
                        }`}
                      >
                        {fu.completed ? "Completed" : "Scheduled"}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-charcoal">{fu.summary}</p>
                    {(fu.outcome || fu.nextAction) && (
                      <div className="mt-2 space-y-1 border-t border-line pt-2 text-xs text-muted">
                        {fu.outcome && (
                          <p>
                            <span className="font-semibold text-navy">Outcome:</span>{" "}
                            {fu.outcome}
                          </p>
                        )}
                        {fu.nextAction && (
                          <p>
                            <span className="font-semibold text-navy">
                              Next Action:
                            </span>{" "}
                            {fu.nextAction}
                          </p>
                        )}
                      </div>
                    )}
                    <p className="mt-2 text-[11px] text-muted">
                      Logged by {fu.createdByName} on {formatDateTime(fu.createdAt)}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Right Sidebar: CRM Actions + Internal Notes + Audit Trail */}
        <div className="space-y-6 lg:col-span-4">
          {/* Status / Priority / Assignment */}
          <form
            onSubmit={handleSaveCrmFields}
            className="rounded-[3px] border border-line bg-white p-5"
          >
            <h2 className="text-sm font-bold text-navy">CRM Pipeline Controls</h2>

            <div className="mt-4 space-y-3.5">
              <div>
                <label
                  htmlFor="crm-status"
                  className="block text-[11px] font-bold tracking-wider text-muted uppercase"
                >
                  Pipeline Status
                </label>
                <select
                  id="crm-status"
                  value={statusValue}
                  onChange={(e) => setStatusValue(e.target.value)}
                  className="mt-1 w-full rounded-[3px] border border-line bg-white px-3 py-2 text-sm text-navy focus:border-magenta focus:outline-none"
                >
                  {STATUS_OPTIONS.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="crm-priority"
                  className="block text-[11px] font-bold tracking-wider text-muted uppercase"
                >
                  Priority
                </label>
                <select
                  id="crm-priority"
                  value={priorityValue}
                  onChange={(e) => setPriorityValue(e.target.value)}
                  className="mt-1 w-full rounded-[3px] border border-line bg-white px-3 py-2 text-sm text-navy focus:border-magenta focus:outline-none"
                >
                  {PRIORITY_OPTIONS.map((pr) => (
                    <option key={pr} value={pr}>
                      {pr}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="crm-assignee"
                  className="block text-[11px] font-bold tracking-wider text-muted uppercase"
                >
                  Assigned Owner
                </label>
                <select
                  id="crm-assignee"
                  value={assignedToValue}
                  onChange={(e) => setAssignedToValue(e.target.value)}
                  className="mt-1 w-full rounded-[3px] border border-line bg-white px-3 py-2 text-sm text-navy focus:border-magenta focus:outline-none"
                >
                  <option value="">Unassigned</option>
                  {admins.map((adminItem) => (
                    <option key={adminItem.id} value={adminItem.id}>
                      {adminItem.fullName} ({adminItem.title})
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                disabled={savingMeta}
                className="inline-flex w-full items-center justify-center gap-2 rounded-[3px] bg-navy px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-magenta disabled:opacity-60"
              >
                {savingMeta ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <Save className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                Save Pipeline Changes
              </button>
            </div>
          </form>

          {/* Internal Notes */}
          <div className="rounded-[3px] border border-line bg-white p-5">
            <h2 className="flex items-center gap-2 text-sm font-bold text-navy">
              <MessageSquarePlus className="h-4 w-4 text-magenta" aria-hidden="true" />
              Internal Notes
            </h2>

            <form onSubmit={handleAddNote} className="mt-3 space-y-2.5">
              <textarea
                rows={3}
                required
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Add private internal engineering or commercial review notes..."
                className="w-full rounded-[3px] border border-line bg-offwhite/60 px-3 py-2 text-xs text-navy focus:border-magenta focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                disabled={savingNote || !noteText.trim()}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-[3px] border border-navy bg-white px-3 py-2 text-xs font-semibold text-navy transition-colors hover:bg-navy hover:text-white disabled:opacity-50"
              >
                {savingNote ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  "Add Internal Note"
                )}
              </button>
            </form>

            {notes.length === 0 ? (
              <p className="mt-4 text-xs text-muted">No internal notes yet.</p>
            ) : (
              <ul className="mt-4 space-y-2.5">
                {notes.map((n) => (
                  <li
                    key={n._id}
                    className="rounded-[3px] border border-line bg-offwhite/60 p-3"
                  >
                    <p className="text-xs leading-relaxed text-charcoal">
                      {n.note}
                    </p>
                    <p className="mt-1.5 text-[11px] text-muted">
                      {n.authorName} • {formatDateTime(n.createdAt)}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Audit Trail */}
          <div className="rounded-[3px] border border-line bg-white p-5">
            <h2 className="flex items-center gap-2 text-sm font-bold text-navy">
              <History className="h-4 w-4 text-magenta" aria-hidden="true" />
              Audit Trail
            </h2>

            {auditLogs.length === 0 ? (
              <p className="mt-3 text-xs text-muted">No audit events recorded.</p>
            ) : (
              <ul className="mt-4 space-y-3 border-l-2 border-line pl-3">
                {auditLogs.map((log) => (
                  <li key={log._id} className="text-xs">
                    <p className="font-semibold text-navy">{log.action}</p>
                    <p className="mt-0.5 text-charcoal">{log.details}</p>
                    <p className="mt-0.5 text-[11px] text-muted">
                      {log.performedByName || "System"} •{" "}
                      {formatDateTime(log.createdAt)}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
