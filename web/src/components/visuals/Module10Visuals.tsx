import React from 'react';
import c1Csv from '../../../../modules/module-10/data/case1_machining_xbar_r.csv?raw';
import c2Csv from '../../../../modules/module-10/data/case2_assembly_imr_torque.csv?raw';
import c3Csv from '../../../../modules/module-10/data/case3_defect_p_u_chart.csv?raw';
import c4Csv from '../../../../modules/module-10/data/case4_ppap_release_ppk.csv?raw';
import { mean, range, sd } from './kit/SpcChart';
import { SvgFigure } from './kit/SvgFigure';
import { FONT, NARROW, SvgShell } from './kit/ResponsiveSvg';
import { AttributeChart } from './kit/AttributeChart';
import { IndexScale } from './kit/IndexScale';
import type { VisualProps } from './Module5Visuals';
import { uiT } from '../../lib/uiI18n';

// ===========================================================================
// Module 10 static visuals (M10-VISUALS-2026-12-05, V1–V16), step-ready.
// Every case number is computed here from the four CSVs in modules/module-10/data (raw UTF-8 text at build time):
//  Case 1 X̄-R from the raw X1..X5 readings (limits from the Phase I baseline SG-01..15 only)
//  Case 2 I-MR from Torque_Nm (limits from the baseline PT-01..20 only — never all 25 points)
//  Case 3 p / u from Inspected_n · Defective_Units · Total_Defects; the staircase UCLs are read per lot from UCL_p / UCL_u
//  Case 4 capability from the raw X1..X5 readings (σ̂within = R̄ / d2)
// The pre-computed Xbar_mm / Range_mm / MR_Nm / p_Rate / u_Per_Unit columns are not used for any number on screen.
// Chart constants (same as M5 / M6): n = 5 → A2 0.577 · D4 2.114 · d2 2.326 · n = 2 → E2 2.660 · D4 3.267.
// No SVG in this file defines an id (arrowheads are plain polygons), so the phone / wide copies can never collide.
// ===========================================================================

/** wide viewBox width: kept ≤ ~374 units with a 12-unit font (spec §3.8) */
export const W10 = 360;
export const A2 = 0.577;
export const D4_5 = 2.114;
export const D2_5 = 2.326;
export const E2 = 2.66;
export const D4_2 = 3.267;
export const AIAG = 1.67;
export const JEDEC = 1.5;
export const SPEC1 = { nominal: 30.0, tol: 0.05 };
export const SPEC2 = { nominal: 25.0, tol: 3.0 };
export const SPEC4 = { nominal: 50.0, tol: 0.1 };
/** Phase I baselines (pages M10L1-S03 / M10L2-S02) */
export const BASE1 = 15;
export const BASE2 = 20;

/** half-up rounding for display (25.005 must show 25.01 as on the page; plain toFixed gives 25.00 for the binary value) */
export const fx = (v: number, d: number) => (Math.round((v + Math.sign(v) * 1e-9) * 10 ** d) / 10 ** d).toFixed(d);

const A11yTitle: React.FC<{ title: string }> = ({ title }) => (
  <svg viewBox="0 0 300 4" className="block h-1 w-full" role="img">
    <title>{title}</title>
    <rect x="0" y="1" width="300" height="2" fill="#e2e8f0" />
  </svg>
);

/** same figure at a phone width (< 640 px) and the wide width */
const Pair: React.FC<{ render: (w: number) => React.ReactNode; phone?: number }> = ({ render, phone = NARROW }) => (
  <>
    <div className="sm:hidden">{render(phone)}</div>
    <div className="hidden sm:block">{render(W10)}</div>
  </>
);

/* ---------- CSV (UTF-8, plain comma separated) ---------- */
const parseCsv = (text: string) => {
  const [h, ...rows] = text
    .replace(/^﻿/, '')
    .trim()
    .split(/\r?\n/)
    .map((l) => l.split(','));
  return rows.map((r) => Object.fromEntries(h.map((k, i) => [k, r[i]])) as Record<string, string>);
};
const XS = ['X1', 'X2', 'X3', 'X4', 'X5'];
export const CASE1 = parseCsv(c1Csv).map((r) => ({ id: r.Subgroup_ID, x: XS.map((k) => Number(r[k])) }));
export const CASE2 = parseCsv(c2Csv).map((r) => ({ id: r.Sample_ID, i: Number(r.Torque_Nm) }));
export const CASE3 = parseCsv(c3Csv).map((r) => ({
  id: r.Lot_ID,
  n: Number(r.Inspected_n),
  d: Number(r.Defective_Units),
  c: Number(r.Total_Defects),
  /** staircase limits, read per lot from the CSV columns (P13) */
  uclP: Number(r.UCL_p),
  uclU: Number(r.UCL_u),
}));
export const CASE4 = parseCsv(c4Csv).map((r) => ({ id: r.Subgroup_ID, x: XS.map((k) => Number(r[k])) }));

export const m10Numbers = () => {
  /* Case 1 */
  const xb1 = CASE1.map((g) => mean(g.x));
  const r1 = CASE1.map((g) => range(g.x));
  const xbb1 = mean(xb1.slice(0, BASE1));
  const rb1 = mean(r1.slice(0, BASE1));
  const sig1 = rb1 / D2_5;
  const lsl1 = SPEC1.nominal - SPEC1.tol;
  const usl1 = SPEC1.nominal + SPEC1.tol;
  const c1 = {
    n: CASE1.length,
    nPerGroup: CASE1[0].x.length,
    ids: CASE1.map((g) => g.id),
    xbar: xb1,
    r: r1,
    xbb: xbb1,
    rbar: rb1,
    uclX: xbb1 + A2 * rb1,
    lclX: xbb1 - A2 * rb1,
    uclR: D4_5 * rb1,
    sigma: sig1,
    cp: (usl1 - lsl1) / (6 * sig1),
    cpk: Math.min(usl1 - xbb1, xbb1 - lsl1) / (3 * sig1),
    lsl: lsl1,
    usl: usl1,
    oocX: xb1.map((v) => v > xbb1 + A2 * rb1 || v < xbb1 - A2 * rb1),
    oocR: r1.map((v) => v > D4_5 * rb1),
  };
  /* Case 2 */
  const I = CASE2.map((p) => p.i);
  const mr = I.map((v, k) => (k === 0 ? NaN : Math.abs(v - I[k - 1])));
  const ib = mean(I.slice(0, BASE2));
  const mrb = mean(mr.slice(1, BASE2));
  const c2 = {
    n: I.length,
    nBaseline: BASE2,
    ids: CASE2.map((p) => p.id),
    i: I,
    mr,
    ibar: ib,
    mrbar: mrb,
    uclI: ib + E2 * mrb,
    lclI: ib - E2 * mrb,
    uclMR: D4_2 * mrb,
    lsl: SPEC2.nominal - SPEC2.tol,
    usl: SPEC2.nominal + SPEC2.tol,
    oocI: I.map((v) => v > ib + E2 * mrb || v < ib - E2 * mrb),
    oocMR: mr.map((v) => v > D4_2 * mrb),
  };
  /* Case 3 */
  const sumN = CASE3.reduce((s, l) => s + l.n, 0);
  const pbar = CASE3.reduce((s, l) => s + l.d, 0) / sumN;
  const ubar = CASE3.reduce((s, l) => s + l.c, 0) / sumN;
  const p = CASE3.map((l) => l.d / l.n);
  const u = CASE3.map((l) => l.c / l.n);
  const c3 = {
    lots: CASE3.length,
    ids: CASE3.map((l) => l.id),
    n: CASE3.map((l) => l.n),
    sumN,
    nMin: Math.min(...CASE3.map((l) => l.n)),
    nMax: Math.max(...CASE3.map((l) => l.n)),
    pbar,
    ubar,
    p,
    u,
    uclP: CASE3.map((l) => l.uclP),
    uclU: CASE3.map((l) => l.uclU),
    /** LCLs are not in the CSV: computed raw (all < 0 here → drawn at 0) */
    lclPRaw: CASE3.map((l) => pbar - 3 * Math.sqrt((pbar * (1 - pbar)) / l.n)),
    lclURaw: CASE3.map((l) => ubar - 3 * Math.sqrt(ubar / l.n)),
    oocP: p.map((v, k) => v > CASE3[k].uclP),
    oocU: u.map((v, k) => v > CASE3[k].uclU),
  };
  /* Case 4 */
  const all4 = CASE4.flatMap((g) => g.x);
  const xb4 = CASE4.map((g) => mean(g.x));
  const r4 = CASE4.map((g) => range(g.x));
  const x4 = mean(all4);
  const rb4 = mean(r4);
  const sig4 = rb4 / D2_5;
  const lsl4 = SPEC4.nominal - SPEC4.tol;
  const usl4 = SPEC4.nominal + SPEC4.tol;
  const sdAll = sd(all4);
  const xbb4 = mean(xb4);
  const c4 = {
    n: all4.length,
    groups: CASE4.length,
    nPerGroup: CASE4[0].x.length,
    ids: CASE4.map((g) => g.id),
    xbar: x4,
    xbarGroups: xb4,
    r: r4,
    rbar: rb4,
    sigma: sig4,
    cpu: (usl4 - x4) / (3 * sig4),
    cpl: (x4 - lsl4) / (3 * sig4),
    cpk: Math.min(usl4 - x4, x4 - lsl4) / (3 * sig4),
    sdAll,
    /** "ข้อมูลประกอบ" only — never drawn on the Cpk scale */
    overallIndex: Math.min(usl4 - x4, x4 - lsl4) / (3 * sdAll),
    uclX: xbb4 + A2 * rb4,
    lclX: xbb4 - A2 * rb4,
    uclR: D4_5 * rb4,
    lsl: lsl4,
    usl: usl4,
    oocCount: xb4.filter((v) => v > xbb4 + A2 * rb4 || v < xbb4 - A2 * rb4).length + r4.filter((v) => v > D4_5 * rb4).length,
  };
  return { c1, c2, c3, c4 };
};
const N = m10Numbers();

