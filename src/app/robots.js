import { siteConfig } from "@/data/site";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/master-admin",
    },
    sitemap: `${siteConfig.siteUrl}/sitemap.xml`,
  };
}
