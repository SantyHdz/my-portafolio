export const profile = {
  name: "Santiago Hernandez",
  email: "santiagohdz2809@gmail.com",
  github: "https://github.com/SantyHdz",
  // linkedin: "https://www.linkedin.com/in/your-handle", // add when you have it
};

export type Project = {
  name: string;
  description: string;
  stack: string[];
  live: string;
  links: { label: string; href: string }[];
  image?: string; // optional: put a screenshot in /public/projects and set "/projects/file.png"
};

export const projects: Project[] = [
  {
    name: "Tasker Master",
    description:
      "Full-stack task manager with priorities, due dates, search and pagination. A scheduled n8n workflow sends due-date reminders to Telegram.",
    stack: ["Next.js 15", "TypeScript", "Tailwind", "FastAPI", "PostgreSQL", "JWT", "n8n"],
    live: "https://tasker-master-front.vercel.app",
    links: [
      { label: "Frontend code", href: "https://github.com/SantyHdz/tasker_master_front" },
      { label: "Backend code", href: "https://github.com/SantyHdz/tasker_master_back" },
    ],
  },
  {
    name: "Clover Wallet",
    description:
      "Personal finance app: income and expenses, debts and loans with repayment tracking, reports and a dashboard, with dark mode.",
    stack: ["Next.js", "TypeScript", "Python API", "Vercel", "Render"],
    live: "https://clover-wallet-amber.vercel.app",
    links: [
      { label: "Frontend code", href: "https://github.com/SantyHdz/clover_wallet_v2" },
      { label: "Backend code", href: "https://github.com/SantyHdz/Clover_Wallet_BACKEND" },
    ],
  },
];

export const skills = [
  { title: "Languages", items: ["Python", "JavaScript", "TypeScript", "C#", "Java", "SQL"] },
  { title: "Frontend", items: ["React", "Next.js", "Svelte", "Angular", "Vite", "Tailwind CSS"] },
  { title: "Backend & data", items: ["FastAPI", "SQLAlchemy", "REST APIs", "JWT", "PostgreSQL", "MySQL", "SQL Server", "MongoDB"] },
  { title: "AI & automation", items: ["n8n", "Ollama", "OpenRouter", "Power BI"] },
  { title: "DevOps & tools", items: ["Docker", "Microservices", "GitHub", "Vercel", "Render", "Supabase", "Postman", "Figma"] },
];

export const marquee = [
  "React", "Next.js", "TypeScript", "Python", "FastAPI", "PostgreSQL", "Docker",
  "n8n", "Tailwind", "REST APIs", "Microservices", "Supabase", "Vercel", "Ollama",
];

export const timeline = [
  {
    date: "Apr 2026 – Present",
    title: "Junior Software Developer",
    org: "HyG Consultores (MapGIS)",
    kind: "work" as const,
    bullets: [
      "Helped build MapGIS 10, the company's new core product platform: a large infrastructure and microservices project.",
      "Worked across the platform: GIS functions, backend services and APIs, and backends of in-house applications.",
    ],
  },
  {
    date: "In progress",
    title: "Software Development Technologist",
    org: "Instituto Tecnologico Metropolitano (ITM)",
    kind: "study" as const,
    bullets: ["6th semester."],
  },
  {
    date: "Jan – Jul 2023",
    title: "Sales & Customer Service Advisor",
    org: "Todo Piscinas del Cauca",
    kind: "work" as const,
    bullets: ["Advised customers, prepared sales and handled after-sales support."],
  },
  {
    date: "Aug – Dec 2022",
    title: "Technical Certificate, Computer Systems Assistant",
    org: "Fundacion Universitaria Catolica del Norte (UCN)",
    kind: "study" as const,
    bullets: [],
  },
];

export const services = [
  { icon: "globe", title: "Landing pages & web apps", text: "Fast, responsive sites and small apps in React or Next.js, deployed and ready to share." },
  { icon: "workflow", title: "n8n & AI automation", text: "Connect forms, email, spreadsheets, CRMs and AI assistants so repetitive work runs by itself." },
  { icon: "server", title: "Backend & APIs", text: "REST APIs, databases, authentication and integrations with FastAPI and Node." },
  { icon: "wrench", title: "Fixes & small features", text: "Bug fixes and new features for projects that already exist." },
] as const;