/* ---------- local control chart (labels formatted per line: MR̄ 0.305 next to UCL_MR 1.00) ---------- */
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

const CtrlChart: React.FC<{
  w: number;
  title: string;
  head: string;
  points: number[];
  /** slot of the first point and number of slots (MR starts at slot 1) */
  firstSlot?: number;
  slots: number;
  cl: number;
  ucl: number;
  lcl: number;
  lab: { cl: string; ucl: string; lcl: string };
  ooc: boolean[];
  showLimits: boolean;
  showOoc: boolean;
  /** first slot of the monitoring phase (dashed divider) */
  split?: number;
  xLabels: Record<number, string>;
  note?: { slot: number; v: number; text: string };
  plotH?: number;
  data?: Record<string, string | number>;
}> = ({ w, title, head, points, firstSlot = 0, slots, cl, ucl, lcl, lab, ooc, showLimits, showOoc, split, xLabels, note, plotH = 110, data = {} }) => {
  const PL = 6;
  const LAB = 96;
  const top = 26;
  const plotW = w - PL - LAB - 4;
  const vals = [...points, cl, ucl, lcl];
  const lo0 = Math.min(...vals);
  const hi0 = Math.max(...vals);
  const pad = (hi0 - lo0) * 0.08;
  const lo = lo0 - pad;
  const hi = hi0 + pad;
  const sy = (v: number) => top + plotH - ((v - lo) / (hi - lo)) * plotH;
  const dx = plotW / slots;
  const sx = (slot: number) => PL + dx * (slot + 0.5);
  const h = top + plotH + 22;
  const labels = [
    { k: 'ucl', t: lab.ucl, y: sy(ucl), c: '#be123c' },
    { k: 'cl', t: lab.cl, y: sy(cl), c: '#047857' },
    { k: 'lcl', t: lab.lcl, y: sy(lcl), c: '#be123c' },
  ].filter((l) => showLimits || l.k === 'cl');
  for (let i = 1; i < labels.length; i++) if (labels[i].y - labels[i - 1].y < 14) labels[i].y = labels[i - 1].y + 14;
  return (
    <SvgShell
      w={w}
      h={h}
      title={title}
      data={{ ...data, points: JSON.stringify(points), cl, ucl, lcl, ooc: JSON.stringify(ooc.flatMap((o, i) => (o ? [i + firstSlot] : []))) }}
    >
      <text x={PL} y={16} fontSize={FONT} fontWeight={700} fill="#0f172a">
        {svgBars(head)}
      </text>
      <rect x={PL} y={top} width={plotW} height={plotH} fill="#f8fafc" stroke="#cbd5e1" />
      {split !== undefined && (
        <line data-split={split} x1={PL + dx * split} x2={PL + dx * split} y1={top} y2={top + plotH} stroke="#64748b" strokeWidth="1" strokeDasharray="3 3" />
      )}
      {showLimits && (
        <g data-limits="">
          <line x1={PL} x2={PL + plotW} y1={sy(ucl)} y2={sy(ucl)} stroke="#e11d48" strokeWidth="1.5" strokeDasharray="5 3" />
          <line x1={PL} x2={PL + plotW} y1={sy(lcl)} y2={sy(lcl)} stroke="#e11d48" strokeWidth="1.5" strokeDasharray="5 3" />
        </g>
      )}
      <line x1={PL} x2={PL + plotW} y1={sy(cl)} y2={sy(cl)} stroke="#059669" strokeWidth="1.5" />
      <g data-series="">
        <polyline points={points.map((v, i) => `${sx(i + firstSlot).toFixed(1)},${sy(v).toFixed(1)}`).join(' ')} fill="none" stroke="#0369a1" strokeWidth="1.3" />
        {points.map((v, i) => {
          const bad = showOoc && ooc[i];
          return <circle key={i} data-pt={i + firstSlot} cx={sx(i + firstSlot)} cy={sy(v)} r={bad ? 4.2 : 2.8} fill={bad ? '#e11d48' : '#0369a1'} stroke="#fff" strokeWidth="1" />;
        })}
      </g>
      {labels.map((l) => (
        <text key={l.k} data-label={l.k} x={PL + plotW + 4} y={l.y + 4} fontSize={FONT} fontWeight={700} fill={l.c}>
          {svgBars(l.t)}
        </text>
      ))}
      {showOoc && note && (
        <text
          data-note=""
          x={Math.min(sx(note.slot) - 6, PL + plotW - 4)}
          y={Math.max(sy(note.v) + 4, top + 12)}
          textAnchor="end"
          fontSize={FONT}
          fontWeight={700}
          fill="#be123c"
          stroke="#fff"
          strokeWidth={3}
          paintOrder="stroke"
        >
          {note.text}
        </text>
      )}
      {Object.entries(xLabels).map(([s, t]) => (
        <text key={s} x={sx(Number(s))} y={top + plotH + 15} textAnchor={Number(s) === 0 ? 'start' : Number(s) >= slots - 1 ? 'end' : 'middle'} dx={Number(s) === 0 ? -dx / 2 : Number(s) >= slots - 1 ? dx / 2 : 0} fontSize={FONT} fill="#334155">
          {t}
        </text>
      ))}
    </SvgShell>
  );
};

/** a horizontal value line with labelled ticks (UCL / value / spec) — positions from the numbers */
const ValueLine: React.FC<{
  w: number;
  title: string;
  lo: number;
  hi: number;
  ticks: { k: string; v: number; text: string; color: string; above: boolean; dot?: boolean }[];
  data?: Record<string, string | number>;
}> = ({ w, title, lo, hi, ticks, data }) => {
  const PAD = 14;
  const sx = (v: number) => PAD + ((v - lo) / (hi - lo)) * (w - 2 * PAD);
  const y = 44;
  const anchor = (x: number) => (x < PAD + 50 ? 'start' : x > w - PAD - 50 ? 'end' : 'middle');
  const lx = (x: number) => (anchor(x) === 'start' ? Math.max(x - 6, 2) : anchor(x) === 'end' ? Math.min(x + 6, w - 2) : x);
  return (
    <SvgShell w={w} h={88} title={title} data={data}>
      <line x1={PAD} x2={w - PAD} y1={y} y2={y} stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
      {ticks.map((t) => {
        const x = sx(t.v);
        return (
          <g key={t.k} data-tick={t.k}>
            {t.dot ? (
              <circle cx={x} cy={y} r={6} fill={t.color} stroke="#fff" strokeWidth="1.5" />
            ) : (
              <line x1={x} x2={x} y1={y - 12} y2={y + 12} stroke={t.color} strokeWidth="2.5" strokeDasharray={t.k.startsWith('ucl') || t.k.startsWith('lcl') ? '4 2' : undefined} />
            )}
            <text x={lx(x)} y={t.above ? y - 18 : y + 30} textAnchor={anchor(x)} fontSize={FONT} fontWeight={700} fill={t.color}>
              {t.text}
            </text>
          </g>
        );
      })}
    </SvgShell>
  );
};

