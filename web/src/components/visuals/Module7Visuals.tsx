import React from 'react';
import { longestRunOneSide, longestTrend, makeSubgroups, mean, range, round } from './kit/SpcChart';
import { SvgFigure } from './kit/SvgFigure';
import { COLUMN, FONT, NARROW, ResponsiveSvg, STACKED, STACKED_MID, SvgShell } from './kit/ResponsiveSvg';
import { AttributeChart } from './kit/AttributeChart';
import { seeded } from './kit/stats';
import type { VisualProps } from './Module5Visuals';
import { uiT } from '../../lib/uiI18n';

// ===========================================================================
// Module 7 static visuals (M7-VISUALS-2026-12-05, V1–V17), step-ready.
// Sources: (a) text on the page (module-07.json), (b) values computed here from
// modules/module-07/data/workshop_m7_control_plan_line.csv (rows copied verbatim) or from
// declared teaching data, (c) standard constants (A2, D4, E2 for n = 5 / n = 2 as printed in M6).
// ===========================================================================

const f2 = (v: number) => v.toFixed(2);
const f3 = (v: number) => v.toFixed(3);
const sgn = (v: number, d: number) => (v < 0 ? `−${Math.abs(v).toFixed(d)}` : v.toFixed(d));
const sum = (a: number[]) => a.reduce((s, v) => s + v, 0);
const fmtInt = (v: number) => v.toLocaleString('en-US');

/* standard constants (M6L1-S06 table) */
const A2: Record<number, number> = { 4: 0.729, 5: 0.577 };
const D4: Record<number, number> = { 4: 2.282, 5: 2.114 };
const E2 = 2.66;
const D4_MR = 3.267;

/** thin decorative svg so an HTML-only figure still exposes role="img" + a Thai name */
const A11yTitle: React.FC<{ title: string }> = ({ title }) => (
  <svg viewBox="0 0 300 4" className="block h-1 w-full" role="img">
    <title>{title}</title>
    <rect x="0" y="1" width="300" height="2" fill="#e2e8f0" />
  </svg>
);

export const xbarR = (groups: number[][]) => {
  const n = groups[0].length;
  const xbars = groups.map(mean);
  const ranges = groups.map(range);
  const xbb = mean(xbars);
  const rbar = mean(ranges);
  return { n, xbars, ranges, xbb, rbar, ucl: xbb + A2[n] * rbar, lclRaw: xbb - A2[n] * rbar, uclR: D4[n] * rbar };
};

/* ---------- control chart primitive with event markers / run band / "wrong" styling ---------- */
const MiniChart: React.FC<{
  w: number;
  title: string;
  points: number[];
  cl: number;
  ucl?: number;
  lcl?: number;
  head?: string[];
  decimals?: number;
  plotH?: number;
  markers?: { slot: number; label: string }[];
  run?: { from: number; to: number; label: string };
  wrong?: string;
  step?: number;
  data?: Record<string, string | number>;
}> = ({ w, title, points, cl, ucl, lcl, head = [], decimals = 3, plotH = 100, markers = [], run, wrong, step, data = {} }) => {
  const show = (k: number) => step === undefined || step >= k;
  const PAD_L = 6;
  const LAB = 88;
  const extra = (markers.length ? 18 : 0) + (run ? 18 : 0);
  const top = head.length * 16 + 10 + extra;
  const plotW = w - PAD_L - LAB;
  const vals = [...points, cl, ...(ucl !== undefined ? [ucl] : []), ...(lcl !== undefined ? [lcl] : [])];
  let y0 = Math.min(...vals);
  let y1 = Math.max(...vals);
  const pad = (y1 - y0) * 0.1 || 1;
  y0 -= pad;
  y1 += pad;
  const sy = (v: number) => top + plotH - ((v - y0) / (y1 - y0)) * plotH;
  const dx = plotW / points.length;
  const sx = (i: number) => PAD_L + dx * (i + 0.5);
  const h = top + plotH + 8;
  const ink = wrong ? '#94a3b8' : '#0369a1';
  const clInk = wrong ? '#64748b' : '#059669';
  const limInk = wrong ? '#94a3b8' : '#e11d48';
  const labs: { k: string; v: number; t: string; c: string; y: number }[] = [];
  if (show(2)) {
    labs.push({ k: 'cl', v: cl, t: `CL ${cl.toFixed(decimals)}`, c: wrong ? '#475569' : '#047857', y: sy(cl) });
    if (ucl !== undefined) labs.push({ k: 'ucl', v: ucl, t: `UCL ${ucl.toFixed(decimals)}`, c: wrong ? '#475569' : '#be123c', y: sy(ucl) });
    if (lcl !== undefined) labs.push({ k: 'lcl', v: lcl, t: `LCL ${lcl.toFixed(decimals)}`, c: wrong ? '#475569' : '#be123c', y: sy(lcl) });
  }
  labs.sort((a, b) => a.y - b.y);
  for (let i = 1; i < labs.length; i++) if (labs[i].y - labs[i - 1].y < 14) labs[i].y = labs[i - 1].y + 14;
  const above = (v: number) => ucl !== undefined && v > ucl;
  return (
    <SvgShell
      w={w}
      h={h}
      title={title}
      data={{ ...data, cl, ...(ucl !== undefined ? { ucl } : {}), ...(lcl !== undefined ? { lcl } : { 'lcl-drawn': 0 }), points: JSON.stringify(points.map((v) => round(v, 5))), ...(wrong ? { wrong: 1 } : {}) }}
    >
      {head.map((t, i) => (
        <text key={t} x={PAD_L} y={14 + i * 16} fontSize={FONT} fontWeight={700} fill="#0f172a">
          {t}
        </text>
      ))}
      {wrong && (
        <g data-wrong-badge="">
          <rect x={w - 70} y={2} width={66} height={17} rx={3} fill="#e11d48" />
          <text x={w - 37} y={15} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#fff">
            {wrong}
          </text>
        </g>
      )}
      <rect x={PAD_L} y={top} width={plotW} height={plotH} fill={wrong ? '#f1f5f9' : '#f8fafc'} stroke="#cbd5e1" />
      {show(3) && run && (
        <g data-run={`${run.from}-${run.to}`}>
          <rect x={sx(run.from) - dx / 2} y={top} width={dx * (run.to - run.from + 1)} height={plotH} fill="#f59e0b" fillOpacity="0.18" stroke="#d97706" strokeDasharray="3 2" />
          <text x={Math.min(Math.max((sx(run.from) + sx(run.to)) / 2, PAD_L + 60), PAD_L + plotW - 60)} y={top - 5} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#b45309">
            {run.label}
          </text>
        </g>
      )}
      {show(3) &&
        markers.map((m) => (
          <g key={m.slot} data-event={m.slot}>
            <line x1={sx(m.slot) - dx / 2} x2={sx(m.slot) - dx / 2} y1={top - (run ? 22 : 4)} y2={top + plotH} stroke="#7c3aed" strokeWidth="1.6" strokeDasharray="4 2" />
            <text
              x={Math.min(Math.max(sx(m.slot) - dx / 2, PAD_L + 44), PAD_L + plotW - 44)}
              y={top - (run ? 23 : 5)}
              textAnchor="middle"
              fontSize={FONT}
              fontWeight={700}
              fill="#6d28d9"
            >
              ▼ {m.label}
            </text>
          </g>
        ))}
      {show(2) && ucl !== undefined && <line x1={PAD_L} x2={PAD_L + plotW} y1={sy(ucl)} y2={sy(ucl)} stroke={limInk} strokeWidth="1.5" strokeDasharray="5 3" />}
      {show(2) && lcl !== undefined && <line x1={PAD_L} x2={PAD_L + plotW} y1={sy(lcl)} y2={sy(lcl)} stroke={limInk} strokeWidth="1.5" strokeDasharray="5 3" />}
      {show(2) && <line x1={PAD_L} x2={PAD_L + plotW} y1={sy(cl)} y2={sy(cl)} stroke={clInk} strokeWidth="1.5" strokeDasharray={wrong ? '2 2' : undefined} />}
      {show(1) && (
        <g data-series="">
          <polyline points={points.map((v, i) => `${sx(i).toFixed(1)},${sy(v).toFixed(1)}`).join(' ')} fill="none" stroke={ink} strokeWidth="1.3" />
          {points.map((v, i) => (
            <circle key={i} cx={sx(i)} cy={sy(v)} r={show(3) && above(v) && !wrong ? 4.2 : 2.8} fill={show(3) && above(v) && !wrong ? '#e11d48' : ink} stroke="#fff" strokeWidth="1" />
          ))}
        </g>
      )}
      {labs.map((l) => (
        <text key={l.k} x={PAD_L + plotW + 4} y={l.y + 4} fontSize={FONT} fontWeight={700} fill={l.c}>
          {l.t}
        </text>
      ))}
    </SvgShell>
  );
};

