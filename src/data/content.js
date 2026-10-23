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
  role: 'Full Stack AI Engineer',
  tagline:
    'I build full stack systems with Node.js, TypeScript, React, and AWS, and put generative AI into production.',
  availability: 'Deloitte Digital · Bengaluru',
  email: 'ashutosh.382281@gmail.com',
  phone: '+91 63634 04745',
  location: 'Bengaluru, India',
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
    'I am a full stack engineer at Deloitte Digital in Bengaluru. For the past three years I have built production systems for enterprise clients, from GraphQL and serverless APIs to the React applications in front of them.',
    'Most of that work runs on AWS: Lambda, ECS, DynamoDB, API Gateway, and the rest of the path a request takes. I also bring large language models into products, including retrieval over private documents and agents that can use tools.',
    'I like owning a feature the whole way through: the business rules, the API, the data, and code that is ready to run in production.',
  ],
}

export const stats = [
  { value: '3+', label: 'Years at Deloitte' },
  { value: '3', label: 'Client platforms' },
  { value: '2', label: 'AI products' },
  { value: 'AWS', label: 'Cloud and GenAI' },
]

export const skillGroups = [
  {
    title: 'Languages',
    icon: 'code',
    skills: [
      { name: 'JavaScript', icon: 'braces' },
      { name: 'TypeScript', icon: 'file' },
      { name: 'Python', icon: 'terminal' },
      { name: 'SQL', icon: 'database' },
    ],
  },
  {
    title: 'Frontend',
    icon: 'layers',
    skills: [
      { name: 'React', icon: 'atom' },
      { name: 'Next.js', icon: 'layers' },
      { name: 'Tailwind CSS', icon: 'wind' },
    ],
  },
  {
    title: 'Backend',
    icon: 'server',
    skills: [
      { name: 'Node.js', icon: 'server' },
      { name: 'Express.js', icon: 'server' },
      { name: 'GraphQL', icon: 'hexagon' },
      { name: 'REST APIs', icon: 'share' },
      { name: 'Microservices', icon: 'box' },
    ],
  },
  {
    title: 'AI / GenAI',
    icon: 'spark',
    skills: [
      { name: 'OpenAI & Claude', icon: 'spark' },
      { name: 'AWS Bedrock', icon: 'cloud' },
      { name: 'RAG', icon: 'layers' },
      { name: 'LangChain', icon: 'share' },
      { name: 'Vector databases', icon: 'database' },
      { name: 'Prompt engineering', icon: 'pen' },
      { name: 'AI agents', icon: 'zap' },
    ],
  },
  {
    title: 'AWS',
    icon: 'cloud',
    skills: [
      { name: 'Lambda', icon: 'zap' },
      { name: 'ECS', icon: 'box' },
      { name: 'EC2', icon: 'server' },
      { name: 'S3', icon: 'cloud' },
      { name: 'DynamoDB', icon: 'database' },
      { name: 'API Gateway', icon: 'share' },
      { name: 'SQS', icon: 'workflow' },
      { name: 'CloudFront', icon: 'globe' },
      { name: 'CloudWatch', icon: 'terminal' },
      { name: 'IAM', icon: 'wrench' },
    ],
  },
  {
    title: 'Data & DevOps',
    icon: 'wrench',
    skills: [
      { name: 'PostgreSQL', icon: 'database' },
      { name: 'Redis', icon: 'database' },
      { name: 'MongoDB', icon: 'database' },
      { name: 'Docker', icon: 'box' },
      { name: 'CI/CD', icon: 'workflow' },
      { name: 'Terraform', icon: 'wrench' },
    ],
  },
]

