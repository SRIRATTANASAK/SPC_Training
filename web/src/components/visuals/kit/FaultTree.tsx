import React from 'react';
import { FONT, SvgShell } from './ResponsiveSvg';

// M8-VISUALS-2026-12-05 (V11): one-level fault tree — top event, one logic gate (AND / OR), input events.
// Gate shapes follow the usual FTA symbols: AND = flat base + round top, OR = curved base + pointed top.

/** greedy word wrap at spaces; `max` = characters per line (Thai combining marks count, so it errs on the safe side) */
export const wrapWords = (s: string, max: number) => {
  const lines: string[] = [];
  let cur = '';
  for (const word of s.split(' ')) {
    if (cur && (cur + ' ' + word).length > max) {
      lines.push(cur);
      cur = word;
    } else cur = cur ? `${cur} ${word}` : word;
  }
  if (cur) lines.push(cur);
  return lines;
};

const LINE = 15;

const Box: React.FC<{ x: number; y: number; w: number; lines: string[]; fill: string; stroke: string; ink: string; bold?: boolean }> = ({ x, y, w, lines, fill, stroke, ink, bold }) => (
  <g>
    <rect x={x} y={y} width={w} height={lines.length * LINE + 10} rx={5} fill={fill} stroke={stroke} strokeWidth="1.5" />
    {lines.map((t, k) => (
      <text key={k} x={x + w / 2} y={y + 17 + k * LINE} textAnchor="middle" fontSize={FONT} fontWeight={bold ? 700 : 400} fill={ink}>
        {t}
      </text>
    ))}
  </g>
);

export const FaultTreeSvg: React.FC<{
  w: number;
  title: string;
  head: string;
  top: string;
  gate: 'AND' | 'OR';
  gateNote: string;
  inputs: string[];
}> = ({ w, title, head, top, gate, gateNote, inputs }) => {
  const PAD = 6;
  const cx = w / 2;
  const topW = Math.min(w - 2 * PAD, 260);
  const topLines = wrapWords(top, Math.floor((topW - 10) / 6.4));
  const y0 = 22;
  const topH = topLines.length * LINE + 10;
  const gy = y0 + topH + 10;
  const gap = 6;
  const bw = (w - 2 * PAD - gap * (inputs.length - 1)) / inputs.length;
  const inLines = inputs.map((s) => wrapWords(s, Math.max(6, Math.floor((bw - 8) / 6.4))));
  const by = gy + 34 + 22;
  const bh = Math.max(...inLines.map((l) => l.length)) * LINE + 10;
  const bx = (i: number) => PAD + i * (bw + gap);
  const shape =
    gate === 'AND'
      ? `M${cx - 22},${gy + 34} L${cx - 22},${gy + 16} A22,16 0 0 1 ${cx + 22},${gy + 16} L${cx + 22},${gy + 34} Z`
      : `M${cx - 22},${gy + 34} Q${cx},${gy + 24} ${cx + 22},${gy + 34} Q${cx + 20},${gy + 10} ${cx},${gy} Q${cx - 20},${gy + 10} ${cx - 22},${gy + 34} Z`;
  return (
    <SvgShell w={w} h={by + bh + 6} title={title} data={{ gate, inputs: inputs.length }}>
      <text x={PAD} y={14} fontSize={FONT} fontWeight={700} fill="#0f172a">
        {head}
      </text>
      <Box x={cx - topW / 2} y={y0} w={topW} lines={topLines} fill="#fee2e2" stroke="#e11d48" ink="#881337" bold />
      <line x1={cx} x2={cx} y1={y0 + topH} y2={gy} stroke="#334155" strokeWidth="1.5" />
      <g data-gate={gate}>
        <path d={shape} fill={gate === 'AND' ? '#ede9fe' : '#fef3c7'} stroke={gate === 'AND' ? '#6d28d9' : '#b45309'} strokeWidth="1.8" />
        <text x={cx} y={gate === 'AND' ? gy + 30 : gy + 24} textAnchor="middle" fontSize={FONT} fontWeight={700} fill={gate === 'AND' ? '#4c1d95' : '#78350f'}>
          {gate}
        </text>
        <text x={cx + 28} y={gy + 22} fontSize={FONT} fontWeight={700} fill={gate === 'AND' ? '#6d28d9' : '#b45309'}>
          {gateNote}
        </text>
      </g>
      <line x1={cx} x2={cx} y1={gy + 34} y2={gy + 44} stroke="#334155" strokeWidth="1.5" />
      <line x1={bx(0) + bw / 2} x2={bx(inputs.length - 1) + bw / 2} y1={gy + 44} y2={gy + 44} stroke="#334155" strokeWidth="1.5" />
      {inputs.map((s, i) => (
        <g key={s} data-input={i + 1}>
          <line x1={bx(i) + bw / 2} x2={bx(i) + bw / 2} y1={gy + 44} y2={by} stroke="#334155" strokeWidth="1.5" />
          <Box x={bx(i)} y={by} w={bw} lines={inLines[i]} fill="#f8fafc" stroke="#64748b" ink="#0f172a" />
        </g>
      ))}
    </SvgShell>
  );
};
