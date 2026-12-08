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
  role: 'Java Full Stack Developer',
  tagline:
    'I build enterprise applications with Java, Spring Boot, React, and AWS, and put generative AI into production.',
  availability: 'Software Engineer I · Deloitte',
  email: 'ashutoshsinghh3@gmail.com',
  phone: '+91 6363404745',
  // Replace yourFormId with the id from https://formspree.io/forms (the part after /f/).
  formspreeFormId: 'yourFormId',
  location: '',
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
    'I am a Java full stack developer at Deloitte. For the past three years I have built enterprise applications with Java, Spring Boot, React, TypeScript, and AWS, from microservices and GraphQL APIs to the screens in front of them.',
    'That work includes serverless architecture, payment integrations, and OAuth 2.0 and JWT security. I also bring generative AI into products, including retrieval assistants built with LangChain, LangGraph, and Amazon Bedrock.',
    'On one platform I re-architected a legacy application onto AWS Lambda and API Gateway, cutting infrastructure cost by about 40 percent.',
  ],
}

export const stats = [
  { value: '3+', label: 'Years at Deloitte' },
  { value: '3', label: 'Platforms shipped' },
  { value: '~40%', label: 'Infra cost reduction' },
  { value: 'Claude', label: 'Certified Developer' },
]

export const skillGroups = [
  {
    title: 'Languages',
    icon: 'code',
    skills: [
      { name: 'Java', icon: 'code' },
      { name: 'JavaScript', icon: 'braces' },
      { name: 'TypeScript', icon: 'file' },
    ],
  },
  {
    title: 'Frontend',
    icon: 'layers',
    skills: [
      { name: 'React', icon: 'atom' },
      { name: 'Redux', icon: 'layers' },
    ],
  },
  {
    title: 'Backend',
    icon: 'server',
    skills: [
      { name: 'Spring Boot', icon: 'server' },
      { name: 'Node.js', icon: 'terminal' },
      { name: 'Express.js', icon: 'server' },
      { name: 'REST APIs', icon: 'share' },
      { name: 'GraphQL', icon: 'hexagon' },
      { name: 'Microservices', icon: 'box' },
    ],
  },
  {
    title: 'Generative AI',
    icon: 'spark',
    skills: [
      { name: 'LLM integration', icon: 'spark' },
      { name: 'RAG', icon: 'layers' },
      { name: 'LangChain', icon: 'share' },
      { name: 'LangGraph', icon: 'workflow' },
      { name: 'Amazon Bedrock', icon: 'cloud' },
    ],
  },
  {
    title: 'AWS',
    icon: 'cloud',
    skills: [
      { name: 'Lambda', icon: 'zap' },
      { name: 'ECS', icon: 'box' },
      { name: 'S3', icon: 'cloud' },
      { name: 'API Gateway', icon: 'share' },
      { name: 'CloudFront', icon: 'globe' },
      { name: 'CloudWatch', icon: 'terminal' },
      { name: 'IAM', icon: 'wrench' },
    ],
  },
  {
    title: 'Data & Security',
    icon: 'database',
    skills: [
      { name: 'DynamoDB', icon: 'database' },
      { name: 'Redis', icon: 'database' },
      { name: 'JWT', icon: 'wrench' },
      { name: 'OAuth 2.0', icon: 'share' },
    ],
  },
  {
    title: 'DevOps',
    icon: 'workflow',
    skills: [
      { name: 'Docker', icon: 'box' },
      { name: 'Jenkins', icon: 'workflow' },
      { name: 'GitHub Actions', icon: 'git' },
      { name: 'CI/CD', icon: 'zap' },
    ],
  },
]

