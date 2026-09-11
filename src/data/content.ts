export interface NavItem {
  label: string;
  href: string;
  index: string;
}

export interface Project {
  id: string;
  index: string;
  year: string;
  title: string;
  tagline: string;
  problem: string;
  role: string;
  decisions: string[];
  tradeoffs: string;
  outcome: string;
  tech: string[];
  liveHref?: string;
  repoHref?: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface Social {
  label: string;
  href: string;
}

export const nav: NavItem[] = [
  { label: "Index", href: "#hero", index: "00" },
  { label: "About", href: "#about", index: "01" },
  { label: "Work", href: "#work", index: "02" },
  { label: "Skills", href: "#skills", index: "03" },
  { label: "Contact", href: "#contact", index: "04" },
];

export const site = {
  hero: {
    name: "Siddeshwar",
    role: "Full-Stack Developer",
    statement:
      "I'm a final-year Computer Science student who enjoys building full-stack applications, solving problems, and learning how things work behind the scenes.",
    location: "Bengaluru, India",
    availability: "Open to internship & full-time SDE roles",
  },
  resume: {
    label: "Resume",
    href: "/Siddeshwar-Resume.pdf",
  },
  about: {
    heading: "I like the layer where networking theory turns into working code.",
    paragraphs: [
      "I'm a Computer Science student at Presidency University, Bangalore, specializing in Networks — but most of what I actually build lives a layer up from OSI diagrams: React front ends, REST APIs, and the databases underneath them.",
      "At Plentra Technologies I built and debugged a real-time anonymous chat feature for a student marketplace, which is where I got properly interested in the stuff that breaks under concurrency — race conditions, retries, the gap between 'works in the demo' and 'works under load'.",
      "That's the itch behind SeatWise: a restaurant booking system I built specifically to prove a table can't be double-booked, with pessimistic locking, tenant isolation, and 20 concurrent requests thrown at real Postgres until exactly one ever wins.",
      "Outside of coursework, I've worked through 250+ DSA problems on LeetCode and CodeChef, and led a team into the top 10 of 150 at CodeFury 7.0.",
    ],
    traits: [
      "Networks-minded, full-stack in practice",
      "Tests for concurrency, not just the happy path",
      "250+ DSA problems solved",
      "Ships, then hardens",
    ],
  },
  projects: [
    {
      id: "seatwise",
      index: "01",
      year: "2025",
      title: "SeatWise",
      tagline: "Concurrency-safe restaurant booking platform",
      problem:
        "Table booking is a race condition waiting to happen — two guests can hit reserve on the same table in the same window, and a plain update-based flow won't catch it under real concurrent load. On top of that, a multi-tenant system needs hard isolation between restaurants, and refresh-token auth needs to survive token theft without quietly staying valid.",
      role: "Solo build — architecture, backend, and auth end to end.",
      decisions: [
        "Pessimistic row locking with deterministic lock ordering, backed by a Postgres exclusion constraint as a last-resort backstop — verified by firing 20 concurrent booking requests at a real Postgres instance and confirming exactly one ever succeeds.",
        "PostgreSQL Row-Level Security for tenant isolation instead of relying on application-layer checks alone, so a bug in a controller can't leak one restaurant's bookings into another's.",
        "Rotated httpOnly refresh cookies with reuse detection — replaying an old refresh token revokes every session in that family instead of silently succeeding.",
        "A layered REST API (routes → controllers → services → Prisma) with Zod validation at the boundary, plus a GitHub Actions pipeline running unit, component, and concurrency tests on every change.",
        "A retrieval-augmented chatbot (OpenAI embeddings + pgvector) for restaurant recommendations grounded in real data, paired with a logistic-regression no-show model feeding an exact Poisson-binomial overbooking calculator.",
      ],
      tradeoffs:
        "Pessimistic locking and per-tenant RLS both add overhead a single-tenant, lock-free design wouldn't have — accepted deliberately in exchange for a booking flow that's provably correct under concurrent writes, rather than correct until someone reports a double-booking.",
      outcome:
        "The booking path holds under real concurrent load — 20 simultaneous requests against Postgres, exactly one wins, every time — with that guarantee enforced by automated concurrency tests in CI rather than manual QA.",
      tech: [
        "React",
        "Node.js",
        "Express",
        "PostgreSQL",
        "Prisma",
        "Redis",
        "pgvector",
        "OpenAI API",
        "Docker Compose",
      ],
    },
    {
      id: "cohabify",
      index: "02",
      year: "2025",
      title: "Cohabify",
      tagline: "Shared living platform for splitting expenses and chores",
      problem:
        "Shared households run on ad hoc spreadsheets and group-chat IOUs — expenses get split unevenly, chores get forgotten, and nobody has a clear picture of who actually owes what.",
      role: "Solo build, end to end.",
      decisions: [
        "Zustand for persistent client-side state instead of Redux — enough to survive reloads without the boilerplate a household-scale app doesn't need.",
        "Settlement suggestions computed from a single shared expense/chore state rather than per-view, so balances stay consistent everywhere they're shown.",
        "Recharts for spending insights, and React Router to split expenses, chores, pantry, and settlements into distinct flows instead of one overloaded dashboard.",
      ],
      tradeoffs:
        "Keeping balance and settlement logic entirely client-side keeps the app fast and simple, but means that logic isn't shared with a backend — a reasonable trade for a household tool, less so if it needed to scale beyond one group's devices.",
      outcome:
        "Live and handling expense-splitting, weekly chore rotation, pantry lists, and settlement suggestions with live balance calculations for real households.",
      tech: ["React", "JavaScript", "Tailwind CSS", "Zustand", "React Router", "Recharts", "Framer Motion"],
      liveHref: "https://cohabify-iota.vercel.app",
    },
    {
      id: "nexara",
      index: "03",
      year: "2024",
      title: "Nexara",
      tagline: "Cross-platform productivity and habit tool",
      problem:
        "Task and habit tracking apps that only exist on one platform force a choice between mobile convenience and web access — Nexara was built to be one codebase that runs as both.",
      role: "Solo build, end to end.",
      decisions: [
        "React Native with Expo and TypeScript, exported to web from the same codebase instead of maintaining separate mobile and web clients.",
        "Supabase as the backend, including a scheduled 'weekly-reset' function that handles recurring task and habit resets server-side instead of relying on client-side timers.",
      ],
      tradeoffs:
        "Building on Expo's managed workflow trades some native-module flexibility for shipping one codebase to both mobile and web.",
      outcome:
        "Deployed as a live web app on Vercel alongside the Expo mobile build, with recurring resets handled automatically by a scheduled Supabase function.",
      tech: ["React Native", "Expo", "TypeScript", "Supabase"],
      liveHref: "https://nexara-siddesh2.vercel.app",
      repoHref: "https://github.com/siddxwar04/Productivity_Tool",
    },
  ] satisfies Project[],
  skills: [
    {
      label: "Languages",
      items: ["Python", "JavaScript", "TypeScript", "Java", "SQL", "HTML5", "CSS3"],
    },
    {
      label: "Frontend",
      items: ["React.js", "React Hooks", "Redux", "Zustand", "TanStack Query", "Tailwind CSS"],
    },
    {
      label: "Backend & APIs",
      items: ["Node.js", "Express.js", "REST APIs", "JWT", "Prisma", "Zod"],
    },
    {
      label: "Databases",
      items: ["PostgreSQL", "MySQL", "pgvector", "Redis"],
    },
    {
      label: "Networking",
      items: ["TCP/IP", "TCP vs UDP", "HTTP/HTTPS", "DNS", "OSI Model"],
    },
    {
      label: "AI / ML",
      items: ["OpenAI API", "NLP", "Data Processing & Manipulation"],
    },
    {
      label: "Core CS",
      items: ["DSA", "OOP", "DBMS", "Operating Systems", "Software Engineering"],
    },
    {
      label: "Tools & Practice",
      items: ["Git/GitHub", "Docker", "Postman", "React Testing Library", "Code Reviews", "Agile"],
    },
  ] satisfies SkillGroup[],
  contact: {
    heading: "Have something in mind? Let's talk.",
    subheading:
      "No contact form — just an inbox I actually read. Tell me what you're building, or just say hi.",
    email: "siddeshwarj004@gmail.com",
    phone: "+91 8088884986",
    location: "Bengaluru, India — GMT+5:30",
    availability: "Open to internship & full-time SDE roles",
  },
  socials: [
    { label: "GitHub", href: "https://github.com/siddxwar04" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/siddeshwar-k-jadhav-/" },
    { label: "LeetCode", href: "https://leetcode.com/u/siddx/" },
    { label: "CodeChef", href: "https://www.codechef.com/users/siddxwar80" },
  ] satisfies Social[],
};