/* ---------- workshop CSV (modules/module-07/data/workshop_m7_control_plan_line.csv) — columns used here, copied verbatim ---------- */
export interface Station {
  id: string;
  process: string;
  ctq: string;
  rate: number;
  n: string;
  interval: number;
  containment: number;
  chart: string;
}
export const M7_CSV: Station[] = [
  { id: 'STN-10', process: 'CNC Turning (Single Spindle)', ctq: 'Shaft_OD_mm', rate: 120, n: '5', interval: 30, containment: 60, chart: 'Xbar-R' },
  { id: 'STN-20', process: 'CNC Grinding (Surface Finish)', ctq: 'Surface_Roughness_Ra_um', rate: 90, n: '5', interval: 60, containment: 90, chart: 'Xbar-R' },
  { id: 'STN-30', process: 'Injection Molding (4-Cavity Mold)', ctq: 'Boss_ID_mm (Per Cavity)', rate: 240, n: '4', interval: 60, containment: 240, chart: 'Xbar-R (Stratified Per Cavity)' },
  { id: 'STN-40', process: 'Progressive Stamping Press', ctq: 'Tab_Burr_Height_mm', rate: 600, n: '100', interval: 120, containment: 1200, chart: 'np Chart' },
  { id: 'STN-50', process: 'Automated Torque Assembly', ctq: 'Bolt_Torque_Nm', rate: 60, n: '1', interval: 1, containment: 1, chart: 'I-MR (Auto PLC)' },
  { id: 'STN-60', process: 'Final SMT Solder Inspection', ctq: 'Solder_Bridge_Defects', rate: 40, n: 'Varying', interval: 120, containment: 80, chart: 'u Chart' },
];
/** Max Parts at Risk = Line Speed × Interval / 60 (M7L1-S04) */
export const partsAtRisk = (rate: number, intervalMin: number) => (rate * intervalMin) / 60;
export const STAMPING_NEW_INTERVAL = 30; // page M7L1-S04 / M7L4-S07: "ทุก 30 นาที"
export const stampingReduction = () => {
  const s = M7_CSV.find((r) => r.id === 'STN-40')!;
  const before = partsAtRisk(s.rate, s.interval);
  const after = partsAtRisk(s.rate, STAMPING_NEW_INTERVAL);
  return { rate: s.rate, before, after, cut: 1 - after / before };
};

/* ========== V1 · M7L1-S01 · AST-M7-001 ========== */
export const AstM7001LineOverview: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  return (
    <SvgFigure caption={caption} teachingData={false} stepCount={3}>
      <A11yTitle title={uiT('สายการผลิต 4 กระบวนการ มีจุดควบคุม SPC และระบบตรวจ LPA ครอบอยู่')} />
      {show(1) && (
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4" data-processes="">
          {['Machining', 'Assembly', 'Injection Molding', 'Stamping'].map((p, i) => (
            <div key={p} className="rounded-lg border-2 border-sky-400 bg-sky-50 px-2 py-1.5 text-center text-sm font-bold text-sky-950">
              <span className="block text-xs font-normal text-sky-800">{uiT('กระบวนการ {0}', i + 1)}</span>
              {p}
            </div>
          ))}
        </div>
      )}
      {show(2) && (
        <div data-spc-node="" className="flex items-center justify-center gap-2">
          <span className="text-lg font-bold text-slate-500" aria-hidden="true">
            ↓
          </span>
          <div className="rounded-full border-2 border-emerald-500 bg-emerald-50 px-4 py-1 text-sm font-bold text-emerald-950">{uiT('SPC หน้าไลน์: วัด → พล็อต → ตอบสนอง')}</div>
        </div>
      )}
      {show(3) && (
        <div data-lpa="" className="rounded-xl border-2 border-violet-500 bg-violet-50 px-3 py-1.5 text-center text-sm text-violet-950">
          <span aria-hidden="true">🛡 </span>
          <b>LPA</b> {uiT('ตรวจซ้ำหลายชั้น ให้ระบบไม่เสื่อม')}
        </div>
      )}
    </SvgFigure>
  );
};

/* ========== V2 · M7L1-S02 · AST-M7-002 ========== */
export const V2_PHASES = [
  { title: 'Phase 1 — Identify CTQ', line: 'Customer Drawing · CC/SC · PFMEA' },
  { title: 'Phase 2 — Select Process & Check Readiness', line: 'MSA / Gage R&R · เลือกชนิด Control Chart' },
  { title: 'Phase 3 — Data Collection & Sampling Plan', line: 'Rational Subgroup + ความถี่' },
  { title: 'Phase 4 — Control Rules, Reaction & Sustain', line: 'Rules · Reaction/Escalation · Control Plan · LPA' },
];
export const AstM7002Roadmap: React.FC<VisualProps> = ({ caption, step }) => (
  <SvgFigure caption={caption} teachingData={false} stepCount={4}>
    <A11yTitle title={uiT('แผนวางระบบ SPC 4 เฟส พร้อมด่านเครื่องมือวัด Gage R&R')} />
    <div className="space-y-1">
      {V2_PHASES.map(
        (p, i) =>
          (step === undefined || step >= i + 1) && (
            <React.Fragment key={p.title}>
              {i > 0 && (
                <div className="text-center text-sm font-bold text-slate-500" aria-hidden="true">
                  ↓
                </div>
              )}
              <div data-phase={i + 1} className="rounded-lg border-2 border-sky-400 bg-sky-50 px-3 py-1.5 text-sky-950">
                <div className="text-sm font-bold">{p.title}</div>
                <div className="text-xs sm:text-sm">{uiT(p.line)}</div>
                {i === 1 && (
                  <div data-grr-gate="" className="mt-1 space-y-1 rounded border border-slate-300 bg-white px-2 py-1">
                    <div className="text-xs font-bold text-slate-800 sm:text-sm">{uiT('ด่านเครื่องมือวัด (%GRR) — ไม่ใช่เกณฑ์ Cp/Cpk(AIAG)')}</div>
                    <div className="flex flex-wrap gap-1 text-xs sm:text-sm">
                      <span className="rounded bg-slate-100 px-1.5 py-0.5">{uiT('≤ 10% ใช้ได้')}</span>
                      <span className="rounded bg-slate-100 px-1.5 py-0.5">{uiT('> 10–30% ใช้ได้แต่ต้องระวัง')}</span>
                      <span className="rounded bg-slate-100 px-1.5 py-0.5">{uiT('> 30% ห้ามใช้')}</span>
                      <span className="rounded bg-slate-100 px-1.5 py-0.5">{uiT('ndc ≥ 5')}</span>
                    </div>
                    <div className="text-xs font-bold text-amber-800 sm:text-sm">{uiT('เสถียรก่อน แล้วจึง Cp/Cpk(AIAG)')}</div>
                  </div>
                )}
              </div>
            </React.Fragment>
          ),
      )}
    </div>
  </SvgFigure>
);

