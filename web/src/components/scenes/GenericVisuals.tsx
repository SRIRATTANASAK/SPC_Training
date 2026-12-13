import React from 'react';
import { uiT } from '../../lib/uiI18n';
import type { SceneVisualProps } from './M3L1Visuals';

const TONE_MAP: Record<string, { border: string; bg: string; title: string; fill: string; stroke: string }> = {
  sky: { border: 'border-sky-300', bg: 'bg-sky-50', title: 'text-sky-800', fill: '#38bdf8', stroke: '#0284c7' },
  amber: { border: 'border-amber-300', bg: 'bg-amber-50', title: 'text-amber-800', fill: '#fbbf24', stroke: '#d97706' },
  rose: { border: 'border-rose-300', bg: 'bg-rose-50', title: 'text-rose-800', fill: '#fb7185', stroke: '#e11d48' },
  slate: { border: 'border-slate-300', bg: 'bg-slate-50', title: 'text-slate-800', fill: '#94a3b8', stroke: '#475569' },
};

export const BigNumber: React.FC<SceneVisualProps> = ({ params }) => {
  const value = uiT(String(params?.value ?? '—'));
  const label = uiT(String(params?.label ?? ''));
  return (
    <div className="flex flex-col items-center justify-center w-full h-full min-h-[340px] p-6">
      <div className="w-full max-w-2xl h-[78%] min-h-[260px] flex flex-col items-center justify-center rounded-2xl border-2 border-sky-200 bg-sky-50/80 px-10 py-10 text-center shadow-sm">
        <div className="text-5xl sm:text-7xl font-extrabold tracking-tight text-sky-700 font-mono">
          {value}
        </div>
        {label && (
          <div className="mt-5 text-lg sm:text-2xl font-semibold text-slate-600">
            {label}
          </div>
        )}
      </div>
    </div>
  );
};

export const ValueCard: React.FC<SceneVisualProps> = ({ params }) => {
  const value = uiT(String(params?.value ?? '—'));
  const label = uiT(String(params?.label ?? ''));
  return (
    <div className="flex flex-col items-center justify-center w-full h-full min-h-[340px] p-6">
      <div className="w-full max-w-2xl h-[78%] min-h-[260px] flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-8 py-8 text-center shadow-sm">
        <div className="text-4xl sm:text-6xl font-bold text-slate-800 font-mono">
          {value}
        </div>
        {label && <div className="mt-4 text-base sm:text-xl text-slate-500">{label}</div>}
      </div>
    </div>
  );
};

