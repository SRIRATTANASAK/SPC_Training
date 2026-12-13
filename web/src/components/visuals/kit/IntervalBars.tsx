import React from 'react';
import { FONT, SvgShell } from './ResponsiveSvg';
import { uiT } from '../../../lib/uiI18n';

// V5: horizontal confidence-interval bars against the true mean.
export interface Interval {
  lo: number;
  hi: number;
  center: number;
}

export const IntervalBars: React.FC<{
  w: number;
  title: string;
  intervals: Interval[];
  mu: number;
  xDomain: [number, number];
  ticks: number[];
  headLines?: string[];
  step?: number;
  data?: Record<string, string | number>;
}> = ({ w, title, intervals, mu, xDomain: [x0, x1], ticks, headLines = [], step, data }) => {
  const show = (k: number) => step === undefined || step >= k;
  const PAD = 34;
  const top = headLines.length * 16 + 22;
  const rowH = 11;
  const base = top + intervals.length * rowH + 6;
  const h = base + 22;
  const sx = (x: number) => PAD + ((x - x0) / (x1 - x0)) * (w - PAD - 10);
  return (
    <SvgShell w={w} h={h} title={title} data={data}>
      {headLines.map((t, i) => (
        <text key={t} x={4} y={14 + i * 16} fontSize={FONT} fontWeight={700} fill="#0f172a">
          {t}
        </text>
      ))}
      {show(1) &&
        intervals.map((iv, i) => {
          const miss = iv.hi < mu || iv.lo > mu;
          const y = top + i * rowH + rowH / 2;
          const c = show(3) && miss ? '#e11d48' : '#0369a1';
          return (
            <g key={i} data-interval={i} data-miss={miss ? 1 : 0}>
              <line x1={sx(iv.lo)} x2={sx(iv.hi)} y1={y} y2={y} stroke={c} strokeWidth={show(3) && miss ? 3 : 2} />
              <circle cx={sx(iv.center)} cy={y} r="2.4" fill={c} />
            </g>
          );
        })}
      {show(2) && (
        <g data-mu={mu}>
          <line x1={sx(mu)} x2={sx(mu)} y1={top - 4} y2={base} stroke="#059669" strokeWidth="2" />
          <text x={sx(mu)} y={top - 8} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#047857">
            {uiT('μ จริง = {0}', mu)}
          </text>
        </g>
      )}
      <line x1={PAD} x2={w - 10} y1={base} y2={base} stroke="#64748b" />
      {ticks.map((t) => (
        <text key={t} x={sx(t)} y={base + 16} textAnchor="middle" fontSize={FONT} fill="#334155">
          {t}
        </text>
      ))}
    </SvgShell>
  );
};