/** small badge used for "ข้อกำหนดสมมติของโจทย์" style labels next to the value they qualify */
const Assumed: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span data-assumed="" className="ml-1 inline-block rounded bg-amber-100 px-1.5 py-0.5 text-xs font-bold text-amber-900">
    {children}
  </span>
);

/* ========== V1 · M10L1-S01 · AST-M10-001 ========== */
export const V1_TOOLS = [
  ['M1–2', 'Data & Probability'],
  ['M3', 'Hypothesis Testing'],
  ['M4', 'Capability'],
  ['M5', 'SPC Rules'],
  ['M6', 'Chart Selection'],
  ['M7', 'Control Plan & LPA'],
  ['M8', 'OCAP & RCA'],
  ['M9', 'MSA'],
];
export const V1_CASES = [
  { k: 'Case 1', t: 'Machining', chart: 'X̄-R', tone: 'border-sky-400 bg-sky-50 text-sky-950' },
  { k: 'Case 2', t: 'Assembly', chart: 'I-MR', tone: 'border-violet-400 bg-violet-50 text-violet-950' },
  { k: 'Case 3', t: 'Defects', chart: 'p / u', tone: 'border-amber-400 bg-amber-50 text-amber-950' },
  { k: 'Case 4', t: 'PPAP', chart: 'Cpk(AIAG)', tone: 'border-emerald-400 bg-emerald-50 text-emerald-950' },
];
export const AstM10001Hero: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  return (
    <SvgFigure caption={caption} teachingData={false} stepCount={2}>
      <A11yTitle title={uiT("เครื่องมือจากโมดูล 1 ถึง 9 รวมเข้าสู่โมดูล 10 ที่มี 4 กรณีศึกษา งานกลึง งานประกอบ งานคุมของเสีย และงานอนุมัติ PPAP")} />
      {show(1) && (
        <div data-toolkit="" className="rounded-lg border border-slate-300 bg-slate-50 px-2 py-1.5">
          <div className="mb-1 text-xs font-bold text-slate-700 sm:text-sm">{uiT("เครื่องมือที่สะสมมา (Module 1–9)")}</div>
          <ol className="flex flex-wrap gap-1">
            {V1_TOOLS.map(([m, t]) => (
              <li key={m} data-tool={m} className="rounded bg-white px-1.5 py-0.5 text-xs text-slate-900 ring-1 ring-slate-300">
                <b>{m}</b> {t}
              </li>
            ))}
          </ol>
          <div className="mt-1 text-center text-sm font-bold text-slate-800" aria-hidden="true">
            ↓ Module 10
          </div>
        </div>
      )}
      {show(2) && (
        <ol data-cases="" className="grid grid-cols-2 gap-1.5">
          {V1_CASES.map((c) => (
            <li key={c.k} data-case={c.k} className={`rounded-lg border-2 px-2 py-1.5 ${c.tone}`}>
              <div className="text-xs font-bold">{c.k}</div>
              <div className="text-sm font-bold">{c.t}</div>
              <div className="text-xs sm:text-sm">{c.chart}</div>
            </li>
          ))}
        </ol>
      )}
    </SvgFigure>
  );
};

/* ========== V2 · M10L1-S02 · AST-M10-002 ========== */
export const ASSUMED_LABEL = 'ข้อกำหนดสมมติของโจทย์';
export const AstM10002Case1Brief: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const c = N.c1;
  return (
    <SvgFigure caption={caption} stepCount={3}>
      <A11yTitle title={uiT("การ์ดโจทย์เคส 1 เพลากลึงซีเอ็นซี สเปก 30.000 บวกลบ 0.050 มิลลิเมตร เก็บห้าชิ้นทุกสามสิบนาที ยี่สิบกลุ่ม")} />
      {show(1) && (
        <div data-spec="" className="rounded-lg border-2 border-sky-400 bg-sky-50 px-3 py-1.5 text-sky-950">
          <div className="text-sm font-bold">
            Shaft OD — Spec {SPEC1.nominal.toFixed(3)} ± {SPEC1.tol.toFixed(3)} mm
          </div>
          <div className="text-xs sm:text-sm">
            LSL = {c.lsl.toFixed(3)} · USL = {c.usl.toFixed(3)}
          </div>
        </div>
      )}
      {show(2) && (
        <div data-msa="" className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900">
          <b>{uiT("MSA ผ่าน Gage R&R")}</b> · {uiT("ไมโครมิเตอร์ 0.001 mm")}
          <div>
            %GRR = 6.5% ≤ 10% · ndc = 21
            <Assumed>{uiT(ASSUMED_LABEL)}</Assumed>
          </div>
          <div className="text-xs text-slate-700">{uiT("ไม่มีไฟล์ผล MSA ของ Case 1 ในชุดข้อมูล")}</div>
        </div>
      )}
      {show(3) && (
        <div data-plan="" className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900">
          <b>
            {uiT("แผนสุ่ม: n = {0} ชิ้นต่อเนื่อง ทุก 30 นาที", c.nPerGroup)}
          </b>
          <div>
            {uiT("{0} Subgroups = {1} ชิ้น → ใช้ ", c.n, c.n * c.nPerGroup)}<b>X̄-R Chart</b>
          </div>
          <div className="text-xs text-slate-700">case1_machining_xbar_r.csv</div>
        </div>
      )}
    </SvgFigure>
  );
};

/* ========== V3 · M10L1-S03 · AST-M10-003 ========== */
export const AstM10003XbarR: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const c = N.c1;
  const last = c.n - 1;
  const firstOoc = c.oocX.indexOf(true);
  // first + last only: the divider marks the end of the baseline (a middle label collides at 300 units)
  const xl = { 0: c.ids[0], [last]: c.ids[last] };
  return (
    <SvgFigure caption={caption} stepCount={3}>
      {show(1) && (
        <Pair
          render={(w) => (
            <CtrlChart
              w={w}
              title={uiT("X̄ Chart เคส 1 ยี่สิบกลุ่ม ลิมิตจากช่วงเสถียร {0} ถึง {1} แล้วกลุ่ม {2} ถึง {3} ไหลขึ้นทะลุ UCL", c.ids[0], c.ids[BASE1 - 1], c.ids[firstOoc], c.ids[last])}
              head={uiT("X̄ Chart (mm) · ลิมิตจาก {0}..{1}", c.ids[0], c.ids[BASE1 - 1].slice(3))}
              points={c.xbar}
              slots={c.n}
              cl={c.xbb}
              ucl={c.uclX}
              lcl={c.lclX}
              lab={{ cl: `CL ${fx(c.xbb, 4)}`, ucl: `UCL_X ${fx(c.uclX, 4)}`, lcl: `LCL_X ${fx(c.lclX, 4)}` }}
              ooc={c.oocX}
              showLimits
              showOoc={show(3)}
              split={BASE1}
              xLabels={xl}
              note={{ slot: last, v: c.xbar[last], text: fx(c.xbar[last], 4) }}
              data={{ chart: 'xbar', baseline: BASE1 }}
            />
          )}
        />
      )}
      {show(2) && (
        <Pair
          render={(w) => (
            <CtrlChart
              w={w}
              title={uiT("R Chart เคส 1 ทุกกลุ่มยังอยู่ในเส้นควบคุม")}
              head={uiT("R Chart (mm) · ยังนิ่งอยู่ในลิมิต")}
              points={c.r}
              slots={c.n}
              cl={c.rbar}
              ucl={c.uclR}
              lcl={0}
              lab={{ cl: `R̄ ${fx(c.rbar, 4)}`, ucl: `UCL_R ${fx(c.uclR, 4)}`, lcl: 'LCL_R = 0' }}
              ooc={c.oocR}
              showLimits
              showOoc={show(3)}
              split={BASE1}
              xLabels={xl}
              plotH={80}
              data={{ chart: 'r', baseline: BASE1 }}
            />
          )}
        />
      )}
      {show(3) && (
        <div className="space-y-1">
          <div data-drift="" className="rounded-lg border-2 border-rose-400 bg-rose-50 px-3 py-1 text-sm text-rose-950">
            <b>Tool Wear Drift:</b> {uiT("{0}..{1} X̄ {2} → {3} mm ทะลุ UCL_X · R ยังอยู่ในลิมิต", c.ids[firstOoc], c.ids[last].slice(3), fx(c.xbar[firstOoc], 4), fx(c.xbar[last], 4))}
          </div>
          <div data-capability="" className="rounded-lg border border-emerald-400 bg-emerald-50 px-3 py-1 text-sm text-emerald-950">
            {uiT("ช่วงเสถียร: σ̂within = R̄ / {0} = {1} mm → ", D2_5, fx(c.sigma, 5))}<b>Cp = {fx(c.cp, 2)} · Cpk(AIAG) = {fx(c.cpk, 2)}</b>
          </div>
        </div>
      )}
    </SvgFigure>
  );
};

