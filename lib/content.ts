import type { StationName } from "./view";
import type { hills } from "./terrain";

export type Lang = "en" | "es";

export const profile = {
  name: "Santiago Hernandez",
  email: "santiagohdz2809@gmail.com",
  github: "https://github.com/SantyHdz",
  linkedin: "https://www.linkedin.com/in/santyhdz-fullstack",
  site: "https://my-portafolio-santyhdz-full-stack.vercel.app",
};

type T = Record<Lang, string>;

export type Project = {
  id: StationName;
  hill: keyof typeof hills;
  name: string;
  tags: string;
  headline: T;
  body: T;
  points: Record<Lang, string[]>;
  stack: string[];
  image?: { src: string; w: number; h: number; alt: T };
  live?: string;
  code: { label: T; href: string }[];
};

const frontend: T = { en: "Frontend code", es: "Código del frontend" };
const backend: T = { en: "Backend code", es: "Código del backend" };

export const projects: Project[] = [
  {
    id: "clover",
    hill: "panDeAzucar",
    name: "Clover Wallet",
    tags: "Next.js, FastAPI, Supabase",
    headline: {
      en: "Personal finance that also remembers who owes you",
      es: "Finanzas personales que también recuerdan quién te debe",
    },
    body: {
      en: "Most budgeting apps stop at income and expenses. Clover Wallet keeps debts and loans apart, records partial payments, and shows how close each one is to being settled.",
      es: "Muchas apps de presupuesto se quedan en ingresos y gastos. Clover Wallet separa deudas y préstamos, registra abonos parciales y muestra cuánto falta para saldar cada uno.",
    },
    points: {
      en: [
        "Savings goals, charts and reports that export to PDF",
        "Forms validated with Zod, server data cached with TanStack Query",
        "A separate FastAPI service behind the Next.js app",
      ],
      es: [
        "Metas de ahorro, gráficas y reportes que se exportan a PDF",
        "Formularios validados con Zod y datos en caché con TanStack Query",
        "Un servicio FastAPI independiente detrás de la app en Next.js",
      ],
    },
    stack: ["Next.js 16", "TypeScript", "FastAPI", "Supabase", "TanStack Query", "Recharts"],
    image: {
      src: "/projects/clover.webp",
      w: 1600,
      h: 545,
      alt: {
        en: "Clover Wallet summary with income, expenses, debts and loans, using sample figures",
        es: "Resumen de Clover Wallet con ingresos, gastos, deudas y préstamos, con cifras de ejemplo",
      },
    },
    live: "https://clover-wallet-amber.vercel.app",
    code: [
      { label: frontend, href: "https://github.com/SantyHdz/clover_wallet_v2" },
      { label: backend, href: "https://github.com/SantyHdz/Clover_Wallet_BACKEND" },
    ],
  },
  {
    id: "tasker",
    hill: "volador",
    name: "Tasker Master",
    tags: "Next.js, FastAPI, n8n",
    headline: {
      en: "Reminders that reach you once, and on time",
      es: "Recordatorios que llegan una sola vez y a tiempo",
    },
    body: {
      en: "A task manager with an automation behind it. Every ten minutes an n8n workflow asks the API what is due and sends the reminder to Telegram.",
      es: "Un gestor de tareas con una automatización detrás. Cada diez minutos, un flujo de n8n le pregunta a la API qué está por vencer y envía el recordatorio a Telegram.",
    },
    points: {
      en: [
        "Reminders at 24 hours, 1 hour and 10 minutes, each tracked in the database to avoid repeats",
        "JWT login, with rate limits on sign-in and sign-up",
        "A date and time picker built without external libraries",
      ],
      es: [
        "Avisos a 24 horas, 1 hora y 10 minutos, registrados en la base de datos para no repetirlos",
        "Login con JWT y límite de intentos al entrar y registrarse",
        "Selector de fecha y hora hecho sin librerías externas",
      ],
    },
    stack: ["Next.js 15", "TypeScript", "FastAPI", "PostgreSQL", "SQLAlchemy", "n8n"],
    image: {
      src: "/projects/tasker-board.webp",
      w: 1400,
      h: 868,
      alt: {
        en: "Tasker Master dashboard with sample tasks sorted by priority and due date",
        es: "Panel de Tasker Master con tareas de ejemplo por prioridad y fecha",
      },
    },
    live: "https://tasker-master-front.vercel.app",
    code: [
      { label: frontend, href: "https://github.com/SantyHdz/tasker_master_front" },
      { label: backend, href: "https://github.com/SantyHdz/tasker_master_back" },
    ],
  },
  {
    id: "builder",
    hill: "picacho",
    name: "PC Builder",
    tags: "C#, .NET, React",
    headline: {
      en: "A layered .NET backend with a React front",
      es: "Un backend .NET por capas con un frontend en React",
    },
    body: {
      en: "A university project for putting together a computer part by part. The backend keeps domain, data access, business logic and HTTP services in separate layers.",
      es: "Un proyecto universitario para armar un computador pieza por pieza. El backend separa dominio, acceso a datos, lógica de negocio y servicios HTTP en capas distintas.",
    },
    points: {
      en: ["Unit tests in their own project", "React, TypeScript and Vite on the frontend"],
      es: ["Pruebas unitarias en su propio proyecto", "React, TypeScript y Vite en el frontend"],
    },
    stack: ["C#", ".NET", "ASP.NET Core", "React", "TypeScript", "Vite"],
    code: [
      { label: backend, href: "https://github.com/SantyHdz/pc_builder" },
      { label: frontend, href: "https://github.com/SantyHdz/pc_builder_front" },
    ],
  },
];

