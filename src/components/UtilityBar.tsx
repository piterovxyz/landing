import { type Lang, languages } from '../lib/i18n.ts';
import { type ThemeLabels, ThemeToggle } from './ThemeToggle.tsx';

export function UtilityBar({
  labels,
  lang,
  onLang,
}: {
  labels: ThemeLabels;
  lang: Lang;
  onLang: (lang: Lang) => void;
}) {
  return (
    <nav className="utility">
      <ThemeToggle labels={labels} />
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