/* ========== V3 · M7L1-S03 · AST-M7-003 ========== */
export const V3_FILTERS = ['Safety / Regulatory / Fit & Function (CC / SC)', 'PFMEA High Risk (High Severity / High AP)', 'Unstable / High-Variation: Cpk(AIAG) / Cpk(JEDEC) ต่ำกว่า 1.67 หรือ 1.50 = เข้าเกณฑ์ทบทวน'];
export const AstM7003CtqFunnel: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  return (
    <SvgFigure caption={caption} teachingData={false} stepCount={3}>
      <ResponsiveSvg
        wide={COLUMN}
        render={(w) => {
          const cx = w / 2;
          const rows = [0, 1, 2];
          const narrow = w < 340;
          const bannerH = narrow ? 40 : 24;
          const yTop = bannerH + 10;
          const lines = rows.map((i) => wrap(uiT(V3_FILTERS[i]), Math.floor((w - 2 * (14 + i * 16) - 44) / 6.4)));
          const rowH = Math.max(44, 18 + 14 * Math.max(...lines.map((l) => l.length)));
          const banner = narrow
            ? [uiT('กับดัก: เปิด SPC 40 จุดในเครื่องเดียว'), '→ Pencil-Whipping']
            : [uiT('กับดัก: เปิด SPC 40 จุดในเครื่องเดียว → Pencil-Whipping')];
          return (
            <SvgShell w={w} h={yTop + 3 * rowH + 70} title={uiT('กรวยคัด CTQ จาก 40 จุดบนแบบเหลือเฉพาะจุดสำคัญ Critical Few ด้วยเกณฑ์ CC SC PFMEA และ Cpk(AIAG)')}>
              {show(1) && (
                <g data-top="">
                  <rect x={8} y={4} width={w - 16} height={bannerH} rx={4} fill="#fee2e2" stroke="#e11d48" />
                  {banner.map((t, k) => (
                    <text key={k} x={cx} y={21 + k * 16} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#9f1239">
                      {t}
                    </text>
                  ))}
                </g>
              )}
              {show(2) &&
                rows.map((i) => {
                  const inset = 14 + i * 16;
                  const y = yTop + i * rowH;
                  return (
                    <g key={i} data-filter={i + 1}>
                      <polygon points={`${inset},${y} ${w - inset},${y} ${w - inset - 16},${y + rowH - 4} ${inset + 16},${y + rowH - 4}`} fill="#e0f2fe" stroke="#0369a1" />
                      {lines[i].map((t, k, a) => (
                        <text key={k} x={cx} y={y + rowH / 2 + 2 + (k - (a.length - 1) / 2) * 14} textAnchor="middle" fontSize={FONT} fill="#0c4a6e">
                          {t}
                        </text>
                      ))}
                    </g>
                  );
                })}
              {show(3) && (
                <g data-critical-few="">
                  <rect x={cx - 80} y={yTop + 3 * rowH + 6} width={160} height={26} rx={13} fill="#059669" />
                  <text x={cx} y={yTop + 3 * rowH + 23} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#fff">
                    Critical Few → SPC
                  </text>
                  <text x={cx} y={yTop + 3 * rowH + 52} textAnchor="middle" fontSize={FONT} fill="#334155">
                    {uiT('คัดให้งานวัดคุมได้จริง')}
                  </text>
                </g>
              )}
            </SvgShell>
          );
        }}
      />
    </SvgFigure>
  );
};
/** greedy word wrap at spaces to at most `max` characters per line */
const wrap = (s: string, max: number) => {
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

/* ========== V4 · M7L1-S04 · AST-M7-004 ========== */
/** one declared process stream (teaching data): STN-10 rate 120 pcs/hr = 2 pcs/min, part 101 at 08:00, slow tool-wear drift */
export const V4_STREAM = (() => {
  const { gauss } = seeded(704);
  return Array.from({ length: 121 }, (_, i) => round(25 + 0.0005 * (i / 2) + 0.002 * gauss(), 4));
})();
export const V4_PART0 = 101;
export const V4_CONSEC_PARTS = [101, 102, 103, 104, 105];
export const V4_SCATTER_TIMES = ['08:10', '08:22', '08:35', '08:48', '08:59'];
const minuteOf = (t: string) => Number(t.slice(3)) + (Number(t.slice(0, 2)) - 8) * 60;
export const V4_SCATTER_PARTS = V4_SCATTER_TIMES.map((t) => V4_PART0 + 2 * minuteOf(t));
export const v4Numbers = () => {
  const cons = V4_CONSEC_PARTS.map((p) => V4_STREAM[p - V4_PART0]);
  const scat = V4_SCATTER_PARTS.map((p) => V4_STREAM[p - V4_PART0]);
  return { rCons: range(cons), rScat: range(scat), ...stampingReduction() };
};
export const AstM7004Sampling: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const v = v4Numbers();
  return (
    <SvgFigure caption={caption} stepCount={3}>
      <ResponsiveSvg
        wide={COLUMN}
        render={(w) => {
          const PAD = 8;
          const top = 28;
          const plotH = 62;
          const lo = Math.min(...V4_STREAM);
          const hi = Math.max(...V4_STREAM);
          const sx = (i: number) => PAD + (i / (V4_STREAM.length - 1)) * (w - 2 * PAD);
          const sy = (val: number) => top + plotH - ((val - lo) / (hi - lo)) * plotH;
          const pick = (parts: number[], color: string, key: string) =>
            parts.map((p) => <circle key={`${key}${p}`} data-pick={key} data-part={p} cx={sx(p - V4_PART0)} cy={sy(V4_STREAM[p - V4_PART0])} r={3.8} fill={color} stroke="#fff" strokeWidth="1" />);
          return (
            <SvgShell w={w} h={top + plotH + 46} title={uiT('ข้อมูลกระบวนการชุดเดียว 2 วิธีหยิบ หยิบต่อเนื่องชิ้น 101 ถึง 105 เทียบหยิบกระจายทั้งชั่วโมง')} data={{ 'r-consecutive': round(v.rCons, 4), 'r-scattered': round(v.rScat, 4) }}>
              <text x={PAD} y={12} fontSize={FONT} fontWeight={700} fill="#0f172a">
                {uiT('ชิ้นงานชุดเดียว 08:00–09:00 (ชิ้น {0}–{1})', V4_PART0, V4_PART0 + V4_STREAM.length - 1)}
              </text>
              <text x={PAD} y={24} fontSize={11} fill="#475569">
                {uiT('มีดสึก → ค่าไหลขึ้นช้า ๆ')}
              </text>
              {show(1) && V4_STREAM.map((val, i) => <circle key={i} cx={sx(i)} cy={sy(val)} r={1.5} fill="#94a3b8" />)}
              {show(2) && pick(V4_CONSEC_PARTS, '#059669', 'c')}
              {show(2) && pick(V4_SCATTER_PARTS, '#e11d48', 's')}
              <line x1={PAD} x2={w - PAD} y1={top + plotH + 3} y2={top + plotH + 3} stroke="#64748b" />
              <text x={PAD} y={top + plotH + 14} fontSize={10.5} fill="#334155">
                08:00
              </text>
              <text x={w - PAD} y={top + plotH + 14} textAnchor="end" fontSize={10.5} fill="#334155">
                09:00
              </text>
              {show(2) && (
                <g data-ranges="">
                  <text x={PAD} y={top + plotH + 28} fontSize={11} fontWeight={700} fill="#047857">
                    {uiT('● ต่อเนื่อง 08:00 ชิ้น 101–105: R = {0}', v.rCons.toFixed(4))}
                  </text>
                  <text x={PAD} y={top + plotH + 42} fontSize={11} fontWeight={700} fill="#be123c">
                    {uiT('● กระจาย 08:10…08:59: R = {0}', v.rScat.toFixed(4))}
                  </text>
                </g>
              )}
            </SvgShell>
          );
        }}
      />
      {show(3) && (
        <div data-containment="" className="space-y-0.5 rounded-lg border border-slate-300 bg-white px-2 py-1">
          <div className="text-[10.5px] font-bold leading-tight text-slate-900">{uiT('Parts at Risk = Line Speed × Interval / 60 (STN-40 จาก CSV: {0} pcs/hr)', v.rate)}</div>
          {[
            { key: '120', label: uiT('ทุก 120 นาที'), val: v.before, color: 'bg-rose-500' },
            { key: '30', label: uiT('ทุก {0} นาที', STAMPING_NEW_INTERVAL), val: v.after, color: 'bg-emerald-600' },
          ].map((b) => (
            <div key={b.key} className="flex items-center gap-1.5 text-[10.5px] leading-tight">
              <span className="w-20 shrink-0">{b.label}</span>
              <div className="h-3 min-w-0 flex-1 rounded bg-slate-100">
                <div className={`h-3 rounded ${b.color}`} style={{ width: `${(b.val / v.before) * 100}%` }} />
              </div>
              <b className="w-12 shrink-0 text-right">{fmtInt(b.val)}</b>
            </div>
          ))}
        </div>
      )}
    </SvgFigure>
  );
};

