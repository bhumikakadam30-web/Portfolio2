// Curated GitHub projects from https://github.com/bhumikakadam30-web
// Explicitly excludes empty profile/pages configuration repo (YUVRAJ007137.github.io).

const PROJECTS = [
  {
    id: 'answer-engine',
    title: 'Answer Engine AI',
    repo: 'Answer-Engine',
    category: 'AI & Python',
    year: '2026',
    language: 'JavaScript',
    featured: true,
    cover: 'assets/cover-answer-engine.jpg',
    summary:
      'AI-powered assignment solver accepting text, PDF, or image inputs to stream structured, handwriting-ready academic answers with diagrams and PDF export.',
    description:
      'Helps students turn assignment prompts and exam sheets into clearly formatted explanations. Powered by Groq (Llama 3.3), the workspace extracts questions from pasted text, PDFs, or images via browser-side OCR, lets users review and edit prompts, streams structured responses with tables and Mermaid diagrams, and exports clean PDFs.',
    highlights: [
      'Multi-input question detection supporting text, PDF extraction (pdf-parse), and client-side image OCR (Tesseract.js).',
      'Configurable answer length and tone with streaming responses, per-question regenerate, and saved chat history.',
      'Automatic Markdown tables, Mermaid diagrams, print-friendly formatting, and direct PDF export via jsPDF.',
    ],
    stack: ['Next.js 15', 'JavaScript', 'Tailwind CSS 4', 'Groq AI', 'Tesseract.js', 'Mermaid', 'jsPDF'],
    github: 'https://github.com/bhumikakadam30-web/Answer-Engine',
    live: 'https://answer-engine-ai.vercel.app',
  },
  {
    id: 'college-file-approval-system',
    title: 'College File Approval System',
    repo: 'college-file-approval-system',
    category: 'Institutional & Ops',
    year: '2026',
    language: 'TypeScript',
    featured: true,
    cover: 'assets/cover-approval.jpg',
    summary:
      'Role-based three-stage document approval workflow allowing faculty to submit files for structured principal review and transparent tracking.',
    description:
      'Replaces manual paper routing inside educational institutions with a clean digital approval pipeline powered by Next.js 14 and Supabase. Tracks file submissions, reviewer remarks, status transitions, and accountability across staff and leadership roles.',
    highlights: [
      'Three-stage institutional workflow separating Staff submissions and Principal approvals.',
      'Serverless Supabase backend with PostgreSQL schema and role-based access control.',
      'Clear approval status visibility eliminating lost physical paperwork.',
    ],
    stack: ['Next.js 14', 'TypeScript', 'Supabase', 'PL/pgSQL', 'Tailwind CSS'],
    github: 'https://github.com/bhumikakadam30-web/college-file-approval-system',
    live: 'https://college-file-approval-system.vercel.app',
  },
  {
    id: 'bhoomisetu-land-acquisition',
    title: 'BhoomiSetu — Land Acquisition Platform',
    repo: 'Land-Acquisition-and-Management-System',
    category: 'Full-Stack & Civic',
    year: '2026',
    language: 'TypeScript',
    featured: true,
    cover: 'assets/cover-bhoomisetu.jpg',
    summary:
      'Smart India Hackathon 2026 prototype digitizing land acquisition workflows, parcel records, and administrative progress management.',
    description:
      'A civic-tech web platform created as a prototype for Smart India Hackathon 2026. Centralizes land acquisition documentation, stakeholder records, and stage-by-stage verification inside a responsive React, TypeScript, and Supabase application.',
    highlights: [
      'End-to-end digital land acquisition workflow designed for Smart India Hackathon 2026.',
      'Structured relational backend built with Supabase and PL/pgSQL migrations.',
      'Modern TypeScript + Vite frontend deployed live on Vercel.',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Supabase', 'PL/pgSQL'],
    github: 'https://github.com/bhumikakadam30-web/Land-Acquisition-and-Management-System',
    live: 'https://bhoomi-setu-cyan.vercel.app',
  },
  {
    id: 'velocity-3d-car',
    title: 'Cinematic 3D Automotive Study',
    repo: 'Cinematic-3D-Car-Website',
    category: 'Web & Creative',
    year: '2026',
    language: 'JavaScript',
    featured: true,
    cover: 'assets/cover-velocity.jpg',
    summary:
      'Scroll-driven real-time 3D web experience exploring hypercar geometry through procedural PBR shaders, exploded views, and telemetry.',
    description:
      'An interactive 3D study of the Bugatti Chiron Pur Sport built with Three.js, GSAP ScrollTrigger, and Lenis smooth scrolling. Combines choreographed camera moves, procedural material shading, and interactive engineering telemetry right in the browser.',
    highlights: [
      'Smooth scroll-synchronized 3D camera choreography via GSAP ScrollTrigger & Lenis.',
      'Procedural PBR materials with interactive exploded architectural view.',
      'Optimized WebGL rendering deployed live on Vercel.',
    ],
    stack: ['Three.js', 'GSAP', 'Lenis', 'JavaScript', 'CSS'],
    github: 'https://github.com/bhumikakadam30-web/Cinematic-3D-Car-Website',
    live: 'https://velocity-anatomy.vercel.app',
  },
  {
    id: 'peoples-priorities',
    title: "People's Priorities — Constituency Platform",
    repo: 'ConsistuencyDevelopment',
    category: 'Data & Analytics',
    year: '2026',
    language: 'JavaScript',
    featured: false,
    summary:
      'Civic development analytics platform exploring local constituency priorities with interactive maps, charts, and Supabase-backed records.',
    description:
      'A Next.js web platform presenting constituency-level development insights and local priorities in an approachable public interface. Combines interactive Recharts visualizations, Leaflet geospatial mapping, and a PostgreSQL/Supabase data layer.',
    highlights: [
      'Visualizes constituency development needs with Recharts and interactive Leaflet maps.',
      'Backed by Supabase and PostgreSQL for structured civic data reporting.',
      'Built with Next.js 16, React 19, and Tailwind CSS 4, deployed live on Vercel.',
    ],
    stack: ['Next.js 16', 'React 19', 'Recharts', 'Leaflet', 'Supabase', 'Tailwind CSS 4'],
    github: 'https://github.com/bhumikakadam30-web/ConsistuencyDevelopment',
    live: 'https://consistuency-development.vercel.app',
  },
  {
    id: 'restaurant-menu-saas',
    title: 'MenuDesk — Restaurant Menu SaaS',
    repo: 'Restaurant-menu-SaaS',
    category: 'Full-Stack & Civic',
    year: '2026',
    language: 'TypeScript',
    featured: false,
    summary:
      'Multi-tenant digital menu and QR-code ordering SaaS allowing restaurants to launch isolated menus without a custom app.',
    description:
      'A hosted multi-tenant platform built with Next.js, TypeScript, and Supabase. Restaurants can sign up, manage their own isolated menu page, and accept QR-code orders with clean SQL schema isolation.',
    highlights: [
      'Multi-tenant architecture isolating each restaurant menu and order flow.',
      'QR-code friendly digital ordering experience designed for mobile diners.',
      'Backed by a clean relational SQL schema and Next.js App Router.',
    ],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS', 'SQL'],
    github: 'https://github.com/bhumikakadam30-web/Restaurant-menu-SaaS',
    live: 'https://restaurant-menu-saa-s.vercel.app',
  },
  {
    id: 'vote-smart-ai',
    title: 'VoteSmart AI',
    repo: 'Vote-smart-ai',
    category: 'AI & Python',
    year: '2026',
    language: 'JavaScript',
    featured: false,
    summary:
      'Interactive civic learning platform for Indian elections guiding citizens through voting eligibility and processes with AI help.',
    description:
      'An educational web app making Indian election literacy accessible and interactive. Helps first-time and returning voters understand registration, eligibility, and ballot workflows with AI-guided Q&A.',
    highlights: [
      'Clear walkthroughs of Indian voting eligibility and election stages.',
      'Interactive AI-assisted learning experience built for mobile and desktop.',
      'Fast React + Vite static deployment on Vercel.',
    ],
    stack: ['React', 'Vite', 'JavaScript', 'Tailwind CSS'],
    github: 'https://github.com/bhumikakadam30-web/Vote-smart-ai',
    live: 'https://vote-smart-ai-xi.vercel.app',
  },
  {
    id: 'bulk-coupons-generator',
    title: 'A4 Bulk Coupons Generator',
    repo: 'Bulk-Coupons-Generator',
    category: 'AI & Python',
    year: '2026',
    language: 'Python',
    featured: false,
    summary:
      'Python automation utility placing 16 print-ready coupons per A4 sheet with unique 4-digit serial numbers and cutting guides.',
    description:
      'Built for school and college events, food festivals, fun fairs, and fundraisers. Generates printable A4 grids with sequential or randomized unique 4-digit serial numbers and faint scissor guide lines.',
    highlights: [
      'Automatically formats 16 uniform coupons onto standard A4 sheets.',
      'Supports unique sequential or randomized 4-digit serial tracking.',
      'Lightweight Python script with clear setup documentation.',
    ],
    stack: ['Python'],
    github: 'https://github.com/bhumikakadam30-web/Bulk-Coupons-Generator',
  },
  {
    id: 'fake-news-detector',
    title: 'Fake News Detector',
    repo: 'Fake-news-detector',
    category: 'AI & Python',
    year: '2026',
    language: 'Python',
    featured: false,
    summary:
      'Full-stack misinformation detection project pairing a curated dataset, Python backend, web UI, and presentation deck.',
    description:
      'Explores automated news authenticity checks by combining a Python-powered backend pipeline with a browser interface and a self-generated CSV dataset, packaged with a project presentation.',
    highlights: [
      'Combines Python classification pipeline with JavaScript/HTML/CSS interface.',
      'Includes self-generated dataset and project presentation materials.',
      'One-click local full-stack runner script included.',
    ],
    stack: ['Python', 'JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/bhumikakadam30-web/Fake-news-detector',
  },
  {
    id: 'ckn-3d',
    title: 'Smart Campus 3D VKG Navigation',
    repo: 'ckn-3d',
    category: 'Web & Creative',
    year: '2026',
    language: 'JavaScript',
    featured: false,
    summary:
      '3D campus model and Vector Knowledge Graph (VKG) navigation system pairing spatial geometry with natural language search.',
    description:
      'Hybrid architecture ecosystem for navigating AMRIT college campus in 3D. Uses MongoDB Atlas as the metadata ground-truth store alongside a Python processing service and interactive 3D web frontend.',
    highlights: [
      'Vector Knowledge Graph concept linking campus spaces to natural language queries.',
      'Hybrid microservice layout connecting MongoDB Atlas, Python, and JS frontend.',
      'Interactive 3D architectural representation of campus buildings.',
    ],
    stack: ['JavaScript', 'Python', 'MongoDB Atlas', 'CSS'],
    github: 'https://github.com/bhumikakadam30-web/ckn-3d',
  },
];
