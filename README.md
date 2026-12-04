# landing

personal resume site, live at [piterov.xyz](https://piterov.xyz).

react 19, typescript and vite. pages are prerendered at build time and hydrated on the client.
the cv pdf is generated in the browser with jspdf.

## getting started

requires node 26+.

```sh
npm ci
npm run dev
```

## scripts

- `npm run dev`: dev server on 127.0.0.1:5173
- `npm run build`: production build into `dist/`
- `npm run preview`: serve the build locally
- `npm run typecheck`: type check with tsc
- `npm run lint` / `npm run lint:fix`: lint and format with biome

## content

- `src/content/en.ts`, `src/content/ru.ts`: resume text
- `src/content/index.ts`: contacts
- `src/content/facts.ts`: site url, years of experience and repo links

english is served at `/`, russian at `/ru/`. head tags, json-ld and the sitemap are generated from the content.

## under construction

set `UNDER_CONSTRUCTION` in `src/config.ts` to `true` to build a noindex stub instead of the resume.

## deploy

every push to `main` builds the site and rsyncs `dist/` to the server, see `.github/workflows/deploy.yml`.
the caddy config lives in `deploy/Caddyfile`.
