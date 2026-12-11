/* All page content lives here. Facts are taken from the résumé in
   /public/Raj_Kumar_Mahto_Resume.pdf: update both together. */

export const site = {
  url: "https://raj4709267.github.io",
};

export const profile = {
  name: "Raj Kumar Mahto",
  role: "Frontend Engineer / Full-Stack Product Engineer",
  location: "Bengaluru, India",
  email: "rajkumarmahto6372@gmail.com",
  github: "https://github.com/Raj4709267",
  githubHandle: "Raj4709267",
  linkedin: "https://www.linkedin.com/in/rajkumarmahto",
  linkedinHandle: "in/rajkumarmahto",
  resume: "/Raj_Kumar_Mahto_Resume.pdf",
  description:
    "Frontend engineer with three years of experience building AI-powered SaaS products in React, TypeScript and Remix: streaming interfaces, video and email editors, and multi-tenant platforms.",
} as const;

/* Headline numbers, each taken directly from the résumé. */
export const highlights = [
  { value: "3 yrs", label: "Building production frontends" },
  { value: "1k+", label: "Brands on the platform I built" },
  { value: "60+", label: "Features shipped as sole frontend engineer" },
  { value: "500+", label: "Videos a month through my video editor" },
] as const;

export const focusAreas = [
  {
    title: "Streaming AI interfaces",
    body: "UIs that render model output while it is still arriving, with incremental parsing and safe cancellation.",
  },
  {
    title: "Editors in the browser",
    body: "A frame-accurate video timeline, a block-based email builder, and a WebGL compositing editor.",
  },
  {
    title: "Frontend architecture",
    body: "Data layers, design systems and error boundaries that keep a growing product quick to change.",
  },
  {
    title: "End-to-end ownership",
    body: "From API integration to checkout flows and production fixes, including payments across two gateways.",
  },
] as const;

export type Job = {
  company: string;
  url?: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  points: { lead: string; body: string }[];
  stack: string[];
};

export const experience: Job[] = [
  {
    company: "Hypergro.ai",
    url: "https://hypergro.ai",
    role: "Software Development Engineer (SDE-2)",
    period: "Oct 2023 – Aug 2026",
    location: "Bengaluru, India",
    summary:
      "Sole frontend engineer on a multi-tenant AI ad-creation SaaS, built from scratch in Remix to replace the legacy Qwik platform.",
    points: [
      {
        lead: "0-to-1 platform.",
        body: "Shipped 60+ features and white-label builds for 4 partner brands. Cut load times by 50% as the platform grew to 1k+ brands. Mentored 3 interns.",
      },
      {
        lead: "Frontend architecture.",
        body: "Built the foundation behind 15+ product modules: a request-scoped Axios data layer with auth, tracing and logging interceptors, a 50+ component shadcn design system, and route-level error boundaries. Lazy-loading the editor and export libraries cut the initial JavaScript bundle by more than half.",
      },
      {
        lead: "Real-time AI streaming.",
        body: "Built a chat-based ad-creation workflow on streamed model responses. A custom incremental JSON parser renders partial results across 10+ components as they arrive, with AbortController cancellation to avoid race conditions. Per-ad production went from hours to under 10 minutes.",
      },
      {
        lead: "Video editor.",
        body: "Built a non-linear editor in React and Remotion, used for 500+ videos a month. It has a 3-layer timeline across 8 media types with frame-accurate trimming, snapping and collision-aware drag-and-drop. State is split across 5 Zustand stores with 50-step undo/redo and autosave, and videos export in the cloud through Remotion Lambda.",
      },
      {
        lead: "AI email platform.",
        body: "Extended an open-source block editor into an email builder (JSON → MJML → HTML) with AI text and image regeneration and exports. Shipped it as an npm library with an authenticated render API. Brands' email turnaround went from weeks to minutes.",
      },
      {
        lead: "WebGL logo-wrap editor.",
        body: "Built a real-time editor using custom GLSL shaders and segmentation masks to composite logos in front of and behind subjects, for 3 banking brand variants.",
      },
      {
        lead: "Checkout and billing.",
        body: "Owned subscription checkout across Razorpay and Cashfree with Remix fetchers: plans, coupons, payment verification, delayed-confirmation re-checks, and one-click retries that recover failed payments without losing user context.",
      },
      {
        lead: "Rendering pipelines.",
        body: "Built serverless HTML → PPTX/PDF/image exports on headless-browser infrastructure, supporting multi-slide composition and concurrent exports.",
      },
    ],
    stack: [
      "React",
      "Remix",
      "TypeScript",
      "Zustand",
      "shadcn/ui",
      "Remotion",
      "WebGL",
      "MJML",
      "AWS Lambda",
    ],
  },
  {
    company: "Zimyo HR Software",
    role: "Web Developer Intern",
    period: "Mar 2023 – Jun 2023",
    location: "India",
    summary: "Frontend work on an HR platform used by 500+ client organizations.",
    points: [
      {
        lead: "Configurable UI.",
        body: "Built rule-based React and TypeScript components with dynamic form generation, so 500+ client organizations could be served without per-client customization.",
      },
      {
        lead: "API integration.",
        body: "Connected multi-step forms to REST APIs with async state management and validated the data flows end to end, across 3 major releases.",
      },
    ],
    stack: ["React", "TypeScript", "REST APIs"],
  },
];

