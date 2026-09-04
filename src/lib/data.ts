export const profile = {
  name: "Raj Kumar Mahto",
  role: "Frontend Engineer",
  // Cycled under the name in the hero; `role` stays the canonical one for
  // page metadata and the footer.
  roles: ["Frontend Engineer", "Fullstack Engineer", "Backend Engineer"],
  title: "Software Development Engineer (SDE-2)",
  company: "Hypergro.ai",
  location: "India",
  email: "rajkumarmahto6372@gmail.com",
  // Opens the Gmail compose window (falls back to the Gmail app on mobile)
  // instead of handing off to whatever mail client the OS has registered.
  gmail:
    "https://mail.google.com/mail/?view=cm&fs=1&to=rajkumarmahto6372@gmail.com",
  phone: "+91 6372185012",
  github: "https://github.com/Raj4709267",
  linkedin: "https://linkedin.com/in/rajkumarmahto",
  resumeView:
    "https://drive.google.com/file/d/1hXNAxtKmaOYt-Enr24TqusULdqKmVi0b/view",
  resumeDownload: "/Raj_Kumar_Mahto_Resume.pdf",
  tagline:
    "I build high-performance interfaces for AI-driven and data-intensive products.",
  summary:
    "Frontend Engineer with 3 years of experience building high-performance interfaces for AI-driven and data-intensive applications. Specialized in streaming/real-time UIs, performance optimization, and scalable frontend architecture, with a proven track record of owning products end-to-end, from 0→1 to production while improving reliability, user experience, and engineering velocity.",
  incantations: [
    "Streaming & Real-Time UIs",
    "Performance Optimization",
    "Scalable Frontend Architecture",
    "0 → 1 Product Ownership",
  ],
} as const;

export const stats = [
  { value: "3+", label: "Years of Craft" },
  { value: "70%", label: "Faster Ad Creation" },
  { value: "500+", label: "Client Orgs Served" },
  { value: "0→1", label: "Products Shipped" },
] as const;

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  house: "gryffindor" | "ravenclaw";
  summary: string;
  points: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    company: "Hypergro.ai",
    role: "Software Development Engineer (SDE-2)",
    period: "Oct. 2023 — Present",
    location: "Bengaluru, India",
    house: "gryffindor",
    summary:
      "Sole frontend engineer on a 0→1 multi-tenant AI SaaS platform — owning streaming UIs, a browser video editor, billing, and serverless rendering pipelines end-to-end.",
    points: [
      "Architected a real-time AI ad-generation pipeline over streamed backend responses using a custom incremental JSON parser (brace-depth + string-aware state machine), rendering partial payloads mid-stream to hydrate 10+ live UI components and reducing ad-creation time by 70%.",
      "Built a browser-based non-linear video editor on Remotion with a frame-accurate multi-track timeline (custom pixels↔frames scaling, draggable playhead, clip trim/drag), domain-split Zustand state (5 stores) with snapshot-based undo/redo and autosave, live preview, and cloud export via Remotion Lambda with real-time progress polling.",
      "Led frontend development as the sole frontend engineer for a 0→1 multi-tenant SaaS platform, building dashboards, analytics, and a request-scoped data layer enforcing brand-level tenant isolation while integrating backend services and third-party APIs with zero frontend-driven payment failures.",
      "Owned the end-to-end subscription checkout experience, implementing plan selection, coupons, billing, and post-payment verification using Remix fetchers across multiple payment gateways (Razorpay, Cashfree) with idempotent retries and graceful failure recovery.",
      "Extended an open-source visual editor into a JSON-driven email platform with MJML→HTML rendering, multi-format export (HTML/PDF/JPEG), and navigation safeguards (route blockers + beforeunload) that eliminated data loss.",
      "Engineered serverless rendering pipelines (HTML → PPTX/PDF/image) on headless-browser infrastructure, supporting dynamic multi-slide composition and high-volume concurrent exports while improving scalability and rendering performance.",
    ],
    stack: ["React", "Remix", "TypeScript", "Zustand", "Remotion", "AWS Lambda", "SSE"],
  },
  {
    company: "Zimyo HR Software",
    role: "Web Developer (Intern)",
    period: "Mar. 2023 — Jun. 2023",
    location: "India",
    house: "ravenclaw",
    summary:
      "Built configurable, rule-driven UI systems for an HR platform serving hundreds of client organizations.",
    points: [
      "Engineered configurable, rule-based UI components using React and TypeScript with dynamic form generation and state-driven rendering, supporting 500+ client organizations with zero per-client customization overhead.",
      "Improved frontend stability through strong input validation, error boundaries, and defensive coding practices, reducing QA regression tickets by 25% across data-heavy workflows.",
      "Integrated RESTful APIs with async state management for multi-step forms, validating end-to-end data flows and contributing to the successful delivery of 3 major releases within sprint timelines.",
    ],
    stack: ["React", "TypeScript", "REST APIs", "Form Systems"],
  },
];

