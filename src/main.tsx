import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { defaultLang, isLang } from './lib/i18n.ts';
import { Resume } from './pages/Resume.tsx';
import { UnderConstruction } from './pages/UnderConstruction.tsx';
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
        <Resume initialLang={initialLang} />
      </StrictMode>
    );
    if (container.hasChildNodes()) hydrateRoot(container, app);
    else createRoot(container).render(app);
  }
}
