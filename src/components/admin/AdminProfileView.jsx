"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  KeyRound,
  Loader2,
  ShieldAlert,
  UserCheck,
} from "lucide-react";
import { changeAdminPassword, updateAdminProfile } from "@/lib/adminApi";
import { useAdminAuth } from "./AdminAuthProvider";

export default function AdminProfileView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isInitialSetup = searchParams.get("setup") === "password";

  const { admin, csrfToken, applyAuthenticatedSession } = useAdminAuth();

  const [fullName, setFullName] = useState(admin?.fullName || "");
  const [title, setTitle] = useState(admin?.title || "Master Admin");
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileNotice, setProfileNotice] = useState({ type: "", text: "" });

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [savingPassword, setSavingPassword] = useState(false);
  const [passwordNotice, setPasswordNotice] = useState({ type: "", text: "" });

  const handleProfileSubmit = async (event) => {
    event.preventDefault();
    setProfileNotice({ type: "", text: "" });
    setSavingProfile(true);

    const res = await updateAdminProfile(
      { fullName: fullName.trim(), title: title.trim() },
      csrfToken
    );

    setSavingProfile(false);
    if (!res.ok || !res.admin) {
      setProfileNotice({
        type: "error",
        text: res.message || "Unable to update profile.",
      });
      return;
    }

    applyAuthenticatedSession({ admin: res.admin, csrfToken });
    setProfileNotice({
      type: "success",
      text: "Administrator profile updated successfully.",
    });
  };

  const handlePasswordSubmit = async (event) => {
    event.preventDefault();
    setPasswordNotice({ type: "", text: "" });

    if (newPassword !== confirmPassword) {
      setPasswordNotice({
        type: "error",
        text: "New password and confirmation do not match.",
      });
      return;
    }

    setSavingPassword(true);
    const res = await changeAdminPassword(
      { currentPassword, newPassword },
      csrfToken
    );
    setSavingPassword(false);

    if (!res.ok || !res.admin) {
      setPasswordNotice({
        type: "error",
        text: res.message || "Unable to change password.",
      });
      return;
    }

    applyAuthenticatedSession({
      admin: res.admin,
      csrfToken: res.csrfToken || csrfToken,
    });
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setPasswordNotice({
      type: "success",
      text:
        res.message ||
        "Password updated. Initial bootstrap credentials are now invalidated.",
    });

    if (isInitialSetup) {
      setTimeout(() => {
        router.replace("/master-admin");
      }, 900);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {(admin?.mustChangePassword || isInitialSetup) && (
        <div className="flex items-start gap-3 rounded-[3px] border border-amber-300 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950 sm:text-sm">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
          <div>
            <p className="font-bold">Mandatory Initial Password Change</p>
            <p className="mt-1">
              You signed in with initial bootstrap credentials. Set a strong unique
              password below to unlock the CRM dashboard and permanently invalidate
              the bootstrap password.
            </p>
          </div>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {/* Account & Profile Card */}
        <div className="rounded-[3px] border border-line bg-white p-6">
          <h2 className="flex items-center gap-2 text-base font-bold text-navy">
            <UserCheck className="h-4 w-4 text-magenta" aria-hidden="true" />
            Administrator Profile
          </h2>
          <p className="mt-1 text-xs text-muted">
            Signed in as <span className="font-semibold text-navy">{admin?.email}</span>{" "}
            ({admin?.role})
          </p>

          {profileNotice.text && (
            <div
              role="status"
              className={`mt-4 flex items-start gap-2 rounded-[3px] border p-3 text-xs ${
                profileNotice.type === "error"
                  ? "border-red-200 bg-red-50 text-red-900"
                  : "border-emerald-200 bg-emerald-50 text-emerald-900"
              }`}
            >
              {profileNotice.type === "error" ? (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
              ) : (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              )}
              <span>{profileNotice.text}</span>
            </div>
          )}

          <form onSubmit={handleProfileSubmit} className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="profile-name"
                className="block text-xs font-semibold tracking-wider text-navy uppercase"
              >
                Full Name
              </label>
              <input
                id="profile-name"
                type="text"
                required
                disabled={Boolean(admin?.mustChangePassword)}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="mt-1.5 w-full rounded-[3px] border border-line bg-white px-3.5 py-2 text-sm text-navy focus:border-magenta focus:outline-none disabled:bg-offwhite"
              />
            </div>

            <div>
              <label
                htmlFor="profile-title"
                className="block text-xs font-semibold tracking-wider text-navy uppercase"
              >
                Title / Designation
              </label>
              <input
                id="profile-title"
                type="text"
                disabled={Boolean(admin?.mustChangePassword)}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="mt-1.5 w-full rounded-[3px] border border-line bg-white px-3.5 py-2 text-sm text-navy focus:border-magenta focus:outline-none disabled:bg-offwhite"
              />
            </div>

            <button
              type="submit"
              disabled={savingProfile || Boolean(admin?.mustChangePassword)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-[3px] bg-navy px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-magenta disabled:cursor-not-allowed disabled:opacity-50"
            >
              {savingProfile && (
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              )}
              Save Profile Changes
            </button>
          </form>
        </div>

        {/* Password Security Card */}
        <div className="rounded-[3px] border border-line bg-white p-6">
          <h2 className="flex items-center gap-2 text-base font-bold text-navy">
            <KeyRound className="h-4 w-4 text-magenta" aria-hidden="true" />
            Password &amp; Session Security
          </h2>
          <p className="mt-1 text-xs text-muted">
            Use at least 8 characters with uppercase, lowercase, a number, and a symbol.
          </p>

          {passwordNotice.text && (
            <div
              role="status"
              className={`mt-4 flex items-start gap-2 rounded-[3px] border p-3 text-xs ${
                passwordNotice.type === "error"
                  ? "border-red-200 bg-red-50 text-red-900"
                  : "border-emerald-200 bg-emerald-50 text-emerald-900"
              }`}
            >
              {passwordNotice.type === "error" ? (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
              ) : (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              )}
              <span>{passwordNotice.text}</span>
            </div>
          )}

          <form onSubmit={handlePasswordSubmit} className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="current-pwd"
                className="block text-xs font-semibold tracking-wider text-navy uppercase"
              >
                Current Password
              </label>
              <input
                id="current-pwd"
                type="password"
                autoComplete="current-password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="mt-1.5 w-full rounded-[3px] border border-line bg-white px-3.5 py-2 text-sm text-navy focus:border-magenta focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="new-pwd"
                className="block text-xs font-semibold tracking-wider text-navy uppercase"
              >
                New Strong Password
              </label>
              <input
                id="new-pwd"
                type="password"
                autoComplete="new-password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="mt-1.5 w-full rounded-[3px] border border-line bg-white px-3.5 py-2 text-sm text-navy focus:border-magenta focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="confirm-pwd"
                className="block text-xs font-semibold tracking-wider text-navy uppercase"
              >
                Confirm New Password
              </label>
              <input
                id="confirm-pwd"
                type="password"
                autoComplete="new-password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="mt-1.5 w-full rounded-[3px] border border-line bg-white px-3.5 py-2 text-sm text-navy focus:border-magenta focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={savingPassword}
              className="inline-flex w-full items-center justify-center gap-2 rounded-[3px] bg-magenta px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-magenta-accent disabled:opacity-60"
            >
              {savingPassword && (
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              )}
              Update Password
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
