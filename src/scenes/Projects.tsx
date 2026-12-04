import type { CSSProperties } from 'react';
import { Pane, SceneHead } from '../components/Pane.tsx';
import { Telemetry } from '../components/Telemetry.tsx';
import { repos } from '../content/facts.ts';
import type { Content } from '../content/types.ts';
import { useInView } from '../lib/useInView.ts';

export function Projects({ t }: { t: Content }) {
  const grid = useInView<HTMLDivElement>();
  let index = 0;
  const next = () => ({ '--i': index++ }) as CSSProperties;

  return (
    <section id="projects" className="scene" data-sc-act="flow" aria-labelledby="projects-title">
      <SceneHead id="projects-title" command="ls ~/projects" title={t.headings.projects} />
      <div ref={grid} className="projects" data-reveal="">
        {t.projects.map((project) => {
          const slug = project.repo.split('/').pop() ?? project.name;
          const readme = (
            <Pane
              key={project.repo}
              className="readme"
              title={`${slug}/README.md`}
              meta={
                <span className="badge">
                  <span className="badge-dot" aria-hidden="true" />
                  {project.status}
                </span>
              }
            >
              <h3 className="readme-title">
                <span className="sign" aria-hidden="true">
                  #{' '}
                </span>
                {project.name}
              </h3>
              <p className="readme-text">{project.text}</p>
              <p className="readme-repo">
                {t.repoLabel}{' '}
                <a href={`https://${project.repo}`} target="_blank" rel="noopener noreferrer">
                  {project.repo}
                </a>
              </p>
            </Pane>
          );
          if (project.repo !== repos.swdn) {
            return (
              <div key={project.repo} className="project project-wide" style={next()}>
                {readme}
              </div>
            );
          }
          return (
            <div key={project.repo} className="project project-live" style={next()}>
              {readme}
              <Telemetry t={t} />
            </div>
          );
        })}
      </div>
    </section>
  );
}