/* ========== V5 · M7L2-S01 · AST-M7-005 ========== */
/** CNC shaft OD, n = 5 consecutive / subgroup; tool wear then insert change after subgroup 10 (teaching data) */
export const V5_INSERT_AT = 10;
export const V5_OD = makeSubgroups(705, 15, 5, (i) => (i < V5_INSERT_AT ? 24.985 + 0.004 * i : 24.985 + 0.004 * (i - V5_INSERT_AT)), 0.003, 3);
/** surface roughness Ra (µm), lower-is-better near 0, n = 5 (declared teaching data) */
export const V5_RA = [
  [0.08, 0.25, 0.12, 0.45, 0.1],
  [0.15, 0.05, 0.38, 0.12, 0.2],
  [0.3, 0.07, 0.14, 0.09, 0.42],
  [0.11, 0.36, 0.06, 0.18, 0.13],
  [0.22, 0.09, 0.48, 0.15, 0.08],
  [0.05, 0.19, 0.27, 0.4, 0.12],
  [0.16, 0.44, 0.1, 0.07, 0.21],
  [0.09, 0.13, 0.35, 0.24, 0.06],
  [0.28, 0.11, 0.08, 0.46, 0.17],
  [0.14, 0.31, 0.05, 0.12, 0.39],
];
export const v5Numbers = () => {
  const od = xbarR(V5_OD);
  const ra = xbarR(V5_RA);
  const trend = longestTrend(od.xbars.slice(0, V5_INSERT_AT));
  return { od, ra, trend };
};
export const AstM7005Machining: React.FC<VisualProps> = ({ caption, step }) => {
  const v = v5Numbers();
  const show = (k: number) => step === undefined || step >= k;
  const sub = (s: number | undefined, at: number) => (s === undefined ? undefined : s >= at ? 3 : 0);
  return (
    <SvgFigure
      caption={caption}
      stepCount={3}
      notes={
        <>
          <p>
            {uiT('Shaft OD (n = 5): X̿ = {0} · R̄ = {1} · UCL/LCL = X̿ ± A₂R̄ · Trend ขึ้นต่อเนื่อง {2} จุด ก่อนเปลี่ยน Insert', f3(v.od.xbb), f3(v.od.rbar), v.trend.len)}
          </p>
          {show(3) && (
            <p>
              {uiT('Ra (n = 5): X̿ = {0} · R̄ = {1} · LCL ดิบ = X̿ − A₂R̄ = ', f3(v.ra.xbb), f3(v.ra.rbar))}
              <b>{sgn(v.ra.lclRaw, 3)}</b> &lt; 0 → <b>{uiT('LCL ไม่ถูกวาด / ไม่ตั้งกฎ < LCL')}</b>
              {uiT(' คุมเฉพาะ UCL')}
            </p>
          )}
        </>
      }
    >
      <ResponsiveSvg
        wide={COLUMN}
        render={(w) => (
          <MiniChart
            w={w}
            title={uiT('X bar chart เส้นผ่านศูนย์กลางเพลา ค่าไหลขึ้นตามมีดสึก และหมุดเปลี่ยน Insert')}
            points={v.od.xbars}
            cl={v.od.xbb}
            ucl={v.od.ucl}
            lcl={v.od.lclRaw}
            head={['X̄ Chart — Shaft OD (mm)']}
            markers={show(2) ? [{ slot: V5_INSERT_AT, label: uiT('เปลี่ยน Insert') }] : []}
            run={{ from: v.trend.from, to: v.trend.to, label: uiT('Trend {0} จุด', v.trend.len) }}
            step={step === undefined ? undefined : step >= 2 ? 3 : 2}
            data={{ chart: 'od-xbar' }}
          />
        )}
      />
      <ResponsiveSvg
        wide={COLUMN}
        render={(w) => (
          <MiniChart
            w={w}
            title={uiT('R chart เส้นผ่านศูนย์กลางเพลา')}
            points={v.od.ranges}
            cl={v.od.rbar}
            ucl={v.od.uclR}
            head={['R Chart — Shaft OD']}
            plotH={70}
            step={step === undefined ? undefined : 2}
            data={{ chart: 'od-r' }}
          />
        )}
      />
      {show(3) && (
        <ResponsiveSvg
          wide={COLUMN}
          render={(w) => (
            <MiniChart
              w={w}
              title={uiT('X bar chart ความหยาบผิว Ra คุมเฉพาะ UCL เพราะ LCL ดิบติดลบ')}
              points={v.ra.xbars}
              cl={v.ra.xbb}
              ucl={v.ra.ucl}
              head={[uiT('X̄ Chart — Ra (µm) · UCL เท่านั้น')]}
              plotH={80}
              step={sub(step, 3)}
              data={{ chart: 'ra-xbar', 'lcl-raw': round(v.ra.lclRaw, 5) }}
            />
          )}
        />
      )}
    </SvgFigure>
  );
};

/* ========== V6 · M7L2-S02 · AST-M7-006 ========== */
/** PLC torque reads (N·m), one per part, 100 % (teaching data); part 14 slips */
export const V6_TORQUE = [12.05, 11.92, 12.1, 11.98, 12.03, 11.89, 12.12, 12.0, 11.95, 12.08, 11.97, 12.04, 11.9, 13.4, 12.02, 11.96, 12.07, 11.99, 12.01, 11.94];
export const v6Numbers = () => {
  const x = V6_TORQUE;
  const mr = x.slice(1).map((v, i) => Math.abs(v - x[i]));
  const xbar = mean(x);
  const mrbar = mean(mr);
  const ucl = xbar + E2 * mrbar;
  const lcl = xbar - E2 * mrbar;
  const ooc = x.flatMap((v, i) => (v > ucl || v < lcl ? [i] : []));
  return { xbar, mrbar, ucl, lcl, uclMr: D4_MR * mrbar, ooc, containment: M7_CSV.find((r) => r.id === 'STN-50')!.containment };
};
export const AstM7006Assembly: React.FC<VisualProps> = ({ caption, step }) => {
  const v = v6Numbers();
  const show = (k: number) => step === undefined || step >= k;
  return (
    <SvgFigure caption={caption} stepCount={3} notes={show(3) && <p>{uiT('นับจุดบัดกรีเสียเมื่อยอดแผงเปลี่ยน → u Chart (ลิมิตขั้นบันได)')}</p>}>
      <ResponsiveSvg
        wide={COLUMN}
        render={(w) => (
          <MiniChart
            w={w}
            title={uiT('I chart แรงบิดจาก PLC ทุกชิ้น จุดหลุดหนึ่งจุด interlock หยุดหนึ่งชิ้น')}
            points={V6_TORQUE}
            cl={v.xbar}
            ucl={v.ucl}
            lcl={v.lcl}
            decimals={2}
            head={[uiT('I Chart — Torque (N·m) อ่าน 100% จาก PLC')]}
            markers={v.ooc.map((i) => ({ slot: i + 1, label: uiT('interlock กักกัน {0} ชิ้น', v.containment) }))}
            step={step === undefined ? undefined : step >= 1 ? 3 : 0}
            data={{ chart: 'torque-i', ooc: JSON.stringify(v.ooc) }}
          />
        )}
      />
      {show(2) && (
        <div data-smt="" className="flex items-center gap-2 rounded-lg border border-sky-300 bg-sky-50 px-2 py-1.5">
          <svg viewBox="0 0 60 40" className="h-10 w-16 shrink-0" role="img">
            <title>{uiT('แผงวงจร 1 แผ่น วัด 16 จุด')}</title>
            <rect x="1" y="1" width="58" height="38" rx="3" fill="#166534" />
            {Array.from({ length: 16 }, (_, i) => (
              <circle key={i} cx={8 + (i % 4) * 14} cy={7 + Math.floor(i / 4) * 9} r="2" fill="#fde047" />
            ))}
          </svg>
          <div className="min-w-0 text-xs leading-snug text-sky-950 sm:text-sm">
            {uiT('SMT 16 จุด/แผ่น: ① ค่าเฉลี่ยต่อแผ่น → ')}
            <b>I-MR</b>
            <br />
            {uiT('② ความแปรปรวนภายในแผ่น → ')}
            <b>{uiT('chart แยก')}</b>
            {uiT(' (ไม่ใช่ subgroup ของ X̄-S)')}
          </div>
        </div>
      )}
    </SvgFigure>
  );
};

