import React from 'react';
import { FONT, SvgShell } from './ResponsiveSvg';

// M9-VISUALS-2026-12-05 (V4, V12): one bullseye target with measurement dots.
// Reason for a kit file: the same target is drawn 2× in V4 (EV / AV) and 4× in V12 (accuracy × precision).
// Dot positions are given in target radii (−1…1 from the centre), so the pattern is the same at every size.

export interface TargetDot {
  x: number;
  y: number;
  /** colour of this dot (e.g. per appraiser) */
  c?: string;
}

export const BullseyeSvg: React.FC<{
  title: string;
  dots: TargetDot[];
  /** optional short labels drawn near a cluster centre, e.g. appraiser A/B/C */
  tags?: { x: number; y: number; text: string; c: string }[];
  size?: number;
  data?: Record<string, string | number>;
}> = ({ title, dots, tags = [], size = 140, data = {} }) => {
  const c = size / 2;
  const R = size / 2 - 6;
  return (
    <SvgShell w={size} h={size} title={title} data={{ dots: dots.length, ...data }}>
      {[1, 0.72, 0.44, 0.18].map((k, i) => (
        <circle key={k} cx={c} cy={c} r={R * k} fill={i % 2 === 0 ? '#f1f5f9' : '#ffffff'} stroke="#94a3b8" strokeWidth="1" />
      ))}
      <line x1={c - R} x2={c + R} y1={c} y2={c} stroke="#cbd5e1" strokeWidth="0.8" />
      <line x1={c} x2={c} y1={c - R} y2={c + R} stroke="#cbd5e1" strokeWidth="0.8" />
      <circle cx={c} cy={c} r={3} fill="#e11d48" />
      {dots.map((d, i) => (
        <circle key={i} cx={c + d.x * R} cy={c + d.y * R} r={4.2} fill={d.c ?? '#0369a1'} fillOpacity="0.85" stroke="#fff" strokeWidth="1" />
      ))}
      {tags.map((t) => (
        <text key={t.text} x={c + t.x * R} y={c + t.y * R} textAnchor="middle" fontSize={FONT} fontWeight={700} fill={t.c}>
          {t.text}
        </text>
      ))}
    </SvgShell>
  );
};
