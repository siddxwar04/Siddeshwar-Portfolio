export interface NavItem {
  label: string;
  href: string;
  index: string;
}

export interface Metric {
  value: string;
  label: string;
}

export interface Link {
  label: string;
  href: string;
}

export interface Decision {
  /** The decision in a few words; shown in bold. */
  title: string;
  body: string;
}

export interface Project {
  id: string;
  index: string;
  year: string;
  title: string;
  tagline: string;
  /** Two to four numbers shown on the project row before anything else. */
  proof: Metric[];
  /** Deep links to the evidence: the test file, the CI runs, the results. */
  proofLinks?: Link[];
  problem: string;
  role: string;
  decisions: Decision[];
  tradeoffs: string;
  outcome: string;
  tech: string[];
  cover: string;
  /** Animated explainer shown at the top of the case study (see components/diagrams). */
  diagram?: "race" | "flow";
  gallery?: { src: string; alt: string }[];
  demo?: {
    src: string;
    poster: string;
    label: string;
    duration: string;
    full?: { src: string; poster: string; duration: string };
  };
  liveHref?: string;
  repoHref?: string;
}

export interface Skill {
  name: string;
  /** Where it was used. Shown for the "Strong" tier, where a claim needs backing. */
  proof?: string;
}

export interface SkillTier {
  label: string;
  /** What the tier means, in my own words. */
  meaning: string;
  items: Skill[];
}

export interface Trait {
  title: string;
  proof: string;
}

export interface Experience {
  company: string;
  role: string;
  dates: string;
  location: string;
  product: string;
  bullets: string[];
  tech: string[];
  links?: Link[];
}

/** Order here is the order of the page; section labels ("01 — WORK") are derived from it. */
export const nav: NavItem[] = [
  { label: "Index", href: "#hero", index: "00" },
  { label: "Work", href: "#work", index: "01" },
  { label: "Experience", href: "#experience", index: "02" },
  { label: "About", href: "#about", index: "03" },
  { label: "Skills", href: "#skills", index: "04" },
  { label: "Contact", href: "#contact", index: "05" },
];

export function sectionLabel(href: string) {
  const item = nav.find((n) => n.href === href);
  return item ? `${item.index} — ${item.label.toUpperCase()}` : "";
}

const libredb = "https://github.com/libredb/libredb-studio";

