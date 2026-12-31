export interface PhilosophyPillar {
  id: string;
  title: string;
  description: string;
}

export interface SkillCategory {
  id: string;
  category: string;
  summary: string;
  items: string[];
}

export type SocialPlatform = "github" | "email" | "linkedin" | "twitter";

export interface SocialLink {
  id: SocialPlatform;
  label: string;
  handle: string;
  href: string;
}

export interface AboutData {
  name: string;
  handle: string;
  title: string;
  location: string;
  coordinates: string;
  bio: string;
  philosophy: PhilosophyPillar[];
  skills: SkillCategory[];
  socials: SocialLink[];
}

export type ProjectStatus = "SHIPPED" | "ACTIVE";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: string;
  year: string;
  status: ProjectStatus;
  role: string;
  summary: string;
  metrics: ProjectMetric[];
  techStack: string[];
  highlights: string[];
  githubUrl: string;
  liveUrl?: string;
}

export interface RecycleBinItem {
  id: string;
  name: string;
  originalLocation: string;
  size: string;
  deletedAt: string;
  type: string;
  note: string;
}

export const ABOUT_DATA: AboutData = {
  name: "Krishna Bhardwaj",
  handle: "@kkrissshnaa",
  title: "Full-Stack Software Engineer & Creative Technologist",
  location: "New Delhi, India",
  coordinates: "28.6139° N, 77.2090° E",
  bio: "I am a software engineer focused on building robust, scalable full-stack applications, decentralized systems, mobile experiences, and multimodal AI tools. Whether designing on-chain Solana programs, high-throughput WebSocket engines, or tactile retro-inspired web interfaces, I prioritize clean architecture, predictable state, and memorable user experiences.",
  philosophy: [
    {
      id: "structural-integrity",
      title: "Structural Integrity First",
      description:
        "Strong types, clean service boundaries, idempotent data pipelines, and resilient backend design that hold up under real-world concurrency.",
    },
    {
      id: "tactile-interfaces",
      title: "Tactile & Expressive Interfaces",
      description:
        "Software feels alive when interaction carries weight—pairing responsive visual feedback, spatial clarity, and subtle synthesized audio.",
    },
    {
      id: "zero-overhead",
      title: "Zero Superfluous Overhead",
      description:
        "Every dependency and abstraction must earn its keep. Lean runtime footprints, crisp rendering, and purposeful engineering over bloat.",
    },
  ],
  skills: [
    {
      id: "core-languages",
      category: "Core Languages",
      summary: "Strongly typed application, systems, and query foundations.",
      items: ["TypeScript", "JavaScript", "Rust", "Python", "SQL", "HTML5/CSS3"],
    },
    {
      id: "frontend-mobile",
      category: "Frontend & Mobile",
      summary: "Modern reactive web and cross-platform native interfaces.",
      items: ["Next.js", "React 19", "React Native", "Expo", "Tailwind CSS"],
    },
    {
      id: "backend-systems",
      category: "Backend & Systems",
      summary: "Event-driven APIs, real-time sockets, and persistent storage.",
      items: [
        "Node.js",
        "Express",
        "PostgreSQL",
        "Supabase",
        "WebSockets",
        "Redis",
        "REST & GraphQL",
      ],
    },
    {
      id: "web3-genai",
      category: "Web3 & Generative AI",
      summary: "On-chain Solana protocols and multimodal creative AI pipelines.",
      items: [
        "Solana",
        "Anchor Framework",
        "OpenAI API",
        "Diffusion Models FLUX/SDXL",
        "Fal.ai",
      ],
    },
    {
      id: "devops-tooling",
      category: "DevOps & Tooling",
      summary: "Fast runtimes, containerized delivery, and automated shipping.",
      items: ["Bun", "Docker", "Git/GitHub", "Vercel", "EAS", "Linux"],
    },
  ],
  socials: [
    {
      id: "github",
      label: "GitHub",
      handle: "@kkrissshnaa",
      href: "https://github.com/kkrissshnaa",
    },
    {
      id: "email",
      label: "Email",
      handle: "krishnabhardwaj.dev@gmail.com",
      href: "mailto:krishnabhardwaj.dev@gmail.com",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "in/kkrissshnaa",
      href: "https://linkedin.com/in/kkrissshnaa",
    },
    {
      id: "twitter",
      label: "X / Twitter",
      handle: "@kkrissshnaa",
      href: "https://twitter.com/kkrissshnaa",
    },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "givemore-context",
    title: "GiveMore-Context",
    tagline: "Multimodal AI Image & Video Studio",
    category: "Generative AI / Full-Stack",
    year: "2025 - 2026",
    status: "SHIPPED",
    role: "Creator & Full-Stack Engineer",
    summary:
      "A multimodal generative media studio that enriches sparse creative prompts with structured visual context to produce cohesive AI images and videos across diffusion pipelines.",
    metrics: [
      { label: "Modalities", value: "Image & Video" },
      { label: "Inference", value: "FLUX / SDXL / Fal.ai" },
      { label: "Environment", value: "Live on Vercel" },
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "OpenAI API",
      "Diffusion Models FLUX/SDXL",
      "Fal.ai",
      "Vercel",
    ],
    highlights: [
      "Context-expansion pipeline turning concise user intent into richly structured scene, lighting, and camera directives.",
      "Unified studio workflow supporting rapid image iterations alongside asynchronous video generation jobs.",
      "Responsive gallery and prompt history controls engineered for fast side-by-side comparison.",
    ],
    githubUrl: "https://github.com/kkrissshnaa/GiveMore-Context",
    liveUrl: "https://givemore-context.vercel.app",
  },
  {
    id: "prediction-market",
    title: "Prediction-Market",
    tagline: "Decentralized Binary Outcome Prediction Platform with Solana & Supabase",
    category: "Web3 / Solana & Full-Stack",
    year: "2025 - 2026",
    status: "SHIPPED",
    role: "Protocol & Full-Stack Engineer",
    summary:
      "A decentralized binary outcome prediction platform pairing on-chain Solana Anchor smart contracts for trustless YES/NO escrow and settlement with Supabase real-time market indexing.",
    metrics: [
      { label: "Settlement", value: "Solana On-Chain" },
      { label: "Contracts", value: "Rust / Anchor" },
      { label: "Indexing", value: "Supabase Realtime" },
    ],
    techStack: [
      "Rust",
      "Solana",
      "Anchor Framework",
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Tailwind CSS",
    ],
    highlights: [
      "Anchor smart contracts governing market initialization, collateral vaults, binary share positions, and final payout claims.",
      "Hybrid architecture combining verifiable on-chain state transitions with low-latency Supabase query feeds.",
      "Interactive probability and position UI built for transparent odds inspection and wallet-signed trades.",
    ],
    githubUrl: "https://github.com/kkrissshnaa/Prediction-Market",
    liveUrl: "https://prediction-market-sol.vercel.app",
  },
  {
    id: "recurly",
    title: "Recurly",
    tagline: "Centralized Subscription & Recurring Billing Management Engine",
    category: "Backend Systems / FinTech",
    year: "2025",
    status: "SHIPPED",
    role: "Systems & Backend Engineer",
    summary:
      "A centralized subscription lifecycle and recurring billing engine architected for deterministic plan transitions, idempotent invoicing, and resilient scheduled renewals.",
    metrics: [
      { label: "Reliability", value: "Idempotent Ledger" },
      { label: "State Flow", value: "Deterministic FSM" },
      { label: "Backbone", value: "PostgreSQL + Redis" },
    ],
    techStack: [
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Redis",
      "Docker",
      "REST API",
    ],
    highlights: [
      "Explicit subscription state machine handling trials, renewals, plan upgrades, proration, and grace-period retries.",
      "Idempotency-key enforcement and transactional ledger writes to prevent double-billing under retry storms.",
      "Background renewal scheduling and webhook dispatch queues backed by Redis.",
    ],
    githubUrl: "https://github.com/kkrissshnaa/Recurly",
  },
  {
    id: "sportz",
    title: "sportz",
    tagline: "High-Throughput Live Match Commentary & Real-Time Broadcast Engine",
    category: "Real-Time Systems / WebSockets",
    year: "2025",
    status: "SHIPPED",
    role: "Backend & Real-Time Engineer",
    summary:
      "A high-throughput live match commentary and scoreboard broadcast engine built for sub-second play-by-play WebSocket delivery across concurrent spectator rooms.",
    metrics: [
      { label: "Transport", value: "WebSockets" },
      { label: "Fan-out", value: "Redis Pub/Sub" },
      { label: "Runtime", value: "Node.js / TypeScript" },
    ],
    techStack: [
      "TypeScript",
      "Node.js",
      "WebSockets",
      "Redis",
      "PostgreSQL",
      "Express",
      "Docker",
    ],
    highlights: [
      "Room-partitioned WebSocket gateway streaming live match commentary, score ticks, and key event timelines.",
      "Redis pub/sub broadcast layer decoupling ingestion workers from client socket fan-out.",
      "Sequence-aware reconnect handling so late joiners and reconnecting viewers synchronize cleanly.",
    ],
    githubUrl: "https://github.com/kkrissshnaa/sportz",
  },
  {
    id: "portfolio-os",
    title: "Krishna's Portfolio OS",
    tagline: "Isometric 2D Indie-Game Desk & Windows XP Portfolio OS",
    category: "Creative Tech / Interactive UI",
    year: "2026",
    status: "ACTIVE",
    role: "Designer & Full-Stack Engineer",
    summary:
      "An interactive portfolio environment blending a handcrafted 2D isometric indie desk diorama—with real-time keyboard and mouse telemetry—and a nostalgic Windows XP Luna OS desktop running inside an ultrawide monitor.",
    metrics: [
      { label: "Audio", value: "Web Audio Synth" },
      { label: "Telemetry", value: "Live KB & Mouse" },
      { label: "UI Deps", value: "Zero External Icons" },
    ],
    techStack: [
      "Next.js",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Web Audio API",
      "SVG",
    ],
    highlights: [
      "65% isometric mechanical keyboard and mousepad that react in real time to physical keystrokes, clicks, and cursor motion.",
      "Draggable Windows XP Luna windows with Start Menu, Command Prompt, Minesweeper, Notepad, and Recycle Bin.",
      "Zero-asset Web Audio API synthesizer generating mechanical switch clicks, mouse clicks, and retro OS chimes.",
    ],
    githubUrl: "https://github.com/kkrissshnaa/Portfolio",
  },
];