/* ========== V7 · M7L2-S03 · AST-M7-007 ========== */
/** 4-cavity mold, 8 hours, 4 consecutive shots per cavity per hour (n = 4 per CSV STN-30), Boss ID mm (teaching data) */
export const V7_OFFSETS = [-0.024, -0.008, 0.008, 0.024];
export const V7_SHOTS: number[][][] = (() => {
  const { gauss } = seeded(707);
  return Array.from({ length: 8 }, () => V7_OFFSETS.map((o) => Array.from({ length: 4 }, () => round(8.5 + o + 0.004 * gauss(), 4))));
})();
/** wrong: one shot from each cavity mixed into one subgroup (same measurements: shot 1 of every cavity) */
export const v7Mixed = () => xbarR(V7_SHOTS.map((hr) => hr.map((cav) => cav[0])));
/** right: one chart per cavity, subgroup = 4 consecutive shots of that cavity */
export const v7PerCavity = () => V7_OFFSETS.map((_, c) => xbarR(V7_SHOTS.map((hr) => hr[c])));
export const AstM7007Injection: React.FC<VisualProps> = ({ caption, step }) => {
  const mix = v7Mixed();
  const per = v7PerCavity();
  const show = (k: number) => step === undefined || step >= k;
  return (
    <SvgFigure
      caption={caption}
      mode="stacked"
      stepCount={2}
      notes={
        <p>
          {uiT('ข้อมูลชุดเดียวกัน (8 ชม. × 4 cavity × 4 ช็อต): ผสม 1 ช็อต/cavity → R̄ = {0} ลิมิตกว้าง ±{1} · แยก cavity → R̄ = {2}', f3(mix.rbar), f3(A2[4] * mix.rbar), per.map((p) => f3(p.rbar)).join(' / '))}
        </p>
      }
    >
      {show(1) && (
        <ResponsiveSvg
          wide={STACKED}
          mid={STACKED_MID}
          render={(w) => (
            <MiniChart
              w={w}
              title={uiT('ผิด หยิบ cavity 1 ถึง 4 อย่างละชิ้นรวมเป็นกลุ่มเดียว ลิมิตถ่างกว้าง จุดเกาะเส้นกลาง')}
              points={mix.xbars}
              cl={mix.xbb}
              ucl={mix.ucl}
              lcl={mix.lclRaw}
              head={[uiT('ผสม Cavity 1–4 เป็น 1 Subgroup (n = 4)')]}
              wrong={uiT('ผิด ✕')}
              plotH={80}
              data={{ chart: 'mixed' }}
            />
          )}
        />
      )}
      {show(2) && (
        <div data-per-cavity="" className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {per.map((p, c) => (
            <ResponsiveSvg
              key={c}
              wide={COLUMN}
              mid={NARROW}
              render={(w) => (
                <MiniChart
                  w={w}
                  title={uiT('ถูก กราฟแยก cavity {0} กลุ่มละ 4 ช็อตต่อเนื่อง', c + 1)}
                  points={p.xbars}
                  cl={p.xbb}
                  ucl={p.ucl}
                  lcl={p.lclRaw}
                  head={[uiT('Cavity {0} — แยกกราฟ (n = 4)', c + 1)]}
                  plotH={70}
                  data={{ chart: `cavity-${c + 1}` }}
                />
              )}
            />
          ))}
        </div>
      )}
    </SvgFigure>
  );
};

/* ========== V8 · M7L2-S04 · AST-M7-008 ========== */
export const V8_COIL_AT = 7;
export const V8_SHIFT_RULE = 7; // CSV SPC_Rules_Config: "Shift (7 pts, AIAG)"
/** bend angle (deg), n = 5 consecutive, new coil from subgroup 8 (teaching data) */
export const V8_BEND = makeSubgroups(708, 14, 5, (i) => (i < V8_COIL_AT ? 90.0 : 90.12), 0.08, 2);
/** burr Go/No-Go rejects, fixed n = 100 per audit (CSV STN-40 Subgroup_n = 100) (teaching data) */
export const V8_NP = { n: 100, d: [1, 2, 1, 0, 2, 1, 3, 1, 2, 1, 0, 2, 1, 2, 1, 3, 2, 1, 2, 1] };
export const v8Numbers = () => {
  const bend = xbarR(V8_BEND);
  const run = longestRunOneSide(bend.xbars, bend.xbb);
  const d = V8_NP.d;
  const pbar = sum(d) / (d.length * V8_NP.n);
  const npbar = sum(d) / d.length;
  const half = 3 * Math.sqrt(npbar * (1 - pbar));
  return { bend, run, npbar, pbar, uclNp: npbar + half, lclNpRaw: npbar - half };
};
export const AstM7008Stamping: React.FC<VisualProps> = ({ caption, step }) => {
  const v = v8Numbers();
  const show = (k: number) => step === undefined || step >= k;
  const shiftOk = v.run.len >= V8_SHIFT_RULE && v.run.from >= V8_COIL_AT;
  return (
    <SvgFigure
      caption={caption}
      stepCount={3}
      notes={
        show(3) && (
          <p>
            {uiT('np (n = {0} คงที่): np̄ = {1} · UCL = {2} · LCL ดิบ = np̄ − 3√(np̄(1 − p̄)) = ', V8_NP.n, f2(v.npbar), f2(v.uclNp))}
            <b>{sgn(v.lclNpRaw, 2)}</b>
            {uiT(' < 0 → ปัดเป็น ')}
            <b>LCL = 0</b>
          </p>
        )
      }
    >
      <ResponsiveSvg
        wide={COLUMN}
        render={(w) => (
          <MiniChart
            w={w}
            title={uiT('X bar chart มุมพับ หมุดเปลี่ยน coil และค่าอยู่ด้านเดียวของเส้นกลางต่อเนื่อง')}
            points={v.bend.xbars}
            cl={v.bend.xbb}
            ucl={v.bend.ucl}
            lcl={v.bend.lclRaw}
            decimals={2}
            head={['X̄ Chart — Bend Angle (°)']}
            markers={show(2) ? [{ slot: V8_COIL_AT, label: uiT('เปลี่ยน Coil') }] : []}
            run={shiftOk && show(2) ? { from: v.run.from, to: v.run.to, label: uiT('Shift {0} จุด (กฎ {1})', v.run.len, V8_SHIFT_RULE) } : undefined}
            step={step === undefined ? undefined : step >= 2 ? 3 : 2}
            data={{ chart: 'bend-xbar', run: v.run.len }}
          />
        )}
      />
      {show(3) && (
        <ResponsiveSvg
          wide={COLUMN}
          render={(w) => (
            <AttributeChart
              w={w}
              title={uiT('np chart ครีบคม ตรวจคงที่ {0} ชิ้น LCL ดิบติดลบจึงปัดเป็นศูนย์', V8_NP.n)}
              points={V8_NP.d}
              cl={v.npbar}
              ucl={v.uclNp}
              lclRaw={v.lclNpRaw}
              decimals={2}
              headLines={[uiT('np Chart — Burr Go/No-Go (n = {0} คงที่)', V8_NP.n)]}
              xLabels={{ 0: '1', 19: '20' }}
              data={{ chart: 'np' }}
            />
          )}
        />
      )}
    </SvgFigure>
  );
};

/* ========== V9 · M7L3-S01 · AST-M7-009 ========== */
const Clock: React.FC<{ cx: number; cy: number; r: number; h: number; m: number; color: string }> = ({ cx, cy, r, h, m, color }) => {
  const ah = ((h % 12) + m / 60) * 30 * (Math.PI / 180);
  const am = m * 6 * (Math.PI / 180);
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#fff" stroke={color} strokeWidth="2.5" />
      {Array.from({ length: 12 }, (_, i) => (
        <line key={i} x1={cx + (r - 4) * Math.sin((i * Math.PI) / 6)} y1={cy - (r - 4) * Math.cos((i * Math.PI) / 6)} x2={cx + r * Math.sin((i * Math.PI) / 6)} y2={cy - r * Math.cos((i * Math.PI) / 6)} stroke="#64748b" />
      ))}
      <line x1={cx} y1={cy} x2={cx + r * 0.5 * Math.sin(ah)} y2={cy - r * 0.5 * Math.cos(ah)} stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
      <line x1={cx} y1={cy} x2={cx + r * 0.8 * Math.sin(am)} y2={cy - r * 0.8 * Math.cos(am)} stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
    </g>
  );
};
export const AstM7009Wallpaper: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  return (
    <SvgFigure caption={caption} teachingData={false} stepCount={3}>
      <ResponsiveSvg
        wide={COLUMN}
        render={(w) => {
          const half = w / 2;
          return (
            <SvgShell w={w} h={196} title={uiT('นาฬิกาเทียบ Wallpaper SPC พล็อตตอน 16:45 กับ Real-time วัดแล้วพล็อตภายใน 1 นาที')}>
              {show(1) && (
                <g data-wallpaper="">
                  <text x={half / 2} y={16} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#9f1239">
                    Wallpaper SPC ✕
                  </text>
                  <Clock cx={half / 2} cy={62} r={34} h={16} m={45} color="#e11d48" />
                  <text x={half / 2} y={114} textAnchor="middle" fontSize={FONT} fill="#0f172a">
                    {uiT('พล็อตทีเดียว 16:45')}
                  </text>
                </g>
              )}
              {show(2) && (
                <g data-drift="">
                  <text x={half / 2} y={134} textAnchor="middle" fontSize={FONT} fill="#9f1239">
                    {uiT('เครื่องเพี้ยน 09:00')}
                  </text>
                  <text x={half / 2} y={150} textAnchor="middle" fontSize={FONT} fill="#9f1239">
                    {uiT('→ ของเสียทั้งวัน')}
                  </text>
                </g>
              )}
              {show(3) && (
                <g data-realtime="">
                  <text x={half + half / 2} y={16} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#047857">
                    Real-time ✓
                  </text>
                  <Clock cx={half + half / 2} cy={62} r={34} h={9} m={0} color="#059669" />
                  <text x={half + half / 2} y={114} textAnchor="middle" fontSize={FONT} fill="#0f172a">
                    {uiT('09:00 วัดเสร็จ')}
                  </text>
                  <text x={half + half / 2} y={134} textAnchor="middle" fontSize={FONT} fill="#047857">
                    {uiT('พล็อตทันที')}
                  </text>
                  <text x={half + half / 2} y={150} textAnchor="middle" fontSize={FONT} fill="#047857">
                    {uiT('ภายใน 1 นาที')}
                  </text>
                </g>
              )}
              <line x1={half} x2={half} y1={6} y2={160} stroke="#cbd5e1" />
              <text x={w / 2} y={184} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#0f172a">
                {uiT('วัดเสร็จ → พล็อต → อ่านกฎ ก่อนเดินเครื่องต่อ')}
              </text>
            </SvgShell>
          );
        }}
      />
    </SvgFigure>
  );
};

