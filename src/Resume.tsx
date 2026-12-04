import { useEffect, useState } from 'react';
import { StatusBar } from './components/StatusBar.tsx';
import { TabBar } from './components/TabBar.tsx';
import { toggleTheme } from './components/ThemeToggle.tsx';
import { content, pageTitle } from './content/index.ts';
import { generateCvPdf } from './lib/cv-pdf.ts';
import { LANG_STORAGE_KEY, type Lang, langPath } from './lib/i18n.ts';
import { onScrollFrame, prefersReducedMotion } from './lib/scroll.ts';
import { type Effect, type SectionId, sections } from './lib/shell.ts';
import { Background } from './scenes/Background.tsx';
import { Contact } from './scenes/Contact.tsx';
import { Experience } from './scenes/Experience.tsx';
import { Projects } from './scenes/Projects.tsx';
import { Skills } from './scenes/Skills.tsx';
import { Whoami } from './scenes/Whoami.tsx';

export function Resume({ initialLang }: { initialLang: Lang }) {
  const [lang, setLang] = useState(initialLang);
  const [pdfBusy, setPdfBusy] = useState(false);
  const [active, setActive] = useState<SectionId>('whoami');
  const t = content[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = pageTitle(t);
  }, [lang, t]);

  useEffect(() => {
    document.documentElement.classList.add('ready');
    return onScrollFrame((viewportHeight) => {
      let current: SectionId = 'whoami';
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element && element.getBoundingClientRect().top <= viewportHeight * 0.4)
          current = section.id;
      }
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) current = 'contact';
      setActive(current);
    });
  }, []);

  function changeLang(next: Lang) {
    setLang(next);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {}
    history.replaceState(history.state, '', langPath[next] + location.search + location.hash);
  }

  async function downloadPdf() {
    if (pdfBusy) return;
    setPdfBusy(true);
    try {
      await generateCvPdf(t, lang);
    } catch (error) {
      console.error('PDF generation failed', error);
    } finally {
      setPdfBusy(false);
    }
  }

  function onEffect(effect: Effect) {
    switch (effect.kind) {
      case 'open':
        if (effect.url.startsWith('mailto:')) location.href = effect.url;
        else window.open(effect.url, '_blank', 'noopener');
        break;
      case 'scroll':
        document.getElementById(effect.id)?.scrollIntoView({
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          block: 'start',
        });
        break;
      case 'lang':
        changeLang(effect.lang);
        break;
      case 'theme':
        toggleTheme();
        break;
      case 'pdf':
        void downloadPdf();
        break;
      case 'clear':
        break;
    }
  }

  return (
    <div className="app">
      <TabBar active={active} />
      <main className="scenes">
        <Whoami t={t} lang={lang} pdfBusy={pdfBusy} onPdf={downloadPdf} />
        <Projects t={t} />
        <Skills t={t} />
        <Experience t={t} />
        <Background t={t} />
        <Contact t={t} onEffect={onEffect} />
      </main>
      <StatusBar
        t={t}
        lang={lang}
        active={active}
        pdfBusy={pdfBusy}
        onLang={changeLang}
        onPdf={downloadPdf}
      />
    </div>
  );
}
