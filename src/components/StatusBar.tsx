import { telegram } from '../content/index.ts';
import type { Content } from '../content/types.ts';
import { type Lang, languages } from '../lib/i18n.ts';
import { type SectionId, sections } from '../lib/shell.ts';
import { PerfMeter } from './PerfMeter.tsx';
import { ThemeToggle } from './ThemeToggle.tsx';

export function StatusBar({
  t,
  lang,
  active,
  pdfBusy,
  onLang,
  onPdf,
}: {
  t: Content;
  lang: Lang;
  active: SectionId;
  pdfBusy: boolean;
  onLang: (lang: Lang) => void;
  onPdf: () => void;
}) {
  const file = sections.find((section) => section.id === active)?.file ?? '';

  return (
    <footer className="status">
      <div className="status-inner">
        <span className="status-item status-branch">
          <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="6" cy="5" r="2" />
            <circle cx="6" cy="19" r="2" />
            <circle cx="18" cy="7" r="2" />
            <path d="M6 7v10M18 9c0 5-12 3-12 8" />
          </svg>
          main
        </span>
        <span className="status-item status-path">~/piterov/{file}</span>
        <PerfMeter t={t} />
        <span className="status-spacer" />
        <span className="status-langs">
          {languages.map((code) => (
            <button
              key={code}
              type="button"
              className="status-button"
              aria-pressed={lang === code}
              onClick={() => onLang(code)}
            >
              {code.toUpperCase()}
            </button>
          ))}
        </span>
        <ThemeToggle t={t} />
        <button
          type="button"
          className="status-button"
          disabled={pdfBusy}
          onClick={onPdf}
          title={t.downloadPdf}
        >
          <span aria-hidden="true">{pdfBusy ? '···' : 'PDF'}</span>
          <span className="visually-hidden">{t.downloadPdf}</span>
        </button>
        <a
          className="status-button status-cta"
          href={telegram}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t.ui.contactCta}
        </a>
      </div>
    </footer>
  );
}
