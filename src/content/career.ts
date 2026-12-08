export const flagshipCopy = {
  description:
    'I founded and run AgenticApp.CV, a paid résumé platform I built end to end. It combines Groq-powered résumé and cover-letter generation and ATS scoring with a template editor, employer job board and Paystack subscriptions.',
  highlights: [
    'Groq-powered writing and ATS scoring with retry and structured error handling',
    'Refined cover-letter prompts to produce natural prose instead of mirroring résumé text',
    'Paystack subscriptions, AI credits and per-endpoint rate limits',
    'Employer job board with screening questions and job-match scoring',
    'HTML and Mustache résumé templates exported with html2canvas and jsPDF; moved rendering fully client-side to remove serverless overhead',
    'Zustand resume and template state reduced repeated API calls by 40%',
    'Active users grew over 200%, with hundreds of résumés and thousands of AI-generated tokens delivered',
  ],
  techStack: [
    'Next.js', 'React', 'TypeScript', 'MongoDB', 'NextAuth', 'Zustand',
    'Paystack', 'Groq', 'Google Gemini', 'Mustache', 'html2canvas', 'jsPDF',
  ],
} as const;

export const bloomeCaseStudy = {
  description:
    'I took Bloome-two from architecture and database design through the API, web interface, native Expo apps for Android and iOS, and production deployment. The cycle engine handles preset and custom packs with timezone-safe dates; reminders account for each user’s timezone and preferences.',
  highlights: [
    'Password and Google sign-in with hashed passwords, login throttling, safe account linking and account deletion',
    'Cycle-state engine for taken, missed, placebo and upcoming days across standard and custom packs',
    'Installable PWA with web push, per-user timezone scheduling and placebo-day reminder controls',
    'Native Expo apps for Android and iOS, alongside the web experience',
    'Read-only Apple Shortcuts API with hashed, revocable tokens and rate limits',
    'Spec-driven parallel frontend and backend work against a frozen API contract, with mock mode for independent development',
  ],
  tech: ['Next.js', 'React', 'Expo', 'React Native', 'Android', 'iOS', 'MongoDB', 'NextAuth', 'Web Push', 'PWA', 'Apple Shortcuts', 'CSS Modules'],
} as const;

export const aiProjects = [
  {
    title: 'The Scribe',
    kind: 'AI writing assistant',
    description:
      'A full-stack writing assistant that uses an author’s voice, writing style and frameworks as context, then applies custom prompt architectures to help draft long-form manuscripts.',
    flow: ['Voice & framework', 'Prompt architecture', 'Long-form draft'],
    stack: ['Next.js', 'LLM integration', 'Prompt design'],
  },
  {
    title: 'Telegram AI Auto-Responder',
    kind: 'Self-hosted reply assistant',
    description:
      'A message-routing pipeline that uses a personality prompt and per-chat memory to draft replies for human review. A feedback loop helps refine future drafts; it runs on an always-on Android device with Termux.',
    flow: ['Telegram message', 'LLM + chat memory', 'Draft for review'],
    stack: ['LLM integration', 'Per-chat memory', 'Termux'],
  },
] as const;

export const experience = [
  {
    role: 'Mobile & Full-stack Developer · Contract',
    organization: 'Bloome-two',
    dates: 'Sep 2026 — Oct 2026',
    summary: 'Owned architecture, authentication, cycle and reminder systems, Apple Shortcuts integration and production deployment for a cycle-tracking product spanning an installable PWA and native Expo apps for Android and iOS.',
  },
  {
    role: 'Founding Full-stack Engineer',
    organization: 'AgenticApp.CV',
    dates: 'Feb 2026 — Present',
    summary: 'Founded and built a paid AI résumé and cover-letter platform, from API architecture and AI reliability to billing, usage controls and client-side PDF export.',
  },
  {
    role: 'Web & Software Developer · NYSC',
    organization: 'Egor Local Government Council',
    dates: 'Sep 2025 — May 2026',
    summary: 'Built REST API integrations and resolved frontend and database issues with non-technical stakeholders. Improved data exchange by 25%, maintained 99.9% uptime and achieved 90% stakeholder satisfaction.',
  },
  {
    role: 'Full-stack Engineer',
    organization: 'Freelance & Independent Development',
    dates: 'Jan 2023 — Present',
    summary: 'Built client and independent products across AI writing, agricultural weather intelligence, e-commerce analytics and full-stack application infrastructure.',
  },
] as const;

export const education = {
  degree: 'Bachelor of Engineering, Structural Engineering',
  school: 'University of Benin, Nigeria',
  dates: '2019 — 2024',
} as const;

export const skillGroups = [
  {
    title: 'Product UI & mobile',
    skills: ['React', 'Next.js', 'TypeScript', 'React Native', 'Expo', 'Vue', 'Tailwind CSS'],
    relatedWork: 'AgenticApp.CV · Bloome-two · Shopperific',
  },
  {
    title: 'APIs, data & identity',
    skills: ['Node.js', 'Express', 'NestJS', 'FastAPI', 'Django REST', 'MongoDB', 'PostgreSQL', 'Redis', 'REST', 'NextAuth', 'OAuth2', 'JWT'],
    relatedWork: 'AgenticApp.CV · Bloome-two · Shopperific · Noterrific',
  },
  {
    title: 'AI & product systems',
    skills: ['Groq', 'Google Gemini', 'Prompt design', 'AI credits', 'Rate limiting', 'PDF generation', 'Apple Shortcuts', 'Spec-driven agent workflows'],
    relatedWork: 'AgenticApp.CV · The Scribe · Telegram AI Auto-Responder',
  },
  {
    title: 'Infrastructure & quality',
    skills: ['Vitest', 'Pytest', 'Docker', 'Kubernetes', 'CI/CD', 'AWS', 'Google Cloud', 'Vercel', 'Resend', 'Git'],
    relatedWork: 'Production deployments · API reliability · Edge caching',
  },
] as const;