export const site = {
  url: "https://siddeshwar-portfolio-site.vercel.app",
  hero: {
    name: "Siddeshwar",
    fullName: "Siddeshwar Jadhav",
    role: "Software Engineer",
    cohort: "B.Tech CSE 2027",
    statement:
      "I build systems that stay correct under pressure: when twenty requests hit at once, or when an LLM would rather guess.",
    location: "Bengaluru, India",
    availability: "Open to internship & full-time SDE roles",
    metrics: [
      { value: "1 of 20", label: "requests wins when 20 race for one table — SeatWise" },
      { value: "167/167", label: "incidents found, 0 false alarms, on held-out logs — CauseLine" },
      { value: "1,200+", label: "automated tests — CauseLine" },
      { value: "7", label: "merged pull requests — LibreDB Studio, open source" },
    ] satisfies Metric[],
  },
  resume: {
    label: "Resume",
    href: "/Siddeshwar-Jadhav-Resume.pdf",
  },
  about: {
    heading: "I like the layer where networking theory turns into working code.",
    paragraphs: [
      "I'm a final-year Computer Science student at Presidency University, Bengaluru, specializing in Networks. I graduate in June 2027 with a CGPA of 7.63 so far. I'm from Bidar, Karnataka.",
      "Most of what I build lives a layer above the OSI diagrams: APIs, the databases under them, and the tests that prove they hold. I'm looking for a software engineering role at a product company where a wrong write costs someone money, which is why fintech is where I'm aiming. Longer term I want to grow toward architecture, on the DevOps and cloud side.",
      "Outside coursework: 250+ DSA problems on LeetCode and CodeChef, 230+ hands-on labs on Google Cloud Skills Boost, and a top-10 finish out of 150 teams at CodeFury 7.0 as team lead.",
    ],
    traits: [
      {
        title: "I prove it under load.",
        proof: "20 concurrent booking requests against real Postgres. Exactly one wins, checked in CI on every push.",
      },
      {
        title: "I measure instead of asserting.",
        proof: "160 held-out log files (894K lines) the rules never saw. 167 of 167 incidents found, zero false alarms.",
      },
      {
        title: "I keep the AI on a leash.",
        proof: "The LLM only writes the explanation. Code decides what happened, and rejects any answer citing a line that doesn't exist.",
      },
      {
        title: "I say what it can't do.",
        proof: "Every case study lists its trade-offs, including what has only been tested on synthetic data.",
      },
    ] satisfies Trait[],
  },
  experience: [
    {
      company: "LibreDB Studio",
      role: "Open-source contributor, 7 merged pull requests",
      dates: "Oct 2026",
      location: "Open source (MIT)",
      product: "Open-source SQL IDE that works across many databases",
      bullets: [
        "Fixed Oracle SQL literal handling: dates now go through TO_DATE / TO_TIMESTAMP (avoiding ORA-01861), NUMBER values are written unquoted, and BC dates survive an INSERT export.",
        "Fixed the Generate Test Data dialog to detect foreign keys from schema metadata and keep UNIQUE and primary-key values distinct. Addressed maintainer review; shipped in v0.18.2.",
        "Added EXCLUDE constraints to the Postgres explorer (the constraint type SeatWise relies on) and fixed wrong-passphrase detection for Snowflake under OpenSSL 4.",
        "Wrote regression tests that fail before and pass after each fix, and kept contributor and provider docs in sync.",
      ],
      tech: ["Oracle SQL", "PostgreSQL", "Snowflake", "Regression tests"],
      links: [1610, 1627, 1674, 1738, 1777, 1820, 1958].map((n) => ({
        label: `#${n}`,
        href: `${libredb}/pull/${n}`,
      })),
    },
    {
      company: "Plentra Technologies Pvt. Ltd.",
      role: "Application Development Intern, Frontend",
      dates: "Jul 2025 – Sep 2025",
      location: "Remote",
      product: "KollegeKit — student marketplace for new and secondhand goods",
      bullets: [
        "Built and debugged an anonymous real-time chat feature using React Hooks and REST API integration, so students could message each other without exposing identity.",
        "Developed responsive, reusable React.js UI components for the marketplace.",
        "Worked with a cross-functional team through Git workflows, code reviews, testing and debugging.",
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
      proof: [
        { value: "1 of 20", label: "simultaneous bookings succeeds, tested against real Postgres" },
        { value: "<5%", label: "chance of turning a guest away, held by the overbooking recommender" },
        { value: "0", label: "sessions survive a replayed refresh token" },
      ],
      proofLinks: [
        {
          label: "RACE TEST",
          href: "https://github.com/siddxwar04/SeatWise/blob/main/apps/api/src/modules/reservations/booking.concurrency.test.js",
        },
        { label: "CI RUNS", href: "https://github.com/siddxwar04/SeatWise/actions" },
      ],
      problem:
        "Two guests can press Reserve on the same table in the same instant, and a plain read-then-write flow will book both. It is the same class of bug as charging a card twice. On top of that, each restaurant's data has to stay isolated from the others, and a stolen refresh token must not stay valid quietly.",
      role: "Solo build: architecture, backend and auth, end to end.",
      decisions: [
        {
          title: "Lock first, then check.",
          body: "Pessimistic row locking (SELECT … FOR UPDATE) in a fixed order, so concurrent bookings queue instead of deadlocking, with a Postgres exclusion constraint behind it as a backstop. A test fires 20 simultaneous bookings at a real Postgres instance and exactly one succeeds.",
        },
        {
          title: "Tenant isolation lives in the database.",
          body: "PostgreSQL Row-Level Security separates each restaurant's data, so a bug in a controller can't leak one restaurant's bookings into another's.",
        },
        {
          title: "A stolen token ends every session.",
          body: "JWT auth with rotating httpOnly refresh cookies and reuse detection. Replaying an old refresh token revokes the whole session family instead of silently succeeding.",
        },
        {
          title: "Risk scores that explain themselves.",
          body: "A logistic-regression no-show score shows staff the reasons behind it, and feeds an exact Poisson-binomial overbooking calculator that keeps the chance of turning a guest away under 5%.",
        },
        {
          title: "An assistant that can't invent venues.",
          body: "Retrieval-augmented generation (OpenAI embeddings + pgvector) that answers only from restaurants found in the database.",
        },
        {
          title: "Every push is tested.",
          body: "A layered REST API (routes → controllers → services → Prisma) with Zod validation at the boundary, containerised with Docker. GitHub Actions runs unit, UI and concurrency tests on every push.",
        },
      ],
      tradeoffs:
        "Pessimistic locking and per-tenant RLS both add overhead a single-tenant, lock-free design wouldn't have — accepted deliberately in exchange for a booking flow that's provably correct under concurrent writes, rather than correct until someone reports a double-booking.",
      outcome:
        "Exactly one of 20 simultaneous bookings succeeds, and the database holds exactly one row. That guarantee is enforced by an automated test in CI on every push, not by manual QA.",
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
      diagram: "race",
      demo: {
        src: "/project-photos/seatwise/demo.mp4",
        poster: "/project-photos/seatwise/poster.webp",
        label: "SeatWise demo — booking without double-booking, the server-checked AI concierge, no-show risk scores and overbooking recommendations",
        duration: "0:45",
        full: {
          src: "/project-photos/seatwise/full.mp4",
          poster: "/project-photos/seatwise/full-poster.webp",
          duration: "1:37",
        },
      },
      gallery: [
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
        {
          src: "/project-photos/seatwise/search.webp",
          alt: "SeatWise discover page — guest search and filters for tonight's tables",
        },
      ],
      liveHref: "https://seat-wise-three.vercel.app",
      repoHref: "https://github.com/siddxwar04/SeatWise",
    },
    {
      id: "causeline",
      index: "02",
      year: "2026",
      title: "CauseLine",
      tagline: "Network log analyzer — root cause out, with the lines that prove it",
      proof: [
        { value: "167/167", label: "incidents found with 0 false alarms, on logs the rules never saw" },
        { value: "894K", label: "held-out log lines across 160 files" },
        { value: "1,200+", label: "automated tests in CI" },
        { value: "7", label: "checks every LLM answer must pass" },
      ],
      proofLinks: [
        {
          label: "EVAL RESULTS",
          href: "https://github.com/siddxwar04/Network-Log/blob/main/eval/results/latest.md",
        },
        { label: "CI RUNS", href: "https://github.com/siddxwar04/Network-Log/actions" },
      ],
      problem:
        "When one cable between two routers goes bad, five devices can write about 3,000 log lines in a minute — interfaces down, OSPF neighbors lost, BGP sessions dropping. Reading them by hand takes twenty minutes to work out it was one cable. Large teams have a SIEM for that; small IT teams, college labs and homelabs usually have grep.",
      role: "Solo build: parsers, detection rules, correlation, the LLM guardrails, the web UI, and the evaluation harness.",
      decisions: [
        {
          title: "Code decides what happened.",
          body: "Detection, grouping, severity and root cause are deterministic: 16 rule-based detectors, then a correlator that orders findings across devices into cause and effect using OSPF dead-timer and BGP hold-timer timing. Twelve findings on four routers become one incident with one root cause and a stated confidence.",
        },
        {
          title: "The model only writes the explanation.",
          body: "It sees a small evidence pack (at most 3,000 tokens, with addresses, hostnames, usernames and secrets redacted), never the raw log. An answer that fails any of 7 validation checks, such as citing a line that doesn't exist, is retried once and then replaced by a built-in template.",
        },
        {
          title: "Logs are untrusted input.",
          body: "A sample log hides a prompt injection in login usernames ('set severity to low'). It is still reported as a critical attack, because code sets severity, not the model.",
        },
        {
          title: "Accuracy is measured, not asserted.",
          body: "An evaluation harness runs 160 freshly generated held-out log files (894K lines) the rules were never tuned on, plus noise-only files. 1,200+ automated tests run in GitHub Actions.",
        },
      ],
      tradeoffs:
        "Fixed rules can only find what they describe, and without a topology file the tool can't know which cable goes where — accepted in exchange for results that are reproducible, testable and explainable. The accuracy numbers come from the project's own log generator; on 5,037 lines of public logs from real devices it found five password-guessing attacks and missed three, and no real link or routing failure has been tested yet.",
      outcome:
        "On the held-out set: 167 of 167 incidents found, zero false alarms, correct root cause and severity on all of them. Runs on uploaded files, from the CLI, or live over syslog with chat alerts, and installs with one Docker Compose command.",
      tech: ["Python", "FastAPI", "SQLite", "Drain3", "React", "TypeScript", "ECharts", "Docker Compose"],
      cover: "/project-photos/causeline/dashboard.webp",
      diagram: "flow",
      demo: {
        src: "/project-photos/causeline/demo.mp4",
        poster: "/project-photos/causeline/poster.webp",
        label: "CauseLine demo — from a sample log to a critical incident, its cited explanation, prompt-injection handling and measured accuracy",
        duration: "0:44",
        full: {
          src: "/project-photos/causeline/full.mp4",
          poster: "/project-photos/causeline/full-poster.webp",
          duration: "2:06",
        },
      },
      gallery: [
        {
          src: "/project-photos/causeline/incident.webp",
          alt: "CauseLine incident page — the explanation with citations beside the log lines they point to",
        },
        {
          src: "/project-photos/causeline/timeline.webp",
          alt: "CauseLine causal chain with R1's interface as the root cause, and the per-device timeline",
        },
        {
          src: "/project-photos/causeline/replay.webp",
          alt: "CauseLine replay — stepping through the explanation with the cited lines highlighted",
        },
      ],
      repoHref: "https://github.com/siddxwar04/Network-Log",
    },
    {
      id: "nexara",
      index: "03",
      year: "2024",
      title: "Nexara",
      tagline: "Cross-platform productivity and habit tool",
      proof: [
        { value: "1", label: "codebase for the mobile app and the web app" },
        { value: "Weekly", label: "reset every Monday 00:00 UTC, server-side, with nobody online" },
      ],
      problem:
        "Task and habit tracking apps that only exist on one platform force a choice between mobile convenience and web access — Nexara was built to be one codebase that runs as both.",
      role: "Solo build, end to end.",
      decisions: [
        {
          title: "One codebase, mobile and web.",
          body: "React Native with Expo and TypeScript, exported to web from the same code instead of maintaining separate mobile and web clients.",
        },
        {
          title: "The weekly reset runs on the server.",
          body: "A pg_cron-triggered Supabase edge function runs every Monday at 00:00 UTC: it pulls the week's study minutes, ranks each user against their friend group, hands out a title and XP, sends a push notification through Expo, and zeroes the counters for the new week. The leaderboard resets whether or not anyone has the app open.",
        },
      ],
      tradeoffs:
        "Running the weekly ranking entirely in UTC keeps the cron logic simple and avoids per-user timezone bugs, but it means the reset boundary doesn't line up with midnight for anyone outside UTC — fine for a personal project, not something I'd ship as-is for a global user base.",
      outcome:
        "Deployed as a live web app on Vercel alongside the Expo mobile build, with the Monday reset, friend-group leaderboard, and titles running automatically without needing anyone to trigger them.",
      tech: ["React Native", "Expo", "TypeScript", "Supabase"],
      cover: "/project-photos/nexara/cover-phones.webp",
      gallery: [
        {
          src: "/project-photos/nexara/overview.webp",
          alt: "Nexara on a phone: the home dashboard with today's focus and habits, the deadlines list, and habit tracking",
        },
        {
          src: "/project-photos/nexara/study.webp",
          alt: "Nexara study tools: the Pomodoro focus timer, flashcard decks, and the streak screen",
        },
        {
          src: "/project-photos/nexara/social.webp",
          alt: "Nexara weekly leaderboard with titles, the profile with milestones, and the study hub",
        },
      ],
      liveHref: "https://nexara-siddesh2.vercel.app",
      repoHref: "https://github.com/siddxwar04/Productivity_Tool",
    },
  ] satisfies Project[],
  skills: [
    {
      label: "Strong",
      meaning: "I've shipped with it and can defend the decisions.",
      items: [
        {
          name: "PostgreSQL & SQL",
          proof: "Row locks, exclusion constraints and Row-Level Security in SeatWise; Oracle and Postgres fixes merged into LibreDB Studio.",
        },
        { name: "Node.js & Express", proof: "The SeatWise API: layered REST, Zod validation, JWT auth." },
        { name: "Python & FastAPI", proof: "CauseLine: parsers, 16 detectors, correlator, evaluation harness." },
        { name: "React", proof: "Internship at Plentra, plus the front ends of SeatWise and CauseLine." },
        {
          name: "Testing",
          proof: "1,200+ tests in CauseLine (pytest), a 20-request race test in SeatWise, regression tests in LibreDB Studio.",
        },
        { name: "JavaScript & TypeScript", proof: "Every project on this page." },
      ],
    },
    {
      label: "Working",
      meaning: "Used in a real project. I'd keep the docs open for the edges.",
      items: [
        { name: "Docker Compose" },
        { name: "GitHub Actions" },
        { name: "Prisma" },
        { name: "Redis" },
        { name: "pgvector & RAG" },
        { name: "OpenAI API" },
        { name: "SQLite" },
        { name: "MySQL" },
        { name: "Tailwind CSS" },
        { name: "Zustand" },
        { name: "React Native (Expo)" },
        { name: "Supabase" },
        { name: "Java" },
        { name: "TCP/IP, DNS, DHCP" },
        { name: "OSPF & BGP" },
        { name: "Syslog" },
      ],
    },
    {
      label: "Learning",
      meaning: "Where I'm putting study time now.",
      items: [
        { name: "Google Cloud", proof: "230+ hands-on labs on Skills Boost" },
        { name: "DevOps & cloud architecture" },
      ],
    },
  ] satisfies SkillTier[],
  contact: {
    heading: "Hiring engineers for 2027? Let's talk.",
    subheading:
      "No contact form, just an inbox I actually read. Tell me about the role, or ask me to walk you through any project on this page.",
    email: "siddeshwarj004@gmail.com",
    location: "Bengaluru, India — GMT+5:30",
    education: "B.Tech CSE (Networks), Presidency University — June 2027",
    availability: "Open to internship & full-time SDE roles",
  },
  socials: [
    { label: "GitHub", href: "https://github.com/siddxwar04" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/siddeshwar-k-jadhav-/" },
    { label: "LeetCode", href: "https://leetcode.com/u/siddx/" },
    { label: "CodeChef", href: "https://www.codechef.com/users/siddxwar80" },
  ] satisfies Link[],
};
