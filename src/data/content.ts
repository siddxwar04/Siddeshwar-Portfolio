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
  cover: string;
  gallery?: { src: string; alt: string }[];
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

export interface Experience {
  company: string;
  role: string;
  dates: string;
  location: string;
  product: string;
  bullets: string[];
  tech: string[];
}

export const nav: NavItem[] = [
  { label: "Index", href: "#hero", index: "00" },
  { label: "About", href: "#about", index: "01" },
  { label: "Experience", href: "#experience", index: "02" },
  { label: "Work", href: "#work", index: "03" },
  { label: "Skills", href: "#skills", index: "04" },
  { label: "Contact", href: "#contact", index: "05" },
];

export const site = {
  hero: {
    name: "Siddeshwar",
    role: "Full-Stack Developer",
    statement:
      "I'm a final-year Computer Science student who enjoys building full-stack applications, understanding system architecture, and learning how things work behind the scenes.",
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
      "SeatWise came next: a restaurant booking system I built specifically to prove a table can't be double-booked, with pessimistic locking, tenant isolation, and 20 concurrent requests thrown at real Postgres until exactly one ever wins.",
      "Outside of coursework, I've worked through 250+ DSA problems on LeetCode and CodeChef, and led a team into the top 10 of 150 at CodeFury 7.0.",
    ],
    traits: [
      "I start by understanding the problem",
      "I build across the stack, from frontend to backend",
      "I think through test cases, not just the happy path",
      "I work on scalability and the maturity of the product",
      "I ship first, then test, improve, and refine",
    ],
  },
  experience: [
    {
      company: "Plentra Technologies Pvt. Ltd.",
      role: "Application Development Intern, Frontend",
      dates: "Jul 2025 – Sep 2025",
      location: "Remote",
      product: "KollegeKit — student marketplace for new and secondhand goods",
      bullets: [
        "Developed responsive, reusable React.js UI components for the marketplace.",
        "Built and debugged an anonymous real-time chat feature using React Hooks and REST API integration, so students could message without exposing identity.",
        "Collaborated with a cross-functional team on feature planning, Git workflows, code reviews, testing, and debugging to improve UI reliability.",
      ],
      tech: ["React.js", "React Hooks", "REST APIs", "Git"],
    },
  ] satisfies Experience[],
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
      cover: "/project-photos/seatwise/cover.webp",
      gallery: [
        {
          src: "/project-photos/seatwise/landing.webp",
          alt: "SeatWise guest-facing landing page",
        },
        {
          src: "/project-photos/seatwise/search.webp",
          alt: "SeatWise discover page — guest search and filters for tonight's tables",
        },
        {
          src: "/project-photos/seatwise/console-book.webp",
          alt: "SeatWise owner console — tonight’s book with no-show risk scoring",
        },
        {
          src: "/project-photos/seatwise/console-overbooking.webp",
          alt: "SeatWise owner console — overbooking recommendations by slot",
        },
        {
          src: "/project-photos/seatwise/console-floor.webp",
          alt: "SeatWise owner console — floor plan and waitlist seating",
        },
      ],
      repoHref: "https://github.com/siddxwar04/SeatWise",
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
        "A minimum-cash-flow settlement algorithm for 'Settle Up' — split members into debtors and creditors by net balance, then greedily match the biggest debtor against the biggest creditor until both are paid off, so five housemates who owe each other in a circle end up with a handful of payments instead of everyone paying everyone.",
        "Zustand with a persisted, versioned store instead of a backend — house data lives entirely in localStorage, with migrate/merge logic so a schema change in a later update doesn't wipe out someone's existing ledger.",
        "Recharts for spending breakdowns, and React Router to keep expenses, chores, pantry, and settlements as separate flows instead of one dashboard trying to do everything.",
      ],
      tradeoffs:
        "Keeping balances and the settlement math entirely client-side keeps the app fast and dependency-free, but there's no backend behind it — nothing syncs across devices, and the versioned localStorage store carries the full weight of not losing anyone's data across an update.",
      outcome:
        "Live and handling expense-splitting, chore rotation, a shared pantry list, and a settle-up flow that collapses a household's tangled IOUs into the fewest payments needed to zero everyone out.",
      tech: ["React", "JavaScript", "Tailwind CSS", "Zustand", "React Router", "Recharts", "Framer Motion"],
      cover: "/project-photos/cohabify/cover.webp",
      gallery: [
        {
          src: "/project-photos/cohabify/home.webp",
          alt: "Cohabify house dashboard with balances, ledger, and chores",
        },
        {
          src: "/project-photos/cohabify/landing.webp",
          alt: "Cohabify marketing landing for shared living",
        },
      ],
      liveHref: "https://cohabify-iota.vercel.app",
      repoHref: "https://github.com/siddxwar04/cohabify",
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
        "A pg_cron-triggered Supabase edge function that runs every Monday at 00:00 UTC: it pulls the week's study minutes, ranks each user against their friend group, hands out a title — anywhere from 'Study Spark' up to 'Scholar Supreme' — plus XP, sends a push notification through Expo, and zeroes the counters for the new week. All of it server-side, so the leaderboard resets whether or not anyone has the app open.",
      ],
      tradeoffs:
        "Running the weekly ranking entirely in UTC keeps the cron logic simple and avoids per-user timezone bugs, but it means the reset boundary doesn't line up with midnight for anyone outside UTC — fine for a personal project, not something I'd ship as-is for a global user base.",
      outcome:
        "Deployed as a live web app on Vercel alongside the Expo mobile build, with the Monday reset, friend-group leaderboard, and titles running automatically without needing anyone to trigger them.",
      tech: ["React Native", "Expo", "TypeScript", "Supabase"],
      cover: "/project-photos/nexara/cover.webp",
      gallery: [
        {
          src: "/project-photos/nexara/home.webp",
          alt: "Nexara home dashboard with today’s focus and habits",
        },
        {
          src: "/project-photos/nexara/focus.webp",
          alt: "Nexara Pomodoro focus timer",
        },
      ],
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
