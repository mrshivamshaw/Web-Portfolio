export type Project = {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  year: string;
  kind: "personal" | "professional";
  image?: string;
  live?: string;
  repo?: string;
  stack: string[];
  problem: string;
  approach: string[];
  architecture?: string[];
  outcomes?: string[];
  /** true while details are still being written — renders a "draft" notice */
  draft?: boolean;
};

export const projects: Project[] = [
  {
    slug: "prompt-to-deploy-platform",
    title: "Prompt-to-Deploy SaaS",
    tagline: "Describe an app in plain English, get a running full-stack MERN deployment on its own URL.",
    category: "AI · PLATFORM · INFRA",
    year: "2025",
    kind: "professional",
    stack: ["Next.js", "LLMs", "Docker", "Traefik", "Node.js", "Cron", "Payments", "VPS"],
    problem:
      "Non-developers wanted working web apps, not code snippets. Generating code with an LLM is the easy part — building, isolating, routing and hosting each generated app safely for many tenants is the hard part.",
    approach: [
      "LLM pipeline turns a natural-language prompt into a structured MERN project",
      "Each generated app is containerised with Docker and spun up dynamically",
      "Traefik reverse-proxies tenant-specific subdomains to the right container",
      "Cron-based schedulers handle builds, cleanup and lifecycle tasks",
      "Secure authentication and integrated payments for the SaaS layer",
    ],
    architecture: ["Next.js app", "LLM generation service", "Build queue (cron)", "Docker runtime", "Traefik edge router", "VPS"],
    outcomes: ["Multi-tenant deployments on a single VPS", "Prompt → live URL with zero manual steps"],
    draft: true,
  },
  {
    slug: "aiquerynet",
    title: "AIQueryNet",
    tagline: "Talk to your database — voice and natural-language queries answered through a RAG pipeline.",
    category: "AI · RAG · VOICE",
    year: "2025",
    kind: "personal",
    image: "/images/projects/aiquerynet.png",
    live: "https://aiquerynet.vercel.app",
    repo: "https://github.com/mrshivamshaw/aiquerynet-backend",
    stack: ["Python", "LangChain", "RAG", "TypeScript", "Next.js", "SQL"],
    problem:
      "Querying data still requires knowing SQL and the schema. Business users want to ask questions out loud and get answers.",
    approach: [
      "Speech-to-text converts spoken questions into natural language",
      "Schema-aware retrieval grounds the LLM in the actual database structure",
      "LLM generates and validates SQL before execution",
      "Results are summarised back into human-readable answers",
    ],
    architecture: ["Next.js client", "Python API", "Vector store (schema docs)", "LLM", "SQL database"],
    draft: true,
  },
  {
    slug: "ai-interview-platform",
    title: "AI Interview Platform",
    tagline: "Mock interviews with an AI interviewer, real-time video analysis and automated evaluation.",
    category: "AI · COMPUTER VISION",
    year: "2025",
    kind: "professional",
    stack: ["LLMs", "MediaPipe", "Speech-to-Text", "React", "Node.js"],
    problem:
      "Candidates lack realistic interview practice and recruiters spend hours on first-round screening.",
    approach: [
      "AI interviewer runs adaptive, role-specific mock interviews",
      "MediaPipe processes the video feed in real time",
      "Automated transcription of every answer",
      "LLM-based evaluation logic scores candidates for selection",
    ],
    draft: true,
  },
  {
    slug: "dynamic-docker-spin-up",
    title: "Dynamic Docker Spin-Up",
    tagline: "On-demand container orchestration — spin up isolated environments per request via an API.",
    category: "BACKEND · INFRA",
    year: "2025",
    kind: "personal",
    repo: "https://github.com/mrshivamshaw/dynamic-docker-spin-up",
    stack: ["Python", "Docker SDK", "REST API"],
    problem: "Running untrusted or per-user workloads needs fast, isolated, disposable environments.",
    approach: [
      "API endpoint provisions a fresh container per request",
      "Lifecycle management: create, route, monitor and tear down",
      "Foundation for the multi-tenant deploy platform",
    ],
    draft: true,
  },
  {
    slug: "pern-chat-app",
    title: "PERN Chat",
    tagline: "Real-time chat with presence, built on PostgreSQL, Express, React and Node.",
    category: "REAL-TIME · FULL-STACK",
    year: "2025",
    kind: "personal",
    image: "/images/projects/chat-app.png",
    live: "https://pern-chat-app.vercel.app",
    repo: "https://github.com/mrshivamshaw/pern-chat-app",
    stack: ["PostgreSQL", "Express", "React", "Node.js", "Socket.io", "TypeScript"],
    problem: "A production-style real-time messaging system with auth and persistent history.",
    approach: [
      "WebSocket (Socket.io) layer for instant delivery and online presence",
      "Relational schema in PostgreSQL for users, conversations and messages",
      "JWT authentication and protected routes",
    ],
  },
  {
    slug: "codegyaan",
    title: "CodeGyaan",
    tagline: "Full-stack ed-tech platform — courses, instructors, payments and progress tracking.",
    category: "FULL-STACK · ED-TECH",
    year: "2024",
    kind: "personal",
    image: "/images/projects/codegyaan.png",
    live: "https://code-gyaan2.vercel.app",
    repo: "https://github.com/mrshivamshaw/CodeGyaan2",
    stack: ["React", "Node.js", "Express", "MongoDB", "Razorpay"],
    problem: "Instructors need a simple way to publish courses; students need a clean way to buy and follow them.",
    approach: [
      "Role-based dashboards for students and instructors",
      "Course creation with sections, lectures and media uploads",
      "Payment integration and enrolment flow",
    ],
  },
];

export const featured = projects;
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
