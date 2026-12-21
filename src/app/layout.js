import { Suspense } from "react";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/site";
import { getOrganizationSchema } from "@/lib/seo";
import SiteChrome from "@/components/SiteChrome";
import StructuredData from "@/components/StructuredData";
import { MotionProvider } from "@/components/MotionPrimitives";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.companyName} | Global Software Development & AI Solutions`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description:
    "Grow Skills Tech Pvt. Ltd. is an India-based global software development and AI solutions company building custom software, web platforms, mobile apps, and business automation for international clients.",
  keywords: [
    "Grow Skills Tech",
    "custom software development",
    "AI solutions",
    "digital product engineering",
    "Next.js web development",
    "mobile app development",
    "business automation",
    "India software engineering partner",
  ],
  alternates: {
    canonical: siteConfig.siteUrl,
  },
  openGraph: {
    type: "website",
    siteName: siteConfig.companyName,
    title: `${siteConfig.companyName} | Global Software Development & AI Solutions`,
    description: siteConfig.tagline,
    url: siteConfig.siteUrl,
    images: [
      {
        url: "/favicon.png",
        width: 1024,
        height: 1024,
        alt: `${siteConfig.companyName} — ${siteConfig.positioning}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.companyName} | Global Software Development & AI Solutions`,
    description: siteConfig.tagline,
    images: ["/favicon.png"],
  },
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-charcoal">
        <StructuredData data={getOrganizationSchema()} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-magenta focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <Suspense fallback={<div className="min-h-screen bg-offwhite" />}>
            <SiteChrome>{children}</SiteChrome>
          </Suspense>
        </MotionProvider>
      </body>
    </html>
  );
}
