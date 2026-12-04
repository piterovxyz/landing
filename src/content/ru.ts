import { experienceYears, repos } from './facts.ts';
import type { Content } from './types.ts';

const yearWord = { one: 'год', few: 'года', many: 'лет', other: 'года' } as const;
const years = `${experienceYears} ${yearWord[new Intl.PluralRules('ru').select(experienceYears) as keyof typeof yearWord]}`;

export const ru: Content = {
  name: 'Артур Питеров',
  title: 'Backend Developer',
  description: `Backend-разработчик в Ереване, перехожу на TypeScript и Node.js. ${years} коммерческого опыта на Go и PHP: микросервисы, Kafka, RabbitMQ, gRPC, PostgreSQL, ClickHouse, Redis. Рассматриваю удалённую работу и релокацию.`,
  location: 'Ереван, Армения (UTC+4)',
  downloadPdf: 'Скачать резюме (PDF)',
  generatingPdf: 'Готовлю PDF…',
  themeDark: 'Тёмная тема',
  themeLight: 'Светлая тема',
  before: 'До',
  after: 'После',
  headings: {
    about: 'О себе',
    skills: 'Технические навыки',
    experience: 'Опыт работы',
    projects: 'Проекты',
    education: 'Образование',
    languages: 'Языки',
    contact: 'Контакты',
  },
  about: `Backend-разработчик, ${years} коммерческого опыта на Go и PHP: микросервисы, интеграции, производительность синхронизаций и БД. Сейчас перехожу на TypeScript и Node.js. Рассматриваю удалённую работу и релокацию.`,
  skills: [
    { label: 'Языки', items: 'TypeScript, Go, PHP, SQL, Rust' },
    { label: 'Node.js и веб', items: 'Node.js (HTTP, SSE, node:test), React, Vite, Biome' },
    { label: 'Брокеры сообщений и стриминг', items: 'Kafka, RabbitMQ' },
    { label: 'Базы данных', items: 'MySQL, PostgreSQL, ClickHouse, Redis' },
    {
      label: 'API и архитектура',
      items:
        'Микросервисы, REST API, gRPC, вебхуки, идемпотентность, transactional outbox, ретраи с backoff, перенос монолита в микросервисы',
    },
    {
      label: 'DevOps и мониторинг',
      items:
        'Docker, Kubernetes, GitLab CI/CD, GitHub Actions, Linux, Git, Prometheus, Grafana, Sentry',
    },
  ],
  jobs: [
    {
      title: 'Backend Developer',
      company: 'Fitmost',
      description: 'Агрегатор фитнес-клубов',
      url: 'https://fitmost.ru',
      period: 'Май 2025 – Настоящее время',
      bullets: [
        'Спроектировал и запустил с нуля 2 микросервиса на Go: начисление баллов клиентам банков (Private Banking). Поддерживаю 2 других микросервиса: сервис расписания и синхронизация с YClients.',
        'Защитил начисление баллов от дублей и сбоев с помощью идемпотентной обработки, transactional outbox (MySQL → Kafka) и ретраев с экспоненциальным backoff.',
        'Работал в существующем стеке с gRPC между сервисами, RabbitMQ для связи с монолитом на Laravel и Kafka для истории событий, на MySQL, ClickHouse, Redis и Docker.',
        'Оптимизировал синхронизацию расписания: batch-загрузка вместо N+1-запросов, параллельные вызовы YClients API в пределах их rate limit. 180 с → 3 с (в 60 раз), 4 ГБ → 10 МБ памяти (в 400 раз).',
        'Писал табличные юнит-тесты с моками; настроил GitLab CI/CD с линтерами, тестами и деплоем в прод.',
        'Настроил мониторинг на метриках Prometheus, дашбордах Grafana и алертах об ошибках в Sentry.',
        'Написал компонент, который подбирает студиям ближайшие станции метро по координатам; экономит продуктовой команде ~10 часов ручной работы в месяц.',
      ],
      results: [
        {
          label: 'Синхронизация расписания, время',
          before: { value: 180, text: '180 с' },
          after: { value: 3, text: '3 с' },
          change: 'в 60 раз быстрее',
        },
        {
          label: 'Синхронизация расписания, память',
          before: { value: 4000, text: '4 ГБ' },
          after: { value: 10, text: '10 МБ' },
          change: 'в 400 раз меньше',
        },
      ],
    },
    {
      title: 'Backend Developer',
      company: 'Roistat',
      description: 'Система сквозной аналитики',
      url: 'https://roistat.com',
      period: 'Январь 2024 – Апрель 2025',
      bullets: [
        'Поддерживал Go-микросервис аналитики и трекинга клиентских событий: оптимизировал запросы к ClickHouse, добавил несколько API-эндпоинтов.',
        'Отрефакторил легаси-модули с PHP 5 на PHP 8 и устранил узкие места: синхронизация аналитики в среднем 4 → 1,5 мин (в ~2,7 раза).',
        'Поддерживал двусторонние интеграции с ~50 аналитическими, рекламными и CRM-системами (REST API, вебхуки).',
      ],
      results: [
        {
          label: 'Синхронизация аналитики, в среднем',
          before: { value: 240, text: '4 мин' },
          after: { value: 90, text: '1,5 мин' },
          change: 'в ~2,7 раза быстрее',
        },
      ],
    },
    {
      title: 'Backend Developer',
      company: 'Oxem Studio',
      description: 'Веб-студия',
      url: 'https://oxem.dev',
      period: 'Декабрь 2022 – Декабрь 2023',
      bullets: [
        'Проектировал схемы БД (MySQL, PostgreSQL) и разрабатывал API для фронтенда (PHP / Laravel).',
      ],
    },
  ],
  repoLabel: 'Репозиторий:',
  projects: [
    {
      name: 'swdn',
      status: 'В разработке',
      text: 'Мониторинг Linux-серверов на TypeScript и Node.js без runtime-зависимостей. Читает CPU и память из /proc и отдаёт их по SSE. Тесты написаны на node:test, а GitHub Actions публикует мультиархитектурные Docker-образы (amd64, arm64) в GHCR. Веб-интерфейс сделан на React и Vite.',
      repo: repos.swdn,
    },
    {
      name: 'piterov.xyz',
      status: 'Работает',
      text: 'Сайт-резюме на React 19, строгом TypeScript и Vite. При сборке для каждого языка пререндерится своя страница, которую потом гидрирует клиент, а meta-теги, JSON-LD и sitemap генерируются из контента. PDF-резюме собирается прямо в браузере через jsPDF. GitHub Actions деплоит сайт на сервер за Caddy.',
      repo: repos.landing,
    },
  ],
  education: [
    {
      degree: 'Среднее профессиональное, 09.02.07 Информационные системы и программирование',
      institution: 'РТУ МИРЭА',
      period: '2021 – 2023',
    },
  ],
  spokenLanguages: [
    { label: 'Английский', level: 'B1 (Intermediate)' },
    { label: 'Русский', level: 'Родной' },
  ],
  ui: {
    contactCta: 'Связаться в Telegram',
    contactIntro: 'Быстрее всего со мной связаться в Telegram. Нажмите Enter.',
    perf: { title: 'Измерено прямо в вашем браузере', load: 'загрузка', fps: 'fps' },
    telemetry: {
      title: 'телеметрия swdn',
      offline: 'офлайн',
      notConnected: 'Поток ещё не подключён. Здесь swdn будет показывать этот сервер.',
      cpu: 'CPU',
      memory: 'Память',
    },
    terminal: {
      label: 'Команда терминала',
      hint: 'Enter запускает telegram. Введите help, чтобы увидеть остальное.',
      notFound: 'команда не найдена: {cmd}. Попробуйте help.',
      noSection: 'нет такого раздела: {arg}. Есть: {list}',
      opening: 'открываю {target}',
      buildingPdf: 'собираю PDF',
      commands: {
        help: 'список команд',
        whoami: 'кто я',
        telegram: 'написать мне в Telegram',
        email: 'написать на почту',
        github: 'открыть мой GitHub',
        pdf: 'скачать резюме в PDF',
        cd: 'перейти к разделу',
        lang: 'сменить язык: en, ru',
        theme: 'переключить тёмную и светлую тему',
        clear: 'очистить экран',
      },
    },
  },
};
