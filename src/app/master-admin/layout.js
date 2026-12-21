import { AdminAuthProvider } from "@/components/admin/AdminAuthProvider";

export const metadata = {
  title: {
    default: "Master Admin CRM",
    template: "%s | Master Admin — Grow Skills Tech",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function MasterAdminLayout({ children }) {
  return <AdminAuthProvider>{children}</AdminAuthProvider>;
}
