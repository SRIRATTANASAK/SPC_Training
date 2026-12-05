import React from 'react';
import { FONT, SvgShell } from './ResponsiveSvg';

// M8-VISUALS-2026-12-05 (V17): one capability index on one linear scale (a flat "gauge").
// One scale = one index: Ppk and Cpk are drawn as separate rows, never as one needle moving between them.

export interface ScaleMarker {
  key: string;
  v: number;
  label: string;
  tone: 'bad' | 'warn' | 'good';
  /** label row: above or below the track */
  above: boolean;
}

const TONE = { bad: '#e11d48', warn: '#d97706', good: '#059669' };

export const IndexScale: React.FC<{
  w: number;
  title: string;
  head: string;
  max: number;
  thresholds: number[];
  thresholdLabel: string;
  markers: ScaleMarker[];
  /** draw an arrow along the track between two markers of THIS index */
  arrow?: [string, string];
  data?: Record<string, string | number>;
}> = ({ w, title, head, max, thresholds, thresholdLabel, markers, arrow, data = {} }) => {
  const PAD = 12;
  const sx = (v: number) => PAD + (Math.min(v, max) / max) * (w - 2 * PAD);
  const ty = 54;
  const h = ty + 68;
  const anchor = (x: number) => (x < PAD + 46 ? 'start' : x > w - PAD - 46 ? 'end' : 'middle');
  const lx = (x: number) => (anchor(x) === 'start' ? Math.max(x - 6, 2) : anchor(x) === 'end' ? Math.min(x + 6, w - 2) : x);
  const byKey = Object.fromEntries(markers.map((m) => [m.key, m]));
  return (
    <SvgShell w={w} h={h} title={title} data={{ ...data, markers: JSON.stringify(markers.map((m) => [m.key, m.v])) }}>
      <text x={PAD - 6} y={14} fontSize={FONT} fontWeight={700} fill="#0f172a">
        {head}
      </text>
      <rect x={PAD} y={ty - 5} width={w - 2 * PAD} height={10} rx={5} fill="#e2e8f0" />
      <rect x={sx(Math.min(...thresholds))} y={ty - 5} width={sx(max) - sx(Math.min(...thresholds))} height={10} rx={0} fill="#d1fae5" />
      {[0, 1, 2, 3].filter((t) => t <= max).map((t) => (
        <text key={t} x={sx(t)} y={ty + 19} textAnchor={t === 0 ? 'start' : t === max ? 'end' : 'middle'} fontSize={FONT} fill="#64748b">
          {t}
        </text>
      ))}
      {thresholds.map((t) => (
        <line key={t} data-threshold={t} x1={sx(t)} x2={sx(t)} y1={ty - 12} y2={ty + 8} stroke="#334155" strokeWidth="1.5" strokeDasharray="3 2" />
      ))}
      <text x={w / 2} y={h - 8} textAnchor="middle" fontSize={FONT} fill="#334155">
        {thresholdLabel}
      </text>
      {arrow && byKey[arrow[0]] && byKey[arrow[1]] && (
        <g data-arrow={`${arrow[0]}-${arrow[1]}`}>
          {/* marker id carries the drawn width: ResponsiveSvg renders a phone and a wide copy, and a shared id would resolve to the hidden copy */}
          <defs>
            <marker id={`ia-${arrow.join('-')}-${w}`} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 z" fill="#059669" />
            </marker>
          </defs>
          <line x1={sx(byKey[arrow[0]].v) + 6} x2={sx(byKey[arrow[1]].v) - 8} y1={ty} y2={ty} stroke="#059669" strokeWidth="2.5" markerEnd={`url(#ia-${arrow.join('-')}-${w})`} />
        </g>
      )}
      {markers.map((m) => {
        const x = sx(m.v);
        return (
          <g key={m.key} data-marker={m.key}>
            <circle cx={x} cy={ty} r={6} fill={TONE[m.tone]} stroke="#fff" strokeWidth="1.5" />
            <text x={lx(x)} y={m.above ? ty - 16 : ty + 36} textAnchor={anchor(x)} fontSize={FONT} fontWeight={700} fill={TONE[m.tone]}>
              {m.label}
            </text>
          </g>
        );
      })}
    </SvgShell>
  );
};
