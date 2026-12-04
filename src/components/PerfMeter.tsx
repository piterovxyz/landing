import { useEffect, useState } from 'react';
import type { Content } from '../content/types.ts';

const WINDOW_MS = 250;
const SETTLE_MS = 400;
const SAMPLES = 24;

function measureLoad() {
  const [navigation] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
  if (!navigation?.loadEventEnd) return null;
  const entries = [
    navigation,
    ...performance.getEntriesByType('resource'),
  ] as PerformanceResourceTiming[];
  const bytes = entries.reduce((sum, entry) => sum + (entry.encodedBodySize || 0), 0);
  return {
    ms: Math.round(navigation.loadEventEnd - navigation.startTime),
    kb: Math.round(bytes / 1024),
  };
}

function Trace({ values }: { values: number[] }) {
  const points = values
    .map((value, index) => {
      const x = values.length > 1 ? (index / (values.length - 1)) * 40 : 40;
      const y = 11 - (Math.min(value, 120) / 120) * 10;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
  return (
    <svg className="perf-trace" viewBox="0 0 40 12" aria-hidden="true">
      <polyline points={points} />
    </svg>
  );
}

export function PerfMeter({ t }: { t: Content }) {
  const [load, setLoad] = useState<{ ms: number; kb: number } | null>(null);
  const [fps, setFps] = useState<number[]>([]);

  useEffect(() => {
    const result = measureLoad();
    if (result) {
      setLoad(result);
      return;
    }
    const onLoad = () => setTimeout(() => setLoad(measureLoad()), 0);
    addEventListener('load', onLoad, { once: true });
    return () => removeEventListener('load', onLoad);
  }, []);

  useEffect(() => {
    let frame = 0;
    let frames = 0;
    let windowStart = 0;
    let lastScroll = 0;

    const loop = (now: number) => {
      frames += 1;
      if (!windowStart) windowStart = now;
      const elapsed = now - windowStart;
      if (elapsed >= WINDOW_MS) {
        const value = Math.round((frames * 1000) / elapsed);
        setFps((previous) => [...previous.slice(1 - SAMPLES), value]);
        frames = 0;
        windowStart = now;
      }
      if (now - lastScroll < SETTLE_MS) {
        frame = requestAnimationFrame(loop);
      } else {
        frame = 0;
        frames = 0;
        windowStart = 0;
      }
    };

    const onScroll = () => {
      lastScroll = performance.now();
      if (!frame) frame = requestAnimationFrame(loop);
    };

    addEventListener('scroll', onScroll, { passive: true });
    return () => {
      removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const current = fps.at(-1);

  return (
    <span className="status-item perf" title={t.ui.perf.title}>
      <span className="perf-load">
        {t.ui.perf.load} {load ? `${load.ms} ms · ${load.kb} KB` : '··'}
      </span>
      <span className="perf-fps">
        <Trace values={fps} />
        {current ?? '--'} {t.ui.perf.fps}
      </span>
    </span>
  );
}
