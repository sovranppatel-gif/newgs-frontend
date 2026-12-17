export const caseStudies = [
  {
    id: "viklang-sewa-sansthan-platform",
    slug: "viklang-sewa-sansthan-digital-platform",
    title: "Social Impact Web Platform for Disability Support & Outreach",
    projectRef: "Viklang Sewa Sansthan",
    category: "Social Impact / Web Platform",
    websiteUrl: "https://viklangsewasansthan.org/",
    projectBackground:
      "Viklang Sewa Sansthan is a Narsinghpur, Madhya Pradesh organization supporting persons with disabilities (Divyangjan) through education, residential care, rehabilitation, healthcare, and social inclusion.",
    businessChallenge:
      "Community organizations serving families and donors across regions need a clear, accessible digital presence that communicates programs, mission, and outreach channels without navigation friction.",
    approach:
      "Structured information architecture centered on clarity, readability, and straightforward program discovery across mobile and desktop devices.",
    solutionArchitecture:
      "Responsive web architecture organized around mission storytelling, program sections (education, rehabilitation, healthcare, inclusion), and accessible contact pathways.",
    technologies: ["Web Platform", "Responsive UI", "SEO Metadata"],
    developmentProcess: [
      "Mission & program content structuring",
      "Accessible visual hierarchy & typography selection",
      "Responsive layout implementation across mobile and desktop",
      "Metadata and public deployment verification",
    ],
    deliverables: [
      "Public informational website (viklangsewasansthan.org)",
      "Structured program and organizational overview pages",
      "Search-indexed metadata and Open Graph configuration",
    ],
    outcomes:
      "Delivered a live, publicly accessible digital platform presenting the organization's initiatives clearly. Verified quantitative impact metrics are omitted where unmeasured.",
  },
  {
    id: "industrial-erp-architecture",
    slug: "sugarflow-erp-operations-architecture",
    title: "Modular ERP Architecture for Industrial Operations & Inventory",
    projectRef: "SugarFlow ERP",
    category: "Enterprise Software / ERP",
    websiteUrl: null,
    projectBackground:
      "Industrial operations rely on coordinated tracking across raw material intake, processing logs, inventory movement, and administrative reporting.",
    businessChallenge:
      "Fragmented spreadsheets and disconnected departmental records create reporting delays and make role-governed operational visibility difficult.",
    approach:
      "Modular domain modeling separating operational data entry, approval states, inventory ledgers, and executive summary views.",
    solutionArchitecture:
      "Relational data model with role-based permissions, structured audit trails, modular REST APIs, and responsive operational dashboards.",
    technologies: ["React", "Node.js", "Express.js", "PostgreSQL", "Docker"],
    developmentProcess: [
      "Operational workflow discovery & data modeling",
      "Role-based permission & ledger schema architecture",
      "Modular UI & backend API engineering",
      "Validation testing & containerized deployment readiness",
    ],
    deliverables: [
      "Modular ERP interface architecture",
      "Normalized operational and inventory database design",
      "Role-governed departmental workflows & reporting views",
    ],
    outcomes:
      "Established a cohesive software foundation for industrial resource planning. Client deployment metrics are intentionally not fabricated.",
  },
  {
    id: "agency-crm-workflow-system",
    slug: "maaadagency-crm-workflow-platform",
    title: "Centralized Agency CRM & Business Workflow System",
    projectRef: "Maaadagency",
    category: "CRM / Business Management",
    websiteUrl: null,
    projectBackground:
      "Growing agencies and service teams manage concurrent client inquiries, project stages, internal assignments, and follow-up communications.",
    businessChallenge:
      "Tracking client pipelines across disconnected chat threads and manual sheets leads to missed follow-ups and unclear project handoffs.",
    approach:
      "Unified pipeline architecture combining client directory records, task status visibility, and structured communication workflows.",
    solutionArchitecture:
      "Component-driven web dashboard backed by structured APIs, searchable client records, and stage-based workflow tracking.",
    technologies: ["React", "Next.js", "Node.js", "MongoDB", "JavaScript"],
    developmentProcess: [
      "Agency pipeline & role mapping",
      "Dashboard UX & component system design",
      "API integration & state workflow implementation",
      "Usability review & production hardening",
    ],
    deliverables: [
      "Centralized CRM interface & pipeline board",
      "Client & project record management module",
      "Structured intake and status tracking workflows",
    ],
    outcomes:
      "Created a streamlined business management blueprint designed for team clarity. Verified business performance statistics are excluded until approved for publication.",
  },
];

export function getCaseStudyBySlug(slug) {
  return caseStudies.find((item) => item.slug === slug) || null;
}
