import type { Content } from '../content/types.ts';
import { type Lang, languages } from '../lib/i18n.ts';
import { ThemeToggle } from './ThemeToggle.tsx';

export function UtilityBar({
  t,
  lang,
  onLang,
}: {
  t: Content;
  lang: Lang;
  onLang: (lang: Lang) => void;
}) {
  return (
    <nav className="utility">
      <ThemeToggle t={t} />
      <div className="lang-switch">
        {languages.map((code) => (
          <button
            key={code}
            type="button"
            className="lang-button"
            aria-pressed={lang === code}
            onClick={() => onLang(code)}
          >
            {code.toUpperCase()}
          </button>
        ))}
      </div>
    </nav>
  );
}