/* ========== V4 · M10L1-S04 · AST-M10-004 ========== */
export const V4_ACTIONS = ['เปลี่ยนเม็ดมีดกลึง (Tool Insert) ตาม OCAP', 'ลง Event Log', 'ตั้ง Tool Life Counter เปลี่ยนมีดเชิงป้องกัน'];
export const AstM10004Ocap: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const c = N.c1;
  const last = c.n - 1;
  const firstOoc = c.oocX.indexOf(true);
  return (
    <SvgFigure caption={caption} stepCount={3}>
      {show(1) && (
        <Pair
          render={(w) => (
            <ValueLine
              w={w}
              title={uiT("ค่า X̄ {0} หลุด UCL_X {1} แล้ว แต่ยังไม่หลุด USL {2}", fx(c.xbar[last], 4), fx(c.uclX, 4), c.usl.toFixed(3))}
              lo={c.xbb - 0.004}
              hi={c.usl + 0.004}
              ticks={[
                { k: 'ucl', v: c.uclX, text: `UCL_X ${fx(c.uclX, 4)}`, color: '#be123c', above: true },
                { k: 'xbar', v: c.xbar[last], text: `X̄ ${fx(c.xbar[last], 4)}`, color: '#be123c', above: false, dot: true },
                { k: 'usl', v: c.usl, text: `USL ${c.usl.toFixed(3)}`, color: '#b45309', above: true },
              ]}
              data={{ xbar: c.xbar[last], ucl: c.uclX, usl: c.usl }}
            />
          )}
        />
      )}
      {show(1) && (
        <div data-verdict="" className="rounded-lg border-2 border-rose-400 bg-rose-50 px-3 py-1 text-sm text-rose-950">
          {uiT("ยังไม่หลุด USL แต่ ")}<b>{uiT("X̄ หลุด UCL_X แล้ว")}</b>{uiT(" → ทำตาม OCAP ทันที")}
        </div>
      )}
      {show(2) && (
        <ol data-actions="" className="space-y-1 text-sm">
          {V4_ACTIONS.map((a, i) => (
            <li key={a} className="rounded-lg border border-slate-300 bg-white px-3 py-1 text-slate-900">
              <b>{i + 1}.</b> {uiT(a)}
            </li>
          ))}
        </ol>
      )}
      {show(3) && (
        <div data-tool-life="" className="rounded-lg border-2 border-emerald-400 bg-emerald-50 px-2 py-1.5">
          <div className="mb-1 text-xs font-bold text-emerald-950 sm:text-sm">
            {uiT("Tool Life Counter: เปลี่ยนมีดก่อนถึง {0}", c.ids[firstOoc])}
          </div>
          <div className="grid grid-cols-10 gap-0.5">
            {c.ids.map((id, i) => (
              <div
                key={id}
                data-sg={id}
                className={`rounded py-0.5 text-center text-xs font-bold ${
                  c.oocX[i] ? 'bg-rose-200 text-rose-950' : i === firstOoc - 1 ? 'bg-emerald-600 text-white' : 'bg-white text-slate-700'
                }`}
              >
                {i + 1}
              </div>
            ))}
          </div>
          <div className="mt-1 text-xs text-emerald-950">
            {uiT("เขียว = จุดตั้งรอบเปลี่ยนมีด (ก่อน Subgroup ที่ {0}) · แดง = {1}..{2} ที่หลุด UCL_X", firstOoc + 1, c.ids[firstOoc], c.ids[last].slice(3))}
          </div>
        </div>
      )}
    </SvgFigure>
  );
};

/* ========== V5 · M10L2-S01 · AST-M10-005 ========== */
export const AstM10005Case2Brief: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const c = N.c2;
  return (
    <SvgFigure caption={caption} stepCount={2}>
      <A11yTitle title={uiT("การ์ดโจทย์เคส 2 สถานีขันสกรูอัตโนมัติ สเปก 25.0 บวกลบ 3.0 นิวตันเมตร พีแอลซีอ่านค่าทุกชิ้น")} />
      {show(1) && (
        <div data-spec="" className="rounded-lg border-2 border-violet-400 bg-violet-50 px-3 py-1.5 text-violet-950">
          <div className="text-sm font-bold">
            Automated Torque Driver — Spec {SPEC2.nominal.toFixed(1)} ± {SPEC2.tol.toFixed(1)} Nm
          </div>
          <div className="text-xs sm:text-sm">
            LSL = {c.lsl.toFixed(1)} · USL = {c.usl.toFixed(1)}
          </div>
        </div>
      )}
      {show(2) && (
        <div data-why="" className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900">
          <b>{uiT("ทำไมเลือก I-MR Chart")}</b>
          <div>
            {uiT("PLC อ่านค่าทุกชิ้น (n = 1) · {0} จุดต่อเนื่อง ({1}..{2})", c.n, c.ids[0], c.ids[c.n - 1].slice(3))}
          </div>
          <div className="text-xs text-slate-700">case2_assembly_imr_torque.csv</div>
        </div>
      )}
    </SvgFigure>
  );
};

/* ========== V6 · M10L2-S02 · AST-M10-006 ========== */
export const AstM10006Imr: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const c = N.c2;
  const last = c.n - 1;
  const ooc = c.i.slice(BASE2);
  const xl = { 0: c.ids[0], [last]: c.ids[last] };
  return (
    <SvgFigure caption={caption} stepCount={3}>
      {show(1) && (
        <Pair
          render={(w) => (
            <CtrlChart
              w={w}
              title={uiT("I Chart เคส 2 ยี่สิบห้าจุด ลิมิตจาก {0} ถึง {1} แล้ว {2} ถึง {3} ตกต่ำกว่า LCL", c.ids[0], c.ids[BASE2 - 1], c.ids[BASE2], c.ids[last])}
              head={uiT("I Chart (Nm) · ลิมิตจาก {0}..{1}", c.ids[0], c.ids[BASE2 - 1].slice(3))}
              points={c.i}
              slots={c.n}
              cl={c.ibar}
              ucl={c.uclI}
              lcl={c.lclI}
              lab={{ cl: `Ī ${fx(c.ibar, 2)}`, ucl: `UCL_I ${fx(c.uclI, 2)}`, lcl: `LCL_I ${fx(c.lclI, 2)}` }}
              ooc={c.oocI}
              showLimits
              showOoc={show(3)}
              split={BASE2}
              xLabels={xl}
              data={{ chart: 'i', baseline: c.nBaseline }}
            />
          )}
        />
      )}
      {show(2) && (
        <Pair
          render={(w) => (
            <CtrlChart
              w={w}
              title={uiT("MR Chart เคส 2 ค่า MR ที่ {0} พุ่งเป็น {1} เกิน UCL_MR", c.ids[BASE2], fx(c.mr[BASE2], 2))}
              head="MR Chart (Nm)"
              points={c.mr.slice(1)}
              firstSlot={1}
              slots={c.n}
              cl={c.mrbar}
              ucl={c.uclMR}
              lcl={0}
              lab={{ cl: `MR̄ ${fx(c.mrbar, 3)}`, ucl: `UCL_MR ${fx(c.uclMR, 2)}`, lcl: 'LCL = 0' }}
              ooc={c.oocMR.slice(1)}
              showLimits
              showOoc={show(3)}
              split={BASE2}
              xLabels={xl}
              note={{ slot: BASE2, v: c.mr[BASE2], text: `MR ${fx(c.mr[BASE2], 2)}` }}
              plotH={80}
              data={{ chart: 'mr', baseline: c.nBaseline }}
            />
          )}
        />
      )}
      {show(3) && (
        <div data-ooc="" className="rounded-lg border-2 border-rose-400 bg-rose-50 px-3 py-1 text-sm text-rose-950">
          {c.ids[BASE2]}..{c.ids[last].slice(3)}: <b>{fx(Math.min(...ooc), 1)}–{fx(Math.max(...ooc), 1)} Nm</b>{uiT(" ต่ำกว่า LCL_I ({0}) {1} จุดติด · MR ที่ {2} = {3} > {4}", fx(c.lclI, 2), ooc.length, c.ids[BASE2], fx(c.mr[BASE2], 2), fx(c.uclMR, 2))}
        </div>
      )}
    </SvgFigure>
  );
};