/* ========== V10 · M7L3-S02 · AST-M7-010 ========== */
export const V10_STEPS = ['หยุด/Pause จ่ายชิ้นงาน', 'วัดซ้ำจุดเดิมภายใน 2 นาที', 'กักกันย้อนหลังถึง Subgroup ที่ดีล่าสุด (สูงสุด 60 ชิ้น)', 'ตรวจคมมีด/เปลี่ยน Insert ตาม WI-CNC-05'];
export const AstM7010ReactionPlan: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  return (
    <SvgFigure caption={caption} teachingData={false} stepCount={2}>
      <A11yTitle title={uiT('เทียบ Reaction Plan แบบแจ้งหัวหน้างาน กับแบบมืออาชีพ 4 ขั้นที่มีเวลาและจำนวนชิ้นชัด')} />
      {show(1) && (
        <div data-card="vague" className="rounded-lg border-2 border-rose-400 bg-rose-50 px-3 py-1.5 text-rose-950">
          <div className="text-sm font-bold">{uiT('✕ ใช้ไม่ได้จริง (Vague)')}</div>
          <div className="text-xs sm:text-sm">{uiT('"แจ้งหัวหน้างาน (Notify Supervisor)" · ไม่ระบุจำนวนชิ้น · ปรับ Offset มั่วแม้อยู่ในลิมิต')}</div>
        </div>
      )}
      {show(2) && (
        <div data-card="actionable" className="rounded-lg border-2 border-emerald-500 bg-emerald-50 px-3 py-1.5 text-emerald-950">
          <div className="text-sm font-bold">{uiT('✓ ชัดเจน (Actionable & Time-Bound)')}</div>
          <ol className="mt-0.5 list-decimal space-y-0.5 pl-5 text-xs sm:text-sm">
            {V10_STEPS.map((s) => (
              <li key={s}>{uiT(s)}</li>
            ))}
          </ol>
          <div className="mt-1 rounded bg-white px-2 py-0.5 text-xs font-bold text-amber-900 sm:text-sm">{uiT('ห้ามปรับ Offset ใน Common Cause — ปรับเฉพาะเมื่อ OOC พร้อมบันทึก Log')}</div>
        </div>
      )}
    </SvgFigure>
  );
};

/* ========== V11 · M7L3-S03 · AST-M7-011 ========== */
export const V11_TIERS = [
  { tier: 'Tier 1 — Operator', time: '0–15 นาที', act: 'Pause · Verify การวัด · กักกัน · ตรวจ Condition / Event Log' },
  { tier: 'Tier 2 — Line Leader / Technician', time: '15–60 นาที', act: 'OOC ซ้ำ/แก้ไม่จบ → พารามิเตอร์, Setup, Fixture, Sort 100%' },
  { tier: 'Tier 3 — Quality / Process Engineer', time: '> 60 นาที', act: 'Hold Lot (แนวปฏิบัติ OCAP ไม่ใช่ข้อกำหนดมาตรฐาน) · MRB / 8D' },
];
export const AstM7011Escalation: React.FC<VisualProps> = ({ caption, step }) => (
  <SvgFigure caption={caption} teachingData={false} stepCount={3} notes={<p>{uiT('เวลาแต่ละ Tier เป็นตัวอย่างนโยบายโรงงาน ปรับตามกำลังคนได้')}</p>}>
    <A11yTitle title={uiT('บันไดยกระดับปัญหา 3 ชั้น 0 ถึง 15 นาที 15 ถึง 60 นาที และเกิน 60 นาที')} />
    <div className="flex flex-col-reverse gap-1">
      {V11_TIERS.map(
        (t, i) =>
          (step === undefined || step >= i + 1) && (
            <div key={t.tier} data-tier={i + 1} className={`rounded-lg border-2 px-3 py-1.5 ${['border-sky-400 bg-sky-50 text-sky-950', 'border-amber-400 bg-amber-50 text-amber-950', 'border-rose-400 bg-rose-50 text-rose-950'][i]}`} style={{ marginLeft: `${i * 8}%` }}>
              <div className="flex flex-wrap items-baseline justify-between gap-1">
                <span className="text-sm font-bold">{t.tier}</span>
                <span className="rounded bg-white px-1.5 text-xs font-bold sm:text-sm">{uiT(t.time)}</span>
              </div>
              <div className="text-xs sm:text-sm">{uiT(t.act)}</div>
            </div>
          ),
      )}
    </div>
  </SvgFigure>
);

/* ========== V12 · M7L4-S01 · AST-M7-012 ========== */
export const V12_LAYERS = [
  { who: 'Layer 3 — Plant Manager / Leadership', freq: 'รายเดือน' },
  { who: 'Layer 2 — Department Manager', freq: 'รายสัปดาห์' },
  { who: 'Layer 1 — Line Supervisor', freq: 'ทุกวัน/ทุกกะ' },
];
export const AstM7012LpaPyramid: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  return (
    <SvgFigure caption={caption} teachingData={false} stepCount={3}>
      <ResponsiveSvg
        wide={COLUMN}
        render={(w) => {
          const rowH = 46;
          const cx = w / 2;
          return (
            <SvgShell w={w} h={3 * rowH + 34} title={uiT('ปิรามิด LPA 3 ชั้น หัวหน้างานทุกวัน ผู้จัดการรายสัปดาห์ ผู้บริหารรายเดือน ตรวจจุดละ 5 ถึง 10 นาทีที่ Gemba')}>
              {V12_LAYERS.map((l, i) => {
                const k = 3 - i; // reveal from the base (Layer 1) up
                if (!show(k)) return null;
                const halfTop = (w / 2 - 6) * ((i + 0.0) / 3) + 0;
                const yT = 4 + i * rowH;
                const wT = ((i === 0 ? 0.36 : i === 1 ? 0.62 : 0.84) * (w - 12)) / 2;
                const wB = ((i === 0 ? 0.62 : i === 1 ? 0.84 : 1) * (w - 12)) / 2;
                void halfTop;
                return (
                  <g key={l.who} data-layer={3 - i}>
                    <polygon points={`${cx - wT},${yT} ${cx + wT},${yT} ${cx + wB},${yT + rowH - 3} ${cx - wB},${yT + rowH - 3}`} fill={['#ede9fe', '#ddd6fe', '#c4b5fd'][i]} stroke="#6d28d9" />
                    <text x={cx} y={yT + 19} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#2e1065">
                      {l.who.split(' — ')[0]} · {uiT(l.freq)}
                    </text>
                    <text x={cx} y={yT + 35} textAnchor="middle" fontSize={FONT} fill="#4c1d95">
                      {l.who.split(' — ')[1]}
                    </text>
                  </g>
                );
              })}
              <text x={cx} y={3 * rowH + 26} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#0f172a">
                {uiT('ตรวจจุดละ 5–10 นาที ที่หน้างานจริง (Gemba)')}
              </text>
            </SvgShell>
          );
        }}
      />
    </SvgFigure>
  );
};

