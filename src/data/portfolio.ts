/**
 * Single source of truth for all portfolio content.
 * Edit this file to update text, links and projects — components read from here.
 *
 * Every claim here comes from Swetha's own brief, her resume, or the code in the
 * linked GitHub repositories. Don't add responsibilities, metrics or technologies
 * that aren't backed by one of those.
 */

export const profile = {
  name: "Swetha",
  title: "Full Stack Developer & Software Engineer",
  roles: [
    "Full Stack Developer",
    "Software Engineer",
    "Backend Engineering",
    "Frontend Development",
    "Game Backend Development",
  ],
  intro:
    "Hi, I'm Swetha — a Full Stack Developer and Software Engineer who builds reliable backend systems, scalable applications, and meaningful digital experiences.",
  description:
    "Computer Science graduate and former Backend Engineering Intern at Scopely, where I worked on Java microservices, access control and caching, and the backend for a multiplayer turn-based game. I enjoy solving complex problems and turning ideas into working products — from API and database design to the interface people use.",
  availability: "Open to Software Engineering Opportunities",
  currentLabel: "Backend Engineering Intern · Scopely",
  email: "swethasjcetcse@gmail.com",
  phone: "+91 8072604489",
  phoneHref: "tel:+918072604489",
  linkedin: "https://www.linkedin.com/in/swetha-tech-profile/",
  linkedinHandle: "in/swetha-tech-profile",
  github: "https://github.com/Swetha-hub123",
  githubHandle: "Swetha-hub123",
  /** Place your real resume at public/resume.pdf */
  resumePath: "/resume.pdf",
  resumeFileName: "Swetha-Resume.pdf",
} as const;

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export const about = {
  heading: "A little about me",
  lead: "I'm a Full Stack Developer and Software Engineer who enjoys building software that solves real problems — with a strong foundation in backend engineering.",
  paragraphs: [
    "At Scopely, I worked as a Backend Engineering Intern across two teams. On the SEAM Platform I built Java microservices and REST APIs covering user management, authentication, attribute-level access control and TTL-based caching. On Bingo Bash I designed the backend architecture for Dice Mafia, a multiplayer turn-based game — from guest login and JWT authentication to lobbies, turns and rewards.",
    "Alongside backend work, I build frontends with React, TypeScript and Tailwind CSS, and I've delivered web projects as a freelance developer on Upwork.",
    "I care about clean API design, data integrity and code that a team can maintain — and I'm continuously learning to build scalable, well-tested applications.",
  ],
  highlights: [
    {
      icon: "server",
      title: "Backend & APIs",
      text: "Java microservices, PHP services and REST API design backed by MySQL and MongoDB.",
    },
    {
      icon: "shield",
      title: "Auth & Access Control",
      text: "JWT and guest login, session-based authorization, attribute-level ACLs and field-level permissions.",
    },
    {
      icon: "gamepad",
      title: "Game Backend",
      text: "Lobbies, player synchronization, match initialization, turn management and rewards.",
    },
    {
      icon: "layout",
      title: "Frontend Development",
      text: "Responsive interfaces with React, TypeScript, Tailwind CSS, HTML and CSS.",
    },
  ],
  facts: [
    { label: "Experience", value: "Scopely" },
    { label: "Degree", value: "B.E. CSE" },
    { label: "CGPA", value: "8.18 / 10" },
  ],
} as const;

export type ExperienceTrack = {
  team: string;
  tagline: string;
  summary: string;
  points: string[];
  stack: string[];
};

