import { Pane } from '../components/Pane.tsx';
import type { Content } from '../content/types.ts';

export function Background({ t }: { t: Content }) {
  return (
    <section
      id="education"
      className="scene scene-tight"
      data-sc-act="flow"
      aria-labelledby="education-title"
    >
      <p className="scene-cmd" aria-hidden="true">
        <span className="sign">$</span> cat .env
      </p>
      <Pane className="env" title=".env">
        <div className="env-row">
          <h2 id="education-title" className="env-key">
            {t.headings.education}
          </h2>
          <ul className="env-values">
            {t.education.map((item) => (
              <li key={item.degree}>
                <span className="env-strong">{item.degree}</span>
                <span className="env-soft">
                  {item.institution} · {item.period}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="env-row">
          <h2 className="env-key">{t.headings.languages}</h2>
          <ul className="env-values env-inline">
            {t.spokenLanguages.map((item) => (
              <li key={item.label}>
                <span className="env-strong">{item.label}</span>{' '}
                <span className="env-soft">{item.level}</span>
              </li>
            ))}
          </ul>
        </div>
      </Pane>
    </section>
  );
}