/* ========== V13 · M7L4-S02 · AST-M7-013 ========== */
export const V13_ITEMS = [
  ['Real-Time Check', 'จุดล่าสุดพล็อตตรงเวลา?'],
  ['Rational Subgroup Integrity', 'หยิบต่อเนื่อง ไม่ผสม ไม่ Cherry-pick?'],
  ['Rule & Zero-Bound Literacy', 'รู้ Rule 1 + กฎเสริมที่เปิดอยู่?'],
  ['Event Log Match', 'เปลี่ยนมีด/Coil ถูกจดตรงใบ Log?'],
  ['Reaction Plan Execution', 'Containment + แก้สาเหตุ + ลงนาม?'],
  ['Gage Validity', 'รหัสตรง Control Plan · สติกเกอร์ยังไม่หมดอายุ?'],
];
export const AstM7013LpaChecklist: React.FC<VisualProps> = ({ caption, step }) => (
  <SvgFigure caption={caption} teachingData={false} stepCount={6}>
    <A11yTitle title={uiT('คลิปบอร์ด 6 ข้อตรวจ LPA สำหรับ SPC')} />
    <div className="rounded-xl border-4 border-amber-300 bg-amber-50 px-2 pb-2 pt-1">
      <div className="mx-auto mb-1 h-2 w-16 rounded-b bg-slate-500" aria-hidden="true" />
      <ol className="space-y-1">
        {V13_ITEMS.map(
          ([t, q], i) =>
            (step === undefined || step >= i + 1) && (
              <li key={t} data-item={i + 1} className="flex items-start gap-2 rounded bg-white px-2 py-1 text-xs sm:text-sm">
                <span aria-hidden="true" className="font-bold text-emerald-700">
                  ☐
                </span>
                <span className="min-w-0">
                  <b>
                    {i + 1}. {t}
                  </b>{' '}
                  — {uiT(q)}
                </span>
              </li>
            ),
        )}
      </ol>
    </div>
  </SvgFigure>
);

/* ========== V14 · M7L4-S03 · AST-M7-014 ========== */
export const V14_BOXES = ['PFMEA', 'Control Plan', 'SPC Chart', 'LPA'];
export const AstM7014ClosedLoop: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const vertical = (w: number) => {
    const bw = w - 110;
    const bh = 34;
    const gap = 22;
    const x = 10;
    const y = (i: number) => 6 + i * (bh + gap);
    const h = y(4) + 6;
    return (
      <SvgShell w={w} h={h} title={uiT('วงจรปิด PFMEA ไป Control Plan ไป SPC ไป LPA และลูกศรป้อนกลับจาก LPA ไป PFMEA และ Control Plan รายไตรมาส')} data={{ forward: 3, feedback: show(2) ? 1 : 0 }}>
        <defs>
          <marker id={`m7a-${w}`} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" fill="#0369a1" />
          </marker>
          <marker id={`m7b-${w}`} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" fill="#7c3aed" />
          </marker>
        </defs>
        {V14_BOXES.map((b, i) => (
          <g key={b} data-box={b}>
            <rect x={x} y={y(i)} width={bw} height={bh} rx={6} fill="#e0f2fe" stroke="#0369a1" strokeWidth="1.5" />
            <text x={x + bw / 2} y={y(i) + 21} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#0c4a6e">
              {b}
            </text>
            {i < 3 && <line data-arrow="forward" x1={x + bw / 2} x2={x + bw / 2} y1={y(i) + bh} y2={y(i + 1) - 3} stroke="#0369a1" strokeWidth="2" markerEnd={`url(#m7a-${w})`} />}
          </g>
        ))}
        {show(2) && (
          <g data-arrow="feedback">
            <path d={`M${x + bw},${y(3) + bh / 2} H${x + bw + 30} V${y(0) + bh / 2 + 6} H${x + bw + 4}`} fill="none" stroke="#7c3aed" strokeWidth="2" strokeDasharray="5 3" markerEnd={`url(#m7b-${w})`} />
            <line x1={x + bw + 30} x2={x + bw + 4} y1={y(1) + bh / 2} y2={y(1) + bh / 2} stroke="#7c3aed" strokeWidth="2" strokeDasharray="5 3" markerEnd={`url(#m7b-${w})`} />
            <text x={x + bw + 36} y={y(2) + 4} fontSize={FONT} fontWeight={700} fill="#6d28d9">
              {uiT('ป้อนกลับ')}
            </text>
            <text x={x + bw + 36} y={y(2) + 20} fontSize={FONT} fontWeight={700} fill="#6d28d9">
              {uiT('รายไตรมาส')}
            </text>
          </g>
        )}
      </SvgShell>
    );
  };
  return (
    <SvgFigure caption={caption} teachingData={false} stepCount={2} notes={<p>{uiT('ลูกศรป้อนกลับมีเส้นเดียว: LPA ส่งความถี่ OOC กลับไปปรับ PFMEA / Control Plan ทุกไตรมาส')}</p>}>
      <ResponsiveSvg wide={COLUMN} render={vertical} />
    </SvgFigure>
  );
};

