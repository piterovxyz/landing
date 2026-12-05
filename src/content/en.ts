import { experienceYears, repos } from './facts.ts';
import type { Content } from './types.ts';

const years = `${experienceYears} ${experienceYears === 1 ? 'year' : 'years'}`;

export const en: Content = {
  name: 'Artur Piterov',
  title: 'Backend Developer',
  description: `Backend developer in Yerevan, Armenia, moving to TypeScript and Node.js. ${years} of commercial backend experience: microservices, Kafka, RabbitMQ, gRPC, PostgreSQL, ClickHouse, Redis. Open to remote work and relocation.`,
  location: 'Yerevan, Armenia (UTC+4)',
  downloadPdf: 'Download CV (PDF)',
  generatingPdf: 'Preparing PDF…',
  themeDark: 'Dark theme',
  themeLight: 'Light theme',
  before: 'Before',
  after: 'After',
  headings: {
    about: 'Summary',
    skills: 'Technical skills',
    experience: 'Experience',
    projects: 'Projects',
    education: 'Education',
    languages: 'Languages',
    contact: 'Contact',
  },
  about: `Backend developer with ${years} of commercial experience: microservices, integrations, sync and database performance. Now actively writing TypeScript and Node.js. Open to remote work and relocation.`,
  skills: [
    { label: 'Languages', items: 'TypeScript, Go, SQL' },
    {
      label: 'Node.js & Web',
      items: 'NestJS, Fastify, Hono, Zod, React, Vite, Biome, Vitest, node:test',
    },
    { label: 'Messaging & Streaming', items: 'Kafka, RabbitMQ' },
    { label: 'Databases', items: 'MySQL, PostgreSQL, ClickHouse, Redis' },
    {
      label: 'DevOps & Monitoring',
      items:
        'Docker, Kubernetes, GitLab CI/CD, GitHub Actions, Linux, Git, Prometheus, Grafana, Sentry',
    },
  ],
  jobs: [
    {
      title: 'Backend Developer',
      company: 'Fitmost',
      description: 'Fitness club aggregator',
      url: 'https://fitmost.ru',
      period: 'May 2025 – Present',
      bullets: [
        'Designed and launched 2 Go microservices from scratch: loyalty points for bank customers (Private Banking). Maintain 2 other microservices: the schedule service and YClients sync.',
        'Protected points accrual from duplicates and failures with idempotent processing, a transactional outbox (MySQL → Kafka) and retries with exponential backoff.',
        'Worked in the existing stack, with gRPC between services, RabbitMQ to the monolith and Kafka for event history, on MySQL, ClickHouse, Redis and Docker.',
        'Optimized schedule sync: batch loading instead of N+1 queries, parallel YClients API calls within its rate limits. 180 s → 3 s (60x), 4 GB → 10 MB RAM (400x).',
        'Wrote table-driven unit tests with mocks; set up GitLab CI/CD with linting, tests and production deploys.',
        'Set up monitoring with Prometheus metrics, Grafana dashboards and Sentry error alerts.',
        'Built a component that assigns the nearest metro stations to each studio by coordinates, saving the product team ~10 hours of manual work per month.',
      ],
    },
    {
      title: 'Backend Developer',
      company: 'Roistat',
      description: 'End-to-end marketing analytics platform',
      url: 'https://roistat.com',
      period: 'January 2024 – April 2025',
      bullets: [
        'Maintained a service for analytics and client event tracking: optimized ClickHouse queries, added several API endpoints.',
        'Refactored legacy modules and removed bottlenecks: average analytics sync 4 → 1.5 min (~2.7x).',
        'Maintained and developed two-way integrations with ~50 analytics, ad and CRM platforms (TypeScript, REST APIs, webhooks).',
      ],
    },
    {
      title: 'Backend Developer',
      company: 'Oxem Studio',
      description: 'Web development studio',
      url: 'https://oxem.dev',
      period: 'December 2022 – December 2023',
      bullets: [
        'Designed database schemas (MySQL, PostgreSQL) and built APIs for the frontend.',
        'Built simple React frontends and made changes to existing ones.',
      ],
    },
  ],
  repoLabel: 'Repository:',
  projects: [
    {
      name: 'swdn',
      status: 'In progress',
      text: 'Linux server monitoring in TypeScript on Node.js. It reads CPU and memory from /proc and streams them over SSE. Tests run on node:test, and GitHub Actions publishes Docker images to GHCR. The web UI is built with React.',
      repo: repos.swdn,
    },
    {
      name: 'piterov.xyz',
      status: 'Live',
      text: 'Resume site built with React 19 and strict TypeScript. The build prerenders a page for each language and generates meta tags, JSON-LD and the sitemap from the content. The browser builds the PDF CV with jsPDF. GitHub Actions deploys the site to a server behind Caddy.',
      repo: repos.landing,
    },
  ],
  education: [
    {
      degree: 'Vocational Diploma in Information Systems and Programming',
      institution: 'RTU MIREA (Russian Technological University)',
      period: '2021 – 2023',
    },
  ],
  spokenLanguages: [
    { label: 'English', level: 'B2 (Upper-Intermediate)' },
    { label: 'Russian', level: 'Native' },
  ],
  ui: {
    contactCta: 'Message on Telegram',
    contactIntro: 'The fastest way to reach me is Telegram. Press Enter.',
    perf: { title: 'Measured live in your browser', load: 'load', fps: 'fps' },
    telemetry: {
      title: 'swdn telemetry',
      offline: 'offline',
      notConnected: 'Stream not connected yet. swdn will report this server here.',
      cpu: 'CPU',
      memory: 'Memory',
    },
    terminal: {
      label: 'Terminal command',
      hint: 'Enter runs telegram. Type help for more.',
      notFound: 'command not found: {cmd}. Try help.',
      noSection: 'no such section: {arg}. Try: {list}',
      opening: 'opening {target}',
      buildingPdf: 'building the PDF',
      commands: {
        help: 'list commands',
        whoami: 'who am I',
        telegram: 'message me on Telegram',
        email: 'write an email',
        github: 'open my GitHub',
        pdf: 'download the CV as PDF',
        cd: 'jump to a section',
        lang: 'switch language: en, ru',
        theme: 'toggle dark and light',
        clear: 'clear the screen',
      },
    },
  },
};
