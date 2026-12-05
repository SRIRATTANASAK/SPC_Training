import React from 'react';
import { FONT, SvgShell } from './ResponsiveSvg';

// M6-VISUALS-2026-12-05: attribute control chart (p / np / c / u) with per-point limits.
// kit/SpcChart only takes one UCL/LCL value, so staircase limits (UCLᵢ from nᵢ) need this primitive.
// Every limit is passed in by the caller after being computed from the data; LCL is given RAW
// (may be negative) and drawn clamped at 0 — the raw values stay in data-lcl-raw for the checker.

export const AttributeChart: React.FC<{
  w: number;
  title: string;
  points: number[];
  cl: number;
  /** one value (straight line) or one per point (staircase) */
  ucl: number | number[];
  lclRaw: number | number[];
  /** x labels under selected points (index → text) */
  xLabels?: Record<number, string>;
  headLines?: string[];
  decimals?: number;
  plotH?: number;
  /** label printed next to an out-of-control point */
  oocLabel?: (i: number) => string;
  /** strike-through badge "ใช้ผิด ✕" for a deliberately wrong chart */
  wrongBadge?: string;
  /** extra points to ring (e.g. hidden defect) with their own label */
  marks?: { i: number; label: string; color: string }[];
  step?: number;
  data?: Record<string, string | number>;
}> = ({ w, title, points, cl, ucl, lclRaw, xLabels = {}, headLines = [], decimals = 3, plotH = 120, oocLabel, wrongBadge, marks = [], step, data = {} }) => {
  const show = (k: number) => step === undefined || step >= k;
  const k = points.length;
  const U = points.map((_, i) => (Array.isArray(ucl) ? ucl[i] : ucl));
  const Lr = points.map((_, i) => (Array.isArray(lclRaw) ? lclRaw[i] : lclRaw));
  const L = Lr.map((v) => Math.max(0, v));
  const ooc = points.map((v, i) => v > U[i] || (L[i] > 0 && v < L[i]));
  const PAD_L = 6;
  const LAB = 92;
  const top = headLines.length * 16 + 22;
  const plotW = w - PAD_L - LAB;
  const y1 = Math.max(...U, ...points) * 1.1;
  const sy = (v: number) => top + plotH - (v / y1) * plotH;
  const dx = plotW / k;
  const sx = (i: number) => PAD_L + dx * (i + 0.5);
  const h = top + plotH + 22;
  const stair = (vals: number[]) =>
    vals.map((v, i) => `${i === 0 ? 'M' : 'L'}${(PAD_L + dx * i).toFixed(1)},${sy(v).toFixed(1)} L${(PAD_L + dx * (i + 1)).toFixed(1)},${sy(v).toFixed(1)}`).join(' ');
  const staircase = Array.isArray(ucl);
  const lastU = U[k - 1];
  const fmt = (v: number) => v.toFixed(decimals);
  return (
    <SvgShell
      w={w}
      h={h}
      title={title}
      data={{
        ...data,
        cl: cl,
        ucl: JSON.stringify(U),
        'lcl-raw': JSON.stringify(Lr),
        'lcl-neg': Lr.filter((v) => v < 0).length,
        ooc: JSON.stringify(ooc.flatMap((o, i) => (o ? [i] : []))),
        points: JSON.stringify(points),
      }}
    >
      {headLines.map((t, i) => (
        <text key={t} x={PAD_L} y={14 + i * 16} fontSize={FONT} fontWeight={700} fill="#0f172a">
          {t}
        </text>
      ))}
      {wrongBadge && (
        <g data-wrong="">
          <rect x={w - 86} y={headLines.length * 16 + 1} width={82} height={17} rx={3} fill="#e11d48" />
          <text x={w - 45} y={headLines.length * 16 + 14} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#fff">
            {wrongBadge}
          </text>
        </g>
      )}
      <rect x={PAD_L} y={top} width={plotW} height={plotH} fill="#f8fafc" stroke="#cbd5e1" />
      {show(3) && (
        <g data-limits="">
          <path d={stair(U)} fill="none" stroke="#e11d48" strokeWidth="1.5" strokeDasharray={staircase ? undefined : '5 3'} />
          <path d={stair(L)} fill="none" stroke="#e11d48" strokeWidth="1.5" strokeDasharray="5 3" />
          <text x={PAD_L + plotW + 4} y={sy(lastU) + 4} fontSize={FONT} fontWeight={700} fill="#be123c">
            {staircase ? 'UCLᵢ' : `UCL ${fmt(lastU)}`}
          </text>
          <text x={PAD_L + plotW + 4} y={sy(0) + 4} fontSize={FONT} fontWeight={700} fill="#be123c">
            {L.some((v) => v > 0) ? 'LCLᵢ ≥ 0' : 'LCL = 0'}
          </text>
        </g>
      )}
      {show(2) && (
        <g data-cl="">
          <line x1={PAD_L} x2={PAD_L + plotW} y1={sy(cl)} y2={sy(cl)} stroke="#059669" strokeWidth="1.5" />
          <text x={PAD_L + plotW + 4} y={Math.min(sy(cl) + 4, sy(0) - 12)} fontSize={FONT} fontWeight={700} fill="#047857">
            CL {fmt(cl)}
          </text>
        </g>
      )}
      {show(1) && (
        <g data-series="">
          <polyline points={points.map((v, i) => `${sx(i).toFixed(1)},${sy(v).toFixed(1)}`).join(' ')} fill="none" stroke="#0369a1" strokeWidth="1.2" />
          {points.map((v, i) => {
            const bad = show(4) && ooc[i];
            return <circle key={i} data-pt={i} data-ooc={ooc[i] ? 1 : 0} cx={sx(i)} cy={sy(v)} r={bad ? 4.4 : 2.8} fill={bad ? '#e11d48' : '#0369a1'} stroke="#fff" strokeWidth="1" />;
          })}
        </g>
      )}
      {show(4) &&
        points.map((v, i) =>
          ooc[i] && oocLabel ? (
            <text key={`o${i}`} x={Math.min(Math.max(sx(i), PAD_L + 40), PAD_L + plotW - 40)} y={Math.max(sy(v) - 8, top - 6)} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#be123c">
              {oocLabel(i)}
            </text>
          ) : null,
        )}
      {show(4) &&
        marks.map((m) => (
          <g key={`m${m.i}`} data-mark={m.i}>
            <circle cx={sx(m.i)} cy={sy(points[m.i])} r={7} fill="none" stroke={m.color} strokeWidth="2" />
            <text x={Math.min(Math.max(sx(m.i), PAD_L + 44), PAD_L + plotW - 44)} y={Math.max(sy(points[m.i]) - 11, top - 6)} textAnchor="middle" fontSize={FONT} fontWeight={700} fill={m.color}>
              {m.label}
            </text>
          </g>
        ))}
      {Object.entries(xLabels).map(([i, t]) => (
        <text key={i} x={sx(Number(i))} y={top + plotH + 15} textAnchor="middle" fontSize={FONT} fill="#334155">
          {t}
        </text>
      ))}
    </SvgShell>
  );
};
