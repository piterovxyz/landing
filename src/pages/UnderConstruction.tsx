import { useEffect, useState } from 'react';
import { BuildAnimation } from '../components/BuildAnimation.tsx';
import { UtilityBar } from '../components/UtilityBar.tsx';
import type { Lang } from '../lib/i18n.ts';

const copy: Record<
  Lang,
  {
    title: string;
    heading: string;
    text: string;
    themeDark: string;
    themeLight: string;
  }
> = {
  en: {
    title: 'Under construction',
    heading: 'This site is under construction',
    text: 'A new version will be here soon.',
    themeDark: 'Dark theme',
    themeLight: 'Light theme',
  },
  ru: {
    title: 'В разработке',
    heading: 'Сайт в разработке',
    text: 'Скоро здесь появится новая версия.',
    themeDark: 'Тёмная тема',
    themeLight: 'Светлая тема',
  },
};

function detectLang(): Lang {
  return navigator.language.toLowerCase().startsWith('ru') ? 'ru' : 'en';
}

export function UnderConstruction() {
  const [lang, setLang] = useState<Lang>(detectLang);
  const c = copy[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = c.title;
  }, [lang, c]);

  return (
    <div className="page uc">
      <UtilityBar labels={c} lang={lang} onLang={setLang} />

      <main className="uc-main">
        <div className="uc-content">
          <h1 className="uc-heading">{c.heading}</h1>
          <p className="lead">{c.text}</p>
          <BuildAnimation />
        </div>
      </main>
    </div>
  );
}
