export type Lang = 'en' | 'ru';

export const phone = '+37455084463';
export const email = 'work@piterov.xyz';
export const github = 'https://github.com/piterovxyz';
export const repo = 'github.com/piterovxyz/swarden';

export const en = {
  name: 'Artur Piterov',
  title: 'Backend Developer (Go)',
  location: 'Yerevan, Armenia',
  website: 'Website',
  downloadPdf: 'Download PDF',
  generatingPdf: 'Generating...',
  headings: {
    about: 'ABOUT ME',
    skills: 'TECHNICAL SKILLS',
    experience: 'WORK EXPERIENCE',
    projects: 'PROJECTS',
    languages: 'LANGUAGES',
  },
  about:
    'Backend Developer with 4 years of commercial experience designing, developing, and maintaining web applications, microservices, and complex integrations in Go and PHP. Built and launched Go microservices to production from scratch, performed large-scale legacy refactoring, and set up metrics and logging using Grafana and Sentry.',
  skills: [
    { label: 'Languages', items: 'Go, PHP, JavaScript, TypeScript' },
    { label: 'Message Brokers & Streaming', items: 'Kafka, RabbitMQ, Redis' },
    { label: 'Databases', items: 'PostgreSQL, MySQL, Redis, ClickHouse' },
    { label: 'DevOps & Monitoring', items: 'Docker, Grafana, Sentry, GitLab CI/CD, Linux, Git' },
    {
      label: 'Architecture & Integrations',
      items: 'Microservices, REST API, Webhooks, SSE, gRPC',
    },
  ],
  jobs: [
    {
      name: 'Fitmost - Fitness Club Aggregator',
      url: 'https://fitmost.ru',
      period: 'May 2025 – Present',
      bullets: [
        'Developed and launched 3 Go microservices to production with a peak load of ~1000 RPS (Private Banking integrations). The services also utilized RabbitMQ (for communication with the monolith), Kafka (for event streaming and history), ClickHouse (for analytics), Redis (for caching), and Docker.',
        'Migrated heavy operations from a Laravel monolith to Go microservices. Result: the schedule synchronization command became 60x faster (180s -> 3s) and used 400x less RAM (4GB -> 10MB).',
        'Used pprof for profiling, performed leak analysis, and optimized goroutines and channel data transfer (for example, implemented a Broadcast pattern in one of the services to deliver data to multiple subscriber goroutines).',
        'Implemented inter-service communication via gRPC.',
        'Wrote table-driven tests for the services.',
        'Created GitLab CI/CD (.gitlab-ci.yml) pipelines for automated testing and deployment of new service versions to production.',
        'Built a complex service to calculate and assign the nearest metro stations to a studio based on its map coordinates.',
        'Configured monitoring: created detailed metrics in Grafana and set up alerts in Sentry.',
      ],
    },
    {
      name: 'Roistat - End-to-End Analytics System',
      url: 'https://roistat.com',
      period: 'January 2024 – March 2025',
      bullets: [
        'Refactored legacy modules from PHP 5 to PHP 8, eliminating performance bottlenecks: analytics synchronization became 2.5x faster (on average, analytics synchronization took 1.5 minutes instead of 4).',
        'Developed and maintained bidirectional integrations with analytics, advertising, and CRM systems via REST and webhooks.',
        'Wrote custom TypeScript modules for end-to-end analytics and client event tracking.',
      ],
    },
    {
      name: 'Oxem Studio - Web Studio',
      url: 'https://oxem.dev',
      period: 'December 2022 – December 2023',
      bullets: [
        'Designed databases (MySQL, PostgreSQL) and developed APIs for the frontend.',
        'Developed backend in PHP.',
        'Maintained production servers.',
      ],
    },
  ],
  project: {
    name: 'Swarden',
    status: 'In Progress',
    text: 'Lightweight Linux server monitoring daemon written in pure Go, working directly with /proc and consuming minimal RAM and CPU. Detailed metrics and Isolation Forest to calculate the overall Viability percentage (server health) are currently in development. Also planning to add Telegram and email alerts, as well as a web interface.',
    repoLabel: 'Repository:',
  },
  spokenLanguages: [
    { label: 'English', level: 'Intermediate' },
    { label: 'Russian', level: 'Native' },
  ],
};

export type Content = typeof en;

