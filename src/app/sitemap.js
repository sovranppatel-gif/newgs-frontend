import { siteConfig } from "@/data/site";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { caseStudies } from "@/data/caseStudies";

export default function sitemap() {
  const baseUrl = siteConfig.siteUrl;
  const lastModified = "2026-12-17";

  const staticRoutes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" },
    { path: "/industries", priority: 0.8, changeFrequency: "monthly" },
    { path: "/portfolio", priority: 0.9, changeFrequency: "weekly" },
    { path: "/case-studies", priority: 0.8, changeFrequency: "monthly" },
    { path: "/engagement-models", priority: 0.8, changeFrequency: "monthly" },
    { path: "/our-process", priority: 0.8, changeFrequency: "monthly" },
    { path: "/insights", priority: 0.7, changeFrequency: "weekly" },
    { path: "/contact", priority: 0.9, changeFrequency: "monthly" },
    { path: "/privacy-policy", priority: 0.4, changeFrequency: "yearly" },
    { path: "/terms-of-service", priority: 0.4, changeFrequency: "yearly" },
  ].map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const serviceRoutes = services.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const projectRoutes = projects
    .filter((p) => p.published)
    .map((project) => ({
      url: `${baseUrl}/portfolio/${project.slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.75,
    }));

  const caseStudyRoutes = caseStudies.map((study) => ({
    url: `${baseUrl}/case-studies/${study.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...projectRoutes,
    ...caseStudyRoutes,
  ];
}
