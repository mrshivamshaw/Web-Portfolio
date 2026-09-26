export type Role = { title: string; start: string; end: string; location?: string };

export type Experience = {
  company: string;
  url?: string;
  logo?: string;
  roles: Role[];
  summary?: string;
  highlights: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    company: "Keysight Technologies",
    url: "https://www.keysight.com",
    roles: [
      { title: "Information Technology Engineer", start: "Aug 2026", end: "Present", location: "Gurugram" },
      { title: "IT Intern", start: "Jan 2026", end: "Jul 2026", location: "Gurugram" },
    ],
    highlights: [
      "Salesforce development across Apex, Lightning Web Components and Flows",
      "Building guardrails for AI-generated Knowledge content",
      "Service Cloud case management and data migration",
      "CI/CD pipelines with Jenkins and Salesforce CLI",
      "Researching AI-driven incident management",
    ],
    stack: ["Salesforce", "Apex", "LWC", "Jenkins", "Generative AI"],
  },
  {
    company: "Pave The Way AI",
    logo: "/images/logos/pave.png",
    roles: [{ title: "SDE Intern", start: "Oct 2025", end: "Dec 2025", location: "Sharjah, UAE (Remote)" }],
    highlights: [
      "Built a RAG-based agent for AI-driven college counseling and recommendations",
      "Student performance tracking with graph-based visualizations",
      "Designed SAT preparation guides and structured learning content",
      "Owned frontend + backend in Django, incl. custom management commands",
    ],
    stack: ["Django", "Python", "RAG", "LangChain"],
  },
  {
    company: "GrowthPurple Technologies",
    logo: "/images/logos/growthpurple.svg",
    roles: [
      { title: "SDE", start: "Jan 2025", end: "Jul 2025", location: "Hyderabad" },
      { title: "SDE Intern", start: "Aug 2024", end: "Jan 2025", location: "Hyderabad" },
    ],
    summary: "Worked extensively with Generative AI and LLMs to build intelligent platforms.",
    highlights: [
      "AI SaaS that generates and deploys full-stack MERN apps from natural-language prompts — Docker per tenant, Traefik routing, VPS deployment",
      "AI mock-interview platform with MediaPipe video processing, transcription and AI evaluation",
      "SAT prep platform with adaptive test series (React + Laravel) and async email pipeline",
      "Zapier-like back-office automation engine in Django + React with event-driven triggers",
    ],
    stack: ["Next.js", "Docker", "Traefik", "LLMs", "Django", "Laravel", "React"],
  },
  {
    company: "Smalltowntalks",
    logo: "/images/logos/smalltowntalks.png",
    roles: [{ title: "Frontend Developer (Freelance)", start: "Sep 2024", end: "Dec 2024" }],
    highlights: [
      "Shipped multiple production websites — aluminium industry, adventure platform and the company site",
      "Responsive, performance-focused builds with React and Tailwind CSS",
    ],
    stack: ["React", "Tailwind CSS"],
  },
];

export const education = [
  {
    school: "Asansol Engineering College (AEC)",
    degree: "B.Tech, Computer Science & Engineering",
    period: "2022 — 2026",
  },
  {
    school: "J.K.R.R Hindi +2 High School, Chirkunda",
    degree: "Higher Secondary, Science",
    period: "2020 — 2022",
  },
];
