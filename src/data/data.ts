import { appShotPlaceholders } from '../assets/apps/placeholders';
import aroundTheTableShot from '../assets/apps/cv-around-the-table-ss.webp';
import hibiShot from '../assets/apps/cv-hibi.webp';
import kakehashiShot from '../assets/apps/cv-kakehashi.webp';
import kakeiShot from '../assets/apps/cv-kakei-ss.webp';
import localSalesShot from '../assets/apps/cv-local-sale-system.webp';
import marketplaceShot from '../assets/apps/cv-online-sales.webp';
import boncukShot from '../assets/boncuk/card.webp';
import vokalitShot from '../assets/vokalit/card.webp';
import reiKitShot from '../assets/apps/cv-rei-kit-ss.webp';
import scrapeShot from '../assets/apps/cv-scrape-and-compare.webp';
import luguShot from '../assets/apps/cv-lugu-learn.webp';
import nihongoShot from '../assets/apps/cv-nihongo-grammar.webp';
import pixelShot from '../assets/apps/cv-pixel-powerpoint.webp';
import handbookShot from '../assets/apps/cv-tech-handbook.webp';
import ethicallShot from '../assets/apps/cv-ethicall.webp';
import gameShot from '../assets/apps/cv-around-the-table-game.webp';
import rakunShot from '../assets/apps/cv-rakun-medya.webp';
import rirekishoShot from '../assets/apps/cv-rirekisho-maker.webp';
import sonicShot from '../assets/apps/cv-sonic-sculpt.webp';

export default interface ExperienceType {
  company: string;
  companyLink: string;
  date: string;
  title: string;
  responsibilities: string[];
  technologies: Array<{
    name: string;
    variant?: 'dark-green' | 'lite-green' | 'black' | 'blue' | 'yellow' | 'gray';
  }>;
}

type BadgeVariant = 'blue' | 'lite-green' | 'black' | 'dark-green' | 'gray' | 'yellow';
type BadgeSize = 'small' | 'normal';

interface Skill {
  name: string;
  variant: BadgeVariant;
  size: BadgeSize;
}

export const skillsData: Skill[] = [
  { name: 'React.js', variant: 'blue', size: 'normal' },
  { name: 'Vue.js', variant: 'lite-green', size: 'normal' },
  { name: 'Next.js', variant: 'black', size: 'normal' },
  { name: 'Nuxt.js', variant: 'lite-green', size: 'normal' },
  { name: 'TypeScript', variant: 'blue', size: 'normal' },
  { name: 'JavaScript', variant: 'yellow', size: 'normal' },
  { name: 'Node.js', variant: 'dark-green', size: 'normal' },
  { name: 'NestJS', variant: 'gray', size: 'normal' },
  { name: 'Express.js', variant: 'dark-green', size: 'normal' },
  { name: 'Fastify', variant: 'black', size: 'normal' },
  { name: 'Bun', variant: 'gray', size: 'normal' },
  { name: 'PostgreSQL', variant: 'blue', size: 'normal' },
  { name: 'Prisma', variant: 'black', size: 'normal' },
  { name: 'MongoDB', variant: 'dark-green', size: 'normal' },
  { name: 'SQLite', variant: 'blue', size: 'normal' },
  { name: 'Redis', variant: 'gray', size: 'normal' },
  { name: 'BullMQ', variant: 'gray', size: 'normal' },
  { name: 'Socket.IO', variant: 'black', size: 'normal' },
  { name: 'Playwright', variant: 'lite-green', size: 'normal' },
  { name: 'Puppeteer', variant: 'blue', size: 'normal' },
  { name: 'Web Scraping', variant: 'gray', size: 'normal' },
  { name: 'Chrome Extensions', variant: 'gray', size: 'normal' },
  { name: 'AI / LLM Integration', variant: 'blue', size: 'normal' },
  { name: 'TailwindCSS', variant: 'blue', size: 'normal' },
  { name: 'UnoCSS', variant: 'black', size: 'normal' },
  { name: 'SCSS', variant: 'blue', size: 'normal' },
  { name: 'Redux Toolkit', variant: 'black', size: 'normal' },
  { name: 'Context API', variant: 'blue', size: 'normal' },
  { name: 'Vuex', variant: 'lite-green', size: 'normal' },
  { name: 'Jest', variant: 'gray', size: 'normal' },
  { name: 'Vitest', variant: 'gray', size: 'normal' },
  { name: 'SSR/CSR/SSG/ISR', variant: 'black', size: 'normal' },
  { name: 'SEO', variant: 'gray', size: 'normal' },
  { name: 'Docker', variant: 'blue', size: 'normal' },
  { name: 'Electron', variant: 'blue', size: 'normal' },
  { name: 'GitHub Actions', variant: 'gray', size: 'normal' },
  { name: 'Nginx', variant: 'gray', size: 'normal' },
  { name: 'Git', variant: 'gray', size: 'normal' },
  { name: 'Agile', variant: 'gray', size: 'normal' },
  { name: 'Scrum', variant: 'gray', size: 'normal' }
];

