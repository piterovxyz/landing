import { siteUrl } from '../content/facts.ts';
import { content, email, github, pageTitle, skillList } from '../content/index.ts';
import { defaultLang, LANG_STORAGE_KEY, type Lang, langPath, languages } from './i18n.ts';

const ogLocale: Record<Lang, string> = { en: 'en_US', ru: 'ru_RU' };

const attr = (value: string) =>
  value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

const json = (value: unknown) => JSON.stringify(value).replaceAll('<', '\\u003c');

export const pageUrl = (lang: Lang) => `${siteUrl}${langPath[lang]}`;

const redirectScript = `<script>
  (() => {
    const paths = ${json(langPath)};
    let lang = null;
    try {
      lang = localStorage.getItem(${json(LANG_STORAGE_KEY)});
    } catch {}
    if (!Object.hasOwn(paths, lang)) {
      lang = navigator.languages
        .map((tag) => tag.slice(0, 2).toLowerCase())
        .find((code) => Object.hasOwn(paths, code));
    }
    if (lang && paths[lang] !== location.pathname) {
      location.replace(paths[lang] + location.search + location.hash);
    }
  })();
</script>`;

function structuredData(lang: Lang) {
  const t = content[lang];
  const job = t.jobs[0];
  const school = t.education[0];
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: pageUrl(lang),
    inLanguage: lang,
    mainEntity: {
      '@type': 'Person',
      name: t.name,
      alternateName: languages
        .filter((other) => other !== lang)
        .map((other) => content[other].name),
      jobTitle: t.title,
      url: pageUrl(lang),
      image: `${siteUrl}/avatar.jpeg`,
      email: `mailto:${email}`,
      address: { '@type': 'PostalAddress', addressLocality: 'Yerevan', addressCountry: 'AM' },
      worksFor: job && { '@type': 'Organization', name: job.company, url: job.url },
      alumniOf: school && { '@type': 'EducationalOrganization', name: school.institution },
      knowsAbout: skillList(t),
      knowsLanguage: languages,
      sameAs: [github],
    },
  };
}

export function headTags(lang: Lang): string[] {
  const t = content[lang];
  const title = attr(pageTitle(t));
  const description = attr(t.description);
  const url = pageUrl(lang);
  const image = `${siteUrl}/og-image.jpg`;
  const [firstName = '', lastName = ''] = t.name.split(' ');

  return [
    ...(lang === defaultLang ? redirectScript.split('\n') : []),
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="author" content="${attr(t.name)}" />`,
    '<meta name="robots" content="index, follow, max-image-preview:large" />',
    `<link rel="canonical" href="${url}" />`,
    ...languages.map(
      (code) => `<link rel="alternate" hreflang="${code}" href="${pageUrl(code)}" />`,
    ),
    `<link rel="alternate" hreflang="x-default" href="${pageUrl(defaultLang)}" />`,
    '',
    '<link rel="icon" href="/favicon.ico" sizes="48x48" />',
    '<link rel="icon" href="/favicon.svg" type="image/svg+xml" />',
    '<link rel="apple-touch-icon" href="/apple-touch-icon.png" />',
    '<link rel="manifest" href="/site.webmanifest" />',
    '',
    '<meta property="og:type" content="profile" />',
    `<meta property="og:site_name" content="${attr(t.name)}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    '<meta property="og:image:type" content="image/jpeg" />',
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    `<meta property="og:image:alt" content="${title}" />`,
    `<meta property="og:locale" content="${ogLocale[lang]}" />`,
    ...languages
      .filter((code) => code !== lang)
      .map((code) => `<meta property="og:locale:alternate" content="${ogLocale[code]}" />`),
    `<meta property="profile:first_name" content="${attr(firstName)}" />`,
    `<meta property="profile:last_name" content="${attr(lastName)}" />`,
    '',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    '',
    `<script type="application/ld+json">${json(structuredData(lang))}</script>`,
  ];
}

export function sitemap(lastmod: string) {
  const alternates = [
    ...languages.map((code) => [code, pageUrl(code)]),
    ['x-default', pageUrl(defaultLang)],
  ]
    .map(([code, href]) => `    <xhtml:link rel="alternate" hreflang="${code}" href="${href}"/>`)
    .join('\n');
  const urls = languages
    .map(
      (lang) =>
        `  <url>\n    <loc>${pageUrl(lang)}</loc>\n    <lastmod>${lastmod}</lastmod>\n${alternates}\n  </url>`,
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
}
