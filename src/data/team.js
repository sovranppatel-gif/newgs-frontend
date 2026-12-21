export const teamSectionContent = {
  eyebrow: "THE PEOPLE BEHIND GROW SKILLS TECH",
  heading: "Meet Our Team",
  description:
    "Great technology is built by great people. Meet the professionals behind Grow Skills Tech who bring together strategic thinking, technical expertise and creative execution to build digital solutions that move businesses forward.",
  supportingStatement: "One Team. Multiple Expertise. Shared Vision.",
};

/**
 * Leadership & Team Directory (CMS / Backend Ready)
 *
 * Visibility Rules:
 * - Verified profiles (`active: true`, `verified: true`) display normally.
 * - Demo profiles (`active: true`, `verified: false`, `isSample: true`) display
 *   publicly with a visible "Sample Profile" label.
 * - Inactive profiles (`active: false`) remain hidden until verified & activated.
 * - To attach a real portrait, place the file in `public/images/team/<name>.webp`
 *   and set `image: "/images/team/<name>.webp"`.
 */
export const teamMembers = [
  // LEADERSHIP (Confirmed)
  {
    id: "director-founder",
    name: "Er. Sovran Singh Patel",
    designation: "Director & Founder",
    department: "Leadership",
    shortBio:
      "Founder and Director of Grow Skills Tech Pvt. Ltd., guiding the company's focus across software development, scalable technology solutions, business growth, and engineering team development.",
    image: "/images/team/sovran-singh-patel.jpg",
    linkedIn: "",
    displayOrder: 1,
    featured: true,
    active: true,
    verified: true,
    isSample: false,
  },
  {
    id: "co-founder",
    name: "Er. Shivam Dixit",
    designation: "Director & Co-Founder",
    department: "Leadership",
    shortBio:
      "Director & Co-Founder at Grow Skills Tech Pvt. Ltd. Additional biographical details will be updated upon final confirmation.",
    image: "/images/team/shivam-dixit.jpg",
    linkedIn: "",
    displayOrder: 2,
    featured: true,
    active: true,
    verified: true,
    isSample: false,
  },

  // INACTIVE EXECUTIVE DEMO PROFILES (Hidden until verified & activated)
  {
    id: "coo",
    name: "Demo Member 01",
    designation: "Chief Operating Officer (COO)",
    department: "Executive Management",
    shortBio:
      "Sample executive operations profile overseeing delivery workflows, cross-team coordination, and international client operations. Replace with verified profile details.",
    image: null,
    linkedIn: "",
    displayOrder: 3,
    featured: false,
    active: false,
    verified: false,
    isSample: true,
    sampleLabel: "Sample Profile",
  },
  {
    id: "cto",
    name: "Demo Member 02",
    designation: "Chief Technology Officer (CTO)",
    department: "Executive Management",
    shortBio:
      "Sample technical leadership profile guiding system architecture, engineering standards, AI integrations, and cloud reliability. Replace with verified profile details.",
    image: null,
    linkedIn: "",
    displayOrder: 4,
    featured: false,
    active: false,
    verified: false,
    isSample: true,
    sampleLabel: "Sample Profile",
  },
  {
    id: "rohit-rayakwar",
    name: "Rohit Rayakwar",
    designation: "Computer Engineer & Full-Stack Developer",
    department: "Technology Team",
    shortBio:
      "B.E. & M.Tech (Computer Engineering) and Project Engineer at BEL in IT & network operations. Full-stack developer specializing in Next.js, React, Node.js, MERN, UI/UX, 3D web, and AI.",
    image: "/images/team/rohit-rayakwar.jpg",
    linkedIn: "",
    displayOrder: 5,
    featured: false,
    active: true,
    verified: true,
    isSample: false,
  },
  {
    id: "business-development-associate",
    name: "Shraddha Mehra",
    designation: "Business Development Associate",
    department: "Business & Operations",
    shortBio:
      "Supports client discovery calls, requirement scoping, and proposal coordination for startups, businesses, and international technology partnerships at Grow Skills Tech.",
    image: "/images/team/shraddha-mehra.jpg",
    linkedIn: "",
    displayOrder: 6,
    featured: false,
    active: true,
    verified: true,
    isSample: false,
  },
  {
    id: "ankit-rai",
    name: "Ankit Rai",
    designation: "Social Media Handler",
    department: "Digital Growth Team",
    shortBio:
      "Manages daily social media publishing, content calendars, audience engagement, and platform growth across Instagram, Facebook, and emerging channels.",
    image: null,
    linkedIn: "",
    displayOrder: 7,
    featured: false,
    active: true,
    verified: true,
    isSample: false,
  },
  {
    id: "aniket-verma",
    name: "Aniket Verma",
    designation: "Developer",
    department: "Technology Team",
    shortBio:
      "Develops responsive websites, interactive front-end interfaces, and reliable web applications tailored for modern brands and digital campaigns.",
    image: null,
    linkedIn: "",
    displayOrder: 8,
    featured: false,
    active: true,
    verified: true,
    isSample: false,
  },
  {
    id: "full-stack-developer",
    name: "Demo Member 04",
    designation: "Full Stack Developer",
    department: "Technology Team",
    shortBio:
      "Sample engineering profile building end-to-end web platforms, REST APIs, and database-backed business applications. Replace with verified profile details.",
    image: null,
    linkedIn: "",
    displayOrder: 9,
    featured: false,
    active: true,
    verified: false,
    isSample: true,
    sampleLabel: "Sample Profile",
  },
  {
    id: "frontend-developer",
    name: "Demo Member 05",
    designation: "Frontend Developer",
    department: "Technology Team",
    shortBio:
      "Sample engineering profile crafting responsive React and Next.js interfaces, accessible UI systems, and smooth user interactions. Replace with verified profile details.",
    image: null,
    linkedIn: "",
    displayOrder: 10,
    featured: false,
    active: true,
    verified: false,
    isSample: true,
    sampleLabel: "Sample Profile",
  },

  // INACTIVE SUGGESTED POSITIONS (Hidden until verified and activated)
  {
    id: "ceo",
    name: "",
    designation: "Chief Executive Officer (CEO)",
    department: "Executive Management",
    shortBio: "",
    image: null,
    linkedIn: "",
    displayOrder: 8,
    featured: false,
    active: false,
    verified: false,
    isSample: false,
    optionalRole: true,
  },
  {
    id: "backend-developer",
    name: "",
    designation: "Backend Developer",
    department: "Technology Team",
    shortBio: "",
    image: null,
    linkedIn: "",
    displayOrder: 9,
    featured: false,
    active: false,
    verified: false,
    isSample: false,
  },
  {
    id: "mobile-app-developer",
    name: "",
    designation: "Mobile App Developer",
    department: "Technology Team",
    shortBio: "",
    image: null,
    linkedIn: "",
    displayOrder: 10,
    featured: false,
    active: false,
    verified: false,
    isSample: false,
  },
  {
    id: "ui-ux-designer",
    name: "",
    designation: "UI/UX Designer",
    department: "Technology Team",
    shortBio: "",
    image: null,
    linkedIn: "",
    displayOrder: 11,
    featured: false,
    active: false,
    verified: false,
    isSample: false,
  },
  {
    id: "software-engineer",
    name: "",
    designation: "Software Engineer",
    department: "Technology Team",
    shortBio: "",
    image: null,
    linkedIn: "",
    displayOrder: 12,
    featured: false,
    active: false,
    verified: false,
    isSample: false,
  },
  {
    id: "digital-marketing-manager",
    name: "",
    designation: "Digital Marketing Manager",
    department: "Digital Growth Team",
    shortBio: "",
    image: null,
    linkedIn: "",
    displayOrder: 13,
    featured: false,
    active: false,
    verified: false,
    isSample: false,
  },
  {
    id: "seo-specialist",
    name: "",
    designation: "SEO Specialist",
    department: "Digital Growth Team",
    shortBio: "",
    image: null,
    linkedIn: "",
    displayOrder: 14,
    featured: false,
    active: false,
    verified: false,
    isSample: false,
  },
  {
    id: "content-strategist",
    name: "",
    designation: "Content Strategist",
    department: "Digital Growth Team",
    shortBio: "",
    image: null,
    linkedIn: "",
    displayOrder: 16,
    featured: false,
    active: false,
    verified: false,
    isSample: false,
  },
  {
    id: "graphic-designer",
    name: "",
    designation: "Graphic Designer",
    department: "Digital Growth Team",
    shortBio: "",
    image: null,
    linkedIn: "",
    displayOrder: 17,
    featured: false,
    active: false,
    verified: false,
    isSample: false,
  },
  {
    id: "project-manager",
    name: "",
    designation: "Project Manager",
    department: "Business & Operations",
    shortBio: "",
    image: null,
    linkedIn: "",
    displayOrder: 18,
    featured: false,
    active: false,
    verified: false,
    isSample: false,
  },
  {
    id: "quality-assurance-engineer",
    name: "",
    designation: "Quality Assurance Engineer",
    department: "Business & Operations",
    shortBio: "",
    image: null,
    linkedIn: "",
    displayOrder: 19,
    featured: false,
    active: false,
    verified: false,
    isSample: false,
  },
];

export function getLeadershipProfile(id) {
  return (
    teamMembers.find(
      (member) =>
        member.id === id &&
        member.active === true &&
        (member.verified === true || member.isSample === true)
    ) || null
  );
}

export function getPublicTeamMembers() {
  return teamMembers
    .filter((member) => {
      if (member.featured || !member.active || !member.name?.trim()) {
        return false;
      }
      return member.verified === true || member.isSample === true;
    })
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getExecutiveManagementMembers() {
  return getPublicTeamMembers().filter(
    (member) => member.department === "Executive Management"
  );
}

export function getCoreSpecialistMembers() {
  return getPublicTeamMembers().filter(
    (member) => member.department !== "Executive Management"
  );
}
