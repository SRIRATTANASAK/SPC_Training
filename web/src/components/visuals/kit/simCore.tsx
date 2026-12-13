import React from 'react';
import { uiT } from '../../../lib/uiI18n';
import { getProgressStore } from '../../../lib/storage';

// SIM-PHASE2-2026-12-06 — shared pieces for the phase-2 simulators (Module3Simulators / Module5Simulators).
// New kit file (1 of the 2 allowed): the CSV parser, score saving, the WE/Nelson rule engine and the small
// chart are used by several simulators in two modules, so they live here instead of being copied.
// No SVG here defines an id, so the phone and wide copies can never collide.

/* ---------- CSV (UTF-8, plain comma separated) ---------- */
export const parseCsvRows = (text: string) => {
  const [h, ...rows] = text
    .replace(/^﻿/, '')
    .trim()
    .split(/\r?\n/)
    .map((l) => l.split(','));
  return rows.map((r) => Object.fromEntries(h.map((k, i) => [k, r[i]])) as Record<string, string>);
};

/* ---------- basic statistics ---------- */
export const mean = (a: number[]) => a.reduce((s, v) => s + v, 0) / a.length;
export const sampleSd = (a: number[]) => {
  const m = mean(a);
  return Math.sqrt(a.reduce((s, v) => s + (v - m) ** 2, 0) / (a.length - 1));
};
export const range = (a: number[]) => Math.max(...a) - Math.min(...a);
/** quantile, linear interpolation between order statistics (type 7) */
export const quantile = (a: number[], p: number) => {
  const s = [...a].sort((x, y) => x - y);
  const h = (s.length - 1) * p;
  const lo = Math.floor(h);
  return s[lo] + (h - lo) * ((s[Math.min(lo + 1, s.length - 1)] ?? s[lo]) - s[lo]);
};
/** half-up display rounding (avoids 25.0050 → "25.00" from binary toFixed) */
export const fx = (v: number, d: number) => {
  const r = (Math.round((v + Math.sign(v) * 1e-9) * 10 ** d) / 10 ** d).toFixed(d);
  return r.startsWith('-') ? `−${r.slice(1)}` : r;
};

/* ---------- progress: lesson score, never lowers a higher score ---------- */
export const saveLessonScore = (moduleId: string, lesson: 'L1' | 'L2' | 'L3' | 'L4', score: number) => {
  const store = getProgressStore(moduleId);
  const cur = store.load();
  return store.save({ var_lesson_scores: { ...cur.var_lesson_scores, [lesson]: Math.max(cur.var_lesson_scores[lesson] ?? 0, score) } });
};

/* ---------- control-chart rule engine (values in σ units: z = (x − CL) / σ) ---------- */
export type RuleKey = 'r1' | 'we2' | 'we3' | 'run7' | 'trend6' | 'alt14' | 'hug15';
export const RULE_LABEL: Record<RuleKey, string> = {
  r1: 'Rule 1 · 1 จุดเกิน 3σ',
  we2: 'Rule 2 · 2 ใน 3 จุดเกิน 2σ (Zone A)',
  we3: 'Rule 3 · 4 ใน 5 จุดเกิน 1σ (Zone B)',
  run7: 'Rule 4 · 7 จุดติดกันฝั่งเดียว (AIAG)',
  trend6: 'Trend · 6 จุดขึ้นหรือลงต่อเนื่อง',
  alt14: 'Nelson · 14 จุดสลับขึ้นลง',
  hug15: 'Nelson · 15 จุดเกาะ Zone C',
};
/** index of every point that completes a rule; r1Bounds 'upper' ignores the lower side (LCL < 0 invalid / LCL_R = 0) */
export const evalRules = (z: number[], r1Bounds: 'two' | 'upper' = 'two'): Record<RuleKey, number[]> => {
  const out: Record<RuleKey, number[]> = { r1: [], we2: [], we3: [], run7: [], trend6: [], alt14: [], hug15: [] };
  z.forEach((v, i) => {
    if (v > 3 || (r1Bounds === 'two' && v < -3)) out.r1.push(i);
    for (const side of [1, -1]) {
      const beyond = (k: number, s: number) => side * z[k] > s;
      if (i >= 2 && beyond(i, 2) && [i - 2, i - 1, i].filter((k) => beyond(k, 2)).length >= 2 && !out.we2.includes(i)) out.we2.push(i);
      if (i >= 4 && beyond(i, 1) && [i - 4, i - 3, i - 2, i - 1, i].filter((k) => beyond(k, 1)).length >= 4 && !out.we3.includes(i)) out.we3.push(i);
      if (i >= 6 && [0, 1, 2, 3, 4, 5, 6].every((d) => side * z[i - d] > 0) && !out.run7.includes(i)) out.run7.push(i);
      if (i >= 5 && [0, 1, 2, 3, 4].every((d) => side * (z[i - d] - z[i - d - 1]) > 0) && !out.trend6.includes(i)) out.trend6.push(i);
    }
    if (i >= 13) {
      const d = Array.from({ length: 13 }, (_, k) => z[i - 12 + k] - z[i - 13 + k]);
      if (d.every((x, k) => x !== 0 && (k === 0 || Math.sign(x) !== Math.sign(d[k - 1])))) out.alt14.push(i);
    }
    if (i >= 14 && Array.from({ length: 15 }, (_, k) => z[i - k]).every((x) => Math.abs(x) < 1)) out.hug15.push(i);
  });
  return out;
};