export const XP_README_TEXT = `============================================================
  WELCOME TO KRISHNA'S PORTFOLIO OS (BUILD 2026.XP)
  Krishna Bhardwaj — @kkrissshnaa
  New Delhi, India (28.6139° N, 77.2090° E)
============================================================

Thanks for stopping by my desk!

WHAT YOU ARE LOOKING AT:
- Outside the monitor: an interactive 2D isometric indie desk.
  Type on your physical keyboard or move/click your mouse and
  watch the desk peripherals respond in real time with Web Audio
  mechanical switch & click synthesis.
- Inside the monitor: a Windows XP (Luna Blue) desktop built
  with React 19, TypeScript, and Tailwind CSS v4 — zero external
  UI or audio asset libraries.

QUICK TIPS:
1. Double-click (or click from Start Menu) any desktop app:
   - Projects       : Shipped AI, Solana, Billing & Realtime builds
   - About Me       : Bio, engineering philosophy & location
   - Skills         : Languages, systems, Web3 & AI stack
   - Command Prompt : Interactive terminal (try: help, projects, whoami)
   - Minesweeper    : Classic 9x9 XP time-waster
   - Recycle Bin    : Questionable artifacts retired during refactors
2. Use the monitor chin zoom button or taskbar tray toggle to
   zoom straight into the XP display or step back to the full desk.
3. Mute or unmute synthesized sound effects anytime from the
   system tray speaker toggle.

CONTACT:
- GitHub   : https://github.com/kkrissshnaa
- LinkedIn : https://linkedin.com/in/kkrissshnaa
- X        : https://twitter.com/kkrissshnaa
- Email    : krishnabhardwaj.dev@gmail.com
`;

