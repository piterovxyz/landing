import { useEffect, useRef, useState } from 'react';
import type { Content, Result } from '../content/types.ts';

export function Results({ t, results }: { t: Content; results: Result[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <ul ref={ref} className={inView ? 'results in-view' : 'results'}>
      {results.map((result, index) => (
        <li key={`${result.before.value}-${result.after.value}`} className="result">
          <p className="result-head">
            <span>{result.label}</span>
            <span className="result-change">{result.change}</span>
          </p>
          <p className="result-value">
            <span className="visually-hidden">{t.before}: </span>
            {result.before.text}
          </p>
          <span className="bar bar-before" aria-hidden="true" />
          <p className="result-value">
            <span className="visually-hidden">{t.after}: </span>
            {result.after.text}
          </p>
          <span
            className="bar bar-after"
            aria-hidden="true"
            style={{
              width: `${(result.after.value / result.before.value) * 100}%`,
              animationDelay: `${0.15 + index * 0.25}s`,
            }}
          />
        </li>
      ))}
    </ul>
  );
}
