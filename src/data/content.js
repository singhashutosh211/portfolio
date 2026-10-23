/**
 * Site content
 *
 * Personalize the portfolio here. Drop a resume at public/resume.pdf
 * and, if you want a portrait, add it under public/ and set profile.photo
 * to the filename (for example "portrait.jpg").
 */

export const profile = {
  name: 'Ashutosh Singh',
  firstName: 'Ashutosh',
  lastName: 'Singh',
  initials: 'AS',
  role: 'Software Engineer',
  tagline:
    'I design and build fast, considered products — from the interface to the systems underneath.',
  availability: 'Available for new opportunities',
  email: 'ashutosh@example.com',
  location: 'Open to remote',
  resume: 'resume.pdf',
  photo: null,
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export const sectionIds = navLinks.map((link) => link.id)

export const about = {
  paragraphs: [
    'I build software that feels quiet and precise. Most of my work sits where interface and backend meet — the place a product either feels inevitable, or starts to fall apart.',
    'Over the past few years I have shipped dashboards, internal tools, and customer-facing web apps with small teams. I care about the details that compound: loading states, type, sensible data models, and code the next person can change without fear.',
    'When I am not writing code I am usually refining a flow, reading about systems, or taking a product apart to see why it feels good to use.',
  ],
}

export const stats = [
  { value: '4+', label: 'Years building software' },
  { value: '20+', label: 'Projects shipped' },
  { value: '6', label: 'Products launched' },
  { value: '3', label: 'Teams partnered with' },
]

export const skillGroups = [
  {
    title: 'Frontend',
    icon: 'code',
    skills: [
      { name: 'React', icon: 'atom' },
      { name: 'TypeScript', icon: 'file' },
      { name: 'JavaScript', icon: 'braces' },
      { name: 'Next.js', icon: 'layers' },
      { name: 'Tailwind CSS', icon: 'wind' },
      { name: 'HTML & CSS', icon: 'code' },
    ],
  },
  {
    title: 'Backend',
    icon: 'server',
    skills: [
      { name: 'Node.js', icon: 'server' },
      { name: 'Python', icon: 'terminal' },
      { name: 'PostgreSQL', icon: 'database' },
      { name: 'REST APIs', icon: 'share' },
      { name: 'GraphQL', icon: 'hexagon' },
      { name: 'Prisma', icon: 'database' },
    ],
  },
  {
    title: 'Tools',
    icon: 'wrench',
    skills: [
      { name: 'Git', icon: 'git' },
      { name: 'Docker', icon: 'box' },
      { name: 'AWS', icon: 'cloud' },
      { name: 'Vite', icon: 'zap' },
      { name: 'Linux', icon: 'terminal' },
      { name: 'GitHub Actions', icon: 'workflow' },
    ],
  },
  {
    title: 'Design',
    icon: 'pen',
    skills: [
      { name: 'Figma', icon: 'pen' },
      { name: 'Design systems', icon: 'layers' },
      { name: 'Prototyping', icon: 'spark' },
      { name: 'Accessibility', icon: 'globe' },
    ],
  },
]

export const projects = [
  {
    title: 'Northstar',
    mark: 'Ns',
    year: '2025',
    category: 'Product',
    featured: true,
    description:
      'An analytics workspace for product teams. Clear charts, fast filters, and a data model that stays understandable as the company grows.',
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    live: 'https://example.com',
    source: 'https://github.com/ashutoshsingh/northstar',
    media: 'bg-gradient-to-br from-[#3a2a62] via-[#16141f] to-[#0c0c10]',
  },
  {
    title: 'Harbor',
    mark: 'Hb',
    year: '2025',
    category: 'Product',
    featured: true,
    description:
      'A calm deployment dashboard. See what shipped, what failed, and who to ask — without digging through five different tools.',
    stack: ['React', 'TypeScript', 'Node.js', 'Docker'],
    live: 'https://example.com',
    source: 'https://github.com/ashutoshsingh/harbor',
    media: 'bg-gradient-to-br from-[#1d3a5f] via-[#12161c] to-[#0c0c10]',
  },
  {
    title: 'Ledger',
    mark: 'Lg',
    year: '2024',
    category: 'Product',
    featured: false,
    description:
      'Personal finance that stays on your machine. Accounts, categories, and a monthly view that is honest about where the money went.',
    stack: ['React', 'TypeScript', 'SQLite'],
    live: 'https://example.com',
    source: 'https://github.com/ashutoshsingh/ledger',
    media: 'bg-gradient-to-br from-[#1c3d36] via-[#121816] to-[#0c0c10]',
  },
  {
    title: 'Atlas',
    mark: 'At',
    year: '2024',
    category: 'Open Source',
    featured: false,
    description:
      'A small design system: tokens, components, and the rules for when to break them. Built so a team can ship UI that still looks related.',
    stack: ['React', 'Tailwind CSS', 'TypeScript'],
    live: 'https://example.com',
    source: 'https://github.com/ashutoshsingh/atlas',
    media: 'bg-gradient-to-br from-[#4a3420] via-[#181410] to-[#0c0c10]',
  },
  {
    title: 'Pulse',
    mark: 'Pl',
    year: '2024',
    category: 'Tool',
    featured: false,
    description:
      'Uptime checks with an incident timeline a human can read. Alerts go out when something is actually wrong, not on every blip.',
    stack: ['Node.js', 'React', 'PostgreSQL'],
    live: 'https://example.com',
    source: 'https://github.com/ashutoshsingh/pulse',
    media: 'bg-gradient-to-br from-[#3d2430] via-[#161216] to-[#0c0c10]',
  },
  {
    title: 'Fieldnote',
    mark: 'Fn',
    year: '2023',
    category: 'Open Source',
    featured: false,
    description:
      'A local-first notes app for markdown. Fast search, plain files, and no account required to start writing.',
    stack: ['React', 'TypeScript', 'Vite'],
    live: 'https://example.com',
    source: 'https://github.com/ashutoshsingh/fieldnote',
    media: 'bg-gradient-to-br from-[#1e3a42] via-[#121618] to-[#0c0c10]',
  },
]

export const experience = [
  {
    type: 'Work',
    role: 'Software Engineer',
    org: 'Lumen Labs',
    period: '2024 — Present',
    location: 'Remote',
    points: [
      'Lead features across a React and Node product used daily by operations teams.',
      'Tightened data fetching and rendering so the core workflows feel immediate.',
      'Partner with design on a component system that keeps new interface work consistent.',
    ],
  },
  {
    type: 'Work',
    role: 'Software Engineer',
    org: 'Northwind',
    period: '2022 — 2024',
    location: 'Hybrid',
    points: [
      'Shipped customer-facing dashboards and the APIs behind them.',
      'Introduced typed API contracts that cut down integration bugs between teams.',
      'Mentored two engineers through their first production releases.',
    ],
  },
  {
    type: 'Education',
    role: 'B.Tech, Computer Science',
    org: 'Institute of Technology',
    period: '2018 — 2022',
    location: '',
    points: [
      'Studied software engineering, databases, and human-computer interaction.',
      'Built side projects that turned into the way I still like to work: small slices, shipped often.',
    ],
  },
]

export const socials = [
  { label: 'GitHub', href: 'https://github.com/ashutoshsingh', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ashutoshsingh', icon: 'linkedin' },
  { label: 'X', href: 'https://x.com/ashutoshsingh', icon: 'x' },
  { label: 'Email', href: 'mailto:ashutosh@example.com', icon: 'mail' },
]
