import { NextResponse } from "next/server";

function resolveUpstreamBaseUrl() {
  const configured = (
    process.env.API_BASE_URL ||
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    ""
  )
    .trim()
    .replace(/\/$/, "");

  if (configured) return configured;

  if (process.env.NODE_ENV === "development") {
    return "http://localhost:5000";
  }

  return "";
}

function adaptSetCookieForOrigin(rawCookie, isHttpLocal) {
  let adapted = rawCookie
    .replace(/;\s*Domain=[^;]+/gi, "")
    .replace(/;\s*SameSite=None/gi, "; SameSite=Lax");

  if (isHttpLocal) {
    adapted = adapted.replace(/;\s*Secure/gi, "");
  }

  return adapted;
}

async function proxyRequest(request, context) {
  const upstreamBase = resolveUpstreamBaseUrl();
  if (!upstreamBase) {
    return NextResponse.json(
      {
        ok: false,
        code: "API_NOT_CONFIGURED",
        message:
          "NEXT_PUBLIC_API_BASE_URL is not configured for this deployment.",
      },
      { status: 503 }
    );
  }

  const resolvedParams = await context.params;
  const segments = Array.isArray(resolvedParams?.path)
    ? resolvedParams.path
    : [];
  const targetPath = `/api/${segments.map(encodeURIComponent).join("/")}`;
  const search = request.nextUrl.search || "";
  const targetUrl = `${upstreamBase}${targetPath}${search}`;

  if (new URL(targetUrl).origin === request.nextUrl.origin) {
    return NextResponse.json(
      {
        ok: false,
        code: "PROXY_LOOP_GUARD",
        message:
          "NEXT_PUBLIC_API_BASE_URL must point to the backend server origin, not the frontend origin.",
      },
      { status: 500 }
    );
  }

  const forwardHeaders = new Headers();
  const allowedRequestHeaders = [
    "accept",
    "content-type",
    "cookie",
    "x-csrf-token",
    "origin",
    "referer",
  ];

  for (const name of allowedRequestHeaders) {
    const val = request.headers.get(name);
    if (val) forwardHeaders.set(name, val);
  }

  const method = request.method.toUpperCase();
  const hasBody = !["GET", "HEAD"].includes(method);
  const bodyBuffer = hasBody ? await request.arrayBuffer() : undefined;

  let upstreamRes;
  try {
    upstreamRes = await fetch(targetUrl, {
      method,
      headers: forwardHeaders,
      body: bodyBuffer,
      redirect: "manual",
      cache: "no-store",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "NETWORK_ERROR",
        message:
          "Unable to reach the CRM backend server. Verify the backend deployment is online.",
      },
      { status: 502 }
    );
  }

  const responseBody = await upstreamRes.arrayBuffer();
  const responseHeaders = new Headers();

  const passthroughHeaders = [
    "content-type",
    "content-disposition",
    "cache-control",
    "x-content-type-options",
  ];
  for (const name of passthroughHeaders) {
    const val = upstreamRes.headers.get(name);
    if (val) responseHeaders.set(name, val);
  }

  const isHttpLocal = request.nextUrl.protocol === "http:";
  const setCookies =
    typeof upstreamRes.headers.getSetCookie === "function"
      ? upstreamRes.headers.getSetCookie()
      : [];

  for (const cookieStr of setCookies) {
    responseHeaders.append(
      "set-cookie",
      adaptSetCookieForOrigin(cookieStr, isHttpLocal)
    );
  }

  return new NextResponse(responseBody, {
    status: upstreamRes.status,
    headers: responseHeaders,
  });
}

export const GET = proxyRequest;
export const POST = proxyRequest;
export const PATCH = proxyRequest;
export const PUT = proxyRequest;
export const DELETE = proxyRequest;
export const OPTIONS = proxyRequest;
