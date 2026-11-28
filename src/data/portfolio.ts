export type ProjectCategory = 'fullstack' | 'frontend' | 'cli';

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  description: string;
  tags: string[];
  codeUrl: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  period: string;
  company: string;
  role: string;
  summary: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export const PROFILE = {
  brand: 'kumar.dev',
  name: 'Kumar',
  role: 'Full-Stack Engineer',
  availability: 'Available for new opportunities',
  headline: 'Building fast, reliable software for the web & cloud.',
  subtitle:
    "Hi, I'm Kumar — a full-stack software engineer focused on clean architecture, responsive interfaces, and resilient backend systems.",
  email: 'hello@example.com',
  github: 'https://github.com/',
  linkedin: 'https://linkedin.com/',
  focus: ['TypeScript & React', 'Bun, Node.js & Go', 'Cloud Infrastructure'],
  currently: 'Shipping clean products',
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Languages',
    items: ['TypeScript', 'JavaScript', 'Python', 'Go', 'SQL'],
  },
  {
    label: 'Frontend',
    items: ['React', 'Next.js', 'HTML / CSS', 'Tailwind CSS'],
  },
  {
    label: 'Backend & Data',
    items: ['Bun', 'Node.js', 'PostgreSQL', 'Redis', 'REST & GraphQL'],
  },
  {
    label: 'DevOps & Tools',
    items: ['Docker', 'Linux', 'GitHub Actions', 'AWS'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: '2024 — Present',
    company: 'Acme Cloud Systems',
    role: 'Senior Software Engineer',
    summary:
      'Architected real-time observability dashboards in React and TypeScript, reducing query latency by 42% and mentoring a team of four engineers on API design and testing.',
  },
  {
    period: '2022 — 2024',
    company: 'Northstar Labs',
    role: 'Full-Stack Developer',
    summary:
      'Built customer-facing web applications and Node.js/Bun microservices backed by PostgreSQL, automating CI/CD pipelines and improving deployment reliability.',
  },
  {
    period: '2020 — 2022',
    company: 'Pixel & Logic Studio',
    role: 'Frontend Engineer',
    summary:
      'Delivered accessible, responsive marketing sites and design-system components with a strong focus on Core Web Vitals and cross-browser consistency.',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'pulseboard',
    title: 'PulseBoard',
    category: 'fullstack',
    categoryLabel: 'Full-Stack',
    description:
      'Real-time service health & incident status platform with WebSocket updates, webhook alerts, and role-based access control.',
    tags: ['TypeScript', 'React', 'PostgreSQL'],
    codeUrl: 'https://github.com/',
    liveUrl: '#',
  },
  {
    id: 'envguard',
    title: 'envguard',
    category: 'cli',
    categoryLabel: 'Systems / CLI',
    description:
      'Fast CLI tool written in Go that validates .env schemas against project templates in CI pipelines before deployment.',
    tags: ['Go', 'CLI', 'GitHub Actions'],
    codeUrl: 'https://github.com/',
  },
  {
    id: 'typescale-studio',
    title: 'TypeScale Studio',
    category: 'frontend',
    categoryLabel: 'Frontend',
    description:
      'Interactive fluid typography and CSS clamp() generator with live responsive previews and one-click token export.',
    tags: ['React', 'CSS', 'Design Tokens'],
    codeUrl: 'https://github.com/',
    liveUrl: '#',
  },
  {
    id: 'snapmock-api',
    title: 'SnapMock API',
    category: 'fullstack',
    categoryLabel: 'Full-Stack',
    description:
      'Instant REST & GraphQL mock server generator from OpenAPI specs with latency simulation and request logs.',
    tags: ['Bun', 'Redis', 'Docker'],
    codeUrl: 'https://github.com/',
    liveUrl: '#',
  },
];
