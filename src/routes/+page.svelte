<script lang="ts">
	type Lang = 'en' | 'ru';

	const phone = '+37455084463';
	const email = 'work@piterov.xyz';
	const github = 'https://github.com/piterovxyz';
	const repo = 'github.com/piterovxyz/swarden';

	const en = {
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
			languages: 'LANGUAGES'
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
				items: 'Microservices, REST API, Webhooks, SSE, gRPC'
			}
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
					'Configured monitoring: created detailed metrics in Grafana and set up alerts in Sentry.'
				]
			},
			{
				name: 'Roistat - End-to-End Analytics System',
				url: 'https://roistat.com',
				period: 'January 2024 – March 2025',
				bullets: [
					'Refactored legacy modules from PHP 5 to PHP 8, eliminating performance bottlenecks: analytics synchronization became 2.5x faster (on average, analytics synchronization took 1.5 minutes instead of 4).',
					'Developed and maintained bidirectional integrations with analytics, advertising, and CRM systems via REST and webhooks.',
					'Wrote custom TypeScript modules for end-to-end analytics and client event tracking.'
				]
			},
			{
				name: 'Oxem Studio - Web Studio',
				url: 'https://oxem.dev',
				period: 'December 2022 – December 2023',
				bullets: [
					'Designed databases (MySQL, PostgreSQL) and developed APIs for the frontend.',
					'Developed backend in PHP.',
					'Maintained production servers.'
				]
			}
		],
		project: {
			name: 'Swarden',
			status: 'In Progress',
			text: 'Lightweight Linux server monitoring daemon written in pure Go, working directly with /proc and consuming minimal RAM and CPU. Detailed metrics and Isolation Forest to calculate the overall Viability percentage (server health) are currently in development. Also planning to add Telegram and email alerts, as well as a web interface.',
			repoLabel: 'Repository:'
		},
		spokenLanguages: [
			{ label: 'English', level: 'Intermediate' },
			{ label: 'Russian', level: 'Native' }
		]
	};

	type Content = typeof en;

	const ru: Content = {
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
			languages: 'ЯЗЫКИ'
		},
		about:
			'Backend разработчик с 4 годами коммерческого опыта проектирования, разработки и поддержки веб приложений, микросервисов и сложных интеграций на Go и PHP. С нуля выводил в прод микросервисы на Go, проводил масштабный рефакторинг легаси, выстраивал метрики и логирование с помощью Grafana и Sentry.',
		skills: [
			{ label: 'Языки', items: 'Go, PHP, JavaScript, TypeScript' },
			{ label: 'Брокеры сообщений и стриминг', items: 'Kafka, RabbitMQ, Redis' },
			{ label: 'Базы данных', items: 'PostgreSQL, MySQL, Redis, ClickHouse' },
			{ label: 'DevOps и мониторинг', items: 'Docker, Grafana, Sentry, GitLab CI/CD, Linux, Git' },
			{ label: 'Архитектура и интеграции', items: 'Микросервисы, REST API, Webhooks, SSE, gRPC' }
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
					'Настроил мониторинг: создал подробные метрики в Grafana и настроил алерты в Sentry.'
				]
			},
			{
				name: 'Roistat - Система сквозной аналитики',
				url: 'https://roistat.com',
				period: 'Январь 2024 – Март 2025',
				bullets: [
					'Отрефакторил старые модули с PHP 5 на PHP 8, устранив узкие места по производительности: синхронизация аналитики стала работать в 2,5 раза быстрее (в среднем синхронизация аналитики стала выполняться за 1,5 минуты вместо 4).',
					'Разрабатывал и поддерживал двусторонние интеграции с аналитическими, рекламными и CRM-системами через REST и вебхуки.',
					'Писал кастомные TypeScript модули для сквозной аналитики и трекинга клиентских событий.'
				]
			},
			{
				name: 'Oxem Studio - Веб студия',
				url: 'https://oxem.dev',
				period: 'Декабрь 2022 – Декабрь 2023',
				bullets: [
					'Проектировал БД (MySQL, PostgreSQL) и разрабатывал API для фронтенда.',
					'Разрабатывал бэкенд на PHP.',
					'Поддерживал сервера на проде.'
				]
			}
		],
		project: {
			name: 'Swarden',
			status: 'В разработке',
			text: 'Легковесный демон мониторинга Linux серверов написанный на чистом Go, работающий напрямую с /proc, потребляющий минимальное количество ОЗУ и CPU. В разработке подробные метрики, Isolation Forest для получения общего процента Viability - здоровья сервера. Также планирую добавить алерты в Telegram, email, и веб интерфейс.',
			repoLabel: 'Репозиторий:'
		},
		spokenLanguages: [
			{ label: 'Английский', level: 'Intermediate' },
			{ label: 'Русский', level: 'Родной' }
		]
	};

	const content: Record<Lang, Content> = { en, ru };
	const languages: Lang[] = ['en', 'ru'];

	let lang = $state<Lang>('en');
	const t = $derived(content[lang]);

	let pdfBusy = $state(false);

	$effect(() => {
		document.documentElement.lang = lang;
	});

	async function loadFont(url: string) {
		const bytes = new Uint8Array(await (await fetch(url)).arrayBuffer());
		let binary = '';
		for (const byte of bytes) binary += String.fromCharCode(byte);
		return btoa(binary);
	}

	// Native text (not a raster image) so the PDF stays selectable and parseable by ATS systems.
	// Avatar is intentionally omitted from the PDF.
	async function downloadPdf() {
		if (pdfBusy) return;
		pdfBusy = true;
		try {
			const [{ jsPDF }, regular, bold] = await Promise.all([
				import('jspdf'),
				loadFont('/fonts/LiberationSans-Regular.ttf'),
				loadFont('/fonts/LiberationSans-Bold.ttf')
			]);

			const doc = new jsPDF({ unit: 'mm', format: 'a4' });
			doc.addFileToVFS('LiberationSans-Regular.ttf', regular);
			doc.addFont('LiberationSans-Regular.ttf', 'LiberationSans', 'normal');
			doc.addFileToVFS('LiberationSans-Bold.ttf', bold);
			doc.addFont('LiberationSans-Bold.ttf', 'LiberationSans', 'bold');

			const margin = 15;
			const pageHeight = doc.internal.pageSize.getHeight();
			const textWidth = doc.internal.pageSize.getWidth() - margin * 2;
			let y = margin;

			const write = (
				text: string,
				{ size = 9, bold: isBold = false, indent = 0, gap = 1, gray = 0 } = {}
			) => {
				doc.setFont('LiberationSans', isBold ? 'bold' : 'normal');
				doc.setFontSize(size);
				doc.setTextColor(gray);
				const lineHeight = size * 0.3528 * 1.4;
				for (const line of doc.splitTextToSize(text, textWidth - indent)) {
					if (y + lineHeight > pageHeight - margin) {
						doc.addPage();
						y = margin;
					}
					y += lineHeight;
					doc.text(line, margin + indent, y);
				}
				y += gap;
			};

			const heading = (text: string) => {
				y += 3;
				write(text, { size: 10, bold: true, gap: 0 });
				doc.setDrawColor(0);
				doc.line(margin, y + 1, margin + textWidth, y + 1);
				y += 3;
			};

			write(t.name, { size: 18, bold: true, gap: 0 });
			write(t.title, { size: 11, bold: true, gap: 0 });
			write(`${t.location} | ${phone} | ${email} | ${github}`, { gap: 2 });

			heading(t.headings.about);
			write(t.about);

			heading(t.headings.skills);
			for (const skill of t.skills) write(`${skill.label}: ${skill.items}`, { gap: 0.5 });

			heading(t.headings.experience);
			for (const job of t.jobs) {
				y += 1;
				write(`${job.name} | ${t.website} (${job.url}) | Backend Developer`, {
					bold: true,
					gap: 0
				});
				write(job.period, { gray: 90, gap: 0.5 });
				for (const bullet of job.bullets) write(`• ${bullet}`, { indent: 4, gap: 0.5 });
			}

			heading(t.headings.projects);
			write(`${t.project.name} | ${t.project.status}`, { bold: true, gap: 0.5 });
			write(t.project.text, { gap: 0.5 });
			write(`${t.project.repoLabel} https://${repo}`);

			heading(t.headings.languages);
			write(t.spokenLanguages.map((item) => `${item.label}: ${item.level}`).join('   |   '));

			doc.save(`Artur_Piterov_CV_${lang}.pdf`);
		} catch (error) {
			console.error('PDF generation failed', error);
		} finally {
			pdfBusy = false;
		}
	}
