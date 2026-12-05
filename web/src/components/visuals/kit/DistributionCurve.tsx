import React from 'react';
import { FONT, SvgShell } from './ResponsiveSvg';
import { normPdf, tPdf } from './stats';

// One panel: Normal / Student-t curves, shaded areas under a chosen curve, vertical markers.
export interface Curve {
  kind: 'normal' | 't';
  mu?: number;
  sd?: number;
  df?: number;
  color: string;
  label: string;
  dashed?: boolean;
  /** step at which this curve appears */
  step?: number;
}
export interface Shade {
  curve: number;
  from: number;
  to: number;
  color: string;
  label?: string;
  /** label anchor x (data units) */
  labelX?: number;
  step?: number;
  /** checker: the area this shade represents */
  area?: number;
  id?: string;
}
export interface Marker {
  x: number;
  label: string;
  color: string;
  dashed?: boolean;
  step?: number;
  /** label row (0 = just above the plot, 1 = one row higher) */
  row?: number;
}

export const curvePdf = (c: Curve) => (x: number) =>
  c.kind === 't' ? tPdf((x - (c.mu ?? 0)) / (c.sd ?? 1), c.df ?? 30) / (c.sd ?? 1) : normPdf(x, c.mu ?? 0, c.sd ?? 1);

interface Props {
  w: number;
  title: string;
  xDomain: [number, number];
  curves: Curve[];
  shades?: Shade[];
  markers?: Marker[];
  ticks?: number[];
  tickFmt?: (v: number) => string;
  axisLabel?: string;
  plotH?: number;
  headLines?: string[];
  step?: number;
  data?: Record<string, string | number>;
}

export const DistributionCurve: React.FC<Props> = ({
  w,
  title,
  xDomain: [x0, x1],
  curves,
  shades = [],
  markers = [],
  ticks = [],
  tickFmt = (v) => String(v),
  axisLabel,
  plotH = 130,
  headLines = [],
  step,
  data,
}) => {
  const show = (k?: number) => step === undefined || k === undefined || step >= k;
  const PAD = 10;
  const headH = headLines.length * 16;
  const rows = Math.max(0, ...markers.map((m) => m.row ?? 0)) + 1;
  const markTop = headH + 6 + rows * 15;
  const top = markTop + 4;
  const base = top + plotH;
  const h = base + 22 + (axisLabel ? 16 : 0) + 4;
  const sx = (x: number) => PAD + ((x - x0) / (x1 - x0)) * (w - 2 * PAD);
  const fns = curves.map(curvePdf);
  let ymax = 0;
  for (let i = 0; i <= 200; i++) {
    const x = x0 + ((x1 - x0) * i) / 200;
    fns.forEach((f) => (ymax = Math.max(ymax, f(x))));
  }
  const sy = (y: number) => base - (y / (ymax * 1.05)) * plotH;
  const path = (f: (x: number) => number, a: number, b: number, closed: boolean) => {
    const n = 120;
    const pts: string[] = [];
    for (let i = 0; i <= n; i++) {
      const x = a + ((b - a) * i) / n;
      pts.push(`${sx(x).toFixed(1)},${sy(f(x)).toFixed(1)}`);
    }
    return closed ? `M${sx(a).toFixed(1)},${base} L${pts.join(' L')} L${sx(b).toFixed(1)},${base} Z` : `M${pts.join(' L')}`;
  };
  const clampLabel = (x: number, text: string) => {
    const half = (text.length * 6.4) / 2;
    return Math.min(Math.max(sx(x), PAD + half), w - PAD - half);
  };
  return (
    <SvgShell w={w} h={h} title={title} data={data}>
      {headLines.map((t, i) => (
        <text key={t} x={PAD} y={14 + i * 16} fontSize={FONT} fontWeight={700} fill="#0f172a">
          {t}
        </text>
      ))}
      {shades.map(
        (s, i) =>
          show(s.step) && (
            <g key={i} data-shade={s.id ?? i} data-area={s.area}>
              <path d={path(fns[s.curve], Math.max(s.from, x0), Math.min(s.to, x1), true)} fill={s.color} fillOpacity="0.45" />
              {s.label && (
                <text
                  x={clampLabel(s.labelX ?? (Math.max(s.from, x0) + Math.min(s.to, x1)) / 2, s.label)}
                  y={base - 6}
                  textAnchor="middle"
                  fontSize={FONT}
                  fontWeight={700}
                  fill="#0f172a"
                >
                  {s.label}
                </text>
              )}
            </g>
          ),
      )}
      {curves.map(
        (c, i) =>
          show(c.step) && (
            <path key={i} data-curve={c.label} d={path(fns[i], x0, x1, false)} fill="none" stroke={c.color} strokeWidth="2.2" strokeDasharray={c.dashed ? '6 4' : undefined} />
          ),
      )}
      <line x1={PAD} x2={w - PAD} y1={base} y2={base} stroke="#64748b" strokeWidth="1.2" />
      {ticks.map((t) => (
        <g key={t}>
          <line x1={sx(t)} x2={sx(t)} y1={base} y2={base + 4} stroke="#64748b" />
          <text x={sx(t)} y={base + 17} textAnchor="middle" fontSize={FONT} fill="#334155">
            {tickFmt(t)}
          </text>
        </g>
      ))}
      {axisLabel && (
        <text x={w / 2} y={base + 34} textAnchor="middle" fontSize={FONT} fill="#475569">
          {axisLabel}
        </text>
      )}
      {markers.map(
        (m, i) =>
          show(m.step) && (
            <g key={i} data-marker={m.x}>
              <line x1={sx(m.x)} x2={sx(m.x)} y1={top} y2={base} stroke={m.color} strokeWidth="1.8" strokeDasharray={m.dashed ? '5 3' : undefined} />
              <text x={clampLabel(m.x, m.label)} y={markTop - (m.row ?? 0) * 15} textAnchor="middle" fontSize={FONT} fontWeight={700} fill={m.color}>
                {m.label}
              </text>
            </g>
          ),
      )}
      {curves.map(
        (c, i) =>
          show(c.step) &&
          c.label && (
            <text key={`l${i}`} x={clampLabel(c.mu ?? 0, c.label)} y={Math.max(sy(ymax) + 14, top + 14)} textAnchor="middle" fontSize={FONT} fontWeight={700} fill={c.color}>
              {c.label}
            </text>
          ),
      )}
    </SvgShell>
  );
};
