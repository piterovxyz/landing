import { useEffect, useState } from 'react';
import type { Lang } from './content.ts';
import { content, email, github, languages, phone, repo } from './content.ts';
import { generateCvPdf } from './cv-pdf.ts';

export function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [pdfBusy, setPdfBusy] = useState(false);
  const t = content[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = `${t.name} - ${t.title}`;
  }, [lang, t]);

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
    <main className="page">
      <nav className="topbar">
        <button type="button" className="pdf-button" disabled={pdfBusy} onClick={downloadPdf}>
          {pdfBusy ? t.generatingPdf : t.downloadPdf}
        </button>
        <div className="lang-switch">
          {languages.map((code) => (
            <button
              key={code}
              type="button"
              className={lang === code ? 'lang-button active' : 'lang-button'}
              aria-pressed={lang === code}
              onClick={() => setLang(code)}
            >
              {code.toUpperCase()}
            </button>
          ))}
        </div>
      </nav>

      <div>
        <header className="profile">
          <img src="/avatar.jpeg" alt={t.name} width="112" height="112" className="avatar" />
          <div className="profile-info">
            <h1 className="name">{t.name}</h1>
            <p className="title">{t.title}</p>
            <p className="contacts">
              {t.location} • <a href={`tel:${phone}`}>{phone}</a> •{' '}
              <a href={`mailto:${email}`}>{email}</a> •{' '}
              <a href={github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </p>
          </div>
        </header>

        <section className="section">
          <h2 className="section-title">{t.headings.about}</h2>
          <p className="text">{t.about}</p>
        </section>

        <section className="section">
          <h2 className="section-title">{t.headings.skills}</h2>
          <ul className="skills">
            {t.skills.map((skill) => (
              <li key={skill.label}>
                <span className="strong">{skill.label}:</span> {skill.items}
              </li>
            ))}
          </ul>
        </section>

        <section className="section">
          <h2 className="section-title">{t.headings.experience}</h2>
          {t.jobs.map((job) => (
            <div key={job.name} className="job">
              <div className="job-header">
                <h3 className="strong">
                  {job.name} |{' '}
                  <a href={job.url} target="_blank" rel="noopener noreferrer">
                    {t.website}
                  </a>{' '}
                  | Backend Developer
                </h3>
                <span className="job-period">{job.period}</span>
              </div>
              <ul className="bullets">
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="section">
          <h2 className="section-title">{t.headings.projects}</h2>
          <h3 className="strong">
            {t.project.name} | {t.project.status}
          </h3>
          <p className="project-text">{t.project.text}</p>
          <p className="project-repo">
            <span className="strong">{t.project.repoLabel}</span>{' '}
            <a href={`https://${repo}`} target="_blank" rel="noopener noreferrer">
              {repo}
            </a>
          </p>
        </section>

        <section>
          <h2 className="section-title">{t.headings.languages}</h2>
          <ul className="languages">
            {t.spokenLanguages.map((item) => (
              <li key={item.label}>
                <span className="strong">{item.label}:</span> {item.level}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
