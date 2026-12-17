import { siteConfig } from "@/data/site";

/**
 * Contact & Discovery Call Enquiry API Service Abstraction.
 *
 * Backend API integration is intentionally deferred to a separately approved phase.
 * Configure NEXT_PUBLIC_ENQUIRY_API_URL in .env.local when the backend endpoint is ready.
 * This service never fakes a successful submission or calls an invented endpoint.
 */
export async function submitEnquiry(payload) {
  const endpoint = process.env.NEXT_PUBLIC_ENQUIRY_API_URL;

  if (!endpoint) {
    return {
      ok: false,
      code: "BACKEND_NOT_CONFIGURED",
      message:
        "Online enquiry submission is currently awaiting backend endpoint configuration. Your form details were validated—please send them directly to our verified email below.",
    };
  }

  try {
    const formData = new FormData();
    Object.entries(payload).forEach(([key, value]) => {
      if (value === null || value === undefined || value === "") return;
      if (key === "attachment" && value instanceof File) {
        formData.append("attachment", value);
      } else {
        formData.append(key, String(value));
      }
    });

    const response = await fetch(endpoint, {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      let serverMessage = "Unable to submit your enquiry right now. Please try again or email us directly.";
      try {
        const errData = await response.json();
        if (errData?.message) serverMessage = errData.message;
      } catch {
        // Keep fallback message when response body is non-JSON
      }
      return {
        ok: false,
        code: "API_ERROR",
        message: serverMessage,
      };
    }

    const data = await response.json().catch(() => ({}));
    return {
      ok: true,
      code: "SUBMITTED",
      message:
        data?.message ||
        "Thank you. Your project enquiry has been received by Grow Skills Tech Pvt. Ltd.",
    };
  } catch {
    return {
      ok: false,
      code: "NETWORK_ERROR",
      message:
        "A network error prevented your enquiry from being delivered. Please check your connection or reach us directly via email.",
    };
  }
}

export function buildMailtoEnquiryHref(values) {
  const subject = encodeURIComponent(
    `Project Enquiry: ${values.serviceRequired || "Software Engineering"} — ${values.companyName || values.fullName}`
  );
  const lines = [
    `Full Name: ${values.fullName || ""}`,
    `Business Email: ${values.businessEmail || ""}`,
    `Company Name: ${values.companyName || ""}`,
    `Country: ${values.country || ""}`,
    `Phone: ${values.phone || ""}`,
    `Service Required: ${values.serviceRequired || ""}`,
    `Project Type: ${values.projectType || ""}`,
    `Estimated Budget: ${values.estimatedBudget || ""}`,
    `Expected Start Date: ${values.expectedStartDate || "Flexible"}`,
    `Preferred Communication: ${values.preferredCommunication || ""}`,
    "",
    "Project Description:",
    values.projectDescription || "",
  ];
  return `mailto:${siteConfig.contact.email}?subject=${subject}&body=${encodeURIComponent(
    lines.join("\n")
  )}`;
}