/* ========== V7 · M10L2-S03 · AST-M10-007 ========== */
export const V7_CSV_NOTE = 'CSV ไม่ได้บันทึกสาเหตุ ต้องยืนยันหน้างาน';
export const AstM10007Interlock: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const c = N.c2;
  const low = Math.min(...c.i);
  return (
    <SvgFigure caption={caption} stepCount={3}>
      {show(1) && (
        <Pair
          render={(w) => (
            <ValueLine
              w={w}
              title={uiT("ค่าแรงบิดต่ำสุด {0} ยังไม่หลุด LSL {1} แต่ต่ำกว่า LCL_I {2}", fx(low, 1), c.lsl.toFixed(1), fx(c.lclI, 2))}
              lo={c.lsl - 0.6}
              hi={c.ibar + 0.6}
              ticks={[
                { k: 'lsl', v: c.lsl, text: `LSL ${c.lsl.toFixed(1)}`, color: '#b45309', above: true },
                { k: 'low', v: low, text: `${fx(low, 1)} Nm`, color: '#be123c', above: false, dot: true },
                { k: 'lcl', v: c.lclI, text: `LCL_I ${fx(c.lclI, 2)}`, color: '#be123c', above: true },
                { k: 'cl', v: c.ibar, text: `Ī ${fx(c.ibar, 2)}`, color: '#047857', above: false },
              ]}
              data={{ low, lsl: c.lsl, lcl: c.lclI }}
            />
          )}
        />
      )}
      {show(1) && (
        <div data-risk="" className="rounded-lg border-2 border-amber-400 bg-amber-50 px-3 py-1 text-sm text-amber-950">
          {fx(low, 1)} Nm <b>{uiT("ยังไม่หลุด LSL ({0})", c.lsl.toFixed(1))}</b>{uiT(" → ถ้าไม่มี SPC ไลน์จะปล่อยงานต่อจนสกรูคลาย")}
        </div>
      )}
      {show(2) && (
        <div data-fix="" className="rounded-lg border border-slate-300 bg-white px-3 py-1 text-sm text-slate-900">
          <b>{uiT("สาเหตุที่เป็นไปได้:")}</b>{uiT(" Clutch ของปืนขันสกรูสึก → เปลี่ยนชุด Clutch")}
          <Assumed>{uiT("กรณีศึกษาสมมติ")}</Assumed>
          <div data-csv-note="" className="text-xs font-bold text-slate-700 sm:text-sm">
            {uiT(V7_CSV_NOTE)}
          </div>
        </div>
      )}
      {show(3) && (
        <div data-interlock="" className="rounded-lg border-2 border-emerald-500 bg-emerald-50 px-3 py-1 text-sm text-emerald-950">
          <b>PLC Auto-Interlock:</b>{uiT(" ค่า I < LCL_I ({0}) → หยุดสายพานทันที", fx(c.lclI, 2))}
        </div>
      )}
    </SvgFigure>
  );
};

/* ========== V8 · M10L3-S01 · AST-M10-008 ========== */
const LotSizes: React.FC<{ w: number }> = ({ w }) => {
  const c = N.c3;
  const PL = 6;
  const top = 8;
  const plotH = 54;
  const dx = (w - PL * 2) / c.lots;
  const sy = (v: number) => top + plotH - (v / c.nMax) * plotH;
  return (
    <SvgShell w={w} h={top + plotH + 40} title={uiT("ขนาดล็อต {0} ล็อต ตั้งแต่ {1} ถึง {2} ชิ้น ไม่เท่ากัน รวม {3} ชิ้น", c.lots, c.nMin, c.nMax, c.sumN)} data={{ lots: c.lots, n: JSON.stringify(c.n) }}>
      {c.n.map((v, i) => (
        <rect key={c.ids[i]} data-lot={c.ids[i]} x={PL + dx * i + 1} y={sy(v)} width={dx - 2} height={top + plotH - sy(v)} fill="#f59e0b" fillOpacity={0.4 + (0.6 * (v - c.nMin)) / (c.nMax - c.nMin)} />
      ))}
      <line x1={PL} x2={w - PL} y1={top + plotH} y2={top + plotH} stroke="#334155" />
      <text x={PL} y={top + plotH + 15} fontSize={FONT} fill="#334155">
        {c.ids[0]}
      </text>
      <text x={w - PL} y={top + plotH + 15} textAnchor="end" fontSize={FONT} fill="#334155">
        {c.ids[c.lots - 1]}
      </text>
      <text x={w / 2} y={top + plotH + 31} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#78350f">
        {uiT("nᵢ = {0}–{1} ชิ้น (ไม่เท่ากัน)", c.nMin, c.nMax)}
      </text>
    </SvgShell>
  );
};
export const AstM10008Case3Brief: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const c = N.c3;
  return (
    <SvgFigure caption={caption} stepCount={2}>
      {show(1) && (
        <>
          <div data-lots="" className="rounded-lg border-2 border-amber-400 bg-amber-50 px-3 py-1 text-sm font-bold text-amber-950">
            {uiT("{0} Lots · ∑n = {1} ชิ้น", c.lots, c.sumN.toLocaleString('en-US'))}
          </div>
          <Pair render={(w) => <LotSizes w={w} />} />
        </>
      )}
      {show(2) && (
        <div data-split="" className="grid grid-cols-1 gap-1.5 md:grid-cols-2">
          <div data-chart="p" className="rounded-lg border-2 border-sky-400 bg-sky-50 px-3 py-1 text-sm text-sky-950">
            <b>p Chart</b>{uiT(" = สัดส่วน ")}<b>{uiT("ชิ้นเสีย")}</b>{uiT(" (Defective Units) ต่อ Lot")}
          </div>
          <div data-chart="u" className="rounded-lg border-2 border-violet-400 bg-violet-50 px-3 py-1 text-sm text-violet-950">
            <b>u Chart</b>{uiT(" = ค่าเฉลี่ย ")}<b>{uiT("จุดตำหนิ")}</b>{uiT(" (Total Defects per Unit) ต่อ Lot")}
          </div>
        </div>
      )}
    </SvgFigure>
  );
};

/* ========== V9 · M10L3-S02 · AST-M10-009 ========== */
export const AstM10009Staircase: React.FC<VisualProps> = ({ caption, step }) => {
  const c = N.c3;
  const iP = c.oocP.indexOf(true);
  const iU = c.oocU.indexOf(true);
  return (
    <SvgFigure caption={caption} stepCount={4}>
      {/* always one column: p on top, u below (spec §3.8) · headings in HTML so p̄ / ū get a real overline */}
      <div data-head="p" className="text-sm font-bold text-slate-900">
        p Chart · p̄ = {fx(c.pbar, 4)} ({fx(c.pbar * 100, 2)}%)
      </div>
      <Pair
        render={(w) => (
          <AttributeChart
            w={w}
            title={uiT("p Chart ยี่สิบล็อต ลิมิตขั้นบันไดตามขนาดล็อต {0} หลุด UCL_p", c.ids[iP])}
            points={c.p}
            cl={c.pbar}
            ucl={c.uclP}
            lclRaw={c.lclPRaw}
            decimals={4}
            xLabels={{ [iP]: c.ids[iP] }}
            oocLabel={(i) => `${fx(c.p[i], 4)} > ${fx(c.uclP[i], 4)}`}
            step={step}
            data={{ chart: 'p', 'ucl-source': 'UCL_p' }}
          />
        )}
      />
      <div data-head="u" className="text-sm font-bold text-slate-900">
        {uiT("u Chart · ū = {0} จุด/ชิ้น", fx(c.ubar, 4))}
      </div>
      <Pair
        render={(w) => (
          <AttributeChart
            w={w}
            title={uiT("u Chart ยี่สิบล็อต ลิมิตขั้นบันไดตามขนาดล็อต {0} หลุด UCL_u", c.ids[iU])}
            points={c.u}
            cl={c.ubar}
            ucl={c.uclU}
            lclRaw={c.lclURaw}
            decimals={4}
            xLabels={{ [iU]: c.ids[iU] }}
            oocLabel={(i) => `${fx(c.u[i], 4)} > ${fx(c.uclU[i], 4)}`}
            step={step}
            data={{ chart: 'u', 'ucl-source': 'UCL_u' }}
          />
        )}
      />
    </SvgFigure>
  );
};

