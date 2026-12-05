import React from 'react';

// ---------------------------------------------------------------------------
// SPC teaching kit — single-panel control chart primitive (static SVG, no animation)
// PILOT-VISUALS-2026-12-05: every limit drawn here is passed in by the caller after being
// computed from the plotted points (see helpers below). Nothing is hardcoded in this file.
// ---------------------------------------------------------------------------

/* ---------- math helpers (shared by Module5Visuals / Module6Visuals) ---------- */
export const mean = (a: number[]) => a.reduce((s, v) => s + v, 0) / a.length;
/** sample standard deviation (n − 1) */
export const sd = (a: number[]) => {
  const m = mean(a);
  return Math.sqrt(a.reduce((s, v) => s + (v - m) ** 2, 0) / (a.length - 1));
};
export const range = (a: number[]) => Math.max(...a) - Math.min(...a);
export const round = (v: number, d = 2) => Math.round(v * 10 ** d) / 10 ** d;

/** deterministic PRNG (mulberry32) so the teaching data is identical on every build */
const prng = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
/** k subgroups of size n: value = level(i) + sdWithin · N(0,1), rounded to `d` decimals */
export const makeSubgroups = (seed: number, k: number, n: number, level: (i: number) => number, sdWithin: number, d = 2) => {
  const r = prng(seed);
  const gauss = () => {
    const u = Math.max(r(), 1e-9);
    const v = r();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  };
  return Array.from({ length: k }, (_, i) => Array.from({ length: n }, () => round(level(i) + sdWithin * gauss(), d)));
};

/** individuals chart limits: CL = mean, σ = SD of the points, UCL/LCL = CL ± 3σ */
export const individualsLimits = (x: number[]) => {
  const cl = mean(x);
  const sigma = sd(x);
  return { cl, sigma, ucl: cl + 3 * sigma, lcl: cl - 3 * sigma };
};

/** longest run of consecutive points on one side of CL (returns 0-based from/to) */
export const longestRunOneSide = (x: number[], cl: number) => {
  let best = { len: 0, from: 0, to: 0, side: 0 };
  let len = 0;
  let side = 0;
  x.forEach((v, i) => {
    const s = Math.sign(v - cl);
    if (s !== 0 && s === side) len++;
    else {
      len = s !== 0 ? 1 : 0;
      side = s;
    }
    if (len > best.len) best = { len, from: i - len + 1, to: i, side };
  });
  return best;
};

/** longest strictly monotone run, counted in points */
export const longestTrend = (x: number[]) => {
  let best = { len: 1, from: 0, to: 0, dir: 0 };
  let len = 1;
  let dir = 0;
  for (let i = 1; i < x.length; i++) {
    const d = Math.sign(x[i] - x[i - 1]);
    if (d !== 0 && d === dir) len++;
    else {
      len = d !== 0 ? 2 : 1;
      dir = d;
    }
    if (len > best.len) best = { len, from: i - len + 1, to: i, dir };
  }
  return best;
};

/* ---------- chart primitive ---------- */
export interface SpcHighlight {
  /** 0-based slot index, inclusive */
  from: number;
  to: number;
  label: string;
}

export interface SpcChartProps {
  /** Thai text for the SVG <title> (screen-reader name) */
  title: string;
  points: number[];
  cl?: number;
  ucl?: number;
  lcl?: number;
  clLabel?: string;
  uclLabel?: string;
  lclLabel?: string;
  /** customer spec lines (drawn and labelled as spec, never as control limits) */
  specLines?: { lsl?: number; usl?: number };
  /** shade ±1σ / ±2σ / ±3σ bands (σ = (UCL − CL) / 3) */
  zones?: boolean;
  zoneLabels?: { c: string; b: string; a: string };
  highlight?: SpcHighlight;
  pointColor?: (v: number, i: number) => string | undefined;
  /** short lines printed above the plot */
  captionLines?: string[];
  yDomain?: [number, number];
  decimals?: number;
  /** viewBox width in user units */
  width?: number;
  plotHeight?: number;
  /** number of x slots (defaults to points.length) and the slot of the first point */
  slots?: number;
  firstSlot?: number;
  /** progressive reveal hook for a later animation pass; undefined = draw everything */
  step?: number;
  /** checker metadata: how the limits were computed + the raw data they came from */
  method?: string;
  rawData?: unknown;
}

const FONT = 12;
const LABEL_COL = 84;
const PAD_L = 8;

const fmt = (v: number, d: number) => v.toFixed(d);

/** X̄ (letter + U+0304) → <tspan> with an SVG overline; the combining mark renders offset in the site font */
const svgBars = (s: string): React.ReactNode =>
  s.split(/([A-Za-z]+̄)/).map((part, i) =>
    part.endsWith('̄') ? (
      <tspan key={i} textDecoration="overline">
        {part.slice(0, -1)}
      </tspan>
    ) : (
      part
    ),
  );

