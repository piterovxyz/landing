import { type CSSProperties, useEffect, useState } from 'react';

const COURSES = [
  [3, 5, 4],
  [2, 4, 3, 3],
  [4, 3, 5],
  [3, 3, 2, 4],
  [5, 4, 3],
  [2, 3, 4, 3],
  [4, 5, 3],
  [3, 2, 4, 3],
];

let brickCount = 0;
const WALL = COURSES.map((course, row) => ({
  key: `course-${row}`,
  bricks: course.map((span, column) => ({
    key: `brick-${row}-${column}`,
    index: brickCount++,
    span,
  })),
}));

const TOTAL = brickCount;
const STATIC_PLACED = Math.round(TOTAL * 0.6);

const STEP_MS = 190;
const HOLD_MS = 2400;
const CLEAR_MS = 800;

type Phase = 'building' | 'done' | 'clearing';

function prefersReducedMotion() {
  return matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function BuildAnimation() {
  const [still] = useState(prefersReducedMotion);
  const [placed, setPlaced] = useState(still ? STATIC_PLACED : 0);
  const [phase, setPhase] = useState<Phase>('building');

  useEffect(() => {
    if (still) return;
    let timer: number;
    if (phase === 'building') {
      timer = window.setTimeout(
        () => {
          if (placed + 1 >= TOTAL) setPhase('done');
          setPlaced(placed + 1);
        },
        placed === 0 ? 700 : STEP_MS,
      );
    } else if (phase === 'done') {
      timer = window.setTimeout(() => setPhase('clearing'), HOLD_MS);
    } else {
      timer = window.setTimeout(() => {
        setPlaced(0);
        setPhase('building');
      }, CLEAR_MS);
    }
    return () => window.clearTimeout(timer);
  }, [still, placed, phase]);

  return (
    <div className={phase === 'clearing' ? 'wall is-clearing' : 'wall'} aria-hidden="true">
      {WALL.map((course) => (
        <div key={course.key} className="course">
          {course.bricks.map((brick) => {
            const className = [
              'brick',
              brick.index < placed && 'is-placed',
              !still && phase === 'building' && brick.index === placed - 1 && 'is-current',
            ]
              .filter(Boolean)
              .join(' ');
            return (
              <span
                key={brick.key}
                className={className}
                style={{ '--span': brick.span } as CSSProperties}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