/* ========== V10 · M10L3-S03 · AST-M10-010 ========== */
const RateBar: React.FC<{ w: number; k: string; label: string; v: number; ucl: number; max: number; bad: boolean }> = ({ w, k, label, v, ucl, max, bad }) => {
  const L = 8;
  const sx = (x: number) => L + (x / max) * (w - 2 * L);
  return (
    <SvgShell w={w} h={62} title={uiT("{0} {1} เทียบ UCL {2}", label, fx(v, 4), fx(ucl, 4))} data={{ rate: k, v, ucl }}>
      <text x={L} y={14} fontSize={FONT} fontWeight={700} fill="#0f172a">
        {label}
      </text>
      <rect x={L} y={22} width={w - 2 * L} height={14} rx={3} fill="#e2e8f0" />
      <rect x={L} y={22} width={sx(v) - L} height={14} rx={3} fill={bad ? '#e11d48' : '#0369a1'} />
      <line x1={sx(ucl)} x2={sx(ucl)} y1={16} y2={42} stroke="#be123c" strokeWidth="2" strokeDasharray="4 2" />
      <text x={Math.min(sx(ucl), w - L - 70)} y={54} fontSize={FONT} fontWeight={700} fill="#be123c">
        UCL {fx(ucl, 4)}
      </text>
    </SvgShell>
  );
};
export const AstM10010Lot17: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const c = N.c3;
  const i = c.oocU.indexOf(true);
  const lot = CASE3[i];
  const max = Math.max(c.uclP[i], c.uclU[i], c.p[i], c.u[i]) * 1.15;
  return (
    <SvgFigure caption={caption} stepCount={3}>
      <div data-lot={lot.id} className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-1 text-sm font-bold text-slate-900">
        {uiT("{0} · ตรวจ n = {1} ชิ้น", lot.id, lot.n)}
      </div>
      {show(1) && (
        <div data-side="p" className="space-y-1">
          <div className="text-sm text-slate-900">
            {uiT("ชิ้นเสีย ")}<b>{lot.d}</b>{uiT(" ชิ้น → p = {0}/{1} = ", lot.d, lot.n)}<b>{fx(c.p[i], 4)}</b> <span className="font-bold text-sky-800">{uiT("ปกติ ✓")}</span>
          </div>
          <Pair render={(w) => <RateBar w={w} k="p" label={uiT("p (ชิ้นเสีย)")} v={c.p[i]} ucl={c.uclP[i]} max={max} bad={c.oocP[i]} />} />
        </div>
      )}
      {show(2) && (
        <div data-side="u" className="space-y-1">
          <div className="text-sm text-slate-900">
            {uiT("จุดตำหนิรวม ")}<b>{lot.c}</b>{uiT(" จุด บน {0} ชิ้นนั้น → u = {1}/{2} = ", lot.d, lot.c, lot.n)}<b>{fx(c.u[i], 4)}</b> <span className="font-bold text-rose-700">OOC ✕</span>
          </div>
          <Pair render={(w) => <RateBar w={w} k="u" label={uiT("u (จุดตำหนิ/ชิ้น)")} v={c.u[i]} ucl={c.uclU[i]} max={max} bad={c.oocU[i]} />} />
          <div className="text-xs text-slate-700">{uiT("ชนิดตำหนิไม่ระบุในชุดข้อมูล")}</div>
        </div>
      )}
      {show(3) && (
        <div data-lesson="" className="rounded-lg border-2 border-violet-400 bg-violet-50 px-3 py-1 text-sm text-violet-950">
          {uiT("แยก ")}<b>Defective</b>{uiT(" (ชิ้นเสีย) ออกจาก ")}<b>Defect</b>{uiT(" (จุดตำหนิ) → u Chart จับปัญหาที่จุดตำหนิต่อหน่วยสูงได้ไวกว่า p Chart อย่างเดียว")}
        </div>
      )}
    </SvgFigure>
  );
};

/* ========== V11 · M10L4-S01 · AST-M10-011 ========== */
const PartsGrid: React.FC<{ w: number }> = ({ w }) => {
  const c = N.c4;
  const PL = 6;
  const dx = (w - 2 * PL) / c.groups;
  const r = Math.min(dx / 2 - 1.5, 5);
  return (
    <SvgShell w={w} h={c.nPerGroup * 14 + 30} title={uiT("{0} กลุ่มย่อย กลุ่มละ {1} ชิ้น รวม {2} ชิ้น", c.groups, c.nPerGroup, c.n)} data={{ groups: c.groups, parts: c.n }}>
      {CASE4.map((g, i) =>
        g.x.map((_, k) => <circle key={`${g.id}-${k}`} data-part={`${g.id}-${k + 1}`} cx={PL + dx * (i + 0.5)} cy={10 + k * 14} r={r} fill="#10b981" fillOpacity={0.75} />),
      )}
      <text x={w / 2} y={c.nPerGroup * 14 + 22} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#065f46">
        {uiT("{0} Subgroups × {1} = {2} ชิ้น", c.groups, c.nPerGroup, c.n)}
      </text>
    </SvgShell>
  );
};
export const AstM10011Case4Brief: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const c = N.c4;
  return (
    <SvgFigure caption={caption} stepCount={2}>
      {show(1) && (
        <div data-spec="" className="rounded-lg border-2 border-emerald-400 bg-emerald-50 px-3 py-1.5 text-emerald-950">
          <div className="text-sm font-bold">
            Bracket Width — Spec {SPEC4.nominal.toFixed(3)} ± {SPEC4.tol.toFixed(3)} mm
          </div>
          <div className="text-xs sm:text-sm">
            LSL = {c.lsl.toFixed(3)} · USL = {c.usl.toFixed(3)} · PPAP Initial Process Study / Run-at-Rate
          </div>
        </div>
      )}
      {show(2) && <Pair render={(w) => <PartsGrid w={w} />} />}
    </SvgFigure>
  );
};

/* ========== V12 · M10L4-S02 · AST-M10-012 ========== */
export const V12_MSA_NOTE = 'ผ่านตามรายงาน MSA แยก — ไม่มีไฟล์ผล MSA ในชุดข้อมูลของ Case 4';
export const V12_NORM_NOTE = 'ยังไม่มีการทดสอบ normality ในชุดข้อมูล';
export const AstM10012Gates: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const c = N.c4;
  const xl = { 0: c.ids[0].replace('PPAP-', 'G'), [c.groups - 1]: c.ids[c.groups - 1].replace('PPAP-', 'G') };
  return (
    <SvgFigure caption={caption} stepCount={3}>
      <A11yTitle title={uiT("สามด่านบังคับก่อนปล่อยค่า Cpk(AIAG) ด่านเอ็มเอสเอ ด่านความเสถียร และด่านการแจกแจงปกติ")} />
      {show(1) && (
        <div data-gate="1" className="rounded-lg border-2 border-amber-400 bg-amber-50 px-3 py-1 text-sm text-amber-950">
          <b>1) MSA Gate:</b> %GRR ≤ 10%, ndc ≥ 5
          <Assumed>{uiT(ASSUMED_LABEL)}</Assumed>
          <div className="text-xs">{uiT(V12_MSA_NOTE)}</div>
        </div>
      )}
      {show(2) && (
        <div data-gate="2" className="space-y-1 rounded-lg border-2 border-emerald-500 bg-emerald-50 px-2 py-1 text-sm text-emerald-950">
          <div className="px-1">
            <b>2) Stability Gate:</b>{uiT(" X̄-R ทั้ง {0} กลุ่ม = ", c.groups)}<b>{c.oocCount} OOC ✓</b>
          </div>
          {/* inside a padded card: drawn at 270 on a phone so the text stays ≥ 11 px */}
          <Pair
            phone={270}
            render={(w) => (
              <CtrlChart
                w={w}
                title={uiT("X̄ Chart เคส 4 ทั้ง {0} กลุ่มอยู่ในเส้นควบคุม", c.groups)}
                head="X̄ Chart (mm) · PPAP Run-at-Rate"
                points={c.xbarGroups}
                slots={c.groups}
                cl={mean(c.xbarGroups)}
                ucl={c.uclX}
                lcl={c.lclX}
                lab={{ cl: `CL ${fx(mean(c.xbarGroups), 4)}`, ucl: `UCL ${fx(c.uclX, 4)}`, lcl: `LCL ${fx(c.lclX, 4)}` }}
                ooc={c.xbarGroups.map((v) => v > c.uclX || v < c.lclX)}
                showLimits
                showOoc
                xLabels={xl}
                plotH={80}
                data={{ chart: 'xbar-ppap', oocCount: c.oocCount }}
              />
            )}
          />
        </div>
      )}
      {show(3) && (
        <div data-gate="3" className="rounded-lg border-2 border-amber-400 bg-amber-50 px-3 py-1 text-sm text-amber-950">
          <b>3) Normality Gate:</b>{uiT(" {0} ชิ้นแจกแจงใกล้ปกติ (Skew ≈ −0.13, Kurtosis ≈ 0.25)", c.n)}
          <Assumed>{uiT(ASSUMED_LABEL)}</Assumed>
          <div className="text-xs">{uiT(V12_NORM_NOTE)}</div>
        </div>
      )}
    </SvgFigure>
  );
};