/* ---------- responsive pair: phone (< 640 px) and wide viewBox widths ---------- */
export const SimPair: React.FC<{ render: (w: number) => React.ReactNode; phone?: number; wide?: number }> = ({ render, phone = 250, wide = 640 }) => (
  <div className="mx-auto w-full max-w-3xl">
    <div className="sm:hidden">{render(phone)}</div>
    <div className="hidden sm:block">{render(wide)}</div>
  </div>
);

/* ---------- small control chart (SVG, no ids) ---------- */
export interface SimLine {
  v: number;
  label: string;
  color: string;
  dash?: string;
  kind?: string;
}
export const SimChart: React.FC<{
  w: number;
  title: string;
  points: (number | null)[];
  lines: SimLine[];
  /** thin zone lines (±1σ, ±2σ) */
  zones?: number[];
  mark?: (i: number) => 'bad' | 'off' | undefined;
  xLabel?: (i: number) => string;
  xTicks?: number[];
  pointTitle?: (i: number) => string;
  domain?: [number, number];
  plotH?: number;
  decimals?: number;
  data?: Record<string, string | number>;
}> = ({ w, title, points, lines, zones = [], mark, xLabel, xTicks = [], pointTitle, domain, plotH = 120, data = {} }) => {
  const PL = 6;
  const LAB = 104;
  const top = 8;
  const plotW = w - PL - LAB - 2;
  const vals = [...points.filter((p): p is number => p !== null), ...lines.map((l) => l.v)];
  let [lo, hi] = domain ?? [Math.min(...vals), Math.max(...vals)];
  if (!domain) {
    const pad = (hi - lo) * 0.08 || 1;
    lo -= pad;
    hi += pad;
  }
  const sy = (v: number) => top + plotH - ((v - lo) / (hi - lo)) * plotH;
  const dx = plotW / points.length;
  const sx = (i: number) => PL + dx * (i + 0.5);
  const h = top + plotH + 20;
  const labs = lines.map((l) => ({ ...l, y: sy(l.v) })).sort((a, b) => a.y - b.y);
  for (let i = 1; i < labs.length; i++) if (labs[i].y - labs[i - 1].y < 13) labs[i].y = labs[i - 1].y + 13;
  const segs: string[] = [];
  let cur = '';
  points.forEach((p, i) => {
    if (p === null) {
      if (cur) segs.push(cur);
      cur = '';
    } else cur += `${cur ? ' ' : ''}${sx(i).toFixed(1)},${sy(p).toFixed(1)}`;
  });
  if (cur) segs.push(cur);
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="block h-auto w-full"
      role="img"
      {...Object.fromEntries(Object.entries({ ...data, points: JSON.stringify(points) }).map(([k, v]) => [`data-${k.toLowerCase()}`, String(v)]))}
    >
      <title>{title}</title>
      <rect x={PL} y={top} width={plotW} height={plotH} fill="#f8fafc" stroke="#cbd5e1" />
      {zones.map((v) => (
        <line key={`z${v}`} x1={PL} x2={PL + plotW} y1={sy(v)} y2={sy(v)} stroke="#94a3b8" strokeWidth="0.8" strokeDasharray="2 3" />
      ))}
      {lines.map((l) => (
        <line key={l.label} data-line={l.kind ?? l.label} data-value={l.v} x1={PL} x2={PL + plotW} y1={sy(l.v)} y2={sy(l.v)} stroke={l.color} strokeWidth="1.5" strokeDasharray={l.dash} />
      ))}
      {segs.map((s, k) => (
        <polyline key={k} points={s} fill="none" stroke="#0369a1" strokeWidth="1.3" />
      ))}
      {points.map((p, i) => {
        if (p === null) return null;
        const m = mark?.(i);
        return (
          <circle key={i} data-pt={i} data-mark={m ?? ''} cx={sx(i)} cy={sy(p)} r={m === 'bad' ? 4.4 : 3} fill={m === 'bad' ? '#e11d48' : m === 'off' ? '#fff' : '#0369a1'} stroke={m === 'off' ? '#64748b' : '#fff'} strokeWidth="1.2">
            {pointTitle && <title>{pointTitle(i)}</title>}
          </circle>
        );
      })}
      {labs.map((l) => (
        <text key={l.label} x={PL + plotW + 4} y={l.y + 4} fontSize={11} fontWeight={700} fill={l.color}>
          {l.label}
        </text>
      ))}
      {xLabel &&
        xTicks.map((i) => (
          <text key={i} x={sx(i)} y={top + plotH + 14} textAnchor={i === 0 ? 'start' : i === points.length - 1 ? 'end' : 'middle'} dx={i === 0 ? -dx / 2 : i === points.length - 1 ? dx / 2 : 0} fontSize={11} fill="#334155">
            {xLabel(i)}
          </text>
        ))}
    </svg>
  );
};