export const experienceData: ExperienceType[] = [
  {
    company: 'Efilli — consent management & digital compliance for major corporate clients',
    companyLink: 'https://efilli.com',
    date: 'Feb 2024 - Mar 2026',
    title: 'Frontend Developer',
    responsibilities: [
      'Engineered scalable web solutions across the React, Vue, and Next.js ecosystems in TypeScript, consistently delivering maintainable, production-ready code.',
      'Collaborated closely with cross-functional teams and technical leadership to translate product requirements into robust, deployable features.',
      'Led the "Automated Data Scraping Initiative," architecting an automated pipeline (Node.js, Express, Puppeteer, MongoDB) that processed 1,000+ records efficiently to drive business data acquisition.',
      'Architected and integrated a company-wide A11y (accessibility) compliance platform across digital products, helping meet global accessibility standards and expand user reach.',
      'Worked in an Agile/Scrum environment with feature branches, pull requests, and code reviews to keep the codebase clean and shippable.'
    ],
    technologies: [
      { name: 'React.js', variant: 'blue' },
      { name: 'Vue.js', variant: 'lite-green' },
      { name: 'Next.js', variant: 'black' },
      { name: 'TypeScript', variant: 'blue' },
      { name: 'Node.js', variant: 'dark-green' },
      { name: 'Express.js', variant: 'dark-green' },
      { name: 'MongoDB', variant: 'dark-green' },
      { name: 'Puppeteer', variant: 'blue' },
      { name: 'Redux Toolkit', variant: 'black' },
      { name: 'Jest', variant: 'gray' },
      { name: 'Git', variant: 'gray' }
    ]
  },
  {
    company: 'Efilli',
    companyLink: 'https://efilli.com',
    date: 'Oct 2023 - Feb 2024',
    title: 'Frontend Developer (Part-Time)',
    responsibilities: [
      'Created and deployed cookie consent banners for major corporate clients, ensuring strict compliance and a seamless user experience across multiple platforms.',
      'Built shared UI components and documentation with Vue, React, TypeScript, and UnoCSS, and authored and maintained comprehensive documentation for frontend projects.'
    ],
    technologies: [
      { name: 'Vue.js', variant: 'lite-green' },
      { name: 'React.js', variant: 'blue' },
      { name: 'TypeScript', variant: 'blue' },
      { name: 'UnoCSS', variant: 'black' }
    ]
  },
  {
    company: 'Efilli',
    companyLink: 'https://efilli.com',
    date: 'Aug 2023 - Sep 2023',
    title: 'Frontend Developer (Intern)',
    responsibilities: [
      'Developed a specialized Chrome extension using Vue.js, TypeScript, and the Chrome Extension APIs to automate repetitive internal browser workflows.',
      'Built browser automation scripts for navigation and event tracking, integrating them into functional user dashboards.'
    ],
    technologies: [
      { name: 'Vue.js', variant: 'lite-green' },
      { name: 'TypeScript', variant: 'blue' },
      { name: 'Chrome Extension API', variant: 'gray' }
    ]
  },
  {
    company: "SmartMole's",
    companyLink: 'No Public Link Available',
    date: 'Jul 2023 - Aug 2023',
    title: 'Frontend Developer (Intern)',
    responsibilities: [
      "Developed the frontend of the company's projects with React, Material UI, and REST APIs."
    ],
    technologies: [
      { name: 'React.js', variant: 'blue' },
      { name: 'Material UI', variant: 'blue' },
      { name: 'REST API', variant: 'gray' }
    ]
  },
  {
    company: 'Umutvadi — digital presence & content strategy for a high-traffic web platform',
    companyLink: 'No Public Link Available',
    date: 'Dec 2019 - Dec 2025',
    title: 'Web Content Manager',
    responsibilities: [
      'Led the overarching design, content strategy, and SEO optimization of the platform from its inception.',
      'Implemented on-page and off-page SEO strategies to grow organic engagement.',
      'Created and published 120+ heavily SEO-optimized articles, attracting more than 2 million unique visitors.'
    ],
    technologies: [
      { name: 'SEO', variant: 'gray' },
      { name: 'Content Strategy', variant: 'gray' },
      { name: 'On-Page SEO', variant: 'gray' },
      { name: 'Off-Page SEO', variant: 'gray' }
    ]
  }
];