/* ========== V13 · M10L4-S03 · AST-M10-013 ========== */
export const V13_STAMP = 'CRITERION MET — SUBMIT FOR APPROVAL';
export const V13_NOTE = 'ข้อมูลประกอบ ไม่ใช้ตัดสินงานยานยนต์';
export const AstM10013Scorecard: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const c = N.c4;
  return (
    <SvgFigure caption={caption} stepCount={5}>
      <div data-inputs="" className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-1 text-xs text-slate-900 sm:text-sm">
        X̄ = {fx(c.xbar, 4)} · R̄ = {fx(c.rbar, 6)} · σ̂within = R̄ / {D2_5} = {fx(c.sigma, 5)} mm
      </div>
      {show(1) && (
        <div data-gauge="">
          <Pair
            render={(w) => (
              <IndexScale
                w={w}
                title={uiT("สเกลดัชนี Cpk(AIAG) เดียว ค่า {0} เทียบเกณฑ์ AIAG 1.67 และ JEDEC 1.50", fx(c.cpk, 2))}
                head={uiT("Cpk(AIAG) (σ̂within) — ดัชนีเดียวบนสเกลนี้")}
                max={3}
                thresholds={[JEDEC, AIAG]}
                thresholdLabel={uiT("เกณฑ์ JEDEC {0} · AIAG {1}", JEDEC.toFixed(2), AIAG.toFixed(2))}
                markers={[{ key: 'cpk', v: c.cpk, label: `Cpk(AIAG) ${fx(c.cpk, 2)}`, tone: 'good', above: true }]}
                data={{ index: 'Cpk(AIAG)' }}
              />
            )}
          />
        </div>
      )}
      {show(2) && (
        <div data-sides="" className="grid grid-cols-2 gap-1.5 text-sm">
          <div className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-slate-900">
            Cpu = <b>{fx(c.cpu, 2)}</b>
          </div>
          {show(3) ? (
            <div className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-slate-900">
              Cpl = <b>{fx(c.cpl, 2)}</b>
            </div>
          ) : (
            <div aria-hidden="true" />
          )}
          {show(4) && (
            <div className="col-span-2 rounded-lg border-2 border-emerald-500 bg-emerald-50 px-2 py-1 text-emerald-950">
              Cpk(AIAG) = min(Cpu, Cpl) = <b>{fx(c.cpk, 2)}</b> ≥ AIAG {AIAG.toFixed(2)}
            </div>
          )}
        </div>
      )}
      {show(5) && (
        <>
          <div data-stamp="" className="rounded-lg border-4 border-double border-emerald-600 bg-white px-2 py-1 text-center text-sm font-black tracking-wide text-emerald-700">
            {V13_STAMP}
          </div>
          <div data-overall-note="" className="rounded-lg border border-dashed border-slate-400 bg-slate-50 px-3 py-1 text-xs text-slate-700 sm:text-sm">
            {uiT("{0}: SD ทั้งชุด {1} mm → {2} (ไม่อยู่บนสเกล Cpk(AIAG))", uiT(V13_NOTE), fx(c.sdAll, 5), fx(c.overallIndex, 2))}
          </div>
        </>
      )}
    </SvgFigure>
  );
};

/* ========== V14 · M10L4-S05 · AST-M10-014 ========== */
export const V14_PATH = [
  { m: 'M1–M3', t: 'พื้นฐานสถิติ' },
  { m: 'M4', t: 'Capability' },
  { m: 'M5–M6', t: 'SPC Rules & Chart Selection' },
  { m: 'M7', t: 'Shop-Floor Deployment & LPA' },
  { m: 'M8', t: 'Problem Solving' },
  { m: 'M9', t: 'MSA' },
  { m: 'M10', t: '4 AIAG Industrial Cases' },
];
export const AstM10014MasteryMap: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  return (
    <SvgFigure caption={caption} teachingData={false} stepCount={2}>
      <A11yTitle title={uiT("แผนที่ความรู้สิบโมดูล จากพื้นฐานสถิติ ถึงสี่กรณีศึกษาของโมดูล 10")} />
      {show(1) && (
        <div data-congrats="" className="rounded-lg border-2 border-emerald-500 bg-emerald-50 px-3 py-1 text-center text-sm font-bold text-emerald-950">
          {uiT("ยินดีด้วย! เชื่อมครบทั้ง 10 Modules")}
        </div>
      )}
      {show(2) && (
        <ol data-path="" className="grid grid-cols-1 gap-1.5 md:grid-cols-2">
          {V14_PATH.map((p, i) => (
            <li
              key={p.m}
              data-node={p.m}
              className={`rounded-lg border-2 px-2 py-1 text-sm ${i === V14_PATH.length - 1 ? 'border-emerald-500 bg-emerald-600 text-white md:col-span-2' : 'border-sky-300 bg-sky-50 text-sky-950'}`}
            >
              <b>
                {i + 1}. {p.m}
              </b>{' '}
              {uiT(p.t)}
            </li>
          ))}
        </ol>
      )}
    </SvgFigure>
  );
};

/* ========== V15 · M10L4-S07 · AST-M10-015 ========== */
export const V15_CARDS = [
  {
    k: 'Case 1 · X̄-R (n = 5)',
    lines: [`UCL/LCL_X = X̿ ± A2·R̄ (A2 = ${A2})`, `UCL_R = D4·R̄ (D4 = ${D4_5}) · LCL_R = 0`, `σ̂within = R̄ / d2 (d2 = ${D2_5})`],
  },
  {
    k: 'Case 2 · I-MR (n = 1)',
    lines: [`UCL/LCL_I = Ī ± ${E2.toFixed(3)}·MR̄`, `UCL_MR = ${D4_2}·MR̄ · LCL = 0`, 'ลิมิตจากช่วงเสถียร (Phase I) เท่านั้น'],
  },
  {
    k: 'Case 3 · p / u',
    lines: ['UCL_p,i = p̄ + 3√(p̄(1 − p̄)/nᵢ)', 'UCL_u,i = ū + 3√(ū/nᵢ)', 'ลิมิตขั้นบันไดตาม nᵢ · LCL < 0 → 0'],
  },
  {
    k: 'Case 4 · Cpk(AIAG)',
    lines: ['Cpu = (USL − X̄)/3σ̂ · Cpl = (X̄ − LSL)/3σ̂', 'Cpk(AIAG) = min(Cpu, Cpl)', `เกณฑ์ AIAG ≥ ${AIAG.toFixed(2)} · JEDEC ≥ ${JEDEC.toFixed(2)}`],
  },
];
export const AstM10015FormulaCard: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  return (
    <SvgFigure caption={caption} teachingData={false} stepCount={4}>
      <A11yTitle title={uiT("การ์ดสรุปสูตรทั้งสี่เคส เอ็กซ์บาร์อาร์ ไอเอ็มอาร์ พีและยู และซีพีเค เอไอเอจี")} />
      <div className="grid grid-cols-1 gap-1.5 md:grid-cols-2">
        {V15_CARDS.map((card, i) =>
          show(i + 1) ? (
            <div key={card.k} data-formula={i + 1} className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-slate-900">
              <div className="text-sm font-bold text-sky-900">{card.k}</div>
              <ul className="text-xs leading-relaxed sm:text-sm">
                {card.lines.map((l) => (
                  <li key={l}>{uiT(l)}</li>
                ))}
              </ul>
            </div>
          ) : null,
        )}
      </div>
    </SvgFigure>
  );
};

