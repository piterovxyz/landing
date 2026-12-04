import type { Content } from '../content/types.ts';
import { Pane } from './Pane.tsx';

export function Telemetry({ t }: { t: Content }) {
  const copy = t.ui.telemetry;
  return (
    <Pane
      className="telemetry"
      title={copy.title}
      meta={
        <span className="badge">
          <span className="badge-dot" aria-hidden="true" />
          {copy.offline}
        </span>
      }
    >
      <dl className="metrics">
        <div className="metric">
          <dt>{copy.cpu}</dt>
          <dd>--</dd>
        </div>
        <div className="metric">
          <dt>{copy.memory}</dt>
          <dd>--</dd>
        </div>
      </dl>
      <p className="metrics-note">{copy.notConnected}</p>
    </Pane>
  );
}
