import React from 'react';
import { FONT, SvgShell } from './ResponsiveSvg';

// V1–V3: a population drawn as a grid of units; picked units are filled and outlined.
export interface Unit {
  /** group index (stratum) — colours the unit */
  group?: number;
  picked?: boolean;
}

const GROUP_COLORS = ['#bae6fd', '#fde68a', '#bbf7d0', '#fbcfe8'];
const GROUP_STROKE = ['#0369a1', '#b45309', '#047857', '#be185d'];

export const SamplingDiagram: React.FC<{
  w: number;
  title: string;
  units: Unit[];
  cols: number;
  headLines?: string[];
  footLines?: string[];
  /** label to the left of each group row band (stratified) */
  groupLabels?: string[];
  step?: number;
  data?: Record<string, string | number>;
}> = ({ w, title, units, cols, headLines = [], footLines = [], groupLabels, step, data }) => {
  const show = (k: number) => step === undefined || step >= k;
  const labW = groupLabels ? Math.min(110, w * 0.34) : 0;
  const PAD = 6;
  const cell = Math.min(22, (w - 2 * PAD - labW) / cols);
  const rows = Math.ceil(units.length / cols);
  const top = headLines.length * 16 + 8;
  const gridH = rows * cell;
  const h = top + gridH + 8 + footLines.length * 16 + 4;
  const x0 = PAD + labW + (w - 2 * PAD - labW - cols * cell) / 2;
  return (
    <SvgShell w={w} h={h} title={title} data={data}>
      {headLines.map((t, i) => (
        <text key={t} x={PAD} y={14 + i * 16} fontSize={FONT} fontWeight={700} fill="#0f172a">
          {t}
        </text>
      ))}
      {groupLabels &&
        groupLabels.map((g, gi) => {
          const idx = units.findIndex((u) => u.group === gi);
          const last = units.map((u) => u.group).lastIndexOf(gi);
          const r0 = Math.floor(idx / cols);
          const r1 = Math.floor(last / cols);
          return (
            <text key={g} x={PAD} y={top + ((r0 + r1 + 1) / 2) * cell + 4} fontSize={FONT} fontWeight={700} fill={GROUP_STROKE[gi % 4]}>
              {g}
            </text>
          );
        })}
      {units.map((u, i) => {
        const cx = x0 + (i % cols) * cell + cell / 2;
        const cy = top + Math.floor(i / cols) * cell + cell / 2;
        const g = u.group ?? 0;
        const picked = show(2) && u.picked;
        return (
          <g key={i} data-unit={i} data-picked={u.picked ? 1 : 0}>
            <circle
              cx={cx}
              cy={cy}
              r={cell * 0.36}
              fill={picked ? GROUP_STROKE[g % 4] : show(1) && u.group !== undefined ? GROUP_COLORS[g % 4] : '#e2e8f0'}
              stroke={picked ? '#0f172a' : '#94a3b8'}
              strokeWidth={picked ? 1.6 : 0.8}
            />
          </g>
        );
      })}
      {show(3) &&
        footLines.map((t, i) => (
          <text key={t} x={PAD} y={top + gridH + 20 + i * 16} fontSize={FONT} fill="#0f172a">
            {t}
          </text>
        ))}
    </SvgShell>
  );
};