export interface Project {
  /** Stable key so other pages can pick projects without matching on title. */
  id: string;
  title: string;
  description: string;
  linkText?: string;
  linkUrl?: string;
  demoText?: string;
  demoUrl?: string;
  image?: string;
  imageBlur?: string;
  technologies: {
    name: string;
    variant: BadgeVariant;
  }[];
}

export const projectsData: Project[] = [
  {
    id: 'boncuk',
    title: 'Boncuk — Screen & Voice Recorder for Mac and Windows',
    image: boncukShot,
    description:
      'An open-source recorder shaped like a nazar boncuğu, a glass eye that hangs from the notch on a red cord. The eye is the record button. Version 0.1 is out for Apple silicon and Intel. It records a display, a window or an area at up to 120 frames a second, writes to disk as it goes so a crash loses seconds and not the recording, and never changes the raw take: saying a sentence again, throwing a part away and undo only edit a list. A render tab brings large videos down to the size you name. Rust and Tauri 2, with ScreenCaptureKit and AVFoundation underneath and no ffmpeg.',
    linkText: 'See the page',
    linkUrl: 'https://boncuk.ramazandogna.com/',
    demoText: 'GitHub',
    demoUrl: 'https://github.com/ramazandogna/boncuk',
    technologies: [
      { name: 'Rust', variant: 'black' },
      { name: 'Tauri 2', variant: 'yellow' },
      { name: 'TypeScript', variant: 'blue' },
      { name: 'ScreenCaptureKit', variant: 'gray' },
      { name: 'macOS', variant: 'gray' }
    ]
  },
  {
    id: 'vokalit',
    title: 'Vokalit — Voice to 3D Form, for Research and Art',
    image: vokalitShot,
    description:
      'Measures the duration, frequency and level of a voice and gathers them in one three-dimensional form that can be edited, turned and printed. Built on the sound sculpture research of Prof. Dr. Yusuf Kemal Kemaloğlu. One Rust core serves the browser through WebAssembly and WebGL 2, the Mac app through Tauri 2, and a command line with an HTTP server. The recording never leaves the computer.',
    linkText: 'See the page',
    linkUrl: 'https://vokalit.ramazandogna.com/',
    technologies: [
      { name: 'Rust', variant: 'black' },
      { name: 'WebAssembly', variant: 'blue' },
      { name: 'WebGL 2', variant: 'gray' },
      { name: 'Tauri 2', variant: 'yellow' }
    ]
  },
  {
    id: 'rei-kit',
    title: 'rei-kit — Vue 3 Design System & Shared Runtime',
    image: reiKitShot,
    imageBlur: appShotPlaceholders['cv-rei-kit-ss'],
    description:
      '零 — "one kit, every look": 123 accessible Vue 3 and Tailwind 4 components that started as the shared layer extracted out of Hibi. The look is switched with one attribute for the material (quiet, glass, brutal, soft) and another for the palette (ten of them, each checked against WCAG AA), so every component follows and none of them knows your brand. Ships composables, a motion entry point, RTL and SSR support and a generic i18n runtime, with Supabase behind its own entry point so apps that skip it never download it. Published to npm with provenance and guarded by a release job that runs a real consumer app\'s checks before anything ships.',
    linkText: 'Open the site',
    linkUrl: 'https://rei-kit.vercel.app/',
    demoText: 'View on GitHub',
    demoUrl: 'https://github.com/ramazandogna/rei-kit',
    technologies: [
      { name: 'Vue 3', variant: 'lite-green' },
      { name: 'TypeScript', variant: 'blue' },
      { name: 'Tailwind 4', variant: 'blue' },
      { name: 'Vite', variant: 'yellow' },
      { name: 'WCAG AA', variant: 'gray' },
      { name: 'npm', variant: 'gray' },
      { name: 'GitHub Actions', variant: 'gray' },
      { name: 'Design Systems', variant: 'gray' }
    ]
  },
  {
    id: 'kakehashi',
    title: 'Kakehashi — Japanese Course for Turkish Speakers',
    image: kakehashiShot,
    imageBlur: appShotPlaceholders['cv-kakehashi'],
    description:
      '架け橋 ("the bridge") — a Japanese course that follows the order a language school in Japan actually teaches: the day\'s kanji first, then the words written with those kanji, then the grammar built from those words, then an exam over all of it. 86 days across Kana, N5 and N4, with 414 characters, 1,362 words, 103 grammar points and 2,205 exam questions. Vocabulary is not dealt out evenly — a word lands on the day by which every character in it has been taught, so day two of the alphabet course can already be read rather than recognised. Access is enforced in the database, not the client: a day you have not reached returns no rows at all, exam answers have row-level security on with no read policy, and the grants are cut back to least privilege (55 RLS assertions run in CI).',
    linkText: 'Open the app',
    linkUrl: 'https://kakehashi-nihongo.vercel.app',
    technologies: [
      { name: 'Vue 3', variant: 'lite-green' },
      { name: 'TypeScript', variant: 'blue' },
      { name: 'Supabase', variant: 'dark-green' },
      { name: 'Postgres RLS', variant: 'gray' },
      { name: 'rei-kit', variant: 'lite-green' },
      { name: 'TailwindCSS', variant: 'blue' },
      { name: 'vite-ssg', variant: 'yellow' },
      { name: 'Vite', variant: 'yellow' }
    ]
  },
  {
    id: 'hibi',
    title: 'Hibi — Habit & Mood Tracker (PWA)',
    image: hibiShot,
    imageBlur: appShotPlaceholders['cv-hibi'],
    description:
      'ひび ("days") — a habit and mood tracker built around three kinds of habit (build, quit, and a 1–5 scale), where every mark can carry a note and the year reads back as a 365-square heatmap. An installable, offline-capable PWA on Vue 3 and Supabase (Postgres + RLS), in four languages, with morning and evening Web Push reminders delivered by a scheduled Postgres job calling an Edge Function — so they arrive with every tab closed.',
    linkText: 'View on GitHub',
    linkUrl: 'https://github.com/ramazandogna/hibi',
    demoText: 'Live app',
    demoUrl: 'https://hibi-habit.vercel.app',
    technologies: [
      { name: 'Vue 3', variant: 'lite-green' },
      { name: 'TypeScript', variant: 'blue' },
      { name: 'Supabase', variant: 'dark-green' },
      { name: 'PostgreSQL', variant: 'blue' },
      { name: 'TailwindCSS', variant: 'blue' },
      { name: 'PWA', variant: 'gray' },
      { name: 'Web Push', variant: 'gray' },
      { name: 'i18n', variant: 'gray' },
      { name: 'Vite', variant: 'yellow' }
    ]
  },
  {
    id: 'kakei',
    title: 'Kakei — Personal Finance Tracker (PWA)',
    image: kakeiShot,
    imageBlur: appShotPlaceholders['cv-kakei-ss'],
    description:
      '家計 ("household accounts") — a money tracker built so the month\'s reckoning is the product: an entry takes under five seconds at the till, and the Month screen prints the sentence that matters ("Konbini · ¥10,000 → ¥8,000 · 20% less"). Month, Ledger, Insights and Profile screens over Vue 3 and Supabase with row-level security, plus fixed monthly entries, five currencies and a configurable month start day for anyone budgeting from payday.',
    linkText: 'View on GitHub',
    linkUrl: 'https://github.com/ramazandogna/kakei',
    demoText: 'Live app',
    demoUrl: 'https://kakei-money.vercel.app',
    technologies: [
      { name: 'Vue 3', variant: 'lite-green' },
      { name: 'TypeScript', variant: 'blue' },
      { name: 'Supabase', variant: 'dark-green' },
      { name: 'PostgreSQL', variant: 'blue' },
      { name: 'TailwindCSS', variant: 'blue' },
      { name: 'PWA', variant: 'gray' },
      { name: 'i18n', variant: 'gray' },
      { name: 'Vite', variant: 'yellow' }
    ]
  },
  {
    id: 'scrape-and-compare',
    title: 'Scrape & Compare — AI-Powered Job Matching Engine',
    image: scrapeShot,
    imageBlur: appShotPlaceholders['cv-scrape-and-compare'],
    description:
      'An automated, AI-driven platform that scrapes job boards and scores each listing 0–100 against a candidate profile using Google Gemini. I built an asynchronous background-processing microservice with BullMQ and Redis to orchestrate scraping and AI-scoring batches, plus adaptive backoff and dynamic pagination to bypass bot detection (50+ listings per run).',
    linkText: 'View on GitHub',
    linkUrl: 'https://github.com/ramazandogna/scrape-and-compare',
    technologies: [
      { name: 'TypeScript', variant: 'blue' },
      { name: 'NestJS', variant: 'gray' },
      { name: 'Next.js', variant: 'black' },
      { name: 'PostgreSQL', variant: 'blue' },
      { name: 'Prisma', variant: 'black' },
      { name: 'BullMQ', variant: 'gray' },
      { name: 'Redis', variant: 'gray' },
      { name: 'Playwright', variant: 'lite-green' },
      { name: 'Google Gemini', variant: 'blue' }
    ]
  },
  {
    id: 'local-sales-system',
    title: 'Local Sales System — Offline-First POS & Digital Ordering',
    image: localSalesShot,
    imageBlur: appShotPlaceholders['cv-local-sale-system'],
    description:
      'An offline-first Point-of-Sale and digital ordering system for local Japanese restaurants — guests order from a table QR while staff run the floor from a live dashboard, all over the restaurant LAN with no cloud required. I designed a monorepo deployable as an Electron desktop app or a single Docker image, with real-time bidirectional sync over Socket.IO and an Ed25519-signed, machine-bound offline licensing system.',
    linkText: 'View on GitHub',
    linkUrl: 'https://github.com/ramazandogna/local-sales-system',
    technologies: [
      { name: 'React.js', variant: 'blue' },
      { name: 'Fastify', variant: 'black' },
      { name: 'SQLite', variant: 'blue' },
      { name: 'Drizzle ORM', variant: 'lite-green' },
      { name: 'Electron', variant: 'blue' },
      { name: 'Socket.IO', variant: 'black' },
      { name: 'Docker', variant: 'blue' }
    ]
  },
  {
    id: 'marketplace',
    title: 'Japanese C2C Second-Hand Marketplace',
    image: marketplaceShot,
    imageBlur: appShotPlaceholders['cv-online-sales'],
    description:
      'A Japanese-first customer-to-customer marketplace (inspired by Mercari) where every listing is a fast, server-rendered, structured-data-rich page in four languages. Focused on technical SEO, i18n routing, and page speed, with a media pipeline on Cloudflare R2 + ThumbHash and PostgreSQL full-text search. The full stack runs on a single VPS via Docker Compose.',
    linkText: 'View on GitHub',
    linkUrl: 'https://github.com/ramazandogna/online-2nd-hand',
    technologies: [
      { name: 'Next.js', variant: 'black' },
      { name: 'React.js', variant: 'blue' },
      { name: 'TypeScript', variant: 'blue' },
      { name: 'Prisma', variant: 'black' },
      { name: 'PostgreSQL', variant: 'blue' },
      { name: 'Cloudflare R2', variant: 'yellow' },
      { name: 'Docker', variant: 'blue' }
    ]
  },
  {
    id: 'interview-prep',
    title: 'Full-Stack Interview Prep Playground',
    description:
      'A hands-on, read-every-line playground of seven small but real projects — HTML/a11y, JavaScript core, Vue, React 19, Next.js 15, Node/Express, and NestJS — where every non-obvious line is commented with the trade-off and the interview question behind it. Built as a senior-level full-stack interview preparation resource.',
    linkText: 'View on GitHub',
    linkUrl: 'https://github.com/ramazandogna/computer-science/tree/main/fullstack-interview-prep',
    technologies: [
      { name: 'React.js', variant: 'blue' },
      { name: 'Vue.js', variant: 'lite-green' },
      { name: 'Next.js', variant: 'black' },
      { name: 'Node.js', variant: 'dark-green' },
      { name: 'Express.js', variant: 'dark-green' },
      { name: 'NestJS', variant: 'gray' },
      { name: 'TypeScript', variant: 'blue' }
    ]
  },
  {
    id: 'nihongo-grammar',
    title: 'reinihongo — Japanese Learning App (JLPT N5–N3)',
    image: nihongoShot,
    imageBlur: appShotPlaceholders['cv-nihongo-grammar'],
    description:
      'The app I study Japanese with every day — for class, for workplace Japanese and for JLPT N5 to N3. Every page is prerendered, furigana can be toggled on every kanji, translations stay hidden until tapped so you read before you check, and quizzes keep bringing an item back until it is answered correctly twice, resume where you left off and keep a score history.',
    linkText: 'Open the site',
    linkUrl: 'https://reinihongo.vercel.app/',
    demoText: 'View on GitHub',
    demoUrl: 'https://github.com/ramazandogna/nihongo-grammar-n5',
    technologies: [
      { name: 'Vue 3', variant: 'lite-green' },
      { name: 'TypeScript', variant: 'blue' },
      { name: 'vite-ssg', variant: 'yellow' },
      { name: 'rei-kit', variant: 'lite-green' },
      { name: 'Tailwind 4', variant: 'blue' },
      { name: 'GitHub Pages', variant: 'gray' }
    ]
  }
];

