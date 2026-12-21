import AdminShell from "@/components/admin/AdminShell";
import EnquiriesTableView from "@/components/admin/EnquiriesTableView";

export const metadata = {
  title: "Project Enquiries",
};

export default function MasterAdminEnquiriesPage() {
  return (
    <AdminShell
      title="Project Enquiries"
      subtitle="Search, filter, assign, and manage incoming client enquiries"
    >
      <EnquiriesTableView />
    </AdminShell>
  );
}