export const experience = {
  company: "Scopely",
  role: "Backend Engineering Intern",
  location: "Bengaluru, India",
  period: "March 2026 – December 3, 2026",
  type: "Internship",
  overview:
    "Worked with two engineering teams — the SEAM Platform and Bingo Bash — contributing to backend services, APIs, testing, pull requests, code reviews and technical documentation.",
  tracks: [
    {
      team: "SEAM Platform",
      tagline: "Java microservices",
      summary: "Backend services for user management, access control and platform workflows.",
      points: [
        "Java-based microservices and REST API development.",
        "User management and authentication.",
        "Attribute-level Access Control Lists (ACLs) and field-level permissions.",
        "Session-based authorization, validation and overwrite protection.",
        "TTL-based ACL caching with MongoDB fallback and cache invalidation.",
        "Global UTC Daily Login Bonus workflows.",
        "Facebook Data Deletion Search API.",
        "Android Asset Variation and device classification analysis.",
        "Analytics IP tracking and client IP persistence.",
        "Testing, debugging, pull requests, code reviews and technical documentation.",
      ],
      stack: ["Java", "Microservices", "REST APIs", "MongoDB", "Redis", "AWS", "Gradle"],
    },
    {
      team: "Bingo Bash",
      tagline: "Multiplayer game backend",
      summary: "Backend for Dice Mafia, a multiplayer turn-based game.",
      points: [
        "Designed backend architecture and REST API structures for Dice Mafia, a multiplayer turn-based game.",
        "PHP and MySQL backend development, including database schema design.",
        "Guest login and JWT authentication.",
        "Lobby management, player synchronization and match initialization.",
        "Dice rolling, turn management, tile interactions and rewards.",
        "Redis caching, validation, debugging and testing.",
      ],
      stack: ["PHP", "MySQL", "Redis", "JWT", "REST APIs", "TypeScript", "Nginx"],
    },
  ] satisfies ExperienceTrack[],
};

export type EarlierRole = {
  company: string;
  role: string;
  /** Short label such as "Freelance" or "Internship". */
  kind: string;
  technical: boolean;
  /** Optional — only filled in where the details are confirmed (resume). */
  period?: string;
  location?: string;
  summary?: string;
};

/**
 * Earlier experience. Dates and descriptions are intentionally left out where
 * they haven't been confirmed — add them here and they appear on the site.
 */
export const earlierExperience: EarlierRole[] = [
  { company: "Upwork", role: "Frontend Developer", kind: "Freelance", technical: true },
  { company: "Upwork", role: "Web Developer", kind: "Freelance", technical: true },
  {
    company: "Oasis Infobyte",
    role: "Java Developer Intern",
    kind: "Internship",
    technical: true,
    period: "Sep 2025",
    location: "Remote",
    summary:
      "Developed Java application logic and practised REST API concepts, MySQL database operations, debugging and version control.",
  },
  { company: "e.Soft Technologies", role: "Web Developer Intern", kind: "Internship", technical: true },
  { company: "Codec Technologies India", role: "AI Intern", kind: "Internship", technical: true },
  { company: "Internshala", role: "Student Partner", kind: "Student Program", technical: false },
  { company: "Kshitiksha Foundation", role: "Content Writer Intern", kind: "Internship", technical: false },
];

