const STATUS_STYLES = {
  New: "border-magenta/25 bg-magenta/[0.08] text-magenta",
  Contacted: "border-sky-200 bg-sky-50 text-sky-800",
  Discussion: "border-indigo-200 bg-indigo-50 text-indigo-800",
  "Proposal Sent": "border-amber-200 bg-amber-50 text-amber-800",
  Won: "border-emerald-200 bg-emerald-50 text-emerald-800",
  Lost: "border-slate-200 bg-slate-100 text-slate-600",
};

const PRIORITY_STYLES = {
  Low: "border-slate-200 bg-slate-50 text-slate-600",
  Medium: "border-sky-200 bg-sky-50 text-sky-700",
  High: "border-amber-200 bg-amber-50 text-amber-800",
  Urgent: "border-red-200 bg-red-50 text-red-700",
};

export function EnquiryStatusBadge({ status }) {
  const style =
    STATUS_STYLES[status] || "border-line bg-offwhite text-charcoal";

  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-[3px] border px-2.5 py-0.5 text-[11px] font-semibold ${style}`}
    >
      {status}
    </span>
  );
}

export function EnquiryPriorityBadge({ priority }) {
  const style =
    PRIORITY_STYLES[priority] || "border-line bg-offwhite text-charcoal";

  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-[3px] border px-2 py-0.5 text-[11px] font-semibold ${style}`}
    >
      {priority}
    </span>
  );
}

export function resolveEnquiryCurrency(enquiry) {
  if (enquiry?.currency === "USD" || enquiry?.currency === "INR") {
    return enquiry.currency;
  }
  const budgetText = String(enquiry?.estimatedBudget || "");
  if (budgetText.includes("₹") || budgetText.includes("INR")) return "INR";
  if (budgetText.includes("$") || budgetText.includes("USD")) return "USD";
  return null;
}

export function formatEnquiryBudget(enquiry) {
  const budget = String(enquiry?.estimatedBudget || "").trim();
  const currency = resolveEnquiryCurrency(enquiry);
  if (!budget) return "—";
  if (!currency) return budget;
  if (budget.toUpperCase().includes(currency)) return budget;
  return `${budget} (${currency})`;
}
