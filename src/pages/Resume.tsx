import { useEffect, useState } from 'react';
import { Hero } from '../components/Hero.tsx';
import { Results } from '../components/Results.tsx';
import { UtilityBar } from '../components/UtilityBar.tsx';
import { content, type Lang, pageTitle } from '../content/index.ts';
import { generateCvPdf } from '../lib/cv-pdf.ts';
import { LANG_STORAGE_KEY, langPath } from '../lib/i18n.ts';

export function Resume({ initialLang }: { initialLang: Lang }) {
  const [lang, setLang] = useState(initialLang);
  const [pdfBusy, setPdfBusy] = useState(false);
  const t = content[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = pageTitle(t);
  }, [lang, t]);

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
    <div className="page">
      <UtilityBar labels={t} lang={lang} onLang={changeLang} />

      <main className="sections">
        <Hero t={t}>
          <button type="button" className="pdf-button" disabled={pdfBusy} onClick={downloadPdf}>
            {pdfBusy ? t.generatingPdf : t.downloadPdf}
          </button>
        </Hero>

        <section className="section" aria-labelledby="projects">
          <h2 id="projects" className="section-title">
            {t.headings.projects}
          </h2>
          <div className="entries">
            {t.projects.map((project) => (
              <article key={project.repo} className="entry">
                <p className="key">{project.status}</p>
                <div>
                  <h3 className="entry-title">{project.name}</h3>
                  <p className="body-text">{project.text}</p>
                  <p className="repo">
                    {t.repoLabel}{' '}
                    <a href={`https://${project.repo}`} target="_blank" rel="noopener noreferrer">
                      {project.repo}
                    </a>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" aria-labelledby="skills">
          <h2 id="skills" className="section-title">
            {t.headings.skills}
          </h2>
          <dl className="entries entries-tight">
            {t.skills.map((skill) => (
              <div key={skill.label} className="entry">
                <dt className="key">{skill.label}</dt>
                <dd className="body-text">{skill.items}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="section" aria-labelledby="experience">
          <h2 id="experience" className="section-title">
            {t.headings.experience}
          </h2>
          <div className="entries">
            {t.jobs.map((job) => (
              <article key={job.company} className="entry">
                <p className="key">
                  <span className="key-main">{job.period}</span>
                  <span>{job.title}</span>
                </p>
                <div>
                  <h3 className="entry-title">
                    <a href={job.url} target="_blank" rel="noopener noreferrer">
                      {job.company}
                    </a>{' '}
                    <span className="entry-note">{job.description}</span>
                  </h3>
                  {job.results && <Results t={t} results={job.results} />}
                  <ul className="bullets">
                    {job.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        {t.education.length > 0 && (
          <section className="section" aria-labelledby="education">
            <h2 id="education" className="section-title">
              {t.headings.education}
            </h2>
            <div className="entries">
              {t.education.map((item) => (
                <div key={item.degree} className="entry">
                  <p className="key">{item.period}</p>
                  <p className="body-text">
                    <span className="strong">{item.degree}</span>
                    <br />
                    {item.institution}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="section" aria-labelledby="languages">
          <h2 id="languages" className="section-title">
            {t.headings.languages}
          </h2>
          <dl className="entries entries-tight">
            {t.spokenLanguages.map((item) => (
              <div key={item.label} className="entry">
                <dt className="key">{item.label}</dt>
                <dd className="body-text">{item.level}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
    </div>
  );
}
