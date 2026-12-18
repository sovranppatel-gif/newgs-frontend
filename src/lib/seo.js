import { siteConfig } from "@/data/site";

export function buildPageMetadata({
  title,
  description,
  path = "/",
  type = "website",
}) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${siteConfig.siteUrl}${normalizedPath === "/" ? "" : normalizedPath}`;
  const hasBrandSuffix = /grow skills tech/i.test(title);
  const socialTitle =
    normalizedPath === "/" || hasBrandSuffix
      ? title
      : `${title} | ${siteConfig.shortName}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type,
      siteName: siteConfig.companyName,
      title: socialTitle,
      description,
      url: canonicalUrl,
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
      title: socialTitle,
      description,
      images: ["/favicon.png"],
    },
  };
}

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.companyName,
    url: siteConfig.siteUrl,
    logo: `${siteConfig.siteUrl}/favicon.png`,
    description: `${siteConfig.positioning}. ${siteConfig.tagline}`,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phone,
    areaServed: siteConfig.targetMarkets,
    address: {
      "@type": "PostalAddress",
      addressCountry: "IN",
    },
    sameAs: siteConfig.socials.map((item) => item.href),
  };
}

export function getServiceSchema(service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.shortDescription,
    provider: {
      "@type": "Organization",
      name: siteConfig.companyName,
      url: siteConfig.siteUrl,
    },
    areaServed: siteConfig.targetMarkets,
    url: `${siteConfig.siteUrl}/services/${service.slug}`,
  };
}

export function getArticleSchema(article) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    datePublished: article.publishedAt,
    author: {
      "@type": "Organization",
      name: siteConfig.companyName,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.companyName,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.siteUrl}/favicon.png`,
      },
    },
  };
}