export const ru: Content = {
  name: 'Артур Питеров',
  title: 'Backend Developer (Go)',
  location: 'Ереван, Армения',
  website: 'Сайт',
  downloadPdf: 'Скачать PDF',
  generatingPdf: 'Генерация...',
  headings: {
    about: 'О СЕБЕ',
    skills: 'ТЕХНИЧЕСКИЕ НАВЫКИ',
    experience: 'ОПЫТ РАБОТЫ',
    projects: 'ПРОЕКТЫ',
    languages: 'ЯЗЫКИ',
  },
  about:
    'Backend разработчик с 4 годами коммерческого опыта проектирования, разработки и поддержки веб приложений, микросервисов и сложных интеграций на Go и PHP. С нуля выводил в прод микросервисы на Go, проводил масштабный рефакторинг легаси, выстраивал метрики и логирование с помощью Grafana и Sentry.',
  skills: [
    { label: 'Языки', items: 'Go, PHP, JavaScript, TypeScript' },
    { label: 'Брокеры сообщений и стриминг', items: 'Kafka, RabbitMQ, Redis' },
    { label: 'Базы данных', items: 'PostgreSQL, MySQL, Redis, ClickHouse' },
    { label: 'DevOps и мониторинг', items: 'Docker, Grafana, Sentry, GitLab CI/CD, Linux, Git' },
    { label: 'Архитектура и интеграции', items: 'Микросервисы, REST API, Webhooks, SSE, gRPC' },
  ],
  jobs: [
    {
      name: 'Fitmost - Агрегатор фитнес клубов',
      url: 'https://fitmost.ru',
      period: 'Май 2025 – Настоящее время',
      bullets: [
        'Разработал и вывел в прод 3 микросервиса на Go с пиковой нагрузкой в ~1000 RPS (Интеграции с Private Banking). В разработке сервисов также использовались RabbitMQ (для общения с монолитом), Kafka (для стриминга событий и истории), ClickHouse (для аналитики), Redis (для кэширования), Docker.',
        'Перенес тяжелые операции из монолита на Laravel в Go микросервисы. Результат: команда синхронизации расписания стала выполняться в 60 раз быстрее (180c -> 3c) и использовать в 400 раз меньше ОЗУ (4GB -> 10MB).',
        'Для профилирования использовал pprof, проводил анализ утечек, оптимизировал работу горутин и передачу данных между каналами (например, в одном из сервисов реализовал Broadcast для передачи данных нескольким горутинам как подписчикам).',
        'Реализовывал взаимодействие между сервисами через gRPC.',
        'Писал табличные тесты для сервисов.',
        'Создавал GitLab CI/CD (.gitlab-ci.yml) для автоматического тестирования и деплоя новой версии сервисов на прод.',
        'Написал сложный сервис по высчитыванию и проставлению ближайших станций метро к студии в зависимости от позиции на карте.',
        'Настроил мониторинг: создал подробные метрики в Grafana и настроил алерты в Sentry.',
      ],
    },
    {
      name: 'Roistat - Система сквозной аналитики',
      url: 'https://roistat.com',
      period: 'Январь 2024 – Март 2025',
      bullets: [
        'Отрефакторил старые модули с PHP 5 на PHP 8, устранив узкие места по производительности: синхронизация аналитики стала работать в 2,5 раза быстрее (в среднем синхронизация аналитики стала выполняться за 1,5 минуты вместо 4).',
        'Разрабатывал и поддерживал двусторонние интеграции с аналитическими, рекламными и CRM-системами через REST и вебхуки.',
        'Писал кастомные TypeScript модули для сквозной аналитики и трекинга клиентских событий.',
      ],
    },
    {
      name: 'Oxem Studio - Веб студия',
      url: 'https://oxem.dev',
      period: 'Декабрь 2022 – Декабрь 2023',
      bullets: [
        'Проектировал БД (MySQL, PostgreSQL) и разрабатывал API для фронтенда.',
        'Разрабатывал бэкенд на PHP.',
        'Поддерживал сервера на проде.',
      ],
    },
  ],
  project: {
    name: 'Swarden',
    status: 'В разработке',
    text: 'Легковесный демон мониторинга Linux серверов написанный на чистом Go, работающий напрямую с /proc, потребляющий минимальное количество ОЗУ и CPU. В разработке подробные метрики, Isolation Forest для получения общего процента Viability - здоровья сервера. Также планирую добавить алерты в Telegram, email, и веб интерфейс.',
    repoLabel: 'Репозиторий:',
  },
  spokenLanguages: [
    { label: 'Английский', level: 'Intermediate' },
    { label: 'Русский', level: 'Родной' },
  ],
};

export const content: Record<Lang, Content> = { en, ru };

export const languages: Lang[] = ['en', 'ru'];