export const copy = {
  en: {
    title: "Santiago Hernandez, full-stack developer",
    description:
      "Full-stack developer in Medellín, Colombia. React, Next.js, TypeScript, Python and C#, plus automation with n8n. Available for remote work.",
    skip: "Skip to work",
    nav: { work: "Work", path: "Experience", contact: "Contact" },
    other: { label: "Español", href: "/es" },
    intro:
      "Full-stack developer in Medellín. I build web apps, APIs and automations, and I work on GIS software.",
    seeWork: "See the work",
    write: "Write to me",
    work: "Three projects, three hills",
    workNote: "Pick one, or keep scrolling and the map will take you there.",
    live: "Open live demo",
    path: "Experience",
    jobs: [
      {
        date: "Apr 2026 to now",
        title: "Junior software developer",
        org: "HyG Consultores (MapGIS)",
        text: "I help build MapGIS 10, the company's new core platform: GIS functions, backend services and APIs, and the backends of in-house applications.",
      },
      {
        date: "In progress",
        title: "Software development technologist",
        org: "Instituto Tecnológico Metropolitano (ITM)",
        text: "",
      },
    ],
    toolsTitle: "What I work with",
    tools: [
      ["Interfaces", "React, Next.js, TypeScript, Tailwind CSS"],
      ["Services", "Python, FastAPI, SQLAlchemy, C#, .NET"],
      ["Data", "PostgreSQL, Supabase, SQL Server, MongoDB"],
      ["Automation", "n8n, Ollama, OpenRouter"],
      ["Delivery", "Docker, GitHub, Vercel, Render"],
    ],
    contact: "Have something to build?",
    contactText:
      "Send me the role, the project or the task you want automated. I work remotely from Colombia, UTC-5.",
    copyMail: "Copy email",
    copied: "Copied",
    pulse: "About the pulse",
    pulseText:
      "This valley moves at 114 beats per minute, the median tempo of the songs I played most in 2026.",
    up: "Turn it up",
    down: "Calm it down",
    note: "The relief is an interpretation of the Aburrá Valley, not survey data.",
  },
  es: {
    title: "Santiago Hernandez, desarrollador full-stack",
    description:
      "Desarrollador full-stack en Medellín, Colombia. React, Next.js, TypeScript, Python y C#, y automatización con n8n. Disponible para trabajo remoto.",
    skip: "Ir a los proyectos",
    nav: { work: "Proyectos", path: "Experiencia", contact: "Contacto" },
    other: { label: "English", href: "/" },
    intro:
      "Desarrollador full-stack en Medellín. Construyo aplicaciones web, APIs y automatizaciones, y trabajo en software GIS.",
    seeWork: "Ver proyectos",
    write: "Escríbeme",
    work: "Tres proyectos, tres cerros",
    workNote: "Elige uno, o sigue bajando y el mapa te lleva.",
    live: "Abrir demo",
    path: "Experiencia",
    jobs: [
      {
        date: "Abr 2026 a hoy",
        title: "Desarrollador de software junior",
        org: "HyG Consultores (MapGIS)",
        text: "Ayudo a construir MapGIS 10, la nueva plataforma central de la empresa: funciones GIS, servicios backend y APIs, y backends de aplicaciones internas.",
      },
      {
        date: "En curso",
        title: "Tecnología en desarrollo de software",
        org: "Instituto Tecnológico Metropolitano (ITM)",
        text: "",
      },
    ],
    toolsTitle: "Con qué trabajo",
    tools: [
      ["Interfaces", "React, Next.js, TypeScript, Tailwind CSS"],
      ["Servicios", "Python, FastAPI, SQLAlchemy, C#, .NET"],
      ["Datos", "PostgreSQL, Supabase, SQL Server, MongoDB"],
      ["Automatización", "n8n, Ollama, OpenRouter"],
      ["Entrega", "Docker, GitHub, Vercel, Render"],
    ],
    contact: "¿Tienes algo por construir?",
    contactText:
      "Cuéntame del cargo, del proyecto o de la tarea que quieres automatizar. Trabajo en remoto desde Colombia, UTC-5.",
    copyMail: "Copiar correo",
    copied: "Copiado",
    pulse: "Sobre el pulso",
    pulseText:
      "Este valle se mueve a 114 pulsaciones por minuto, el tempo mediano de las canciones que más escuché en 2026.",
    up: "Súbele",
    down: "Bájale",
    note: "El relieve es una interpretación del Valle de Aburrá, no datos topográficos.",
  },
} as const;
