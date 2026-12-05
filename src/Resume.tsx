import { useEffect, useState } from 'react';
import { StatusBar } from './components/StatusBar.tsx';
import { TabBar } from './components/TabBar.tsx';
import { content, pageTitle } from './content/index.ts';
import { generateCvPdf } from './lib/cv-pdf.ts';
import { LANG_STORAGE_KEY, type Lang, langPath } from './lib/i18n.ts';
import { onScrollFrame } from './lib/scroll.ts';
import { type SectionId, sections } from './lib/shell.ts';
import { Background } from './scenes/Background.tsx';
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
      let currentTop = Number.NEGATIVE_INFINITY;
      for (const section of sections) {
        const top = document.getElementById(section.id)?.getBoundingClientRect().top;
        if (top === undefined || top > viewportHeight * 0.4 || top <= currentTop + 1) continue;
        current = section.id;
        currentTop = top;
      }
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) {
        current = sections[sections.length - 1]?.id ?? current;
      }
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

  return (
    <div className="app">
      <TabBar active={active} />
      <main className="scenes">
        <Whoami t={t} lang={lang} pdfBusy={pdfBusy} onPdf={downloadPdf} />
        <div id="experience" className="career-grid">
          <Experience t={t} />
          <div className="career-side">
            <Projects t={t} />
            <Background t={t} />
          </div>
        </div>
        <Skills t={t} />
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
