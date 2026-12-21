import { Suspense } from "react";
import AdminShell from "@/components/admin/AdminShell";
import AdminProfileView from "@/components/admin/AdminProfileView";

export const metadata = {
  title: "Admin Profile",
};

export default function MasterAdminProfilePage() {
  return (
    <AdminShell
      title="Admin Profile & Security"
      subtitle="Manage administrator profile information and password rotation"
    >
      <Suspense
        fallback={
          <div className="rounded-[3px] border border-line bg-white p-8 text-sm text-muted">
            Loading profile settings...
          </div>
        }
      >
        <AdminProfileView />
      </Suspense>
    </AdminShell>
  );
}