</script>

<svelte:head>
	<title>{t.name} - {t.title}</title>
</svelte:head>

<main class="mx-auto max-w-2xl px-5 py-10 text-gray-900">
	<nav class="mb-6 flex items-center justify-between gap-3 text-sm">
		<button
			type="button"
			class="cursor-pointer text-gray-500 hover:text-gray-900 disabled:cursor-wait disabled:opacity-60"
			disabled={pdfBusy}
			onclick={downloadPdf}
		>
			{pdfBusy ? t.generatingPdf : t.downloadPdf}
		</button>
		<div class="flex gap-3">
			{#each languages as code (code)}
				<button
					type="button"
					class="cursor-pointer {lang === code
						? 'font-bold underline'
						: 'text-gray-500 hover:text-gray-900'}"
					aria-pressed={lang === code}
					onclick={() => (lang = code)}
				>
					{code.toUpperCase()}
				</button>
			{/each}
		</div>
	</nav>

	<div>
		<header class="mb-8 flex items-center gap-6">
			<img
				src="/avatar.jpeg"
				alt={t.name}
				width="112"
				height="112"
				class="size-28 shrink-0 rounded-xl border border-gray-200 object-cover object-[50%_20%]"
			/>
			<div class="min-w-0">
				<h1 class="text-3xl font-bold">{t.name}</h1>
				<p class="mt-1 text-lg font-semibold text-blue-900">{t.title}</p>
				<p class="mt-2 text-sm text-gray-700">
					{t.location} •
					<a href="tel:{phone}">{phone}</a> •
					<a href="mailto:{email}">{email}</a> •
					<a href={github} target="_blank" rel="noopener noreferrer">GitHub</a>
				</p>
			</div>
		</header>

		<section class="mb-8">
			<h2 class="mb-3 border-b border-gray-900 pb-1 text-sm font-bold tracking-wide">
				{t.headings.about}
			</h2>
			<p class="text-sm leading-relaxed">{t.about}</p>
		</section>

		<section class="mb-8">
			<h2 class="mb-3 border-b border-gray-900 pb-1 text-sm font-bold tracking-wide">
				{t.headings.skills}
			</h2>
			<ul class="space-y-1 text-sm">
				{#each t.skills as skill (skill.label)}
					<li><span class="font-semibold">{skill.label}:</span> {skill.items}</li>
				{/each}
			</ul>
		</section>

		<section class="mb-8">
			<h2 class="mb-3 border-b border-gray-900 pb-1 text-sm font-bold tracking-wide">
				{t.headings.experience}
			</h2>
			{#each t.jobs as job (job.name)}
				<div class="mb-5 last:mb-0">
					<div class="flex flex-wrap items-baseline justify-between gap-x-4">
						<h3 class="font-semibold">
							{job.name} |

							<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- external company website -->
							<a href={job.url} target="_blank" rel="noopener noreferrer">{t.website}</a>
							| Backend Developer
						</h3>
						<span class="text-sm whitespace-nowrap text-gray-600">{job.period}</span>
					</div>
					<ul class="mt-2 list-disc space-y-1 pl-5 text-sm">
						{#each job.bullets as bullet (bullet)}
							<li>{bullet}</li>
						{/each}
					</ul>
				</div>
			{/each}
		</section>

		<section class="mb-8">
			<h2 class="mb-3 border-b border-gray-900 pb-1 text-sm font-bold tracking-wide">
				{t.headings.projects}
			</h2>
			<h3 class="font-semibold">{t.project.name} | {t.project.status}</h3>
			<p class="mt-1 text-sm leading-relaxed">{t.project.text}</p>
			<p class="mt-2 text-sm">
				<span class="font-semibold">{t.project.repoLabel}</span>
				<a href="https://{repo}" target="_blank" rel="noopener noreferrer">{repo}</a>
			</p>
		</section>

		<section>
			<h2 class="mb-3 border-b border-gray-900 pb-1 text-sm font-bold tracking-wide">
				{t.headings.languages}
			</h2>
			<ul class="flex gap-6 text-sm">
				{#each t.spokenLanguages as item (item.label)}
					<li><span class="font-semibold">{item.label}:</span> {item.level}</li>
				{/each}
			</ul>
		</section>
	</div>
</main>
