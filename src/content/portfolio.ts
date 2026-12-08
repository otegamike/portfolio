export const site = {
  name: 'Mike Imi',
  email: 'otegamike111@gmail.com',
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

export const about = {
  paragraphs: [
    "I'm Mike Imi, a full-stack engineer with 4+ years of experience building products end to end: the interface, APIs, AI integrations, billing and deployment.",
    'AgenticApp.CV is the clearest example — I founded it, built it and still run it. Before that I built ecommerce, publishing, checkout and productivity tools for clients and for myself.',
    "I'm available for remote roles and freelance work.",
  ],
} as const;

export const contact = {
  intro:
    "If you're hiring or have a product to build, email me. I read everything.",
} as const;

export const themeStorageKey = 'mikeimi-theme';
