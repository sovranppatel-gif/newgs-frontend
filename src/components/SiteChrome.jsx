"use client";

import { usePathname } from "next/navigation";
import Header from "./Header";
import Footer from "./Footer";

export default function SiteChrome({ children }) {
  const pathname = usePathname() || "";
  const isMasterAdmin = pathname.startsWith("/master-admin");

  if (isMasterAdmin) {
    return (
      <main id="main-content" className="min-h-screen flex-1 bg-offwhite">
        {children}
      </main>
    );
  }

  return (
    <>
      <Header />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
    </>
  );
}
