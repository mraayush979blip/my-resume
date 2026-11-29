import type { MouseEvent, ReactNode } from 'react';

/** quarter-circle around the top-right corner (100,0) with a rippling rim; `phase` moves the ripples */
function cornerBlob(phase: number) {
  const pts: string[] = [];
  const steps = 40;
  for (let k = 0; k <= steps; k++) {
    const a = Math.PI / 2 + (k / steps) * (Math.PI / 2); // from straight down to straight left
    const r = 74 + 5 * Math.sin(a * 7 + phase);
    pts.push(`${(100 + r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a)).toFixed(1)}`);
  }
  return `M100,0 L${pts.join(' L')} Z`;
}
const BLOB_A = cornerBlob(0);
const BLOB_B = cornerBlob(Math.PI);

/**
 * A small rippling blob tucked into a top corner of the screen, holding an icon.
 * `tucked` slides it up out of view (used while scrolling down on phones).
 */
export default function CornerWave({
  side,
  label,
  onClick,
  children,
  tucked = false,
  className = '',
  expanded,
}: {
  side: 'left' | 'right';
  label: string;
  onClick: (e: MouseEvent<HTMLButtonElement>) => void;
  children: ReactNode;
  tucked?: boolean;
  className?: string;
  expanded?: boolean;
}) {
  const left = side === 'left';
  return (
    <button
      onClick={onClick}
      aria-label={label}
      aria-expanded={expanded}
      className={`group fixed top-0 z-[60] size-[86px] transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] focus-visible:outline-none ${
        left ? 'left-0 origin-top-left' : 'right-0 origin-top-right'
      } ${tucked ? '-translate-y-[115%]' : 'translate-y-0 hover:scale-110 focus-visible:scale-110'} ${className}`}
    >
      <svg
        viewBox="0 0 100 100"
        className={`absolute inset-0 size-full overflow-visible drop-shadow-[0_6px_14px_rgb(0_0_0/0.25)] ${left ? '-scale-x-100' : ''}`}
        aria-hidden
      >
        <path d={BLOB_A} fill="var(--ink)">
          <animate
            attributeName="d"
            dur="5s"
            repeatCount="indefinite"
            values={`${BLOB_A};${BLOB_B};${BLOB_A}`}
            calcMode="spline"
            keySplines="0.45 0 0.55 1;0.45 0 0.55 1"
          />
        </path>
      </svg>
      <span className={`absolute top-[18px] grid size-6 place-items-center text-paper ${left ? 'left-[18px]' : 'right-[18px]'}`}>
        {children}
      </span>
    </button>
  );
}