/* ========== V16 · M10L4-S08 · AST-M10-016 ========== */
export const V16_SAMPLE_LABEL = 'ตัวอย่างใบประกาศ (ไม่ใช่เอกสารรับรองจริง)';
const Certificate: React.FC<{ w: number }> = ({ w }) => {
  // seal ends at y 176; the sample line sits below it (no overlap)
  const h = 208;
  return (
    <SvgShell w={w} h={h} title={uiT("ตัวอย่างใบประกาศนียบัตร Certificate of Completion หลักสูตร SPC and Manufacturing Statistics ไม่ใช่เอกสารรับรองจริง")} data={{ sample: 1 }}>
      <rect x={3} y={3} width={w - 6} height={h - 6} rx={8} fill="#fffbeb" stroke="#b45309" strokeWidth="2.5" />
      <rect x={10} y={10} width={w - 20} height={h - 20} rx={5} fill="none" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4 3" />
      <text x={w / 2} y={38} textAnchor="middle" fontSize={17} fontWeight={800} fill="#78350f">
        Certificate of Completion
      </text>
      <text x={w / 2} y={58} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#334155">
        SPC &amp; Manufacturing Statistics
      </text>
      <text x={w / 2} y={86} textAnchor="middle" fontSize={FONT} fill="#475569">
        {uiT("ชื่อผู้เรียน")}
      </text>
      <line x1={w * 0.2} x2={w * 0.8} y1={110} y2={110} stroke="#94a3b8" strokeDasharray="3 3" />
      <text x={w / 2} y={134} textAnchor="middle" fontSize={FONT} fill="#334155">
        {uiT("Module 1–10 · ผ่าน Final Exam")}
      </text>
      <g aria-hidden="true">
        <circle cx={w / 2} cy={162} r={14} fill="#fde68a" stroke="#b45309" strokeWidth="2" />
        <path d={`M${w / 2},152 l3,7 h7 l-5.5,4.5 l2,7 l-6.5,-4 l-6.5,4 l2,-7 l-5.5,-4.5 h7 z`} fill="#b45309" />
      </g>
      <text x={w / 2} y={h - 12} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#b91c1c">
        {uiT("ตัวอย่าง · ไม่ใช่เอกสารรับรองจริง")}
      </text>
    </SvgShell>
  );
};
export const AstM10016Certificate: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  return (
    // the pass rule (≥ 80% · 16/20) is not typed here: ScreenStage prints it under the slide, parsed from the page markdown
    <SvgFigure caption={caption} teachingData={false} stepCount={1}>
      <div data-sample-label="" className="inline-block rounded bg-rose-100 px-2 py-0.5 text-xs font-bold text-rose-900">
        {uiT(V16_SAMPLE_LABEL)}
      </div>
      {show(1) && <Pair render={(w) => <Certificate w={w} />} />}
    </SvgFigure>
  );
};

/* ---------- step cues (narration_beats.json) ---------- */
export const M10_STEP_CUES: Record<string, { seg: number; cue: string }[]> = {
  'M10L1-S01': [
    { seg: 0, cue: 'แถบเครื่องมือ Module 1–9' },
    { seg: 1, cue: '4 การ์ดเคส: Machining · Assembly · Defects · PPAP' },
  ],
  'M10L1-S02': [
    { seg: 0, cue: 'Spec 30.000 ± 0.050 mm' },
    { seg: 0, cue: 'MSA %GRR 6.5% · ndc 21 (ข้อกำหนดสมมติ)' },
    { seg: 0, cue: 'แผน n = 5 × 20 = 100 ชิ้น → X̄-R' },
  ],
  'M10L1-S03': [
    { seg: 0, cue: 'X̄ Chart: ลิมิตจาก SG-01..15' },
    { seg: 0, cue: 'R Chart ยังนิ่ง' },
    { seg: 0, cue: 'SG-16..20 ทะลุ UCL_X · Cp = Cpk(AIAG) 8.08' },
  ],
  'M10L1-S04': [
    { seg: 0, cue: '30.0150 หลุด UCL_X แต่ยังไม่หลุด USL' },
    { seg: 0, cue: 'OCAP: เปลี่ยนเม็ดมีด · Event Log' },
    { seg: 0, cue: 'Tool Life Counter ก่อน SG-16' },
  ],
  'M10L2-S01': [
    { seg: 0, cue: 'Spec 25.0 ± 3.0 Nm' },
    { seg: 0, cue: 'n = 1 · 25 จุด → I-MR' },
  ],
  'M10L2-S02': [
    { seg: 0, cue: 'I Chart: ลิมิตจาก PT-01..20' },
    { seg: 0, cue: 'MR Chart' },
    { seg: 0, cue: 'PT-21..25 ต่ำกว่า LCL_I · MR 2.30' },
  ],
  'M10L2-S03': [
    { seg: 0, cue: '22.4 ยังไม่หลุด LSL 22.0' },
    { seg: 0, cue: 'เปลี่ยน Clutch (ยืนยันหน้างาน)' },
    { seg: 0, cue: 'PLC Auto-Interlock ที่ LCL_I' },
  ],
  'M10L3-S01': [
    { seg: 0, cue: '20 Lots · ∑n 2,835 · nᵢ ไม่เท่ากัน' },
    { seg: 0, cue: 'p (ชิ้นเสีย) vs u (จุดตำหนิ)' },
  ],
  'M10L3-S02': [
    { seg: 0, cue: 'จุด p และ u ของ 20 lot' },
    { seg: 0, cue: 'CL p̄ 0.0282 · ū 0.0519' },
    { seg: 0, cue: 'ลิมิตขั้นบันไดตาม nᵢ' },
    { seg: 0, cue: 'LOT-13 OOC ฝั่ง p · LOT-17 OOC ฝั่ง u' },
  ],
  'M10L3-S03': [
    { seg: 0, cue: 'LOT-17: p = 0.0250 ปกติ' },
    { seg: 0, cue: '18 จุดตำหนิ → u = 0.1500 OOC' },
    { seg: 0, cue: 'แยก Defective กับ Defect' },
  ],
  'M10L4-S01': [
    { seg: 0, cue: 'Bracket Width 50.000 ± 0.100 mm · PPAP' },
    { seg: 0, cue: '20 × 5 = 100 ชิ้น' },
  ],
  'M10L4-S02': [
    { seg: 0, cue: 'ด่าน 1 MSA' },
    { seg: 0, cue: 'ด่าน 2 Stability 0 OOC' },
    { seg: 0, cue: 'ด่าน 3 Normality' },
  ],
  'M10L4-S03': [
    { seg: 0, cue: 'สเกล Cpk(AIAG) 2.44 เทียบ 1.67' },
    { seg: 0, cue: 'Cpu 2.44' },
    { seg: 0, cue: 'Cpl 2.54' },
    { seg: 0, cue: 'Cpk(AIAG) = min(Cpu, Cpl) = 2.44' },
    { seg: 0, cue: 'ตรา CRITERION MET · หมายเหตุ 2.47' },
  ],
  'M10L4-S05': [
    { seg: 0, cue: 'ยินดีด้วย 10 Modules' },
    { seg: 1, cue: 'เส้นทาง M1 → M10' },
  ],
  'M10L4-S07': [
    { seg: 0, cue: 'X̄-R' },
    { seg: 0, cue: 'I-MR' },
    { seg: 0, cue: 'p / u ขั้นบันได' },
    { seg: 0, cue: 'Cpk(AIAG) = min(Cpu, Cpl)' },
  ],
  'M10L4-S08': [{ seg: 0, cue: 'ใบประกาศตัวอย่าง (เกณฑ์ผ่านแสดงใต้ภาพจากข้อความในหน้า)' }],
};
