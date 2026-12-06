export const site = {
  name: 'Mike Imi',
  email: 'otegamike111@gmail.com',
  location: 'Lagos, Nigeria',
  resumeUrl: '/resume/mike-resume.pdf',
  github: 'https://github.com/otegamike',
  linkedin: 'https://linkedin.com/in/mike-otega',
} as const;

export const mailtoHref = `mailto:${site.email}`;

export const hero = {
  intro:
    'I build and run products end to end—from the AI and APIs to billing, PDF exports and deployment. My work spans a live résumé SaaS, a cycle-tracking PWA and weather tools for farms.',
  secondaryLabel: 'Read the AgenticApp.CV case study',
  secondaryHref: '#work',
} as const;

export const navItems = [
  { value: 'work', label: 'Work', href: '#work' },
  { value: 'stack', label: 'Stack', href: '#stack' },
  { value: 'about', label: 'About', href: '#about' },
  { value: 'contact', label: 'Contact', href: '#contact' },
] as const;

export const featuredTitles = ['Noterrific', 'FarmCast'] as const;

export const flagshipTitle = 'AgenticApp.CV';

export interface StackItem {
  name: string;
  project: string;
  href: string;
}

export const stackMap: StackItem[] = [
  { name: 'React', project: 'AgenticApp.CV', href: '#work' },
  { name: 'Next.js', project: 'FarmCast', href: '#project-farmcast' },
  { name: 'TypeScript', project: 'AgenticApp.CV', href: '#work' },
  { name: 'Node.js and Express', project: 'Shopperific', href: '#project-shopperific' },
  { name: 'MongoDB', project: 'Shopperific', href: '#project-shopperific' },
  { name: 'NextAuth and Google OAuth', project: 'AgenticApp.CV', href: '#work' },
  { name: 'Zustand', project: 'AgenticApp.CV', href: '#work' },
  { name: 'React-PDF', project: 'AgenticApp.CV', href: '#work' },
  { name: 'Paystack', project: 'AgenticApp.CV', href: '#work' },
  { name: 'Framer Motion', project: 'Noterrific', href: '#project-noterrific' },
  { name: 'CSS Modules', project: 'FarmCast', href: '#project-farmcast' },
  { name: 'REST APIs', project: 'Bento Gridy', href: '#project-bento-gridy' },
];

export const about = {
  paragraphs: [
    "I'm Mike Imi, a full-stack engineer in Lagos. I build and run products end to end: the interface, the API, the billing and the deployment.",
    'AgenticApp.CV is the clearest example — I founded it, built it and still run it. Before that I built ecommerce, publishing, checkout and productivity tools for clients and for myself.',
    "I'm available for remote roles and freelance work.",
  ],
} as const;

export const contact = {
  intro:
    "If you're hiring or have a product to build, email me. I read everything.",
} as const;

export const themeStorageKey = 'mikeimi-theme';
