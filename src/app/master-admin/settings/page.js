import AdminShell from "@/components/admin/AdminShell";
import AdminSettingsView from "@/components/admin/AdminSettingsView";

export const metadata = {
  title: "CRM Settings",
};

export default function MasterAdminSettingsPage() {
  return (
    <AdminShell
      title="CRM Settings & Diagnostics"
      subtitle="Database connectivity, attachment security policy, and module roadmap"
    >
      <AdminSettingsView />
    </AdminShell>
  );
}
