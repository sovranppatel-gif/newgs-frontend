"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useAdminAuth } from "@/components/admin/AdminAuthProvider";
import AdminLoginView from "@/components/admin/AdminLoginView";

export default function MasterAdminLoginPage() {
  const router = useRouter();
  const { status, admin } = useAdminAuth();

  useEffect(() => {
    if (status === "authenticated" && admin) {
      if (admin.mustChangePassword) {
        router.replace("/master-admin/profile?setup=password");
      } else {
        router.replace("/master-admin");
      }
    }
  }, [status, admin, router]);

  if (status === "loading" || (status === "authenticated" && admin)) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-navy text-white">
        <div className="flex items-center gap-3 rounded-[3px] border border-navy-border bg-navy-elevated px-5 py-4 text-sm font-medium">
          <Loader2 className="h-4 w-4 animate-spin text-magenta-accent" aria-hidden="true" />
          Checking administrator session...
        </div>
      </div>
    );
  }

  return <AdminLoginView />;
}