export type Project = {
  title: string;
  description: string;
  image: string;
  tags: string[];
  repo: string;
  live: string;
  note?: string;
};

/* Built during the Masai School full-stack program (2022–2023). */
export const projects: Project[] = [
  {
    title: "Town Talk",
    description:
      "A social app for posting and chatting with friends. Real-time messaging over Socket.io, JWT authentication, and light/dark themes.",
    image: "/projects/towntalk1.webp",
    tags: ["React", "Node.js", "Express", "MongoDB", "Socket.io", "MUI"],
    repo: "https://github.com/Raj4709267/social_media",
    live: "https://town-talk-connect.vercel.app/",
  },
  {
    title: "Fashion Club",
    description:
      "A full-stack e-commerce store for clothing, shoes, bags and jewellery, with a cart, authentication and an admin-managed catalogue.",
    image: "/projects/fc1.webp",
    tags: ["React", "Node.js", "Express", "MongoDB", "Chakra UI"],
    repo: "https://github.com/Raj4709267/human-bee-8845",
    live: "https://fashionclub-three.vercel.app/",
  },
  {
    title: "Overstock clone",
    description:
      "A rebuild of the Overstock home-goods store: product listings, filtering and the checkout flow.",
    image: "/projects/overstock1.webp",
    tags: ["React", "JavaScript", "Chakra UI"],
    repo: "https://github.com/Raj4709267/skinny-rat-7681",
    live: "https://over-stock-raj4709267.netlify.app/",
  },
  {
    title: "Monster India clone",
    description:
      "A rebuild of the Monster India job portal with job search, listings and recruiter-facing views.",
    image: "/projects/monster1.webp",
    tags: ["React", "JavaScript", "Chakra UI"],
    repo: "https://github.com/pankajsajwan12/skinny-pot-4052",
    live: "https://monster-jobs.vercel.app/",
    note: "Team project",
  },
  {
    title: "SmatBot clone",
    description:
      "A rebuild of the SmatBot chatbot-platform marketing site in plain HTML, CSS and JavaScript.",
    image: "/projects/smatbot1.webp",
    tags: ["HTML", "CSS", "JavaScript"],
    repo: "https://github.com/Raj4709267/loose-governor-5352",
    live: "https://cerulean-brigadeiros-96b16b.netlify.app/",
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Frontend",
    items: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "Remix (React Router v7)",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "shadcn/ui",
      "Radix UI",
      "Redux Toolkit",
      "Zustand",
      "Streaming UIs (SSE)",
      "Remotion",
      "WebGL / GLSL",
      "Canvas API",
      "MJML",
    ],
  },
  {
    group: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "MongoDB",
      "Firebase",
      "LLM integration",
      "Structured outputs",
    ],
  },
  {
    group: "Cloud & Infrastructure",
    items: ["AWS Lambda", "AWS S3", "Docker", "Vercel", "CI/CD"],
  },
  {
    group: "Tools",
    items: [
      "Git",
      "GitHub",
      "Vite",
      "Webpack",
      "Jest",
      "Cypress",
      "Postman",
      "Figma",
    ],
  },
];

export const education = [
  {
    school: "Masai School",
    program: "Full Stack Web Development",
    period: "2022 – 2023",
  },
  {
    school: "Neelashaila Mahavidyalaya, Sambalpur University",
    program: "B.Com",
    period: "2018 – 2021",
  },
] as const;

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
] as const;