// Products I lead as an AI product manager: I own the problem, architecture and
// guardrails, direct AI coding agents and review what ships. Ordered by weight:
// real users first.
export const aiProjectsData: Project[] = [
  {
    id: 'ethicall',
    title: 'EthicAll — AI-Assisted Ethics & Whistleblowing Platform',
    image: ethicallShot,
    imageBlur: appShotPlaceholders['cv-ethicall'],
    description:
      "I am the technical lead and developer behind EthicAll, the product of a friend's ethics and compliance company. Organisations use it to receive anonymous misconduct reports and run every case from one panel under KVKK and the EU Whistleblower Directive (2019/1937). A report can come in through a web form, an AI chat assistant, e-mail, a phone line answered by an AI voice agent or WhatsApp, and gets a 9-digit tracking code the reporter uses to follow it without revealing who they are. Six roles from super admin to external reviewer, permissions re-checked on the server for every API call, and an end-to-end suite that walks every page and API as all six roles on top of 45 unit tests.",
    linkText: 'Visit ethicall.app',
    linkUrl: 'https://www.ethicall.app/',
    technologies: [
      { name: 'Next.js', variant: 'black' },
      { name: 'TypeScript', variant: 'blue' },
      { name: 'Prisma', variant: 'black' },
      { name: 'PostgreSQL', variant: 'blue' },
      { name: 'NextAuth', variant: 'gray' },
      { name: 'next-intl', variant: 'gray' },
      { name: 'AI Chat (LLM)', variant: 'dark-green' },
      { name: 'Voice AI', variant: 'dark-green' },
      { name: 'Docker', variant: 'blue' },
      { name: 'Vitest', variant: 'gray' }
    ]
  },
  {
    id: 'lugu',
    title: 'Lugu — Private English Coaching Platform',
    image: luguShot,
    imageBlur: appShotPlaceholders['cv-lugu-learn'],
    description:
      'An English platform for learners aged 10–16, run by one coach with real students. Each student works through short lessons on a curriculum assigned just to them; the coach manages students, content, analytics and exam tracking, and Claude drafts the materials, which the coach approves before any student sees them. Built for minors from the first table: no public sign-up, row-level security on every table, no student names in AI prompts and a deletion workflow. Lessons are graded on the server, an item counts as mastered only after two correct answers following a miss, and XP never goes down and there are no leaderboards — motivation without shame.',
    linkText: 'Open the app',
    linkUrl: 'https://lugu-learn.vercel.app/',
    demoText: 'View on GitHub',
    demoUrl: 'https://github.com/ramazandogna/lugu-learn',
    technologies: [
      { name: 'Vue 3', variant: 'lite-green' },
      { name: 'TypeScript', variant: 'blue' },
      { name: 'Supabase', variant: 'dark-green' },
      { name: 'Postgres RLS', variant: 'gray' },
      { name: 'Edge Functions', variant: 'gray' },
      { name: 'Claude API', variant: 'black' },
      { name: 'rei-kit', variant: 'lite-green' },
      { name: 'Vitest', variant: 'gray' }
    ]
  },
  {
    id: 'rirekisho-maker',
    title: 'Rirekisho Maker — Japanese CV Builder for Foreigners',
    image: rirekishoShot,
    imageBlur: appShotPlaceholders['cv-rirekisho-maker'],
    description:
      'A free tool for foreigners job-hunting in Japan: fill in a short form in one of ten languages and get a 履歴書 (three styles), a 職務経歴書 and a cover letter (送付状) in correct Japanese as A4 vector PDFs. There is no backend — data stays in the browser, in a JSON file or in the user\'s own Google Drive app folder. The PDF is drawn from the same pure layout functions the form uses to check whether text fits, so what fits on screen fits on paper; the preview is the real PDF rendered with pdf.js, and the Japanese serif font is subset to JIS X 0208 and lazy-loaded. The Japanese version of this site follows the same format.',
    linkText: 'Open the app',
    linkUrl: 'https://rirekisho-maker.vercel.app/',
    demoText: 'View on GitHub',
    demoUrl: 'https://github.com/ramazandogna/rireksho-maker',
    technologies: [
      { name: 'Nuxt 3', variant: 'lite-green' },
      { name: 'Vue 3', variant: 'lite-green' },
      { name: 'TypeScript', variant: 'blue' },
      { name: 'pdf-lib', variant: 'gray' },
      { name: 'pdf.js', variant: 'gray' },
      { name: 'i18n · 10 languages', variant: 'gray' },
      { name: 'Google Drive API', variant: 'yellow' },
      { name: 'rei-kit', variant: 'lite-green' }
    ]
  },
  {
    id: 'around-the-table',
    title: 'Around the Table — Multiplayer Study Game',
    image: gameShot,
    imageBlur: appShotPlaceholders['cv-around-the-table-game'],
    description:
      "\"Don't study alone. Take a seat.\" — a cozy isometric building in the browser where people study side by side in a quiet library (body doubling: no camera, no voice, just presence), take their breaks in a chatty smoking room and slowly become friends. Every room has its own rules: the library hides caps and effects and rate-limits a 50-character chat, while private rooms for 3, 5 or 9 open from the elevator. Pomodoro and focus sessions others can see, darts and quick games, pets, day and night on your own clock and a swear filter in English and Turkish. A three.js world with React menus over Cloudflare Workers and Durable Objects — chosen because the game needs persistent WebSockets that serverless functions can't hold — with Google sign-in (OAuth 2.0 + PKCE), all on free tiers. In closed beta.",
    linkText: 'Play the game',
    linkUrl: 'https://around-the-table.ramazandogna.workers.dev/',
    demoText: 'View on GitHub',
    demoUrl: 'https://github.com/ramazandogna/around-to-table_study',
    technologies: [
      { name: 'TypeScript', variant: 'blue' },
      { name: 'three.js', variant: 'black' },
      { name: 'React', variant: 'blue' },
      { name: 'Cloudflare Workers', variant: 'yellow' },
      { name: 'Durable Objects', variant: 'yellow' },
      { name: 'WebSockets', variant: 'gray' },
      { name: 'OAuth 2.0', variant: 'gray' },
      { name: 'AI', variant: 'dark-green' }
    ]
  },
  {
    id: 'around-the-table-site',
    title: 'Around the Table — Launch Website',
    image: aroundTheTableShot,
    imageBlur: appShotPlaceholders['cv-around-the-table-ss'],
    description:
      'The public face of the game, built as its own product: a warm, pixel-flavoured Vue site on rei-kit that tells the idea in one line ("Don\'t study alone."), walks visitors through the rooms, pets and features with real in-game scenes, collects suggestions and routes people to the invite-only beta — in English and Turkish, with an optional ambient sound toggle.',
    linkText: 'Visit the website',
    linkUrl: 'https://ramazandogna.github.io/around-to-table_study/',
    technologies: [
      { name: 'Vue 3', variant: 'lite-green' },
      { name: 'TypeScript', variant: 'blue' },
      { name: 'rei-kit', variant: 'lite-green' },
      { name: 'i18n', variant: 'gray' },
      { name: 'GitHub Pages', variant: 'gray' }
    ]
  },
  {
    id: 'interview-os',
    title: 'Interview OS — Engineering Interview Trainer',
    image: handbookShot,
    imageBlur: appShotPlaceholders['cv-tech-handbook'],
    description:
      'An offline-first app I use to prepare for full-stack interviews in Tokyo and abroad: 292 questions in 20 tracks across four phases. You attempt first, then open hints one at a time, then see the model answer, and spaced review (Again / Hard / Good / Easy) decides when a question comes back. Progress lives in IndexedDB; an optional sync code derives an AES-GCM key with PBKDF2, so the only backup that leaves the device is encrypted.',
    linkText: 'Open the app',
    linkUrl: 'https://ramazandogna.github.io/technical-prepararion-pro-handbook/',
    demoText: 'View on GitHub',
    demoUrl: 'https://github.com/ramazandogna/technical-prepararion-pro-handbook',
    technologies: [
      { name: 'Vue 3', variant: 'lite-green' },
      { name: 'TypeScript', variant: 'blue' },
      { name: 'Pinia', variant: 'yellow' },
      { name: 'IndexedDB', variant: 'gray' },
      { name: 'Web Crypto', variant: 'gray' },
      { name: 'vue-i18n', variant: 'gray' },
      { name: 'rei-kit', variant: 'lite-green' }
    ]
  },
  {
    id: 'sonic-sculpt',
    title: 'SonicSculpt — Sound-to-Sculpture Desktop Studio',
    image: sonicShot,
    imageBlur: appShotPlaceholders['cv-sonic-sculpt'],
    description:
      'A desktop studio for macOS and Windows that turns audio into a measured 3D "sound map" and then into printable objects, for makers and researchers. One sound map drives the 3D view and every export, sized in millimetres; edits are non-destructive and undoable, solids are checked to be watertight before export, and calibration maps levels to dB SPL. Exports STL, colour 3MF, PLY, GLB, PNG and a 360° MP4, with optional breathing and voice analysis for research that stays off by default. Proof that the same product discipline works outside the browser.',
    technologies: [
      { name: 'Python 3.12', variant: 'blue' },
      { name: 'Qt', variant: 'lite-green' },
      { name: '3D (STL · 3MF · GLB)', variant: 'gray' },
      { name: 'Audio DSP', variant: 'gray' },
      { name: 'mypy strict', variant: 'gray' },
      { name: 'pytest', variant: 'gray' },
      { name: 'GitHub Actions', variant: 'gray' }
    ]
  },
  {
    id: 'rakun-medya',
    title: 'Rakun Medya — Agency Website',
    image: rakunShot,
    imageBlur: appShotPlaceholders['cv-rakun-medya'],
    description:
      'The website of Rakun Medya, an advertising and events agency in İzmir — signage, print, video, design, web, DJ and social media under one team. Prerendered with vite-ssg for speed and search, with critical CSS inlined and structured data for a local business that only states what is verified: no invented address, opening hours or ratings.',
    linkText: 'Visit the site',
    linkUrl: 'https://rakun-medya.vercel.app/',
    technologies: [
      { name: 'Vue 3', variant: 'lite-green' },
      { name: 'TypeScript', variant: 'blue' },
      { name: 'vite-ssg', variant: 'yellow' },
      { name: 'vue-i18n', variant: 'gray' },
      { name: 'Tailwind', variant: 'blue' },
      { name: 'rei-kit', variant: 'lite-green' },
      { name: 'Local SEO', variant: 'gray' }
    ]
  },
  {
    id: 'pixel-powerpoint',
    title: 'HENNGE in Pixels — Japanese Class Presentation',
    image: pixelShot,
    imageBlur: appShotPlaceholders['cv-pixel-powerpoint'],
    description:
      'A seven-minute company presentation about HENNGE K.K., given in Japanese to a JLPT N4 class. Three linked views: a 16-slide pixel-art deck on the projector with step-by-step reveals, a vocabulary page classmates open from a QR code (meanings in English, Chinese, Nepali and Turkish, numbered to match the slides) and the speaker script. Furigana on every kanji and pixel art drawn from bitmaps as SVG, plus a PowerPoint version with notes.',
    linkText: 'Open the deck',
    linkUrl: 'https://ramazandogna.github.io/pixel-powerpoint/#s1',
    demoText: 'View on GitHub',
    demoUrl: 'https://github.com/ramazandogna/pixel-powerpoint',
    technologies: [
      { name: 'Vue 3', variant: 'lite-green' },
      { name: 'Vite (multi-page)', variant: 'yellow' },
      { name: 'SVG', variant: 'gray' },
      { name: 'GitHub Actions', variant: 'gray' },
      { name: 'Japanese', variant: 'black' }
    ]
  }
];