export const SpcChart: React.FC<SpcChartProps> = ({
  title,
  points,
  cl,
  ucl,
  lcl,
  clLabel = 'CL',
  uclLabel = 'UCL',
  lclLabel = 'LCL',
  specLines,
  zones,
  zoneLabels,
  highlight,
  pointColor,
  captionLines = [],
  yDomain,
  decimals = 2,
  width = 300,
  plotHeight = 140,
  slots,
  firstSlot = 0,
  step,
  method,
  rawData,
}) => {
  const show = (k: number) => step === undefined || step >= k;
  const nSlots = slots ?? points.length;

  const capH = captionLines.length * 16;
  const hlH = highlight ? 18 : 0;
  const top = 6 + capH + hlH;
  // zone labels live in their own gutter left of the plot so they never cover data points
  const gutter =
    zones && zoneLabels ? Math.max(...Object.values(zoneLabels).map((t) => t.length * 7)) + 8 : 0;
  const plotW = width - PAD_L - gutter - LABEL_COL - 4;
  // 16 units below the plot so a label sitting on the bottom edge (e.g. "LCL = 0") is never clipped
  const height = top + plotHeight + 16;

  const yVals = [...points];
  [cl, ucl, lcl, specLines?.lsl, specLines?.usl].forEach((v) => v !== undefined && yVals.push(v));
  let [y0, y1] = yDomain ?? [Math.min(...yVals), Math.max(...yVals)];
  if (!yDomain) {
    const pad = (y1 - y0) * 0.08 || 1;
    y0 -= pad;
    y1 += pad;
  }
  const sy = (v: number) => top + plotHeight - ((v - y0) / (y1 - y0)) * plotHeight;
  const dx = plotW / nSlots;
  const sx = (slot: number) => PAD_L + gutter + dx * (slot + 0.5);

  // right-hand labels with simple collision avoidance (min 14 units apart)
  type Lab = { key: string; v: number; text: string; color: string; y: number; minStep: number };
  const labels: Lab[] = [];
  if (show(1) && cl !== undefined) labels.push({ key: 'cl', v: cl, text: `${clLabel} ${fmt(cl, decimals)}`, color: '#047857', y: sy(cl), minStep: 1 });
  if (show(2) && ucl !== undefined) labels.push({ key: 'ucl', v: ucl, text: `${uclLabel} ${fmt(ucl, decimals)}`, color: '#be123c', y: sy(ucl), minStep: 2 });
  if (show(2) && lcl !== undefined)
    labels.push({ key: 'lcl', v: lcl, text: lcl === 0 ? `${lclLabel} = 0` : `${lclLabel} ${fmt(lcl, decimals)}`, color: '#be123c', y: sy(lcl), minStep: 2 });
  if (show(2) && specLines?.usl !== undefined) labels.push({ key: 'usl', v: specLines.usl, text: `USL ${fmt(specLines.usl, decimals)}`, color: '#b45309', y: sy(specLines.usl), minStep: 2 });
  if (show(2) && specLines?.lsl !== undefined) labels.push({ key: 'lsl', v: specLines.lsl, text: `LSL ${fmt(specLines.lsl, decimals)}`, color: '#b45309', y: sy(specLines.lsl), minStep: 2 });
  labels.sort((a, b) => a.y - b.y);
  for (let i = 1; i < labels.length; i++) if (labels[i].y - labels[i - 1].y < 14) labels[i].y = labels[i - 1].y + 14;

  const sigma = cl !== undefined && ucl !== undefined ? (ucl - cl) / 3 : undefined;
  const plotX0 = PAD_L + gutter;
  const plotX1 = plotX0 + plotW;

  const hlX0 = highlight ? sx(firstSlot + highlight.from) - dx / 2 : 0;
  const hlX1 = highlight ? sx(firstSlot + highlight.to) + dx / 2 : 0;
  const hlCenter = highlight ? Math.min(Math.max((hlX0 + hlX1) / 2, plotX0 + 70), plotX1 - 70) : 0;

  const linePts = points.map((v, i) => `${sx(firstSlot + i).toFixed(1)},${sy(v).toFixed(1)}`).join(' ');

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMid meet"
      className="block w-full h-auto"
      role="img"
      data-spc-chart=""
      data-method={method}
      data-raw={rawData !== undefined ? JSON.stringify(rawData) : undefined}
      data-points={JSON.stringify(points)}
    >
      <title>{title}</title>

      {captionLines.map((t, i) => (
        <text key={t} x={PAD_L} y={6 + 12 + i * 16} fontSize={FONT} fontWeight={700} fill="#0f172a">
          {svgBars(t)}
        </text>
      ))}

      {/* plot frame */}
      <rect x={plotX0} y={top} width={plotW} height={plotHeight} fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />

      {/* zones: three equal-height bands per side (1σ each) */}
      {show(3) && zones && sigma !== undefined && cl !== undefined && (
        <g data-zones="">
          {[
            { k: 3, fill: '#fee2e2' },
            { k: 2, fill: '#fef3c7' },
            { k: 1, fill: '#dcfce7' },
          ].map(({ k, fill }) => (
            <rect
              key={k}
              x={plotX0}
              y={sy(cl + k * sigma)}
              width={plotW}
              height={sy(cl - k * sigma) - sy(cl + k * sigma)}
              fill={fill}
            />
          ))}
          {[1, 2, -1, -2].map((k) => (
            <line key={k} x1={plotX0} x2={plotX1} y1={sy(cl + k * sigma)} y2={sy(cl + k * sigma)} stroke="#94a3b8" strokeWidth="0.8" strokeDasharray="2 3" />
          ))}
          {zoneLabels &&
            (
              [
                ['c', 0.5],
                ['b', 1.5],
                ['a', 2.5],
              ] as const
            ).map(([z, k]) => (
              <g key={z}>
                <text x={PAD_L} y={sy(cl + k * sigma) + 4} fontSize={FONT} fontWeight={700} fill="#334155">
                  {zoneLabels[z]}
                </text>
                <text x={PAD_L} y={sy(cl - k * sigma) + 4} fontSize={FONT} fontWeight={700} fill="#64748b">
                  {z.toUpperCase()}
                </text>
              </g>
            ))}
        </g>
      )}

      {/* highlight band */}
      {show(4) && highlight && (
        <g data-highlight="">
          <rect x={hlX0} y={top} width={hlX1 - hlX0} height={plotHeight} fill="#f59e0b" fillOpacity="0.18" stroke="#d97706" strokeWidth="1" strokeDasharray="3 2" />
          <text x={hlCenter} y={top - 5} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#b45309">
            {highlight.label}
          </text>
        </g>
      )}

      {/* spec lines (customer) */}
      {show(2) && specLines?.usl !== undefined && (
        <line data-line="usl" data-value={specLines.usl} x1={plotX0} x2={plotX1} y1={sy(specLines.usl)} y2={sy(specLines.usl)} stroke="#d97706" strokeWidth="2" strokeDasharray="8 4" />
      )}
      {show(2) && specLines?.lsl !== undefined && (
        <line data-line="lsl" data-value={specLines.lsl} x1={plotX0} x2={plotX1} y1={sy(specLines.lsl)} y2={sy(specLines.lsl)} stroke="#d97706" strokeWidth="2" strokeDasharray="8 4" />
      )}

      {/* control limits */}
      {show(2) && ucl !== undefined && (
        <line data-line="ucl" data-value={ucl} x1={plotX0} x2={plotX1} y1={sy(ucl)} y2={sy(ucl)} stroke="#e11d48" strokeWidth="1.6" strokeDasharray="5 3" />
      )}
      {show(2) && lcl !== undefined && (
        <line data-line="lcl" data-value={lcl} x1={plotX0} x2={plotX1} y1={sy(lcl)} y2={sy(lcl)} stroke="#e11d48" strokeWidth="1.6" strokeDasharray="5 3" />
      )}
      {show(1) && cl !== undefined && (
        <line data-line="cl" data-value={cl} x1={plotX0} x2={plotX1} y1={sy(cl)} y2={sy(cl)} stroke="#059669" strokeWidth="1.6" />
      )}

      {/* data */}
      {show(0) && (
        <g data-series="">
          <polyline points={linePts} fill="none" stroke="#0369a1" strokeWidth="1.5" />
          {points.map((v, i) => {
            const c = show(4) ? pointColor?.(v, i) : undefined;
            return <circle key={i} cx={sx(firstSlot + i)} cy={sy(v)} r={c ? 4.2 : 3} fill={c ?? '#0369a1'} stroke="#fff" strokeWidth="1" />;
          })}
        </g>
      )}

      {/* right-hand value labels */}
      {labels.map((l) => (
        <text key={l.key} data-label={l.key} x={plotX1 + 4} y={l.y + 4} fontSize={FONT} fontWeight={700} fill={l.color}>
          {l.text}
        </text>
      ))}
    </svg>
  );
};

