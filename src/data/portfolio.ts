export type ProjectCategory = 'kde' | 'web' | 'systems';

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

export interface SkillGroup {
  label: string;
  items: string[];
}

export const PROFILE = {
  brand: 'kumar.dev',
  name: 'Kumar',
  role: 'Full-Stack & Linux Desktop Developer',
  availability: 'Building for Web & Linux Desktop',
  headline: 'Crafting native KDE Kirigami apps and modern web software.',
  subtitle:
    "Hi, I'm Kumar — a developer building lightweight Linux desktop applications with KDE Kirigami & Qt, alongside full-stack web apps with React and Node.js.",
  github: 'https://github.com/kumararajakt',
  focus: ['KDE Kirigami & Qt / QML', 'React & TypeScript', 'Node.js & Rust'],
  currently: 'Building desktop & web tools',
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Desktop & KDE',
    items: ['KDE Kirigami', 'Qt / QML', 'C++', 'Rust'],
  },
  {
    label: 'Frontend',
    items: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS'],
  },
  {
    label: 'Backend & Runtime',
    items: ['Node.js', 'Bun', 'REST APIs', 'SQL'],
  },
  {
    label: 'Platforms & Tools',
    items: ['Linux', 'KDE Plasma', 'Git', 'Vite'],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'checkd',
    title: 'CheckD',
    category: 'kde',
    categoryLabel: 'KDE / Kirigami',
    description:
      'A fast, lightweight desktop task and todo manager built with KDE Kirigami, Qt, and C++.',
    tags: ['KDE Kirigami', 'Qt', 'C++'],
    codeUrl: 'https://github.com/kumararajakt/checkd',
  },
  {
    id: 'finly',
    title: 'Finly',
    category: 'web',
    categoryLabel: 'React & Node.js',
    description:
      'Personal finance manager web application built with React, TypeScript, and a Node.js backend.',
    tags: ['React', 'TypeScript', 'Node.js'],
    codeUrl: 'https://github.com/kumararajakt/Finly',
    liveUrl: 'https://finly-client.vercel.app',
  },
  {
    id: 'finly-desktop',
    title: 'Finly Desktop',
    category: 'kde',
    categoryLabel: 'KDE / Kirigami',
    description:
      'Native Linux desktop client for Finly built with QML and KDE Kirigami.',
    tags: ['QML', 'KDE Kirigami', 'Qt'],
    codeUrl: 'https://github.com/kumararajakt/finly-desktop',
  },
  {
    id: 'pelliper',
    title: 'Pelliper',
    category: 'kde',
    categoryLabel: 'KDE / Kirigami',
    description:
      'Native C++ desktop application paired with a Rust background daemon (pelliper-daemon).',
    tags: ['C++', 'Rust', 'Linux'],
    codeUrl: 'https://github.com/kumararajakt/Pelliper',
  },
  {
    id: 'wpr',
    title: 'wpr',
    category: 'web',
    categoryLabel: 'React & Web',
    description:
      'Interactive browser-based wallpaper generator built with TypeScript.',
    tags: ['TypeScript', 'React', 'Canvas'],
    codeUrl: 'https://github.com/kumararajakt/wpr',
    liveUrl: 'https://kumararajakt.github.io/wpr/',
  },
  {
    id: 'quicksettings',
    title: 'QuickSettings',
    category: 'systems',
    categoryLabel: 'Systems / Rust',
    description:
      'Quick settings panel built in Rust for the COSMIC desktop environment.',
    tags: ['Rust', 'COSMIC', 'Linux'],
    codeUrl: 'https://github.com/kumararajakt/QuickSettings',
  },
];
