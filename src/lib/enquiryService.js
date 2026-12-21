import { getApiBaseUrl } from "./adminApi";

const ALLOWED_EXTENSIONS = new Set([".pdf", ".doc", ".docx", ".txt"]);
const MAX_CLIENT_ATTACHMENT_BYTES = 10 * 1024 * 1024;

export function validateAttachmentClient(file) {
  if (!file) return { valid: true };
  const name = String(file.name || "");
  const dotIdx = name.lastIndexOf(".");
  const ext = dotIdx >= 0 ? name.slice(dotIdx).toLowerCase() : "";

  if (!ALLOWED_EXTENSIONS.has(ext)) {
    return {
      valid: false,
      message:
        "Unsupported file format. Please attach a PDF, DOC, DOCX, or TXT document.",
    };
  }

  if (file.size > MAX_CLIENT_ATTACHMENT_BYTES) {
    return {
      valid: false,
      message: "Attachment exceeds the 10 MB size limit.",
    };
  }

  return { valid: true };
}

export function resolveEnquiryEndpoint() {
  const explicit = (process.env.NEXT_PUBLIC_ENQUIRY_API_URL || "").trim();
  if (explicit) return explicit;

  const baseUrl = getApiBaseUrl();
  return `${baseUrl}/api/enquiries`;
}

export async function submitEnquiry(payload) {
  const endpoint = resolveEnquiryEndpoint();

  if (!endpoint) {
    return {
      ok: false,
      code: "API_NOT_CONFIGURED",
      message:
        "Project enquiry backend API is not configured for this environment yet. Set NEXT_PUBLIC_API_BASE_URL to connect POST /api/enquiries.",
    };
  }

  if (payload?.attachment) {
    const fileCheck = validateAttachmentClient(payload.attachment);
    if (!fileCheck.valid) {
      return {
        ok: false,
        code: "INVALID_ATTACHMENT",
        message: fileCheck.message,
      };
    }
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

    const data = await response.json().catch(() => ({}));

    if (!response.ok || !data?.ok || !data?.referenceId) {
      return {
        ok: false,
        code: data?.code || "API_ERROR",
        message:
          data?.message ||
          "Unable to save your enquiry right now. Please verify your details or try again shortly.",
        errors: data?.errors || [],
      };
    }

    return {
      ok: true,
      code: data.code || "ENQUIRY_CREATED",
      referenceId: data.referenceId,
      enquiryId: data.enquiryId || null,
      message:
        data.message ||
        `Thank you. Your project enquiry has been saved with reference ID ${data.referenceId}.`,
    };
  } catch {
    return {
      ok: false,
      code: "NETWORK_ERROR",
      message:
        "Unable to reach the enquiry server. Please check your connection or verify the backend service is running.",
    };
  }
}