export const RECYCLE_BIN_ITEMS: RecycleBinItem[] = [
  {
    id: "old-resume",
    name: "old-resume-draft-final-v3.doc",
    originalLocation: "C:\\Users\\Krishna\\Documents\\Career",
    size: "412 KB",
    deletedAt: "2025-11-14 23:41",
    type: "Microsoft Word Document",
    note: "Retired after deciding an interactive OS beats a static two-column PDF.",
  },
  {
    id: "lorem-ipsum-hero",
    name: "lorem-ipsum-hero.txt",
    originalLocation: "C:\\Projects\\Portfolio\\app",
    size: "1 KB",
    deletedAt: "2026-01-02 09:12",
    type: "Text Document",
    note: "Former placeholder hero copy from the very first scaffold commit. Farewell, Aenean commodo.",
  },
  {
    id: "unused-threejs-bundle",
    name: "unused-threejs-bundle.zip",
    originalLocation: "C:\\Projects\\Portfolio\\experiments",
    size: "14.8 MB",
    deletedAt: "2026-01-10 18:05",
    type: "Compressed (zipped) Folder",
    note: "Replaced heavy 3D shader pipelines with crisp, zero-lag 2D isometric SVG.",
  },
  {
    id: "spaghetti-css-backup",
    name: "spaghetti-css-backup.css",
    originalLocation: "C:\\Projects\\Legacy\\styles",
    size: "89 KB",
    deletedAt: "2025-08-22 02:17",
    type: "Cascading Style Sheet",
    note: "Contained 1,400 lines of !important overrides and z-index: 999999.",
  },
  {
    id: "duplicate-node-modules",
    name: "node_modules_backup_2024.tar",
    originalLocation: "D:\\Archives\\Old-Workstation",
    size: "2.4 GB",
    deletedAt: "2025-06-03 14:30",
    type: "TAR Archive",
    note: "Reclaimed half an SSD in a single rm -rf.",
  },
  {
    id: "fix-later-todo",
    name: "fix-later-todo.md",
    originalLocation: "C:\\Users\\Krishna\\Desktop",
    size: "4 KB",
    deletedAt: "2026-01-15 11:20",
    type: "Markdown Document",
    note: "Every item was finally shipped or intentionally deleted.",
  },
];
