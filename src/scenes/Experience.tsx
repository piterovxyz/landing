import { Bench } from '../components/Bench.tsx';
import { SceneHead } from '../components/Pane.tsx';
import type { Content } from '../content/types.ts';

const display = (url: string) => url.replace(/^https?:\/\//, '');

export function Experience({ t }: { t: Content }) {
  const peak = t.jobs.findIndex((job) => job.results?.length);

  return (
    <section
      id="experience"
      className="scene"
      data-sc-act="flow"
      aria-labelledby="experience-title"
    >
      <SceneHead
        id="experience-title"
        command="git log --author=piterov"
        title={t.headings.experience}
      />
      <ol className="log">
        {t.jobs.map((job, index) => (
          <li key={job.company} className="commit">
            <p className="commit-meta">
              <span className="commit-period">{job.period}</span>
              <span className="commit-role">{job.title}</span>
            </p>
            <h3 className="commit-title">
              <a href={job.url} target="_blank" rel="noopener noreferrer">
                {job.company}
              </a>
              <span className="commit-note">
                {job.description} · {display(job.url)}
              </span>
            </h3>
            {job.results && (
              <Bench
                t={t}
                title={job.company.toLowerCase()}
                results={job.results}
                pinned={index === peak}
              />
            )}
            <ul className="diff">
              {job.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