export const projects = [
  {
    title: 'Document Q&A Assistant',
    mark: 'Qa',
    year: 'Personal',
    category: 'AI',
    featured: true,
    description:
      'A React and Node.js app that answers questions over uploaded documents. Chunks are embedded in pgvector or OpenSearch, and Claude on AWS Bedrock answers with the retrieved context and citations. The API runs on Lambda and API Gateway, with documents stored in S3.',
    stack: ['React', 'Node.js', 'AWS Bedrock', 'pgvector', 'Lambda'],
    media: 'bg-gradient-to-br from-[#3a2a62] via-[#16141f] to-[#0c0c10]',
  },
  {
    title: 'Expense Insights Agent',
    mark: 'Ex',
    year: 'Personal',
    category: 'AI',
    featured: true,
    description:
      'An LLM agent that categorizes expenses, queries transactions in DynamoDB, and answers spending questions. Tool calling, structured outputs, and event-driven processing with SQS and Lambda.',
    stack: ['Next.js', 'Node.js', 'Claude', 'DynamoDB', 'SQS'],
    media: 'bg-gradient-to-br from-[#1d3a5f] via-[#12161c] to-[#0c0c10]',
  },
  {
    title: 'Driver Planner',
    mark: 'Dp',
    year: 'Deloitte',
    category: 'Platform',
    featured: false,
    description:
      'Serverless APIs for driver scheduling and workforce planning. Shift allocation, availability, vehicle selection, multi-site assignments, DynamoDB, and Redis.',
    stack: ['Node.js', 'TypeScript', 'GraphQL', 'AWS Lambda'],
    media: 'bg-gradient-to-br from-[#1c3d36] via-[#121816] to-[#0c0c10]',
  },
  {
    title: 'Container Management',
    mark: 'Cm',
    year: 'Deloitte',
    category: 'Platform',
    featured: false,
    description:
      'Backend for a hosted application that handles container management and bulk pickup, including customer-owned and farm-related container services.',
    stack: ['Node.js', 'Express.js', 'PostgreSQL', 'DynamoDB'],
    media: 'bg-gradient-to-br from-[#4a3420] via-[#181410] to-[#0c0c10]',
  },
  {
    title: 'AEM–SFMC Connector',
    mark: 'Ae',
    year: 'Deloitte',
    category: 'Platform',
    featured: false,
    description:
      'A serverless connector that moves digital assets and reusable content blocks from Adobe Experience Manager into Salesforce Marketing Cloud for email campaigns.',
    stack: ['Node.js', 'Express.js', 'AWS Lambda'],
    media: 'bg-gradient-to-br from-[#3d2430] via-[#161216] to-[#0c0c10]',
  },
]

export const experience = [
  {
    type: 'Work',
    role: 'Software Engineer',
    org: 'Deloitte Digital',
    period: 'July 2023 — Present',
    location: 'Bengaluru',
    points: [
      'Built serverless APIs with Node.js, AWS Lambda, and GraphQL for a driver scheduling and workforce planning application.',
      'Implemented shift allocation, driver availability, vehicle selection, multi-site assignments, and cloning of driver records, with DynamoDB and Redis.',
      'Developed Express APIs for a container management and bulk pickup platform, using PostgreSQL, DynamoDB, CloudFront, and CloudWatch.',
      'Built a serverless connector that transfers digital assets and content blocks from Adobe Experience Manager to Salesforce Marketing Cloud.',
    ],
  },
  {
    type: 'Work',
    role: 'Backend Development Intern',
    org: 'Deloitte',
    period: 'January 2023 — June 2023',
    location: '',
    points: [
      'Worked on a production backend, learning the architecture and its functional and technical workflows.',
      'Studied business requirements, API interactions, and how the backend connects to databases and other application components.',
    ],
  },
  {
    type: 'Education',
    role: 'Master of Computer Applications',
    org: 'NIT Kurukshetra',
    period: 'Dec 2020 — Jun 2023',
    location: 'Haryana',
    points: ['Master of Computer Applications at the National Institute of Technology, Kurukshetra.'],
  },
  {
    type: 'Education',
    role: 'B.Sc. Computer Science (Hons)',
    org: 'Banaras Hindu University',
    period: '2020',
    location: '',
    points: ['Honours degree in computer science.'],
  },
]

export const socials = [
  { label: 'GitHub', href: 'https://github.com/singhashutosh211', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ashutosh-singh-403146205', icon: 'linkedin' },
  { label: 'Email', href: 'mailto:ashutosh.382281@gmail.com', icon: 'mail' },
]
