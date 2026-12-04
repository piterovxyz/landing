import { type CSSProperties, useEffect, useRef } from 'react';
import type { Content, Result } from '../content/types.ts';
import { clamp01, easeOut, onScrollFrame, prefersReducedMotion } from '../lib/scroll.ts';
import { Pane } from './Pane.tsx';

function formatLike(value: number, sample: Result['after']) {
  const match = sample.text.match(/^([\d.,]+)\s*(.*)$/);
  if (!match) return sample.text;
  const [, number = '', unit = ''] = match;
  const shown = Number.parseFloat(number.replace(',', '.'));
  const scale = shown ? sample.value / shown : 1;
  const decimals = number.split(/[.,]/)[1]?.length ?? 0;
  const text = (value / scale).toFixed(decimals);
  return `${number.includes(',') ? text.replace('.', ',') : text} ${unit}`.trim();
}

function valueAt(result: Result, k: number) {
  if (k <= 0) return result.before.text;
  if (k >= 1) return result.after.text;
  return formatLike(
    result.before.value + (result.after.value - result.before.value) * k,
    result.after,
  );
}

export function Bench({
  t,
  title,
  results,
  pinned,
}: {
  t: Content;
  title: string;
  results: Result[];
  pinned: boolean;
}) {
  const track = useRef<HTMLDivElement>(null);
  const values = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const element = track.current;
    if (!element || prefersReducedMotion()) return;
    const panel = element.firstElementChild as HTMLElement | null;
    let last = -1;

    return onScrollFrame((viewportHeight) => {
      const rect = element.getBoundingClientRect();
      let k: number;
      if (pinned && panel) {
        const stickyTop = Number.parseFloat(getComputedStyle(panel).top) || 0;
        const travel = Math.max(1, element.offsetHeight - panel.offsetHeight);
        const p = clamp01((stickyTop - rect.top) / travel);
        k = easeOut(clamp01((p - 0.08) / 0.62));
        element.dataset.done = String(p > 0.78);
      } else {
        k = easeOut(clamp01((viewportHeight * 0.92 - rect.top) / (viewportHeight * 0.45)));
        element.dataset.done = String(k >= 1);
      }
      if (Math.abs(k - last) < 0.0005) return;
      last = k;
      element.style.setProperty('--k', k.toFixed(4));
      results.forEach((result, index) => {
        const node = values.current[index];
        if (node) node.textContent = valueAt(result, k);
      });
    });
  }, [pinned, results]);

  return (
    <div
      ref={track}
      className={pinned ? 'bench-track bench-pinned' : 'bench-track'}
      data-sc-act={pinned ? 'pin' : undefined}
    >
      <Pane
        className="bench"
        title={`bench: ${title}`}
        meta={`${t.before} → ${t.after}`.toLowerCase()}
      >
        <ul className="bench-rows">
          {results.map((result, index) => (
            <li
              key={`${result.before.value}-${result.after.value}`}
              className="bench-row"
              style={{ '--ratio': result.after.value / result.before.value } as CSSProperties}
            >
              <span className="bench-label">{result.label}</span>
              <span className="bench-from" aria-hidden="true">
                {result.before.text}
              </span>
              <span className="bench-bar" aria-hidden="true">
                <span className="bench-fill" />
              </span>
              <span className="bench-value">
                <span className="visually-hidden">
                  {t.before}: {result.before.text}. {t.after}:{' '}
                </span>
                <span
                  ref={(node) => {
                    values.current[index] = node;
                  }}
                >
                  {result.after.text}
                </span>
              </span>
              <span className="bench-change">{result.change}</span>
            </li>
          ))}
        </ul>
      </Pane>
    </div>
  );
}
