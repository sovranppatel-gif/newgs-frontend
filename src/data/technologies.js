export const trustStripTechnologies = [
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "Express.js", category: "Backend" },
  { name: "MongoDB", category: "Database" },
  { name: "PostgreSQL", category: "Database" },
  { name: "Python", category: "Backend & AI" },
  { name: "Docker", category: "DevOps" },
  { name: "GitHub", category: "Version Control" },
  { name: "AI Integrations", category: "AI & Automation" },
  { name: "Cloud Technologies", category: "Infrastructure" },
];

export const technologyCategories = [
  {
    id: "frontend",
    label: "Frontend",
    description:
      "Modern, responsive user interfaces engineered for speed, accessibility, and clean component reuse.",
    items: [
      {
        name: "React",
        role: "Component UI Architecture",
        detail: "Interactive web applications, dashboards, and modular design systems.",
      },
      {
        name: "Next.js",
        role: "Full-Stack Web Framework",
        detail: "App Router, Server Components, SEO metadata, and fast production builds.",
      },
      {
        name: "JavaScript",
        role: "Core Language",
        detail: "Clean, maintainable ES6+ application logic across client and server.",
      },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    description:
      "Reliable server-side services, RESTful APIs, and business logic engineered for clarity and maintainability.",
    items: [
      {
        name: "Node.js",
        role: "Server Runtime",
        detail: "Scalable API servers, webhook processors, and real-time integrations.",
      },
      {
        name: "Express.js",
        role: "Web & API Framework",
        detail: "Structured routing, middleware pipelines, and authentication services.",
      },
      {
        name: "Python",
        role: "Backend & AI Scripting",
        detail: "Data processing, automation pipelines, and AI service orchestration.",
      },
    ],
  },
  {
    id: "database",
    label: "Database",
    description:
      "Structured relational and document data stores selected according to your application's access patterns.",
    items: [
      {
        name: "MongoDB",
        role: "Document Database",
        detail: "Flexible schemas for evolving product catalogs, content, and event records.",
      },
      {
        name: "PostgreSQL",
        role: "Relational Database",
        detail: "ACID-compliant transactional data for CRM, ERP, and multi-tenant SaaS.",
      },
    ],
  },
  {
    id: "ai",
    label: "AI",
    description:
      "Practical AI capabilities integrated directly into customer and internal business workflows.",
    items: [
      {
        name: "LLM APIs",
        role: "Language Model Integration",
        detail: "Controlled prompting, summarization, classification, and assistant workflows.",
      },
      {
        name: "AI Integrations",
        role: "Product Intelligence",
        detail: "Embedding intelligent capabilities into existing web apps and internal tools.",
      },
      {
        name: "Automation Tools",
        role: "Workflow Orchestration",
        detail: "Automated lead routing, WhatsApp notifications, and operational triggers.",
      },
    ],
  },
  {
    id: "cloud-devops",
    label: "Cloud & DevOps",
    description:
      "Reproducible deployments, server reliability, and clean release pipelines for production workloads.",
    items: [
      {
        name: "Docker",
        role: "Containerization",
        detail: "Consistent local, staging, and production runtime environments.",
      },
      {
        name: "Linux",
        role: "Server Foundation",
        detail: "Hardened server administration, process management, and scripting.",
      },
      {
        name: "Nginx",
        role: "Reverse Proxy & TLS",
        detail: "Traffic routing, SSL termination, caching headers, and load handling.",
      },
      {
        name: "AWS",
        role: "Cloud Infrastructure (Where Applicable)",
        detail: "Compute, object storage, and managed cloud services tailored to project scale.",
      },
    ],
  },
];
