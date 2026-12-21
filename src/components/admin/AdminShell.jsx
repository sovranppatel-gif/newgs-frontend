"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowUpRight,
  Inbox,
  LayoutDashboard,
  Loader2,
  LogOut,
  Menu,
  Settings,
  ShieldCheck,
  UserCog,
  X,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { useAdminAuth } from "./AdminAuthProvider";
import AdminLoginView from "./AdminLoginView";

const NAV_ITEMS = [
  {
    label: "Dashboard Overview",
    href: "/master-admin",
    icon: LayoutDashboard,
    exact: true,
  },
  {
    label: "Project Enquiries",
    href: "/master-admin/enquiries",
    icon: Inbox,
    exact: false,
  },
  {
    label: "Admin Profile",
    href: "/master-admin/profile",
    icon: UserCog,
    exact: true,
  },
  {
    label: "CRM Settings",
    href: "/master-admin/settings",
    icon: Settings,
    exact: true,
  },
];

export default function AdminShell({
  title,
  subtitle,
  children,
  renderLoginOnRoot = false,
}) {
  const pathname = usePathname() || "/master-admin";
  const router = useRouter();
  const { status, admin, signOut } = useAdminAuth();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const isAuthenticated = status === "authenticated" && Boolean(admin);

  useEffect(() => {
    if (status === "loading") return;

    if (!isAuthenticated) {
      if (!renderLoginOnRoot) {
        router.replace("/master-admin/login");
      }
      return;
    }

    if (
      admin?.mustChangePassword &&
      pathname !== "/master-admin/profile"
    ) {
      router.replace("/master-admin/profile?setup=password");
    }
  }, [status, isAuthenticated, admin, pathname, renderLoginOnRoot, router]);

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-offwhite">
        <div className="flex items-center gap-3 rounded-[3px] border border-line bg-white px-5 py-4 text-sm font-medium text-navy shadow-xs">
          <Loader2 className="h-4 w-4 animate-spin text-magenta" aria-hidden="true" />
          Verifying administrator session...
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    if (renderLoginOnRoot) {
      return <AdminLoginView />;
    }
    return null;
  }

  if (admin.mustChangePassword && pathname !== "/master-admin/profile") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-offwhite">
        <div className="flex items-center gap-3 rounded-[3px] border border-line bg-white px-5 py-4 text-sm font-medium text-navy shadow-xs">
          <Loader2 className="h-4 w-4 animate-spin text-magenta" aria-hidden="true" />
          Redirecting to initial password setup...
        </div>
      </div>
    );
  }

  const handleSignOut = async () => {
    await signOut();
    router.replace("/master-admin/login");
  };

  const isNavActive = (item) => {
    if (item.exact) return pathname === item.href;
    return pathname === item.href || pathname.startsWith(`${item.href}/`);
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-navy text-white">
      <div>
        <div className="border-b border-navy-border p-5">
          <div className="inline-flex rounded-[3px] bg-white px-3 py-2">
            <Image
              src={siteConfig.logo.src}
              alt={siteConfig.logo.alt}
              width={136}
              height={45}
              className="h-7 w-auto"
            />
          </div>
          <p className="mt-3 flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] text-magenta-accent uppercase">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Master Admin CRM
          </p>
        </div>

        <nav aria-label="Admin navigation" className="space-y-1 p-3">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isNavActive(item);
            const blockedByInitialPassword =
              admin.mustChangePassword && item.href !== "/master-admin/profile";

            return (
              <Link
                key={item.href}
                href={
                  blockedByInitialPassword
                    ? "/master-admin/profile?setup=password"
                    : item.href
                }
                onClick={() => setMobileSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-[3px] px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "border-l-2 border-magenta-accent bg-navy-elevated text-white font-semibold"
                    : "text-white/75 hover:bg-navy-elevated/70 hover:text-white"
                } ${blockedByInitialPassword ? "opacity-50" : ""}`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    active ? "text-magenta-accent" : "text-white/60"
                  }`}
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="space-y-2 border-t border-navy-border p-4">
        <Link
          href="/"
          className="flex items-center justify-between rounded-[3px] border border-navy-border bg-navy-elevated/60 px-3 py-2 text-xs font-medium text-white/80 transition-colors hover:text-white"
        >
          <span>Corporate Website</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
        <button
          type="button"
          onClick={handleSignOut}
          className="flex w-full items-center gap-2 rounded-[3px] border border-navy-border px-3 py-2 text-xs font-semibold text-white/80 transition-colors hover:border-magenta/60 hover:bg-magenta/20 hover:text-white"
        >
          <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
          Sign Out
        </button>
      </div>
    </div>
  );

  const initials = (admin.fullName || "MA")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");

  return (
    <div className="flex min-h-screen bg-offwhite text-charcoal">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-navy-border lg:block">
        <div className="sticky top-0 h-screen overflow-y-auto">
          {sidebarContent}
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-navy/60"
            onClick={() => setMobileSidebarOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 flex w-72 max-w-[85vw] flex-col">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(false)}
              aria-label="Close admin sidebar"
              className="absolute top-4 right-4 z-20 rounded-[3px] border border-navy-border bg-navy-elevated p-1.5 text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-line bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              aria-label="Open admin sidebar"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] border border-line bg-white text-navy hover:bg-offwhite lg:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="min-w-0">
              <h1 className="truncate text-base font-bold text-navy sm:text-lg">
                {title}
              </h1>
              {subtitle && (
                <p className="hidden truncate text-xs text-muted sm:block">
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <Link
              href="/master-admin/profile"
              className="flex items-center gap-2.5 rounded-[3px] border border-line bg-offwhite/70 px-2.5 py-1.5 transition-colors hover:border-navy/25"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-[3px] bg-navy text-xs font-bold text-white">
                {initials}
              </span>
              <div className="hidden text-left sm:block">
                <p className="text-xs font-semibold text-navy leading-tight">
                  {admin.fullName}
                </p>
                <p className="text-[11px] text-muted leading-tight">
                  {admin.title || admin.role}
                </p>
              </div>
            </Link>

            <button
              type="button"
              onClick={handleSignOut}
              title="Sign Out"
              className="inline-flex items-center gap-1.5 rounded-[3px] border border-line bg-white px-3 py-2 text-xs font-semibold text-charcoal transition-colors hover:border-magenta/40 hover:text-magenta"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </header>

        {admin.mustChangePassword && (
          <div className="border-b border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-950 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
              <p>
                <span className="font-semibold">Initial Security Action Required:</span>{" "}
                Please update your initial bootstrap password below before accessing CRM enquiries and dashboard metrics.
              </p>
            </div>
          </div>
        )}

        <div className="flex-1 p-4 sm:p-6 lg:p-8">{children}</div>
      </div>
    </div>
  );
}
