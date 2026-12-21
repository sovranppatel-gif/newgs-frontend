import AdminShell from "@/components/admin/AdminShell";
import DashboardOverview from "@/components/admin/DashboardOverview";

export const metadata = {
  title: "Dashboard Overview",
};

export default function MasterAdminDashboardPage() {
  return (
    <AdminShell
      title="Master Admin Dashboard"
      subtitle="Pipeline metrics, regional demand, and recent project enquiries"
      renderLoginOnRoot={true}
    >
      <DashboardOverview />
    </AdminShell>
  );
}
