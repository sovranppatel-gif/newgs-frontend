import { Suspense } from "react";
import AdminShell from "@/components/admin/AdminShell";
import EnquiryDetailView from "@/components/admin/EnquiryDetailView";

export const metadata = {
  title: "Enquiry Details",
};

export default function MasterAdminEnquiryDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-offwhite p-8 text-sm text-muted">
          Loading enquiry details...
        </div>
      }
    >
      <AdminShell
        title="Enquiry Record"
        subtitle="Full project brief, pipeline status, internal notes, and follow-up history"
      >
        <EnquiryDetailView />
      </AdminShell>
    </Suspense>
  );
}