/**
 * Same chart drawn twice: a narrow viewBox for phones (< 640 px) and a wider one from `sm` up,
 * so labels stay ≥ 11 px at 375 and ≥ 12 px at 1520 without changing the data or limits.
 */
export const SpcChartResponsive: React.FC<
  SpcChartProps & { wideWidth: number; widePlotHeight?: number; narrowWidth?: number; midWidth?: number }
> = ({ wideWidth, widePlotHeight, narrowWidth = 300, midWidth, ...props }) => (
  <>
    <div className="sm:hidden">
      <SpcChart {...props} width={narrowWidth} />
    </div>
    {midWidth !== undefined ? (
      <>
        {/* sm..lg: full-width charts get a medium viewBox so labels do not shrink on tablets */}
        <div className="hidden sm:block lg:hidden">
          <SpcChart {...props} width={midWidth} plotHeight={widePlotHeight ?? props.plotHeight} />
        </div>
        <div className="hidden lg:block">
          <SpcChart {...props} width={wideWidth} plotHeight={widePlotHeight ?? props.plotHeight} />
        </div>
      </>
    ) : (
      <div className="hidden sm:block">
        <SpcChart {...props} width={wideWidth} plotHeight={widePlotHeight ?? props.plotHeight} />
      </div>
    )}
  </>
);
