import { execFileSync } from 'node:child_process';
import react from '@vitejs/plugin-react';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer, defineConfig, type Plugin, type ResolvedConfig } from 'vite';
import { UNDER_CONSTRUCTION } from './src/config.ts';
import { defaultLang, type Lang, langFromPath, langPath, languages } from './src/lib/i18n.ts';
import { headTags, sitemap } from './src/lib/seo.ts';

const HEAD_SLOT = /^([ \t]*)<!--app-head-->\n/m;

const STUB_HEAD = [
  '<title>Under construction</title>',
  '<meta name="robots" content="noindex, nofollow" />',
  '<link rel="icon" href="/favicon.svg" type="image/svg+xml" />',
];

const STUB_FAVICON =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#1e3a8a"/><g fill="#fff"><rect x="12" y="40" width="18" height="10" rx="1"/><rect x="34" y="40" width="18" height="10" rx="1"/><rect x="22" y="26" width="20" height="10" rx="1" opacity=".55"/></g></svg>';

function fillHead(html: string, lines: string[]) {
  return html.replace(HEAD_SLOT, (_, indent: string) =>
    lines.map((line) => (line ? `${indent}${line}\n` : '\n')).join(''),
  );
}

function shell(html: string, lang: Lang) {
  return fillHead(html, headTags(lang)).replace(/<html lang="[^"]*">/, `<html lang="${lang}">`);
}

function lastModified() {
  try {
    return execFileSync('git', ['log', '-1', '--format=%cs'], { encoding: 'utf8' }).trim();
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

function site(): Plugin {
  let config: ResolvedConfig;
  const pages = new Map<Lang, string>();

  return {
    name: 'site',
    enforce: 'post',
    configResolved(resolved) {
      config = resolved;
    },
    transformIndexHtml: {
      order: 'post',
      async handler(html, ctx) {
        if (ctx.server) {
          const pathname = (ctx.originalUrl ?? ctx.path).split(/[?#]/)[0] ?? '/';
          return shell(html, langFromPath(pathname));
        }

        const server = await createServer({
          root: config.root,
          configFile: false,
          plugins: [react()],
          define: config.define,
          server: { middlewareMode: true, hmr: false, ws: false },
          appType: 'custom',
          logLevel: 'error',
        });
        try {
          const { Resume } = await server.ssrLoadModule('/src/pages/Resume.tsx');
          for (const lang of languages) {
            const markup = renderToString(createElement(Resume, { initialLang: lang }));
            const preloads = markup.match(/^(?:<link [^>]*\/>)*/)?.[0] ?? '';
            const body = markup.slice(preloads.length);
            pages.set(
              lang,
              shell(html, lang)
                .replace('</head>', () => `${preloads}</head>`)
                .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`),
            );
          }
        } finally {
          await server.close();
        }
        return pages.get(defaultLang);
      },
    },
    generateBundle() {
      for (const lang of languages) {
        const source = pages.get(lang);
        if (lang === defaultLang || !source) continue;
        this.emitFile({ type: 'asset', fileName: `${langPath[lang].slice(1)}index.html`, source });
      }
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap(lastModified()) });
    },
  };
}

function stub(): Plugin {
  return {
    name: 'under-construction',
    apply: 'build',
    transformIndexHtml(html) {
      return fillHead(html, STUB_HEAD);
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'favicon.svg', source: STUB_FAVICON });
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: 'User-agent: *\nDisallow: /\n',
      });
    },
  };
}

export default defineConfig(({ command }) => {
  const underConstruction = command === 'build' && UNDER_CONSTRUCTION;
  return {
    plugins: [react(), underConstruction ? stub() : site()],
    define: {
      __UNDER_CONSTRUCTION__: JSON.stringify(underConstruction),
    },
    publicDir: underConstruction ? false : 'public',
    build: {
      sourcemap: false,
    },
    server: {
      allowedHosts: ['test.piterov.xyz'],
    },
    preview: {
      allowedHosts: ['test.piterov.xyz'],
    },
  };
});
