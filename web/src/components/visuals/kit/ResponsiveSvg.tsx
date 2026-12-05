import React from 'react';

// Draw the same figure at a phone width (< 640 px) and a wide width, optionally a tablet width
// (640–1023 px) — keeps SVG text ≥ 11 px at 375 and ≥ 12 px at 1520 (same pattern as SpcChartResponsive).
export const NARROW = 300;
export const COLUMN = 380;
export const STACKED = 880;
export const STACKED_MID = 560;

export const ResponsiveSvg: React.FC<{ wide: number; mid?: number; render: (w: number) => React.ReactNode }> = ({ wide, mid, render }) => (
  <>
    <div className="sm:hidden">{render(NARROW)}</div>
    {mid !== undefined ? (
      <>
        <div className="hidden sm:block lg:hidden">{render(mid)}</div>
        <div className="hidden lg:block">{render(wide)}</div>
      </>
    ) : (
      <div className="hidden sm:block">{render(wide)}</div>
    )}
  </>
);

export const FONT = 12;

/** shared <svg> shell: role=img + Thai title + checker metadata */
export const SvgShell: React.FC<{ w: number; h: number; title: string; data?: Record<string, string | number>; children: React.ReactNode }> = ({
  w,
  h,
  title,
  data = {},
  children,
}) => (
  <svg
    viewBox={`0 0 ${w} ${h}`}
    preserveAspectRatio="xMidYMid meet"
    className="block w-full h-auto"
    role="img"
    {...Object.fromEntries(Object.entries(data).map(([k, v]) => [`data-${k.toLowerCase()}`, String(v)]))}
  >
    <title>{title}</title>
    {children}
  </svg>
);
