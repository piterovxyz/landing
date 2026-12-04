import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App.tsx';
import { defaultLang, isLang } from './i18n.ts';
import { UnderConstruction } from './UnderConstruction.tsx';
import '@fontsource-variable/golos-text';
import './index.css';

const container = document.getElementById('root');

const pageLang = document.documentElement.lang;
const initialLang = isLang(pageLang) ? pageLang : defaultLang;

if (container) {
  if (__UNDER_CONSTRUCTION__) {
    createRoot(container).render(
      <StrictMode>
        <UnderConstruction />
      </StrictMode>,
    );
  } else {
    const app = (
      <StrictMode>
        <App initialLang={initialLang} />
      </StrictMode>
    );
    if (container.hasChildNodes()) hydrateRoot(container, app);
    else createRoot(container).render(app);
  }
}