export type Work = {
  title: string;
  spell: string;
  blurb: string;
  highlights: string[];
  tags: string[];
};

export const works: Work[] = [
  {
    title: "Real-Time AI Ad Generation",
    spell: "Incendio",
    blurb:
      "A streaming pipeline that renders AI output while it is still being written — a custom incremental JSON parser turns half-finished payloads into live, hydrated UI.",
    highlights: [
      "Brace-depth + string-aware state machine parser",
      "10+ components hydrated mid-stream",
      "70% reduction in ad-creation time",
    ],
    tags: ["SSE / Streaming", "TypeScript", "React"],
  },
  {
    title: "Browser Video Editor",
    spell: "Tempus",
    blurb:
      "A non-linear, frame-accurate video editor running entirely in the browser on Remotion, with a multi-track timeline and cloud rendering.",
    highlights: [
      "Custom pixels↔frames scaling & draggable playhead",
      "5 domain-split Zustand stores, snapshot undo/redo",
      "Remotion Lambda export with live progress polling",
    ],
    tags: ["Remotion", "Zustand", "AWS Lambda"],
  },
  {
    title: "Multi-Tenant SaaS Platform",
    spell: "Protego",
    blurb:
      "A 0→1 platform built as the sole frontend engineer, with a request-scoped data layer that enforces brand-level tenant isolation on every read.",
    highlights: [
      "Dashboards & analytics from scratch",
      "Request-scoped tenant isolation layer",
      "Zero frontend-driven payment failures",
    ],
    tags: ["Remix", "Architecture", "Analytics"],
  },
  {
    title: "Subscription & Checkout",
    spell: "Gringotts",
    blurb:
      "End-to-end billing ownership across multiple gateways — plans, coupons, verification, and failure recovery that never drops a transaction.",
    highlights: [
      "Razorpay + Cashfree integration",
      "Idempotent retries & graceful recovery",
      "Post-payment verification flow",
    ],
    tags: ["Remix Fetchers", "Payments", "Reliability"],
  },
  {
    title: "JSON-Driven Email Platform",
    spell: "Owl Post",
    blurb:
      "An open-source visual editor extended into a full email platform with MJML compilation and multi-format export.",
    highlights: [
      "MJML→HTML rendering engine",
      "HTML / PDF / JPEG export",
      "Route blockers + beforeunload guards",
    ],
    tags: ["MJML", "Open Source", "Editors"],
  },
  {
    title: "Serverless Render Pipelines",
    spell: "Geminio",
    blurb:
      "Headless-browser infrastructure that turns HTML into presentation-grade artifacts at high concurrency.",
    highlights: [
      "HTML → PPTX / PDF / image",
      "Dynamic multi-slide composition",
      "High-volume concurrent exports",
    ],
    tags: ["Serverless", "Headless Browser", "Node.js"],
  },
];

export type Project = {
  title: string;
  spell: string;
  blurb: string;
  image: string;
  tags: string[];
  repo: string;
  live: string;
};

/* The earlier work — self-taught builds and clones from the Masai years.
   Screenshots were carried over from the old CRA portfolio (branch `master`)
   and live in /public/projects. */
