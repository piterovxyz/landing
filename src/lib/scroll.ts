type Frame = (viewportHeight: number) => void;

const frames = new Set<Frame>();
let pending = 0;

function tick() {
  pending = 0;
  const viewportHeight = window.innerHeight;
  for (const frame of frames) frame(viewportHeight);
}

function schedule() {
  if (!pending) pending = requestAnimationFrame(tick);
}

export function onScrollFrame(frame: Frame): () => void {
  frames.add(frame);
  if (frames.size === 1) {
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
  }
  schedule();
  return () => {
    frames.delete(frame);
    if (frames.size === 0) {
      removeEventListener('scroll', schedule);
      removeEventListener('resize', schedule);
    }
  };
}

export const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

export const easeOut = (value: number) => 1 - (1 - value) ** 3;

export function prefersReducedMotion() {
  return matchMedia('(prefers-reduced-motion: reduce)').matches;
}
