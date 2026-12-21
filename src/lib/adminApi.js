export function getApiBaseUrl() {
  if (typeof window !== "undefined") {
    // Route browser API calls through the same-origin Next.js /api/* proxy
    // so HttpOnly session cookies work reliably as first-party cookies.
    return "";
  }

  const configured = (process.env.NEXT_PUBLIC_API_BASE_URL || "")
    .trim()
    .replace(/\/$/, "");
  if (configured) return configured;

  if (process.env.NODE_ENV === "development") {
    return "http://localhost:5000";
  }

  return "";
}

let unauthorizedHandler = null;

export function registerUnauthorizedHandler(handler) {
  unauthorizedHandler = handler;
}

async function apiRequest(path, { method = "GET", body, csrfToken } = {}) {
  const baseUrl = getApiBaseUrl();
  if (typeof window === "undefined" && !baseUrl) {
    return {
      ok: false,
      status: 0,
      code: "API_NOT_CONFIGURED",
      message:
        "NEXT_PUBLIC_API_BASE_URL is not configured for this deployment.",
    };
  }

  const headers = {
    Accept: "application/json",
  };

  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  if (csrfToken && !["GET", "HEAD", "OPTIONS"].includes(method.toUpperCase())) {
    headers["X-CSRF-Token"] = csrfToken;
  }

  try {
    const response = await fetch(`${baseUrl}${path}`, {
      method,
      headers,
      credentials: "include",
      cache: "no-store",
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });

    const data = await response.json().catch(() => ({}));
    if (
      response.status === 401 &&
      path !== "/api/admin/auth/login" &&
      path !== "/api/admin/auth/me" &&
      typeof unauthorizedHandler === "function"
    ) {
      unauthorizedHandler();
    }

    return {
      ok: response.ok,
      status: response.status,
      ...data,
    };
  } catch {
    return {
      ok: false,
      status: 0,
      code: "NETWORK_ERROR",
      message:
        "Unable to reach the CRM backend server. Verify the server is running and reachable.",
    };
  }
}

export function fetchApiHealth() {
  return apiRequest("/api/health");
}

export function adminLogin(credentials) {
  return apiRequest("/api/admin/auth/login", {
    method: "POST",
    body: credentials,
  });
}

export function adminLogout(csrfToken) {
  return apiRequest("/api/admin/auth/logout", {
    method: "POST",
    csrfToken,
  });
}

export function fetchAdminSession() {
  return apiRequest("/api/admin/auth/me");
}

export function changeAdminPassword(payload, csrfToken) {
  return apiRequest("/api/admin/auth/change-password", {
    method: "POST",
    body: payload,
    csrfToken,
  });
}

export function updateAdminProfile(payload, csrfToken) {
  return apiRequest("/api/admin/auth/profile", {
    method: "PATCH",
    body: payload,
    csrfToken,
  });
}

export function fetchAdminAssignees() {
  return apiRequest("/api/admin/auth/admins");
}

export function fetchDashboardStats() {
  return apiRequest("/api/admin/dashboard/stats");
}

export function fetchRecentEnquiries(limit = 8) {
  return apiRequest(`/api/admin/dashboard/recent-enquiries?limit=${limit}`);
}

export function fetchAdminEnquiries(params = {}) {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && String(value).trim() !== "") {
      qs.set(key, String(value).trim());
    }
  });
  const query = qs.toString();
  return apiRequest(`/api/admin/enquiries${query ? `?${query}` : ""}`);
}

export function fetchAdminEnquiryById(id) {
  return apiRequest(`/api/admin/enquiries/${encodeURIComponent(id)}`);
}

export function updateAdminEnquiry(id, payload, csrfToken) {
  return apiRequest(`/api/admin/enquiries/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: payload,
    csrfToken,
  });
}

export function addEnquiryNote(id, payload, csrfToken) {
  return apiRequest(`/api/admin/enquiries/${encodeURIComponent(id)}/notes`, {
    method: "POST",
    body: payload,
    csrfToken,
  });
}

export function addEnquiryFollowUp(id, payload, csrfToken) {
  return apiRequest(
    `/api/admin/enquiries/${encodeURIComponent(id)}/follow-ups`,
    {
      method: "POST",
      body: payload,
      csrfToken,
    }
  );
}

export async function downloadEnquiryAttachment(
  enquiryId,
  attachmentId,
  fallbackFilename = "attachment"
) {
  const baseUrl = getApiBaseUrl();
  if (typeof window === "undefined" && !baseUrl) {
    return {
      ok: false,
      message: "Backend API URL is not configured.",
    };
  }

  try {
    const response = await fetch(
      `${baseUrl}/api/admin/enquiries/${encodeURIComponent(
        enquiryId
      )}/attachments/${encodeURIComponent(attachmentId)}`,
      {
        method: "GET",
        credentials: "include",
      }
    );

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      return {
        ok: false,
        message: errData?.message || "Unable to download attachment.",
      };
    }

    const blob = await response.blob();
    const objectUrl = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = objectUrl;
    link.download = fallbackFilename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(objectUrl);

    return { ok: true };
  } catch {
    return {
      ok: false,
      message: "Network error while downloading attachment.",
    };
  }
}