export const skillGroups = [
  {
    icon: "server",
    title: "Backend Development",
    skills: ["Java", "Python", "PHP", "Node.js", "Express.js", "REST APIs", "Microservices"],
  },
  {
    icon: "layout",
    title: "Frontend Development",
    skills: ["JavaScript", "TypeScript", "React", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    icon: "database",
    title: "Databases & Caching",
    skills: ["MySQL", "MongoDB", "Redis"],
  },
  {
    icon: "cloud",
    title: "Cloud & Tools",
    skills: ["AWS", "Serverless Framework", "Git", "GitHub", "Postman", "Gradle"],
  },
] as const;

export type ProjectVisual = "screenshot" | "code" | "grid" | "jobs";

export type Project = {
  id: string;
  name: string;
  category: string;
  description: string;
  features: string[];
  tags: string[];
  github: string;
  /** Only set when a real deployed URL exists. */
  live?: string;
  visual: ProjectVisual;
  /** Real screenshot from the project's repository (used when visual = "screenshot"). */
  image?: ProjectImage;
  /** Optional second screenshot layered over the first. */
  secondaryImage?: ProjectImage;
};

type ProjectImage = { src: string; alt: string; width: number; height: number };

/**
 * Selected from github.com/Swetha-hub123 after reading each repository's code.
 * Features and tags only list what the code actually implements.
 */
export const projects: Project[] = [
  {
    id: "ev-dashboard",
    name: "EV Device Management Dashboard",
    category: "Frontend · Dashboard",
    description:
      "A responsive dashboard for monitoring EV battery packs — browse devices, filter by status and inspect live metrics in a detail panel. Built with a typed React frontend and a data layer ready to switch from mock data to a REST API.",
    features: [
      "Device cards with status, temperature and voltage readings",
      "Status filtering (active, warning, offline) and a slide-in detail panel",
      "TanStack Query data fetching with caching, loading and error/retry states",
      "Toggle between mock data and a REST endpoint (/api/devices?status=)",
    ],
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "TanStack Query", "REST API"],
    github: "https://github.com/Swetha-hub123/Employee-management",
    visual: "screenshot",
    image: {
      src: "/projects/ev-dashboard.png",
      alt: "EV Monitor dashboard showing three battery pack cards with status, temperature and voltage",
      width: 1534,
      height: 690,
    },
    secondaryImage: {
      src: "/projects/ev-dashboard-detail.png",
      alt: "EV Monitor device detail panel showing a selected battery pack's ID and temperature",
      width: 1530,
      height: 702,
    },
  },
  {
    id: "codegen-helper",
    name: "CodeGen Helper",
    category: "Full Stack · AI",
    description:
      "An AI code assistant: upload a JavaScript file, describe the change you want, and an Express backend sends the prompt and file to the OpenAI API and returns generated code to the browser.",
    features: [
      "Express REST endpoint (POST /api/generate) that calls the OpenAI Chat Completions API",
      "Client-side file reading with the FileReader API",
      "API key kept server-side via environment variables (dotenv)",
      "Syntax-highlighted output with highlight.js",
    ],
    tags: ["Node.js", "Express", "OpenAI API", "JavaScript", "HTML", "CSS"],
    github: "https://github.com/Swetha-hub123/codegen-helper",
    visual: "code",
  },
  {
    id: "game-state",
    name: "Game State Management System",
    category: "Backend · Game Logic",
    description:
      "A 2D game state engine built as part of a Scopely interview assignment, focused on how game data is structured, changed safely and persisted — no rendering, just the state layer.",
    features: [
      "Object-oriented models for the player, items and environment objects",
      "Validated state transitions: bounded movement, item pickup and use, locked doors",
      "Save and restore the full game state as JSON",
      "Edge-case handling that keeps the state consistent (e.g. health caps, missing items)",
    ],
    tags: ["Python", "OOP", "JSON", "State Management"],
    github: "https://github.com/Swetha-hub123/Scopely-game-state",
    visual: "grid",
  },
  {
    id: "factify",
    name: "Factify",
    category: "Frontend · Prototype",
    description:
      "A front-end prototype for a job recommendation platform, with an onboarding flow, a dashboard shell and an animated 3D interface.",
    features: [
      "Register and login flow with password confirmation and show/hide toggles",
      "Sidebar navigation that loads pages dynamically with fetch",
      "Three.js animated 3D background that reacts to the theme",
      "Light/dark theme persisted in localStorage",
    ],
    tags: ["JavaScript", "Three.js", "HTML", "CSS", "localStorage"],
    github: "https://github.com/Swetha-hub123/Factify",
    visual: "jobs",
  },
];

export const education = {
  degree: "Bachelor of Engineering",
  field: "Computer Science and Engineering",
  college: "St. Joseph's College of Engineering & Technology",
  university: "Anna University",
  duration: "2022 – 2026",
  cgpa: "8.18",
  cgpaScale: "10",
};

export const certifications = [
  {
    title: "Big Data Computing",
    issuer: "NPTEL",
    level: "Elite Certification",
    year: "2024",
  },
];
