import { execFileSync } from 'node:child_process';
import react from '@vitejs/plugin-react';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer, defineConfig, type Plugin, type ResolvedConfig } from 'vite';
import { defaultLang, type Lang, langFromPath, langPath, languages } from './src/lib/i18n.ts';
import { headTags, sitemap } from './src/lib/seo.ts';

const HEAD_SLOT = /^([ \t]*)<!--app-head-->\n/m;

function shell(html: string, lang: Lang) {
  return html
    .replace(HEAD_SLOT, (_, indent: string) =>
      headTags(lang)
        .map((line) => (line ? `${indent}${line}\n` : '\n'))
        .join(''),
    )
    .replace(/<html lang="[^"]*">/, `<html lang="${lang}">`);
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
          server: { middlewareMode: true, hmr: false, ws: false },
          appType: 'custom',
          logLevel: 'error',
        });
        try {
          const { Resume } = await server.ssrLoadModule('/src/Resume.tsx');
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

export default defineConfig({
  plugins: [react(), site()],
});