/* ========== V15 · M7L4-S05 · AST-M7-015 (full width) ========== */
export const V15_FLAGS: Record<string, string> = {
  'STN-10': 'Trend 6 จุด',
  'STN-20': 'UCL เท่านั้น (LCL < 0 ไม่ Valid)',
  'STN-30': 'ห้ามผสม Cavity',
  'STN-40': 'LCL = 0',
  'STN-50': 'Auto-interlock',
  'STN-60': 'Staircase limits',
};
const unitOf = (s: Station) => (s.id === 'STN-60' ? 'แผง' : 'ชิ้น');
const nText = (s: Station) => (s.n === 'Varying' ? '20–50 แผง (เปลี่ยน)' : `n = ${s.n}`);
export const AstM7015Dashboard: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const hl = (id: string) => (show(2) && id === 'STN-20' ? 'ring-2 ring-amber-500' : show(3) && id === 'STN-30' ? 'ring-2 ring-amber-500' : '');
  const label = uiT('แดชบอร์ดแผนควบคุม 6 สถานี กราฟ ขนาดตัวอย่าง ช่วงตรวจ ปริมาณกักกัน และธงเตือน');
  return (
    <SvgFigure caption={caption} mode="stacked" teachingData={false} stepCount={3} notes={<p>{uiT('Containment = Line_Rate × Interval / 60 คำนวณจาก CSV ตรงกับคอลัมน์ Containment_Max_Pcs ทุกแถว')}</p>}>
      {show(1) && (
        <>
          <div data-mode="table" role="img" aria-label={label} className="hidden md:block">
            <table className="w-full table-fixed border-collapse text-left text-sm">
              <thead>
                <tr className="bg-slate-100 text-slate-900">
                  {['Station + CTQ', 'Chart', 'n / ช่วงตรวจ', 'Containment', 'ธง'].map((h) => (
                    <th key={h} className="px-2 py-1.5">
                      {uiT(h)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {M7_CSV.map((s) => (
                  <tr key={s.id} data-row={s.id} className={`border-b border-slate-200 ${hl(s.id)}`}>
                    <td className="px-2 py-1">
                      <b>{s.id}</b> {s.ctq}
                    </td>
                    <td className="px-2 py-1">{s.chart}</td>
                    <td className="px-2 py-1">
                      {uiT('{0} / {1} นาที', uiT(nText(s)), s.interval)}
                    </td>
                    <td className="px-2 py-1" data-containment={partsAtRisk(s.rate, s.interval)}>
                      <b>
                        {fmtInt(partsAtRisk(s.rate, s.interval))} {uiT(unitOf(s))}
                      </b>{' '}
                      <span className="text-slate-600">
                        ({s.rate}×{s.interval}/60)
                      </span>
                    </td>
                    <td className="px-2 py-1">
                      <span className="rounded bg-amber-100 px-1.5 py-0.5 text-amber-900">{uiT(V15_FLAGS[s.id])}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div data-mode="cards" role="img" aria-label={label} className="space-y-1.5 md:hidden">
            {M7_CSV.map((s) => (
              <div key={s.id} data-card={s.id} className={`rounded-lg border-2 border-slate-300 bg-white px-2.5 py-1.5 ${hl(s.id)}`}>
                <div className="text-sm font-bold text-slate-900">
                  {s.id} {s.ctq}
                </div>
                <div className="text-xs text-slate-800">
                  {s.chart} · {uiT(nText(s))}
                </div>
                <div className="text-xs text-slate-800">{uiT('ช่วงตรวจ {0} นาที', s.interval)}</div>
                <div className="text-xs text-slate-800">
                  Containment <b>{fmtInt(partsAtRisk(s.rate, s.interval))} {uiT(unitOf(s))}</b> ({s.rate}×{s.interval}/60)
                </div>
                <span className="mt-0.5 inline-block rounded bg-amber-100 px-1.5 py-0.5 text-xs text-amber-900">{uiT(V15_FLAGS[s.id])}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </SvgFigure>
  );
};

/* ========== V16 · M7L4-S07 · AST-M7-016 (full width) ========== */
export const V16_CHECKS = ['Containment Volume', 'Rational Subgroup', 'Mandatory / Optional Rules', 'Reaction / Escalation', 'LPA Audit Readiness'];
export const AstM7016Sustain: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const s = stampingReduction();
  return (
    <SvgFigure caption={caption} mode="stacked" teachingData={false} stepCount={2}>
      <A11yTitle title={uiT('สรุปแผนควบคุม 5 ด้าน ครบ 6 จาก 6 สถานีตามบท และตัวอย่างลดปริมาณกักกันจาก 1200 เหลือ 300 ชิ้น')} />
      {show(1) && (
        <div data-checks="" className="space-y-1">
          <div className="text-sm font-bold text-slate-900">{uiT('ด้านที่ตรวจในบท — บทระบุว่าครบ 6/6 สถานี (ข้อความในบท ไม่ใช่ผลที่วัด)')}</div>
          <div className="flex flex-wrap gap-1.5">
            {V16_CHECKS.map((c) => (
              <span key={c} className="rounded-full border border-emerald-500 bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-900 sm:text-sm">
                {c}
              </span>
            ))}
          </div>
        </div>
      )}
      {show(2) && (
        <div data-reduction={s.cut} className="space-y-1 rounded-lg border border-slate-300 bg-white px-3 py-2">
          <div className="inline-block rounded bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-900">{uiT('ตัวอย่างที่คำนวณจากโจทย์ Workshop Part B')}</div>
          <div className="text-sm text-slate-900">
            {uiT('STN-40 Stamping {0} pcs/hr: ตรวจทุก 120 นาที = ', s.rate)}
            <b>{fmtInt(s.before)}</b>
            {uiT(' ชิ้น → ทุก {0} นาที = ', STAMPING_NEW_INTERVAL)}
            <b>{fmtInt(s.after)}</b>
            {uiT(' ชิ้น (ลด ')}
            <b>{Math.round(s.cut * 100)}%</b>)
          </div>
          {[
            { label: uiT('ทุก 120 นาที'), val: s.before, color: 'bg-rose-500', key: 'before' },
            { label: uiT('ทุก {0} นาที', STAMPING_NEW_INTERVAL), val: s.after, color: 'bg-emerald-600', key: 'after' },
          ].map((b) => (
            <div key={b.key} className="flex items-center gap-2 text-xs sm:text-sm">
              <span className="w-20 shrink-0">{b.label}</span>
              <div className="h-4 min-w-0 flex-1 rounded bg-slate-100">
                <div data-bar={b.key} className={`h-4 rounded ${b.color}`} style={{ width: `${(b.val / s.before) * 100}%` }} />
              </div>
              <b className="w-14 shrink-0 text-right">{fmtInt(b.val)}</b>
            </div>
          ))}
        </div>
      )}
    </SvgFigure>
  );
};

/* ========== V17 · M7L4-S08 · AST-M7-017 ========== */
export const V17_TOOLS = ['OCAP เต็มรูปแบบ', '7 QC Tools', '5 Why / Fishbone / Fault Tree', 'PDCA / Kaizen / DMAIC'];
export const AstM7017Bridge: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  return (
    <SvgFigure caption={caption} teachingData={false} stepCount={2}>
      <A11yTitle title={uiT('สะพานจาก Module 7 สู่ Module 8 แก้ปัญหาด้วย OCAP 7 QC Tools 5 Why Fishbone Fault Tree และ PDCA Kaizen DMAIC')} />
      {show(1) && (
        <div data-m7="" className="rounded-lg border-2 border-sky-400 bg-sky-50 px-3 py-1.5 text-sm text-sky-950">
          <b>Module 7:</b>
          {uiT(' ระบบ SPC บนสายการผลิตจับสัญญาณ OOC ได้แล้ว')}
        </div>
      )}
      {show(2) && (
        <>
          <div className="text-center text-lg font-bold text-slate-500" aria-hidden="true">
            ↓
          </div>
          <div data-m8="" className="rounded-lg border-2 border-emerald-500 bg-emerald-50 px-3 py-1.5 text-emerald-950">
            <div className="text-sm font-bold">Module 8: SPC Problem Solving</div>
            <div className="mt-1 grid grid-cols-1 gap-1 sm:grid-cols-2">
              {V17_TOOLS.map((t) => (
                <span key={t} className="rounded bg-white px-2 py-0.5 text-xs font-bold sm:text-sm">
                  {uiT(t)}
                </span>
              ))}
            </div>
          </div>
        </>
      )}
    </SvgFigure>
  );
};

/* ---------- step cues for narration_beats.json: step k → { cue, seg } (seg = index in ttsCleanTh.split(', ')) ---------- */
export const M7_STEP_CUES: Record<string, { cue: string; seg: number }[]> = {
  'M7L1-S01': [
    { cue: '4 กระบวนการบนสาย', seg: 1 },
    { cue: 'โหนด SPC หน้าไลน์', seg: 1 },
    { cue: 'โล่ LPA', seg: 1 },
  ],
  'M7L1-S02': V2_PHASES.map((p) => ({ cue: p.title, seg: 0 })),
  'M7L1-S03': [
    { cue: 'กับดัก 40 จุด / Pencil-Whipping', seg: 0 },
    { cue: 'เกณฑ์คัด CC/SC · PFMEA · Cpk(AIAG)', seg: 1 },
    { cue: 'Critical Few', seg: 1 },
  ],
  'M7L1-S04': [
    { cue: 'ข้อมูลชุดเดียว 08:00–09:00', seg: 0 },
    { cue: 'หยิบต่อเนื่อง 101–105 เทียบ กระจาย', seg: 0 },
    { cue: 'Parts at Risk 1,200 เทียบ 300', seg: 1 },
  ],
  'M7L2-S01': [
    { cue: 'X̄-R Shaft OD + Trend', seg: 0 },
    { cue: 'หมุดเปลี่ยน Insert (Event Log)', seg: 1 },
    { cue: 'Ra UCL เท่านั้น', seg: 1 },
  ],
  'M7L2-S02': [
    { cue: 'I chart Torque + interlock', seg: 0 },
    { cue: 'SMT ค่าเฉลี่ยต่อแผ่น + chart ภายในแผ่น', seg: 0 },
    { cue: 'u Chart', seg: 0 },
  ],
  'M7L2-S03': [
    { cue: 'แผงผสม cavity (ผิด ✕)', seg: 1 },
    { cue: '4 กราฟแยก cavity', seg: 1 },
  ],
  'M7L2-S04': [
    { cue: 'X̄ Bend Angle', seg: 0 },
    { cue: 'หมุดเปลี่ยน Coil + Shift 7 จุด', seg: 0 },
    { cue: 'np n = 100, LCL = 0', seg: 0 },
  ],
  'M7L3-S01': [
    { cue: 'นาฬิกา 16:45 Wallpaper', seg: 0 },
    { cue: 'เพี้ยน 09:00 เสียทั้งวัน', seg: 0 },
    { cue: 'Real-time ภายใน 1 นาที', seg: 1 },
  ],
  'M7L3-S02': [
    { cue: 'การ์ด Notify Supervisor', seg: 0 },
    { cue: 'การ์ด 4 ขั้นมีเวลา', seg: 0 },
  ],
  'M7L3-S03': [
    { cue: 'Tier 1 · 0–15 นาที', seg: 1 },
    { cue: 'Tier 2 · 15–60 นาที', seg: 2 },
    { cue: 'Tier 3 · > 60 นาที', seg: 3 },
  ],
  'M7L4-S01': [
    { cue: 'Layer 1 ทุกวัน', seg: 0 },
    { cue: 'Layer 2 รายสัปดาห์', seg: 0 },
    { cue: 'Layer 3 รายเดือน', seg: 0 },
  ],
  'M7L4-S02': V13_ITEMS.map(([t]) => ({ cue: t, seg: 0 })),
  'M7L4-S03': [
    { cue: 'ลูกศรเดินหน้า PFMEA → Control Plan → SPC → LPA', seg: 0 },
    { cue: 'ลูกศรป้อนกลับรายไตรมาส', seg: 0 },
  ],
  'M7L4-S05': [
    { cue: 'ตาราง 6 สถานี', seg: 0 },
    { cue: 'STN-20 UCL ด้านเดียว', seg: 0 },
    { cue: 'STN-30 แยกกราฟ cavity', seg: 1 },
  ],
  'M7L4-S07': [
    { cue: 'ด้านที่ตรวจ 6/6 (ข้อความบท)', seg: 0 },
    { cue: 'ตัวอย่าง 1,200 → 300', seg: 0 },
  ],
  'M7L4-S08': [
    { cue: 'Module 7 จับสัญญาณได้', seg: 0 },
    { cue: 'Module 8 เครื่องมือแก้ปัญหา', seg: 0 },
  ],
};