export const aboutData: string[] = [
  'Product-driven Full-Stack Developer with over 2 years of professional experience across the TypeScript, React, and Node.js ecosystems. I have a proven track record of architecting scalable microservices and offline-first applications, and I am a strong advocate for Clean Code and YAGNI principles.',
  'I specialize in the frontend with React, Vue, and Next.js, and I am equally comfortable on the backend with NestJS, Node.js, and Redis — enabling me to design and ship full-stack, production-ready products end to end.',
  'Based in Tokyo on a Student Visa (fully eligible to transition to an Engineering/Humanities working visa), I am currently expanding my technical boundaries with AI-integrated pipelines while actively mastering Japanese.'
];

interface EducationSection {
  title: string;
  items: string[];
}

export const educationData: EducationSection = {
  title: 'Education & Languages',
  items: [
    'ISI Japanese Language School – Language Certification, Japanese Language & Culture (Mar 2026 - Mar 2028): intensive program focused on daily conversational and professional business Japanese.',
    'Bilecik Şeyh Edebali Üniversitesi – BSc in Computer Science (2019 - 2024) - GPA: 3.22/4.00',
    'Languages: Turkish (Native), English (Professional Working Proficiency), Japanese (N4-level proficiency, no JLPT certificate yet — sitting the JLPT N3 exam in December 2026)',
    'Available for full-time on-site, hybrid, or remote engineering roles — based in Tokyo, Japan.'
  ]
};
