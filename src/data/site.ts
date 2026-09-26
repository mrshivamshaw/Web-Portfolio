export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://mrshivamshaw.vercel.app").replace(/\/$/, ""),
  name: "Shivam Shaw",
  shortName: "SHIVAM",
  role: "IT Engineer @ Keysight Technologies · Full-Stack & AI Engineer",
  location: "India",
  email: "shivamshaw9005@gmail.com",
  resume: "/resume.pdf",
  description:
    "Shivam Shaw is a full-stack & AI engineer at Keysight Technologies building AI-powered products — RAG pipelines, AI agents, multi-tenant deploy platforms — with Next.js, Node.js, Python, Django and LangChain.",
  keywords: [
    "Shivam Shaw",
    "mrshivamshaw",
    "Full Stack Developer",
    "AI Engineer",
    "Generative AI",
    "RAG",
    "AI Agents",
    "LangChain",
    "Next.js",
    "Django",
    "Node.js",
    "Salesforce Developer",
    "Keysight Technologies",
    "Software Engineer India",
  ],
  socials: {
    github: "https://github.com/mrshivamshaw",
    linkedin: "https://www.linkedin.com/in/mrshivamshaw",
    twitter: "https://twitter.com/mrshivamshaw",
    instagram: "https://www.instagram.com/_mrshivamshaw",
  },
  handles: {
    github: "mrshivamshaw",
    twitter: "@mrshivamshaw",
    // TODO: replace with your real LeetCode username
    leetcode: "mrshivamshaw",
  },
  openTo: "AI Engineering · Backend · Full-Stack roles",
} as const;

export const marquee = [
  "GENERATIVE AI",
  "RAG PIPELINES",
  "AI AGENTS",
  "NEXT.JS",
  "NODE.JS",
  "PYTHON",
  "DJANGO",
  "LANGCHAIN",
  "DOCKER",
  "SALESFORCE",
];

export const capabilities = [
  {
    title: "AI engineering",
    body: "RAG pipelines, LLM agents, guardrails and evaluation — AI stitched into products where it actually earns its place.",
  },
  {
    title: "Backend & infra",
    body: "Django, Node.js, event-driven workflows, Docker, Traefik and CI/CD — systems that keep running after the demo.",
  },
  {
    title: "Full-stack product",
    body: "React / Next.js frontends wired end-to-end to APIs, auth, payments and dashboards that real users depend on.",
  },
  {
    title: "Enterprise platforms",
    body: "Salesforce — Apex, Lightning Web Components, Flows, Service Cloud and Jenkins-based deployment pipelines.",
  },
];

export const stack = {
  Languages: ["TypeScript", "JavaScript", "Python", "C++", "Apex", "SQL"],
  "AI / ML": ["LangChain", "LLMs", "RAG", "Vector DBs", "MediaPipe", "AI Agents"],
  Backend: ["Node.js", "Express", "Django", "Laravel", "PostgreSQL", "MongoDB"],
  Frontend: ["React", "Next.js", "Tailwind CSS", "Lightning Web Components"],
  "Infra / DevOps": ["Docker", "Traefik", "Jenkins", "Salesforce CLI", "Vercel", "VPS"],
};