/* ---------- multiple-choice drill used by the matcher / wizard / question pages ---------- */
export interface ChoiceItem {
  id: string;
  prompt: React.ReactNode;
  options: string[];
  answer: string;
  rationale: React.ReactNode;
}
export const ChoiceDrill: React.FC<{
  name: string;
  items: ChoiceItem[];
  passAt: number;
  onPass: () => void;
  checkLabel?: string;
}> = ({ name, items, passAt, onPass, checkLabel = 'ตรวจคำตอบ' }) => {
  const [picks, setPicks] = React.useState<Record<string, string>>({});
  const [checked, setChecked] = React.useState(false);
  const score = items.filter((it) => picks[it.id] === it.answer).length;
  const all = items.every((it) => picks[it.id]);
  const check = () => {
    setChecked(true);
    if (items.filter((it) => picks[it.id] === it.answer).length >= passAt) onPass();
  };
  return (
    <div className="space-y-2" data-drill={name}>
      <ol className="space-y-2">
        {items.map((it, k) => {
          const ok = picks[it.id] === it.answer;
          return (
            <li key={it.id} data-item={it.id} className="rounded-lg border border-slate-200 bg-white p-2.5 text-sm text-slate-900">
              <div className="mb-1.5 font-semibold">
                {k + 1}. {it.prompt}
              </div>
              <div role="radiogroup" aria-label={uiT('ตัวเลือกของข้อ {0}', k + 1)} className="flex flex-wrap gap-1.5">
                {it.options.map((o) => {
                  const sel = picks[it.id] === o;
                  return (
                    <button
                      key={o}
                      type="button"
                      role="radio"
                      aria-checked={sel}
                      aria-label={uiT('ข้อ {0}: เลือก {1}', k + 1, o)}
                      onClick={() => {
                        setPicks((p) => ({ ...p, [it.id]: o }));
                        setChecked(false);
                      }}
                      className={`rounded-md border px-2 py-1 text-xs font-bold sm:text-sm ${sel ? 'border-sky-300 bg-sky-700 text-white' : 'border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100'}`}
                    >
                      {o}
                    </button>
                  );
                })}
              </div>
              {checked && picks[it.id] && (
                <div data-result={ok ? 'ok' : 'wrong'} className={`mt-1.5 rounded px-2 py-1 text-xs sm:text-sm ${ok ? 'bg-emerald-50 text-emerald-900' : 'bg-rose-50 text-rose-900'}`}>
                  <b>{ok ? uiT('✓ ถูก') : uiT('✕ ยังไม่ใช่ — คำตอบคือ {0}', it.answer)}</b> · {it.rationale}
                </div>
              )}
            </li>
          );
        })}
      </ol>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" disabled={!all} onClick={check} aria-label={uiT('{0}ทั้ง {1} ข้อ', uiT(checkLabel), items.length)} className="rounded-lg bg-sky-700 px-3.5 py-1.5 text-sm font-bold text-white shadow-sm hover:bg-sky-700 disabled:cursor-not-allowed disabled:bg-slate-300">
          {uiT(checkLabel)}
        </button>
        {!all && <span className="text-xs text-slate-600">{uiT('ตอบให้ครบ {0} ข้อก่อน', items.length)}</span>}
        {checked && (
          <span aria-live="polite" data-score={score} className={`rounded-full px-3 py-1 text-xs font-bold sm:text-sm ${score >= passAt ? 'bg-emerald-100 text-emerald-900' : 'bg-amber-100 text-amber-900'}`}>
            {score >= passAt
              ? uiT('ได้ {0}/{1} · ผ่านเกณฑ์ บันทึกคะแนนแล้ว', score, items.length)
              : uiT('ได้ {0}/{1} · เกณฑ์ผ่าน {2}/{1} ลองใหม่ได้', score, items.length, passAt)}
          </span>
        )}
      </div>
    </div>
  );
};

/** panel frame used by every simulator */
export const SimFrame: React.FC<{ title: string; badge?: string; children: React.ReactNode; name: string }> = ({ title, badge, children, name }) => (
  <section data-sim={name} className="space-y-3 rounded-xl border border-sky-300 bg-slate-50 p-3 sm:p-4">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h4 className="text-sm font-bold text-sky-800 sm:text-base">{title}</h4>
      {badge && <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-900">{badge}</span>}
    </div>
    {children}
  </section>
);

export const PassBadge: React.FC<{ done: boolean; text: string; doneText?: string }> = ({ done, text, doneText = '✓ ผ่านเกณฑ์ บันทึกคะแนนบทนี้แล้ว' }) => (
  <div aria-live="polite" data-pass={done ? 1 : 0} className={`rounded-lg px-3 py-1.5 text-xs font-bold sm:text-sm ${done ? 'bg-emerald-100 text-emerald-900' : 'bg-slate-100 text-slate-700'}`}>
    {done ? uiT(doneText) : text}
  </div>
);