export const projects: Project[] = [
  {
    title: "Town Talk",
    spell: "Protean",
    blurb:
      "A social app for connecting with friends and sharing posts in real time — live messaging over Socket.io, JWT auth, switchable themes, responsive throughout.",
    image: "/projects/towntalk1.webp",
    tags: ["MongoDB", "Express", "React", "Node.js", "Socket.io", "MUI"],
    repo: "https://github.com/Raj4709267/social_media",
    live: "https://town-talk-connect.vercel.app/",
  },
  {
    title: "Fashion Club",
    spell: "Madam Malkin's",
    blurb:
      "A full-stack e-commerce store for luxury fashion — clothing, shoes, bags, accessories and jewellery, with cart, auth and an admin-side catalogue.",
    image: "/projects/fc1.webp",
    tags: ["MongoDB", "Express", "React", "Node.js", "Chakra UI"],
    repo: "https://github.com/Raj4709267/human-bee-8845",
    live: "https://fashionclub-three.vercel.app/",
  },
  {
    title: "Overstock.com Clone",
    spell: "Accio",
    blurb:
      "A clone of the online home-goods retailer — product listings, filtering and checkout flow rebuilt from the ground up.",
    image: "/projects/overstock1.webp",
    tags: ["HTML", "CSS", "JavaScript", "React", "Chakra UI"],
    repo: "https://github.com/Raj4709267/skinny-rat-7681",
    live: "https://over-stock-raj4709267.netlify.app/",
  },
  {
    title: "Monsterindia.com Clone",
    spell: "Point Me",
    blurb:
      "A clone of the global job portal that connects seekers with employers — search, listings and recruiter-facing views, built as a team.",
    image: "/projects/monster1.webp",
    tags: ["HTML", "CSS", "JavaScript", "React", "Chakra UI"],
    repo: "https://github.com/pankajsajwan12/skinny-pot-4052",
    live: "https://monster-jobs.vercel.app/",
  },
  {
    title: "SmatBot.com Clone",
    spell: "Piertotum",
    blurb:
      "A clone of the omnichannel AI chatbot marketing site — lead generation, support, appointment booking and surveys, built in vanilla JavaScript.",
    image: "/projects/smatbot1.webp",
    tags: ["HTML", "CSS", "JavaScript"],
    repo: "https://github.com/Raj4709267/loose-governor-5352",
    live: "https://cerulean-brigadeiros-96b16b.netlify.app/",
  },
];

export const skills = [
  {
    house: "Languages & Frontend",
    motto: "The wand-work",
    items: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "Remix",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "ShadCN/UI",
      "Radix UI",
    ],
  },
  {
    house: "State & Backend",
    motto: "The inner workings",
    items: [
      "Redux Toolkit",
      "Zustand",
      "Axios",
      "REST APIs",
      "SSE/Streaming",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Firebase",
    ],
  },
  {
    house: "Cloud & Tools",
    motto: "The instruments",
    items: [
      "Docker",
      "AWS (Lambda, S3)",
      "CI/CD",
      "Git",
      "GitHub",
      "Vite",
      "Webpack",
      "Postman",
      "Figma",
    ],
  },
  {
    house: "Core Craft",
    motto: "The advanced studies",
    items: [
      "Remotion",
      "MJML",
      "SSR",
      "Code Splitting",
      "Data Structures & Algorithms",
      "Performance Tuning",
      "Accessibility",
    ],
  },
] as const;

export const education = [
  {
    school: "Masai School",
    program: "Full Stack Web Development",
    period: "2022 — 2023",
  },
  {
    school: "Neelashaila Mahavidyalaya",
    program: "Bachelor of Commerce",
    period: "2018 — 2021",
  },
] as const;

export const navLinks = [
  { href: "#about", label: "About", numeral: "I" },
  { href: "#experience", label: "Experience", numeral: "II" },
  { href: "#work", label: "Work", numeral: "III" },
  { href: "#projects", label: "Projects", numeral: "IV" },
  { href: "#skills", label: "Skills", numeral: "V" },
  { href: "#education", label: "Education", numeral: "VI" },
  { href: "#contact", label: "Contact", numeral: "VII" },
] as const;
