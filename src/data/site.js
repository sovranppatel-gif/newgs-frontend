const resolvedSiteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://growskillstech.com")
).replace(/\/$/, "");

export const siteConfig = {
  companyName: "Grow Skills Tech Pvt. Ltd.",
  shortName: "Grow Skills Tech",
  positioning: "Global Software Development & AI Solutions Company",
  tagline:
    "We Engineer Digital Products. We Build Business Solutions. We Power Growth.",
  siteUrl: resolvedSiteUrl,
  logo: {
    src: "/images/logo.png",
    alt: "Grow Skills Tech Pvt. Ltd. Logo",
    width: 2172,
    height: 724,
  },
  favicon: "/favicon.png",
  contact: {
    email: "growskillstech@gmail.com",
    phone: "+91 7470834876",
    phoneHref: "tel:+917470834876",
    country: "India",
    registeredAddress: null, // Pending verification before publishing street-level address
    academyUrl: "https://growskillstech.com/",
  },
  socials: [
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/grow-skills-tech-408965420",
      handle: "Grow Skills Tech",
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/grow_skills_tech_pvt_ltd",
      handle: "@grow_skills_tech_pvt_ltd",
    },
    {
      name: "YouTube",
      href: "https://youtube.com/@growskillstech",
      handle: "@growskillstech",
    },
  ],
  targetMarkets: [
    "USA",
    "United Kingdom",
    "Canada",
    "Australia",
    "UAE",
    "Europe",
    "Singapore",
  ],
  targetClients: [
    "Startups",
    "Entrepreneurs",
    "Small Businesses",
    "Medium-Sized Businesses",
    "Enterprises",
    "Digital Agencies",
    "Product Companies",
  ],
  navigation: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services", hasMegaMenu: true },
    { label: "Industries", href: "/industries" },
    { label: "Our Work", href: "/portfolio" },
    { label: "Our Team", href: "/#our-team" },
    { label: "About Us", href: "/about" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ],
  primaryCta: {
    label: "Book a Discovery Call",
    href: "/contact#enquiry-form",
  },
  budgetCurrencies: [
    { value: "USD", label: "USD ($)" },
    { value: "INR", label: "INR (₹)" },
  ],
  budgetRangesByCurrency: {
    USD: [
      "Under $1,000",
      "$1,000 – $3,000",
      "$3,000 – $5,000",
      "$5,000 – $10,000",
      "$10,000 – $25,000",
      "$25,000 – $50,000",
      "$50,000+",
      "Not Sure Yet",
    ],
    INR: [
      "Under ₹50,000",
      "₹50,000 – ₹1 Lakh",
      "₹1 Lakh – ₹3 Lakh",
      "₹3 Lakh – ₹5 Lakh",
      "₹5 Lakh – ₹10 Lakh",
      "₹10 Lakh – ₹25 Lakh",
      "₹25 Lakh+",
      "Not Sure Yet",
    ],
  },
  projectTypes: [
    "New Software Product / MVP",
    "Custom Business System (CRM / ERP / Portal)",
    "Web Platform or Corporate Website",
    "Mobile Application (iOS / Android)",
    "AI Integration & Workflow Automation",
    "UI/UX & Product Redesign",
    "Cloud, DevOps & Ongoing Maintenance",
    "Dedicated Engineering Support",
  ],
  communicationMethods: [
    "Email",
    "Video Call (Google Meet / Zoom)",
    "Phone Call",
    "WhatsApp",
  ],
};
