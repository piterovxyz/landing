const STORAGE_KEY = 'theme';

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {}
}

export type ThemeLabels = { themeDark: string; themeLight: string };

function MoonIcon() {
  return (
    <svg className="theme-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg className="theme-icon" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

export function ThemeToggle({ labels }: { labels: ThemeLabels }) {
  return (
    <button type="button" className="theme-button" onClick={toggleTheme}>
      <span className="theme-to-dark" title={labels.themeDark}>
        <MoonIcon />
        <span className="visually-hidden">{labels.themeDark}</span>
      </span>
      <span className="theme-to-light" title={labels.themeLight}>
        <SunIcon />
        <span className="visually-hidden">{labels.themeLight}</span>
      </span>
    </button>
  );
}
