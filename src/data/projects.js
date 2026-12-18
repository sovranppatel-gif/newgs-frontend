export const ownershipCategories = [
  "All",
  "In-house Products",
  "Client Projects",
  "Selected Work",
];

export const projects = [
  {
    id: "billzymall",
    slug: "billzymall",
    name: "BillzyMall",
    category: "Digital Product / eCommerce / Business Platform",
    ownershipType: "In-house Products",
    description:
      "A digital commerce and business platform built to support structured product discovery, online storefront workflows, and digital business operations.",
    fullDescription:
      "BillzyMall is a digital commerce and business platform project associated with our engineering portfolio. While detailed public product specifications and live screenshots are pending verification in our asset repository, the platform is structured around digital storefront operations, catalog organization, and customer-facing commerce workflows.",
    websiteUrl: "https://billzymall.com/",
    thumbnail: null,
    gallery: [],
    technologies: null,
    featured: true,
    published: true,
    projectStatus: "External URL Provided — Visual Screenshot Pending",
    highlights: [
      "Digital product and storefront architecture",
      "Structured business and catalog workflow support",
      "Designed for online commerce accessibility",
    ],
    verificationNote:
      "Live domain timed out during automated verification; technical stack details and verified product screenshots are marked pending until provided.",
  },
  {
    id: "viklang-sewa-sansthan",
    slug: "viklang-sewa-sansthan",
    name: "Viklang Sewa Sansthan",
    category: "Non-Profit / Social Impact Digital Platform",
    ownershipType: "Client Projects",
    description:
      "Official digital platform for Viklang Sewa Sansthan in Narsinghpur, Madhya Pradesh — supporting persons with disabilities through education, rehabilitation, healthcare, and social inclusion.",
    fullDescription:
      "Viklang Sewa Sansthan is a social impact organization based in Narsinghpur, Madhya Pradesh, India, dedicated to empowering persons with disabilities (Divyangjan). Its digital presence presents the organization's mission across education, residential support, rehabilitation, healthcare, and social inclusion, making essential information accessible to families, supporters, and community stakeholders.",
    websiteUrl: "https://viklangsewasansthan.org/",
    thumbnail: "/images/portfolio/viklang-sewa-sansthan.jpg",
    gallery: [],
    technologies: null,
    featured: true,
    published: true,
    projectStatus: "Live Website Verified",
    highlights: [
      "Clear presentation of education, rehabilitation, and healthcare initiatives",
      "Accessible informational structure for families and community supporters",
      "Responsive web presence tailored for social impact visibility",
    ],
    verificationNote:
      "Organization purpose, tagline ('Empowering Lives. Creating Possibilities.'), and approved homepage screenshot verified from viklangsewasansthan.org.",
  },
  {
    id: "futureforge",
    slug: "futureforge",
    name: "FutureForge",
    category: "Digital Platform / Technology Project",
    ownershipType: "Client Projects",
    description:
      "A digital technology platform initiative positioned for modern web workflows and scalable digital product delivery.",
    fullDescription:
      "FutureForge is a technology-oriented digital platform project connected with our engineering work. Detailed feature documentation, verified architecture stack, and production screenshots are reserved for completion once the active deployment environment replaces the domain's current landing redirect.",
    websiteUrl: "https://futureforge.org/",
    thumbnail: null,
    gallery: [],
    technologies: null,
    featured: true,
    published: true,
    projectStatus: "Domain Active (Landing Redirect) — Details Pending",
    highlights: [
      "Digital platform initiative with dedicated domain presence",
      "Structured for future-ready web platform expansion",
    ],
    verificationNote:
      "Inspected https://futureforge.org/ (currently redirects to /lander). No unverified feature claims or screenshots have been added.",
  },
  {
    id: "maaadagency",
    slug: "maaadagency",
    name: "Maaadagency",
    category: "Agency / CRM / Business Management",
    ownershipType: "Client Projects",
    description:
      "A business management and agency CRM concept focused on organizing client workflows, internal coordination, and operational visibility.",
    fullDescription:
      "Maaadagency represents agency and CRM business management software work focused on centralizing client records, service pipelines, and team coordination. Because no verified public URL or screenshot bundle is included in the current repository, external links and stack tags remain intentionally omitted until confirmed.",
    websiteUrl: null,
    thumbnail: "/images/portfolio/maaadagency.png",
    gallery: [],
    technologies: null,
    featured: true,
    published: true,
    projectStatus: "Client Project — Dashboard Preview Added",
    highlights: [
      "Centralized client and agency workflow management focus",
      "Structured operational tracking for service teams",
    ],
    verificationNote:
      "Approved dashboard screenshot added; public URL remains intentionally omitted as an internal CRM/agency platform.",
  },
  {
    id: "privatenoukri",
    slug: "privatenoukri",
    name: "PrivateNoukri",
    category: "Job Portal / Recruitment Platform",
    ownershipType: "In-house Products",
    description:
      "A job portal and recruitment platform concept connecting job seekers and private-sector employers through structured listings and discovery.",
    fullDescription:
      "PrivateNoukri is a recruitment and job discovery platform centered on making private-sector job opportunities easier to browse and organize. Verified screenshots, deployment URLs, and specific technology tags are left unset pending official asset confirmation.",
    websiteUrl: null,
    thumbnail: "/images/portfolio/privatenoukri.png",
    gallery: [],
    technologies: null,
    featured: true,
    published: true,
    projectStatus: "In-house Product — Interface Preview Added",
    highlights: [
      "Structured job listing and recruitment discovery flows",
      "Designed for clear candidate and employer navigation",
    ],
    verificationNote:
      "Approved platform interface screenshot added; external deployment URL and unverified tech stack tags remain intentionally omitted.",
  },
  {
    id: "sugarflow-erp",
    slug: "sugarflow-erp",
    name: "SugarFlow ERP",
    category: "Enterprise Resource Planning / Industrial Software",
    ownershipType: "In-house Products",
    description:
      "An industrial enterprise resource planning software solution designed to structure operational workflows, inventory records, and process visibility.",
    fullDescription:
      "SugarFlow ERP is an industrial business software solution focused on resource planning, operational record-keeping, and multi-department coordination. In keeping with strict factual standards, client specifics, performance numbers, and unverified screenshots are not fabricated and remain ready for verified asset replacement.",
    websiteUrl: null,
    thumbnail: "/images/portfolio/sugarflow-erp.png",
    gallery: [],
    technologies: null,
    featured: true,
    published: true,
    projectStatus: "Business Software Solution — Dashboard Preview Added",
    highlights: [
      "Industrial ERP workflow and resource planning structure",
      "Departmental record organization and reporting readiness",
    ],
    verificationNote:
      "Approved ERP dashboard screenshot added; no fabricated client details or performance results.",
  },
];

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug) || null;
}

export function getRelatedProjects(currentSlug, limit = 3) {
  const current = getProjectBySlug(currentSlug);
  const candidates = projects.filter(
    (project) => project.published && project.slug !== currentSlug
  );

  if (!current) return candidates.slice(0, limit);

  const sameOwnership = candidates.filter(
    (project) => project.ownershipType === current.ownershipType
  );
  const others = candidates.filter(
    (project) => project.ownershipType !== current.ownershipType
  );

  return [...sameOwnership, ...others].slice(0, limit);
}