export const DotDrift: React.FC<SceneVisualProps> = ({ params }) => {
  const points = Array.isArray(params?.points)
    ? (params.points as number[])
    : [10, 20, 30];
  const band = Array.isArray(params?.band)
    ? (params.band as [number, number])
    : [Math.min(...points) - 1, Math.max(...points) + 1];
  const min = band[0];
  const max = band[1];
  const span = max - min || 1;
  const toX = (v: number) => 60 + ((v - min) / span) * 480;

  return (
    <div className="flex flex-col items-center justify-center w-full h-full min-h-[340px] p-4">
      <svg viewBox="0 0 600 320" className="w-full max-w-2xl h-[80%] min-h-[260px]">
        <rect x="60" y="100" width="480" height="90" rx="10" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="2" />
        <line x1="60" y1="225" x2="540" y2="225" stroke="#94a3b8" strokeWidth="2.5" />
        <text x="60" y="255" fontSize="16" fill="#64748b" textAnchor="middle">{min}</text>
        <text x="540" y="255" fontSize="16" fill="#64748b" textAnchor="middle">{max}</text>
        {points.map((pt, i) => {
          const cx = toX(pt);
          return (
            <g key={i}>
              <circle cx={cx} cy="145" r="14" fill={i === 1 ? '#0284c7' : '#f59e0b'} stroke="#fff" strokeWidth="2.5" />
              <text x={cx} y={82} fontSize="16" fontWeight="700" fill="#0f172a" textAnchor="middle">
                {pt}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export const IntervalBand: React.FC<SceneVisualProps> = ({ params }) => {
  const center = Number(params?.center ?? 0);
  const low = Number(params?.low ?? -1);
  const high = Number(params?.high ?? 1);
  const spec = params?.spec !== undefined && params?.spec !== null ? Number(params.spec) : null;
  const showZero = Boolean(params?.zero);

  const minVal = Math.min(low, spec !== null ? center - spec : low, showZero ? 0 : low);
  const maxVal = Math.max(high, spec !== null ? center + spec : high, showZero ? 0 : high);
  const pad = Math.max((maxVal - minVal) * 0.25, 0.5);
  const min = minVal - pad;
  const max = maxVal + pad;
  const span = max - min || 1;
  const toX = (v: number) => 60 + ((v - min) / span) * 480;

  const xLow = toX(low);
  const xHigh = toX(high);
  const xCenter = toX(center);

  return (
    <div className="flex flex-col items-center justify-center w-full h-full min-h-[340px] p-4">
      <svg viewBox="0 0 600 320" className="w-full max-w-2xl h-[80%] min-h-[260px]">
        <line x1="60" y1="205" x2="540" y2="205" stroke="#cbd5e1" strokeWidth="2.5" />
        {spec !== null && (
          <>
            <line x1={toX(center - spec)} y1="60" x2={toX(center - spec)} y2="220" stroke="#e11d48" strokeWidth="2.5" strokeDasharray="6 4" />
            <line x1={toX(center + spec)} y1="60" x2={toX(center + spec)} y2="220" stroke="#e11d48" strokeWidth="2.5" strokeDasharray="6 4" />
            <text x={toX(center - spec)} y="48" fontSize="14" fontWeight="700" fill="#e11d48" textAnchor="middle">Spec</text>
            <text x={toX(center + spec)} y="48" fontSize="14" fontWeight="700" fill="#e11d48" textAnchor="middle">Spec</text>
          </>
        )}
        {showZero && (
          <>
            <line x1={toX(0)} y1="55" x2={toX(0)} y2="225" stroke="#e11d48" strokeWidth="3" strokeDasharray="6 4" />
            <text x={toX(0)} y="44" fontSize="15" fontWeight="800" fill="#e11d48" textAnchor="middle">0</text>
          </>
        )}
        <rect x={xLow} y="130" width={Math.max(xHigh - xLow, 6)} height="40" rx="8" fill="#bae6fd" stroke="#0284c7" strokeWidth="2.5" />
        <line x1={xLow} y1="118" x2={xLow} y2="182" stroke="#0284c7" strokeWidth="3" />
        <line x1={xHigh} y1="118" x2={xHigh} y2="182" stroke="#0284c7" strokeWidth="3" />
        <circle cx={xCenter} cy="150" r="11" fill="#0369a1" stroke="#fff" strokeWidth="2.5" />
        <text x={xLow} y="238" fontSize="15" fontWeight="600" fill="#0369a1" textAnchor="middle">{low}</text>
        <text x={xCenter} y="102" fontSize="17" fontWeight="700" fill="#0f172a" textAnchor="middle">{center}</text>
        <text x={xHigh} y="238" fontSize="15" fontWeight="600" fill="#0369a1" textAnchor="middle">{high}</text>
      </svg>
    </div>
  );
};

export const GridCover: React.FC<SceneVisualProps> = ({ params }) => {
  const total = Math.max(1, Number(params?.total ?? 100));
  const cover = Math.min(total, Math.max(0, Number(params?.cover ?? 95)));
  const cols = 10;
  const cells = Array.from({ length: total }, (_, i) => i < cover);

  return (
    <div className="flex flex-col items-center justify-center w-full h-full min-h-[340px] p-4 gap-4">
      <div
        className="grid gap-1.5"
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      >
        {cells.map((ok, i) => (
          <div
            key={i}
            className={`w-6 h-6 sm:w-7 sm:h-7 rounded ${
              ok ? 'bg-emerald-500' : 'bg-rose-500'
            }`}
          />
        ))}
      </div>
      <div className="flex items-center gap-6 text-sm font-semibold text-slate-600">
        <span className="flex items-center gap-2">
          <span className="inline-block w-3.5 h-3.5 rounded bg-emerald-500" />
          {uiT('คลุมค่าจริง ({0}/{1})', cover, total)}
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block w-3.5 h-3.5 rounded bg-rose-500" />
          {uiT('พลาด ({0}/{1})', total - cover, total)}
        </span>
      </div>
    </div>
  );
};

export const CurveCompare: React.FC<SceneVisualProps> = ({ params }) => {
  const labelA = String(params?.a ?? 'A');
  const labelB = String(params?.b ?? 'B');
  return (
    <div className="flex flex-col items-center justify-center w-full h-full min-h-[340px] p-4">
      <svg viewBox="0 0 600 320" className="w-full max-w-2xl h-[80%] min-h-[260px]">
        <line x1="40" y1="260" x2="560" y2="260" stroke="#94a3b8" strokeWidth="2.5" />
        <path
          d="M 60 260 C 160 260, 220 55, 300 55 C 380 55, 440 260, 540 260"
          fill="none"
          stroke="#94a3b8"
          strokeWidth="3"
          strokeDasharray="7 5"
        />
        <path
          d="M 45 260 C 145 252, 215 98, 300 98 C 385 98, 455 252, 555 260"
          fill="none"
          stroke="#0284c7"
          strokeWidth="4"
        />
        <text x="300" y="38" fontSize="16" fontWeight="700" fill="#64748b" textAnchor="middle">
          {labelB}
        </text>
        <text x="300" y="135" fontSize="18" fontWeight="700" fill="#0284c7" textAnchor="middle">
          {labelA}
        </text>
      </svg>
    </div>
  );
};

export const MarginArrow: React.FC<SceneVisualProps> = ({ params }) => {
  const center = Number(params?.center ?? 0);
  const low = Number(params?.low ?? -1);
  const high = Number(params?.high ?? 1);
  const margin = Number(((high - low) / 2).toFixed(2));
  return (
    <div className="flex flex-col items-center justify-center w-full h-full min-h-[340px] p-4">
      <svg viewBox="0 0 600 320" className="w-full max-w-2xl h-[80%] min-h-[260px]">
        <line x1="80" y1="195" x2="520" y2="195" stroke="#cbd5e1" strokeWidth="2.5" />
        <rect x="140" y="150" width="320" height="32" rx="6" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
        <circle cx="300" cy="166" r="10" fill="#0369a1" />
        <line x1="305" y1="108" x2="452" y2="108" stroke="#f59e0b" strokeWidth="4" />
        <polygon points="460,108 446,100 446,116" fill="#f59e0b" />
        <text x="380" y="90" fontSize="18" fontWeight="700" fill="#b45309" textAnchor="middle">
          ± {margin}
        </text>
        <text x="140" y="232" fontSize="16" fill="#0369a1" textAnchor="middle">{low}</text>
        <text x="300" y="232" fontSize="16" fontWeight="700" fill="#0f172a" textAnchor="middle">{center}</text>
        <text x="460" y="232" fontSize="16" fill="#0369a1" textAnchor="middle">{high}</text>
      </svg>
    </div>
  );
};

export const ScaleBars: React.FC<SceneVisualProps> = ({ params }) => {
  const bars = Array.isArray(params?.bars)
    ? (params.bars as Array<{ label?: string; n?: number | string; w: number; value?: string; tone?: string }>)
    : [
        { label: 'A', w: 100 },
        { label: 'B', w: 50 },
      ];
  const toneClass = (tone: string | undefined, idx: number): string => {
    if (!tone) return idx === 0 ? 'bg-amber-400' : 'bg-sky-500';
    if (tone.startsWith('bg-')) return tone;
    const map: Record<string, string> = {
      ok: 'bg-emerald-500',
      good: 'bg-emerald-500',
      emerald: 'bg-emerald-500',
      green: 'bg-emerald-500',
      warn: 'bg-amber-400',
      amber: 'bg-amber-400',
      bad: 'bg-rose-500',
      danger: 'bg-rose-500',
      rose: 'bg-rose-500',
      red: 'bg-rose-500',
      info: 'bg-sky-500',
      sky: 'bg-sky-500',
      blue: 'bg-sky-500',
      neutral: 'bg-slate-400',
      slate: 'bg-slate-400',
      gray: 'bg-slate-400',
    };
    return map[tone] ?? (idx === 0 ? 'bg-amber-400' : 'bg-sky-500');
  };
  return (
    <div className="flex flex-col justify-center w-full max-w-2xl mx-auto h-full min-h-[340px] p-6 gap-7">
      {bars.map((b, i) => {
        const textLabel = uiT(String(b.label ?? b.n ?? ''));
        const rightText = b.value !== undefined && b.value !== '' ? uiT(String(b.value)) : `${b.w}%`;
        return (
          <div key={i} className="space-y-2">
            <div className="flex justify-between text-base sm:text-lg font-bold text-slate-700">
              <span>{textLabel}</span>
              <span>{rightText}</span>
            </div>
            <div className="w-full h-11 rounded-xl bg-slate-100 overflow-hidden border border-slate-200">
              <div
                className={`h-full rounded-xl ${toneClass(b.tone, i)}`}
                style={{ width: `${Math.min(100, Math.max(0, b.w))}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const PlanCalendar: React.FC<SceneVisualProps> = () => {
  const steps = [uiT('1. ตั้งเป้า'), uiT('2. คำนวณ n'), uiT('3. เก็บข้อมูล')];
  return (
    <div className="flex items-center justify-center w-full h-full min-h-[340px] p-6">
      <div className="flex flex-wrap items-center justify-center gap-4">
        {steps.map((s, i) => (
          <React.Fragment key={s}>
            <div className="rounded-2xl border-2 border-sky-200 bg-sky-50 px-7 py-6 text-lg sm:text-xl font-bold text-sky-800 shadow-sm">
              {s}
            </div>
            {i < steps.length - 1 && (
              <span className="text-2xl font-bold text-slate-400">→</span>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export const PairCards: React.FC<SceneVisualProps> = ({ params }) => {
  const items = Array.isArray(params?.items)
    ? (params.items as Array<{ title: string; body: string; tone?: string }>)
    : [];
  return (
    <div className="flex items-center justify-center w-full h-full min-h-[340px] p-6">
      <div className="grid w-full max-w-3xl gap-4" style={{ gridTemplateColumns: `repeat(${Math.min(4, Math.max(1, items.length))}, minmax(0, 1fr))` }}>
        {items.map((item, idx) => {
          const t = TONE_MAP[item.tone || 'sky'] || TONE_MAP.sky;
          return (
            <div
              key={idx}
              className={`flex flex-col justify-center rounded-2xl border-2 ${t.border} ${t.bg} p-6 shadow-sm min-h-[220px]`}
            >
              <div className={`text-xl sm:text-2xl font-extrabold ${t.title}`}>
                {uiT(item.title)}
              </div>
              <div className="mt-3 text-base sm:text-lg font-medium text-slate-700 leading-relaxed">
                {uiT(item.body)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const DistAreas: React.FC<SceneVisualProps> = ({ params }) => {
  const curve = (params?.curve as { mean?: number; sd?: number }) || {};
  const mean = Number(curve.mean ?? 0);
  const sd = Math.max(0.1, Number(curve.sd ?? 1));
  const shades = Array.isArray(params?.shades)
    ? (params.shades as Array<{ from: number; to: number; tone?: string; label?: string }>)
    : [];
  const marks = Array.isArray(params?.marks)
    ? (params.marks as Array<{ x: number; label?: string }>)
    : [];

  const xMin = mean - 3.5 * sd;
  const xMax = mean + 3.5 * sd;
  const toSvgX = (x: number) => 50 + ((x - xMin) / (xMax - xMin)) * 500;
  const pdf = (x: number) => Math.exp(-0.5 * ((x - mean) / sd) ** 2);
  const toSvgY = (p: number) => 250 - p * 185;

  const steps = 80;
  const curvePts = Array.from({ length: steps + 1 }, (_, i) => {
    const x = xMin + (i / steps) * (xMax - xMin);
    return `${toSvgX(x).toFixed(1)},${toSvgY(pdf(x)).toFixed(1)}`;
  }).join(' ');

  return (
    <div className="flex flex-col items-center justify-center w-full h-full min-h-[340px] p-4">
      <svg viewBox="0 0 600 320" className="w-full max-w-2xl h-[80%] min-h-[260px]">
        {shades.map((sh, idx) => {
          const t = TONE_MAP[sh.tone || 'rose'] || TONE_MAP.rose;
          const sFrom = Math.max(xMin, Number(sh.from));
          const sTo = Math.min(xMax, Number(sh.to));
          const sSteps = 30;
          const pts = [
            `${toSvgX(sFrom).toFixed(1)},250`,
            ...Array.from({ length: sSteps + 1 }, (_, i) => {
              const x = sFrom + (i / sSteps) * (sTo - sFrom);
              return `${toSvgX(x).toFixed(1)},${toSvgY(pdf(x)).toFixed(1)}`;
            }),
            `${toSvgX(sTo).toFixed(1)},250`,
          ].join(' ');
          const midX = toSvgX((sFrom + sTo) / 2);
          return (
            <g key={idx}>
              <polygon points={pts} fill={t.fill} fillOpacity="0.45" />
              {sh.label && (
                <text x={midX} y="282" fontSize="14" fontWeight="700" fill={t.stroke} textAnchor="middle">
                  {uiT(sh.label)}
                </text>
              )}
            </g>
          );
        })}
        <line x1="40" y1="250" x2="560" y2="250" stroke="#94a3b8" strokeWidth="2.5" />
        <polyline points={curvePts} fill="none" stroke="#0284c7" strokeWidth="3.5" />
        {marks.map((mk, idx) => {
          const mx = toSvgX(Number(mk.x));
          return (
            <g key={idx}>
              <line x1={mx} y1="55" x2={mx} y2="255" stroke="#0f172a" strokeWidth="2.5" strokeDasharray="5 4" />
              {mk.label && (
                <text x={mx} y="42" fontSize="14" fontWeight="700" fill="#0f172a" textAnchor="middle">
                  {uiT(mk.label)}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

const STATE_STYLE: Record<string, { badge: string; icon: string; border: string; bg: string }> = {
  ok: { badge: 'bg-emerald-500 text-white', icon: '✓', border: 'border-emerald-200', bg: 'bg-emerald-50/70' },
  warn: { badge: 'bg-amber-500 text-white', icon: '!', border: 'border-amber-200', bg: 'bg-amber-50/70' },
  fail: { badge: 'bg-rose-500 text-white', icon: '✕', border: 'border-rose-200', bg: 'bg-rose-50/70' },
  todo: { badge: 'bg-slate-400 text-white', icon: '•', border: 'border-slate-200', bg: 'bg-slate-50/80' },
};

export const ChecklistRows: React.FC<SceneVisualProps> = ({ params }) => {
  const items = Array.isArray(params?.items)
    ? (params.items as Array<{ label: string; state?: string }>)
    : [];
  return (
    <div className="flex flex-col justify-center w-full max-w-2xl mx-auto h-full min-h-[340px] p-4 gap-3.5">
      {items.map((item, i) => {
        const st = STATE_STYLE[item.state || 'todo'] || STATE_STYLE.todo;
        return (
          <div
            key={i}
            className={`flex items-center gap-4 rounded-xl border-2 ${st.border} ${st.bg} px-5 py-4 shadow-sm flex-1`}
          >
            <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-lg font-extrabold ${st.badge}`}>
              {st.icon}
            </span>
            <span className="text-base sm:text-xl font-bold text-slate-800">
              {uiT(item.label)}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export const MeanErrorBars: React.FC<SceneVisualProps> = ({ params }) => {
  const groups = Array.isArray(params?.groups)
    ? (params.groups as Array<{ label: string; mean: number; lo: number; hi: number }>)
    : [];
  const target = params?.target !== undefined && params?.target !== null ? Number(params.target) : null;

  const allVals = groups.flatMap((g) => [g.lo, g.hi, g.mean]);
  if (target !== null) allVals.push(target);
  const minV = allVals.length ? Math.min(...allVals) : 0;
  const maxV = allVals.length ? Math.max(...allVals) : 10;
  const pad = Math.max((maxV - minV) * 0.25, 0.5);
  const min = minV - pad;
  const max = maxV + pad;
  const span = max - min || 1;
  const toX = (v: number) => 120 + ((v - min) / span) * 430;

  return (
    <div className="flex flex-col items-center justify-center w-full h-full min-h-[340px] p-4">
      <svg viewBox="0 0 600 320" className="w-full max-w-2xl h-[82%] min-h-[260px]">
        <line x1="120" y1="275" x2="550" y2="275" stroke="#cbd5e1" strokeWidth="2.5" />
        {target !== null && (
          <>
            <line x1={toX(target)} y1="35" x2={toX(target)} y2="275" stroke="#e11d48" strokeWidth="3" strokeDasharray="6 4" />
            <text x={toX(target)} y="24" fontSize="14" fontWeight="700" fill="#e11d48" textAnchor="middle">
              Target {target}
            </text>
          </>
        )}
        {groups.map((g, i) => {
          const step = 210 / Math.max(1, groups.length);
          const y = 65 + i * step + step * 0.35;
          const xLo = toX(g.lo);
          const xHi = toX(g.hi);
          const xMean = toX(g.mean);
          return (
            <g key={i}>
              <text x="108" y={y + 5} fontSize="15" fontWeight="700" fill="#0f172a" textAnchor="end">
                {uiT(g.label)}
              </text>
              <line x1={xLo} y1={y} x2={xHi} y2={y} stroke="#0284c7" strokeWidth="4" />
              <line x1={xLo} y1={y - 10} x2={xLo} y2={y + 10} stroke="#0284c7" strokeWidth="3" />
              <line x1={xHi} y1={y - 10} x2={xHi} y2={y + 10} stroke="#0284c7" strokeWidth="3" />
              <circle cx={xMean} cy={y} r="9" fill="#0369a1" stroke="#fff" strokeWidth="2" />
              <text x={xMean} y={y - 15} fontSize="14" fontWeight="700" fill="#0369a1" textAnchor="middle">
                {g.mean}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export const StepsList: React.FC<SceneVisualProps> = ({ params }) => {
  const steps = Array.isArray(params?.steps) ? (params.steps as string[]) : [];
  return (
    <div className="flex flex-col justify-center w-full max-w-2xl mx-auto h-full min-h-[340px] p-4 gap-3.5">
      {steps.map((step, i) => (
        <div
          key={i}
          className="flex items-center gap-4 rounded-xl border-2 border-sky-200 bg-sky-50/70 px-5 py-4 shadow-sm flex-1"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sky-600 text-base font-extrabold text-white">
            {i + 1}
          </span>
          <span className="text-base sm:text-xl font-bold text-slate-800">
            {uiT(step)}
          </span>
        </div>
      ))}
    </div>
  );
};

export const CurveWithSpec: React.FC<SceneVisualProps> = ({ params }) => {
  const mean = Number(params?.mean ?? 0);
  const sd = Math.max(0.1, Number(params?.sd ?? 1));
  const usl = params?.usl !== undefined && params?.usl !== null ? Number(params.usl) : null;
  const lsl = params?.lsl !== undefined && params?.lsl !== null ? Number(params.lsl) : null;
  const target = params?.target !== undefined && params?.target !== null ? Number(params.target) : null;

  const xs = [mean - 3.5 * sd, mean + 3.5 * sd];
  if (usl !== null) xs.push(usl + 0.5 * sd);
  if (lsl !== null) xs.push(lsl - 0.5 * sd);
  if (target !== null) xs.push(target);

  const xMin = Math.min(...xs);
  const xMax = Math.max(...xs);
  const toSvgX = (x: number) => 50 + ((x - xMin) / (xMax - xMin || 1)) * 500;
  const pdf = (x: number) => Math.exp(-0.5 * ((x - mean) / sd) ** 2);
  const toSvgY = (p: number) => 255 - p * 185;

  const steps = 80;
  const curvePts = Array.from({ length: steps + 1 }, (_, i) => {
    const x = xMin + (i / steps) * (xMax - xMin);
    return `${toSvgX(x).toFixed(1)},${toSvgY(pdf(x)).toFixed(1)}`;
  }).join(' ');

  return (
    <div className="flex flex-col items-center justify-center w-full h-full min-h-[340px] p-4">
      <svg viewBox="0 0 600 320" className="w-full max-w-2xl h-[82%] min-h-[260px]">
        <line x1="40" y1="255" x2="560" y2="255" stroke="#94a3b8" strokeWidth="2.5" />
        <polyline points={curvePts} fill="none" stroke="#0284c7" strokeWidth="3.5" />
        {lsl !== null && (
          <>
            <line x1={toSvgX(lsl)} y1="45" x2={toSvgX(lsl)} y2="260" stroke="#e11d48" strokeWidth="3" strokeDasharray="6 4" />
            <text x={toSvgX(lsl)} y="34" fontSize="14" fontWeight="700" fill="#e11d48" textAnchor="middle">LSL</text>
          </>
        )}
        {usl !== null && (
          <>
            <line x1={toSvgX(usl)} y1="45" x2={toSvgX(usl)} y2="260" stroke="#e11d48" strokeWidth="3" strokeDasharray="6 4" />
            <text x={toSvgX(usl)} y="34" fontSize="14" fontWeight="700" fill="#e11d48" textAnchor="middle">USL</text>
          </>
        )}
        {target !== null && (
          <>
            <line x1={toSvgX(target)} y1="45" x2={toSvgX(target)} y2="260" stroke="#059669" strokeWidth="2.5" />
            <text x={toSvgX(target)} y="282" fontSize="14" fontWeight="700" fill="#059669" textAnchor="middle">Target</text>
          </>
        )}
      </svg>
    </div>
  );
};

export const QuadrantMatrix: React.FC<SceneVisualProps> = ({ params }) => {
  const xLabel = String(params?.xLabel ?? '');
  const yLabel = String(params?.yLabel ?? '');
  const cells = Array.isArray(params?.cells)
    ? (params.cells as Array<{ x: number; y: number; label: string; tone?: string }>)
    : [];
  const highlight = params?.highlight ? String(params.highlight) : null;

  return (
    <div className="flex flex-col items-center justify-center w-full h-full min-h-[340px] p-4 gap-3">
      <div className="flex items-center gap-3 w-full max-w-2xl">
        {yLabel && (
          <div className="text-xs sm:text-sm font-bold text-slate-500 -rotate-90 w-6 shrink-0 text-center whitespace-nowrap">
            {uiT(yLabel)}
          </div>
        )}
        <div className="grid grid-cols-2 gap-3 flex-1">
          {cells.map((c, i) => {
            const t = TONE_MAP[c.tone || 'slate'] || TONE_MAP.slate;
            const isHi = highlight !== null && c.label.includes(highlight);
            return (
              <div
                key={i}
                className={`flex items-center justify-center rounded-xl p-5 min-h-[115px] text-center transition ${t.bg} ${
                  isHi
                    ? `border-4 ${t.border} ring-4 ring-sky-300/60 shadow-md`
                    : `border-2 ${t.border} opacity-90`
                }`}
              >
                <span className={`text-base sm:text-lg font-extrabold ${t.title}`}>
                  {uiT(c.label)}
                </span>
              </div>
            );
          })}
        </div>
      </div>
      {xLabel && (
        <div className="text-xs sm:text-sm font-bold text-slate-500">{uiT(xLabel)}</div>
      )}
    </div>
  );
};

export const StackedBands: React.FC<SceneVisualProps> = ({ params }) => {
  const rows = Array.isArray(params?.rows)
    ? (params.rows as Array<{ label: string; lo: number; hi: number; tone?: string }>)
    : [];
  const allVals = rows.flatMap((r) => [r.lo, r.hi]);
  const minV = allVals.length ? Math.min(...allVals) : -1;
  const maxV = allVals.length ? Math.max(...allVals) : 1;
  const pad = Math.max((maxV - minV) * 0.15, 0.2);
  const min = minV - pad;
  const max = maxV + pad;
  const span = max - min || 1;
  const toX = (v: number) => 150 + ((v - min) / span) * 400;

  return (
    <div className="flex flex-col items-center justify-center w-full h-full min-h-[340px] p-4">
      <svg viewBox="0 0 600 320" className="w-full max-w-2xl h-[82%] min-h-[260px]">
        <line x1="150" y1="275" x2="550" y2="275" stroke="#cbd5e1" strokeWidth="2.5" />
        {rows.map((r, i) => {
          const t = TONE_MAP[r.tone || 'sky'] || TONE_MAP.sky;
          const step = 210 / Math.max(1, rows.length);
          const y = 55 + i * step + step * 0.25;
          const xLo = toX(r.lo);
          const xHi = toX(r.hi);
          return (
            <g key={i}>
              <text x="138" y={y + 20} fontSize="14" fontWeight="700" fill="#0f172a" textAnchor="end">
                {uiT(r.label)}
              </text>
              <rect
                x={xLo}
                y={y}
                width={Math.max(xHi - xLo, 8)}
                height="30"
                rx="6"
                fill={t.fill}
                fillOpacity="0.45"
                stroke={t.stroke}
                strokeWidth="2.5"
              />
              <text x={(xLo + xHi) / 2} y={y + 20} fontSize="12" fontWeight="700" fill="#0f172a" textAnchor="middle">
                {r.lo} – {r.hi}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export const FormulaCard: React.FC<SceneVisualProps> = ({ params }) => {
  const formula = String(params?.formula ?? '');
  const note = params?.note ? String(params.note) : '';
  return (
    <div className="flex flex-col items-center justify-center w-full h-full min-h-[340px] p-6">
      <div className="w-full max-w-2xl h-[78%] min-h-[260px] flex flex-col items-center justify-center rounded-2xl border-2 border-indigo-200 bg-indigo-50/70 px-8 py-8 text-center shadow-sm">
        <div className="text-[28px] sm:text-4xl font-extrabold tracking-tight text-indigo-900 font-mono leading-snug">
          {uiT(formula)}
        </div>
        {note && (
          <div className="mt-4 text-base sm:text-xl font-semibold text-slate-600">
            {uiT(note)}
          </div>
        )}
      </div>
    </div>
  );
};
