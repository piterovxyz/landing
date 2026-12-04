import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { defaultLang, isLang } from './lib/i18n.ts';
import { Resume } from './Resume.tsx';
import '@fontsource-variable/cascadia-code';
import './index.css';

const container = document.getElementById('root');
const pageLang = document.documentElement.lang;

if (container) {
  const app = (
    <StrictMode>
      <Resume initialLang={isLang(pageLang) ? pageLang : defaultLang} />
    </StrictMode>
  );
  if (container.hasChildNodes()) hydrateRoot(container, app);
  else createRoot(container).render(app);
}
