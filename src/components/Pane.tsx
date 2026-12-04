import type { ReactNode } from 'react';

export function Pane({
  title,
  meta,
  className,
  hidden,
  children,
}: {
  title: string;
  meta?: ReactNode;
  className?: string;
  hidden?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={className ? `pane ${className}` : 'pane'} aria-hidden={hidden || undefined}>
      <div className="pane-bar">
        <span className="pane-title">{title}</span>
        {meta && <span className="pane-meta">{meta}</span>}
      </div>
      <div className="pane-body">{children}</div>
    </div>
  );
}

export function SceneHead({ id, command, title }: { id: string; command: string; title: string }) {
  return (
    <header className="scene-head">
      <p className="scene-cmd" aria-hidden="true">
        <span className="sign">$</span> {command}
      </p>
      <h2 id={id} className="scene-title">
        {title}
      </h2>
    </header>
  );
}