export const projects = [
  {
    title: 'AEM–SFMC Integration',
    mark: 'Ae',
    year: 'Deloitte',
    category: 'AI',
    featured: true,
    description:
      'A serverless connector between Adobe Experience Manager and Salesforce Marketing Cloud. Java and Spring Boot on Lambda move content for email campaigns, with a React UI on S3 and CloudFront, OAuth 2.0, JWT, and Amazon Bedrock for content validation.',
    stack: ['Java', 'Spring Boot', 'React', 'AWS Lambda', 'Bedrock'],
    media: 'bg-gradient-to-br from-[#3a2a62] via-[#16141f] to-[#0c0c10]',
  },
  {
    title: 'Container Management',
    mark: 'Cm',
    year: 'Deloitte',
    category: 'AI',
    featured: true,
    description:
      'Spring Boot APIs and React screens for container selection, bulk pickup, and payments, with JWT and CloudWatch. A RAG assistant on LangChain, LangGraph, and Amazon Bedrock answers user questions from documents.',
    stack: ['Spring Boot', 'React', 'DynamoDB', 'LangChain', 'Bedrock'],
    media: 'bg-gradient-to-br from-[#1d3a5f] via-[#12161c] to-[#0c0c10]',
  },
  {
    title: 'Driver Scheduling',
    mark: 'Dp',
    year: 'Deloitte',
    category: 'Platform',
    featured: false,
    description:
      'A legacy driver planning app rebuilt on Lambda, API Gateway, and DynamoDB, cutting infrastructure cost by about 40 percent. GraphQL APIs and React cover schedules, shifts, vehicles, and site planning, with Redis caching.',
    stack: ['Java', 'Spring Boot', 'GraphQL', 'React', 'Redis'],
    media: 'bg-gradient-to-br from-[#1c3d36] via-[#121816] to-[#0c0c10]',
  },
  {
    title: 'Healthcare Appointments',
    mark: 'Hc',
    year: 'Internship',
    category: 'Platform',
    featured: false,
    description:
      'React and TypeScript pages for hospital services, facilities, and doctor listings, with Spring Boot APIs for appointment booking and confirmation.',
    stack: ['React', 'TypeScript', 'Java', 'Spring Boot'],
    media: 'bg-gradient-to-br from-[#3d2430] via-[#161216] to-[#0c0c10]',
  },
]

export const experience = [
  {
    type: 'Work',
    role: 'Software Engineer I',
    org: 'Deloitte',
    period: 'July 2023 — Present',
    location: '',
    points: [
      'Built a serverless AEM to Salesforce Marketing Cloud connector with Java, Spring Boot, Lambda, and API Gateway, plus a React UI on S3 and CloudFront secured with OAuth 2.0 and JWT.',
      'Added Amazon Bedrock so campaign content can be validated and enriched before it is sent.',
      'Designed Spring Boot APIs and React flows for container selection, bulk pickup, and payment gateway transactions, with JWT and CloudWatch.',
      'Shipped a RAG assistant on that platform using LangChain, LangGraph, and Amazon Bedrock.',
      'Re-architected a legacy driver planning app onto Lambda, API Gateway, and DynamoDB, cutting infrastructure cost by about 40 percent.',
      'Built GraphQL APIs and React screens for schedules, shift allocation, vehicle assignment, and site planning, with Redis caching and JWT.',
    ],
  },
  {
    type: 'Work',
    role: 'Software Engineering Intern',
    org: 'Deloitte',
    period: 'January 2023 — June 2023',
    location: '',
    points: [
      'Built React and TypeScript pages for hospital services, facilities, and doctor listings.',
      'Developed Spring Boot REST APIs for appointment booking and confirmation.',
    ],
  },
  {
    type: 'Education',
    role: 'Master of Computer Applications',
    org: 'NIT Kurukshetra',
    period: '2020 — 2023',
    location: '',
    points: ['Master of Computer Applications at the National Institute of Technology, Kurukshetra.'],
  },
  {
    type: 'Certification',
    role: 'Claude Certified Developer — Professional',
    org: 'Anthropic',
    period: 'November 2026',
    location: '',
    points: ['Professional certification for building with Claude.'],
  },
]

export const socials = [
  { label: 'GitHub', href: 'https://github.com/singhashutosh211', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ashutosh-singh-403146205', icon: 'linkedin' },
  { label: 'Email', href: 'mailto:ashutoshsinghh3@gmail.com', icon: 'mail' },
]
