"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { adminLogin } from "@/lib/adminApi";
import { useAdminAuth } from "./AdminAuthProvider";

export default function AdminLoginView() {
  const router = useRouter();
  const { applyAuthenticatedSession, status, errorMessage: sessionError } =
    useAdminAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setError("Please enter both your admin email address and password.");
      return;
    }

    setSubmitting(true);
    const result = await adminLogin({ email: trimmedEmail, password });
    setSubmitting(false);

    if (!result.ok || !result.admin) {
      setError(result.message || "Unable to sign in. Please verify your credentials.");
      return;
    }

    applyAuthenticatedSession({
      admin: result.admin,
      csrfToken: result.csrfToken,
    });

    if (result.mustChangePassword) {
      router.replace("/master-admin/profile?setup=password");
    } else {
      router.replace("/master-admin");
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col justify-between bg-navy px-4 py-8 text-white sm:px-6 lg:px-8">
      <div
        className="bg-engineering-grid pointer-events-none fixed inset-0"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-white/80 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to {siteConfig.shortName}
        </Link>
        <span className="inline-flex items-center gap-1.5 rounded-[3px] border border-navy-border bg-navy-elevated px-3 py-1 text-[11px] font-semibold tracking-wider text-white/80 uppercase">
          <ShieldCheck className="h-3.5 w-3.5 text-magenta-accent" aria-hidden="true" />
          Restricted Access
        </span>
      </div>

      <div className="relative z-10 mx-auto my-8 w-full max-w-md">
        <div className="overflow-hidden rounded-[4px] border border-navy-border bg-white text-charcoal shadow-2xl">
          <div className="border-b border-line bg-offwhite px-6 py-5 sm:px-8">
            <Image
              src={siteConfig.logo.src}
              alt={siteConfig.logo.alt}
              width={150}
              height={50}
              priority
              className="h-9 w-auto"
            />
            <p className="mt-4 text-[11px] font-bold tracking-[0.16em] text-magenta uppercase">
              Master Admin Portal
            </p>
            <h1 className="mt-1 text-2xl font-extrabold text-navy">
              Sign In to CRM
            </h1>
            <p className="mt-1.5 text-sm text-muted">
              Manage international project enquiries, follow-ups, and confidential briefs.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 p-6 sm:p-8" noValidate>
            {status === "unavailable" && sessionError && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-[3px] border border-amber-200 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-950"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Backend Connection Notice</p>
                  <p className="mt-0.5">{sessionError}</p>
                </div>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-[3px] border border-red-200 bg-red-50 p-3.5 text-xs leading-relaxed text-red-900"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-semibold tracking-wider text-navy uppercase"
              >
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@growskillstech.com"
                className="mt-1.5 w-full rounded-[3px] border border-line bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-muted/60 focus:border-magenta focus:ring-2 focus:ring-magenta/15 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold tracking-wider text-navy uppercase"
              >
                Password
              </label>
              <div className="relative mt-1.5">
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-[3px] border border-line bg-white py-2.5 pr-10 pl-3.5 text-sm text-navy placeholder:text-muted/60 focus:border-magenta focus:ring-2 focus:ring-magenta/15 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute inset-y-0 right-0 flex items-center px-3 text-muted hover:text-navy"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-magenta px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-magenta-accent disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Verifying Session...
                </>
              ) : (
                <>
                  <Lock className="h-4 w-4" aria-hidden="true" />
                  Sign In to Dashboard
                </>
              )}
            </button>
          </form>

          <div className="border-t border-line bg-offwhite px-6 py-3.5 text-[11px] text-muted sm:px-8">
            Protected with HttpOnly cookies, CSRF validation, and first-login password rotation.
          </div>
        </div>
      </div>

      <p className="relative z-10 text-center text-xs text-white/50">
        {siteConfig.companyName} — Internal Project Enquiry CRM
      </p>
    </div>
  );
}
