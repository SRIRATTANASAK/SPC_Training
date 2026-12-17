import React from 'react';
import caseCsv from '../../../../modules/module-08/data/workshop_m8_ooc_case_study.csv?raw';
import paretoCsv from '../../../../modules/module-08/data/workshop_m8_defect_pareto.csv?raw';
import { mean, range, round, sd } from './kit/SpcChart';
import { SvgFigure } from './kit/SvgFigure';
import { COLUMN, FONT, ResponsiveSvg, SvgShell } from './kit/ResponsiveSvg';
import { Iceberg } from './kit/Iceberg';
import { FaultTreeSvg } from './kit/FaultTree';
import { IndexScale } from './kit/IndexScale';
import { VarianceSplit } from './kit/VarianceSplit';
import type { VisualProps } from './Module5Visuals';
import { uiT } from '../../lib/uiI18n';

// ===========================================================================
// Module 8 static visuals (M8-VISUALS-2026-12-05, V1–V18), step-ready.
// Every number is computed here from the two workshop CSV files, imported as raw UTF-8 text at build time:
//   modules/module-08/data/workshop_m8_ooc_case_study.csv · modules/module-08/data/workshop_m8_defect_pareto.csv
// Standard constants for n = 5: A2 0.577 · D4 2.114 · d2 2.326 (as printed in M6L1-S06).
// ===========================================================================

const f3 = (v: number) => v.toFixed(3);
const f4 = (v: number) => v.toFixed(4);
const minus = (s: string) => s.replace(/^-/, '−');
const fmtInt = (v: number) => v.toLocaleString('en-US');

export const A2_5 = 0.577;
export const D4_5 = 2.114;
export const D2_5 = 2.326;
export const USL = 40.05;
export const LSL = 39.95;

const A11yTitle: React.FC<{ title: string }> = ({ title }) => (
  <svg viewBox="0 0 300 4" className="block h-1 w-full" role="img">
    <title>{title}</title>
    <rect x="0" y="1" width="300" height="2" fill="#e2e8f0" />
  </svg>
);

/* ---------- CSV (UTF-8, RFC-4180 quoted fields) ---------- */
export const parseCsv = (text: string) => {
  const out: string[][] = [];
  for (const line of text.replace(/^﻿/, '').trim().split(/\r?\n/)) {
    const cells: string[] = [];
    let cur = '';
    let q = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (q) {
        if (ch === '"' && line[i + 1] === '"') {
          cur += '"';
          i++;
        } else if (ch === '"') q = false;
        else cur += ch;
      } else if (ch === '"') q = true;
      else if (ch === ',') {
        cells.push(cur);
        cur = '';
      } else cur += ch;
    }
    cells.push(cur);
    out.push(cells);
  }
  return out;
};

export interface CaseRow {
  id: string;
  sg: number;
  phase: string;
  shift: string;
  fixture: string;
  clamp: number;
  coolant: number;
  x: number[];
  xbarCsv: number;
  rangeCsv: number;
  maxRawCsv: number;
  status: string;
  event: string;
}
export const M8_CASE: CaseRow[] = (() => {
  const [h, ...rows] = parseCsv(caseCsv);
  const c = (n: string) => h.indexOf(n);
  return rows.map((r) => ({
    id: r[c('Subgroup_ID')],
    sg: Number(r[c('Subgroup_ID')].slice(3)),
    phase: r[c('Phase')],
    shift: r[c('Shift')],
    fixture: r[c('Fixture_ID')],
    clamp: Number(r[c('Clamp_Pressure_Bar')]),
    coolant: Number(r[c('Coolant_Temp_C')]),
    x: ['X1', 'X2', 'X3', 'X4', 'X5'].map((k) => Number(r[c(k)])),
    xbarCsv: Number(r[c('Xbar_mm')]),
    rangeCsv: Number(r[c('Range_mm')]),
    maxRawCsv: Number(r[c('Max_Raw_mm')]),
    status: r[c('SPC_Status')],
    event: r[c('Action_Event')],
  }));
})();

export interface ParetoRow {
  code: string;
  mode: string;
  fixture: string;
  count: number;
  pctCsv: number;
  unitCost: number;
  cost: number;
  pctCostCsv: number;
}
export const M8_PARETO: ParetoRow[] = (() => {
  const [h, ...rows] = parseCsv(paretoCsv);
  const c = (n: string) => h.indexOf(n);
  return rows.map((r) => ({
    code: r[c('Defect_Code')],
    mode: r[c('Defect_Mode')],
    fixture: r[c('Fixture_Source')],
    count: Number(r[c('Defect_Count')]),
    pctCsv: Number(r[c('Pct_of_Defects')]),
    unitCost: Number(r[c('Unit_Cost_THB')]),
    cost: Number(r[c('Total_Cost_THB')]),
    pctCostCsv: Number(r[c('Pct_of_Cost')]),
  }));
})();

export const pearson = (a: number[], b: number[]) => {
  const ma = mean(a);
  const mb = mean(b);
  let sab = 0;
  let saa = 0;
  let sbb = 0;
  for (let i = 0; i < a.length; i++) {
    sab += (a[i] - ma) * (b[i] - mb);
    saa += (a[i] - ma) ** 2;
    sbb += (b[i] - mb) ** 2;
  }
  return sab / Math.sqrt(saa * sbb);
};
const ppk = (v: number[]) => {
  const m = mean(v);
  return Math.min(USL - m, m - LSL) / (3 * sd(v));
};

/** every number used by V6–V8 and V14–V17, computed from the CSV rows */
export const m8Numbers = () => {
  const rows = M8_CASE;
  const xbar = rows.map((r) => mean(r.x));
  const R = rows.map((r) => range(r.x));
  const maxRaw = rows.map((r) => Math.max(...r.x));
  const idx = (pred: (r: CaseRow) => boolean) => rows.flatMap((r, i) => (pred(r) ? [i] : []));
  const base = idx((r) => r.phase === 'Before_Fault');
  const before = idx((r) => r.phase === 'Before_Fault' || r.phase === 'OOC_Incident');
  const incident = idx((r) => r.phase === 'OOC_Incident');
  const after = idx((r) => r.phase === 'After_PDCA');
  const xbb = mean(base.map((i) => xbar[i]));
  const rbar = mean(base.map((i) => R[i]));
  const uclX = xbb + A2_5 * rbar;
  const lclX = xbb - A2_5 * rbar;
  const uclR = D4_5 * rbar;
  /** the page prints UCL_X from the rounded baseline (X̿ 40.0003, R̄ 0.0190) */
  const uclXPage = round(round(xbb, 4) + A2_5 * round(rbar, 4), 4);
  const lclXPage = round(round(xbb, 4) - A2_5 * round(rbar, 4), 4);
  const ooc = rows.flatMap((r, i) => (xbar[i] > uclX || xbar[i] < lclX || R[i] > uclR ? [i] : []));
  const allX = (ix: number[]) => ix.flatMap((i) => rows[i].x);
  const rbarAfter = mean(after.map((i) => R[i]));
  const sigmaWithin = rbarAfter / D2_5;
  const meanAfter = mean(allX(after));
  const fixA = idx((r) => r.fixture === 'FIX-A');
  const fixB = idx((r) => r.fixture === 'FIX-B');
  const seriesB = idx((r) => r.fixture === 'FIX-B' && r.sg >= 6 && r.sg <= 16);
  const clamp = rows.map((r) => r.clamp);
  const coolant = rows.map((r) => r.coolant);
  return {
    xbar,
    R,
    maxRaw,
    base,
    before,
    incident,
    after,
    xbb,
    rbar,
    uclX,
    lclX,
    uclR,
    uclXPage,
    lclXPage,
    ooc,
    oocIds: ooc.map((i) => rows[i].id),
    firstOoc: ooc[0],
    meanBefore: mean(allX(before)),
    sBefore: sd(allX(before)),
    ppkBefore: ppk(allX(before)),
    ppkIncident: ppk(allX(incident)),
    meanAfter,
    rbarAfter,
    sigmaWithin,
    cpkAfter: Math.min(USL - meanAfter, meanAfter - LSL) / (3 * sigmaWithin),
    ppkAfter: ppk(allX(after)),
    oocAfter: ooc.filter((i) => after.includes(i)).length,
    rClampX: pearson(clamp, xbar),
    rClampR: pearson(clamp, R),
    rCoolantX: pearson(coolant, xbar),
    fixA,
    fixB,
    oocFixA: ooc.filter((i) => fixA.includes(i)).length,
    oocFixB: ooc.filter((i) => fixB.includes(i)).length,
    clampFixAMin: Math.min(...fixA.map((i) => clamp[i])),
    clampFixAMax: Math.max(...fixA.map((i) => clamp[i])),
    seriesB,
    nParts: rows.length * 5,
  };
};

export const paretoNumbers = () => {
  const totalCount = M8_PARETO.reduce((s, r) => s + r.count, 0);
  const totalCost = M8_PARETO.reduce((s, r) => s + r.cost, 0);
  const byCount = [...M8_PARETO].sort((a, b) => b.count - a.count);
  const byCost = [...M8_PARETO].sort((a, b) => b.cost - a.cost);
  return { totalCount, totalCost, byCount, byCost, topCountPct: (byCount[0].count / totalCount) * 100, topCostPct: (byCost[0].cost / totalCost) * 100 };
};

/** histogram of every raw value per fixture, bin width 0.005 mm (counted on integer micrometres) */
export const BIN_UM = 5;
export const histNumbers = () => {
  const um = (v: number) => Math.round(v * 1000);
  const all = M8_CASE.flatMap((r) => r.x.map(um));
  const lo = Math.floor(Math.min(...all) / BIN_UM) * BIN_UM;
  const hi = Math.ceil((Math.max(...all) + 1) / BIN_UM) * BIN_UM;
  const nb = (hi - lo) / BIN_UM;
  const count = (fx: string) => {
    const c = Array.from({ length: nb }, () => 0);
    for (const r of M8_CASE) if (r.fixture === fx) for (const v of r.x) c[Math.floor((um(v) - lo) / BIN_UM)]++;
    return c;
  };
  const vals = (fx: string) => M8_CASE.filter((r) => r.fixture === fx).flatMap((r) => r.x);
  const a = vals('FIX-A');
  const b = vals('FIX-B');
  return {
    lo: lo / 1000,
    nb,
    A: count('FIX-A'),
    B: count('FIX-B'),
    minA: Math.min(...a),
    maxA: Math.max(...a),
    minB: Math.min(...b),
    maxB: Math.max(...b),
    overUslB: b.filter((v) => v > USL).length,
    overUslA: a.filter((v) => v > USL).length,
  };
};

/* ========== V1 · M8L1-S01 · AST-M8-001 ========== */
export const V1_SHIELDS = ['OCAP', '7 QC Tools', '5 Why', 'PDCA / 8D'];
export const AstM8001Hero: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const pts = [52, 46, 55, 49, 51, 44, 53, 48, 18];
  return (
    <SvgFigure caption={caption} teachingData={false} stepCount={3}>
      {show(1) && (
        <ResponsiveSvg
          wide={COLUMN}
          render={(w) => {
            const sx = (i: number) => 14 + (i / (pts.length - 1)) * (w - 90);
            return (
              <SvgShell w={w} h={84} title={uiT('กราฟหน้าไลน์มีจุดหลุดเกินเส้นควบคุมบน เป็นสัญญาณให้เริ่มแก้ปัญหา')}>
                <line x1={8} x2={w - 70} y1={30} y2={30} stroke="#e11d48" strokeDasharray="5 3" strokeWidth="1.5" />
                <text x={w - 64} y={34} fontSize={FONT} fontWeight={700} fill="#be123c">
                  UCL
                </text>
                <line x1={8} x2={w - 70} y1={52} y2={52} stroke="#059669" strokeWidth="1.5" />
                <polyline points={pts.map((p, i) => `${sx(i).toFixed(1)},${p + 4}`).join(' ')} fill="none" stroke="#0369a1" strokeWidth="1.4" />
                {pts.map((p, i) => (
                  <circle key={i} cx={sx(i)} cy={p + 4} r={i === pts.length - 1 ? 5 : 2.8} fill={i === pts.length - 1 ? '#e11d48' : '#0369a1'} stroke="#fff" />
                ))}
                <text x={sx(pts.length - 1) - 8} y={14} textAnchor="end" fontSize={FONT} fontWeight={700} fill="#be123c">
                  {uiT('สัญญาณ OOC')}
                </text>
                <text x={8} y={78} fontSize={FONT} fill="#475569">
                  {uiT('Control Chart หน้าไลน์')}
                </text>
              </SvgShell>
            );
          }}
        />
      )}
      {show(2) && (
        <div data-escalate="" className="text-center text-sm font-bold text-slate-700">
          <span aria-hidden="true">↓ </span>{uiT('Escalate ถึงวิศวกร: ต้องหาต้นตอ ไม่ใช่แค่ปิดเสียงเตือน')}
        </div>
      )}
      {show(3) && (
        <div data-shields="" className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {V1_SHIELDS.map((s) => (
            <div key={s} className="rounded-b-[40%] rounded-t-lg border-2 border-violet-500 bg-violet-50 px-2 pb-3 pt-1.5 text-center text-sm font-bold text-violet-950">
              <span aria-hidden="true">🛡 </span>
              {s}
            </div>
          ))}
        </div>
      )}
    </SvgFigure>
  );
};

/* ========== V2 · M8L1-S02 · AST-M8-002 ========== */
export const V2_GATES = [
  { name: 'Gate 1 — Detection', act: 'ระบุชนิดสัญญาณ (Rule 1 · Trend · R > UCL_R · Raw > Spec) + ลงเวลา' },
  { name: 'Gate 2 — Immediate Containment', act: 'Hold (แนวปฏิบัติ) ย้อนหลังถึง Last Good Subgroup (100% Backtrack)' },
  { name: 'Gate 3 — Data & Measurement Verification', act: 'ตรวจการคีย์ · วัดชิ้นเดิมซ้ำ · ตรวจเครื่องวัด ก่อนแตะเครื่องจักร' },
  { name: 'Gate 4 — Root Cause Investigation (RCA)', act: '7 QC Tools + 5 Why + FTA หา Special Cause ตัวจริง' },
  { name: 'Gate 5 — Corrective Action, Verification & Closure', act: 'แก้ต้นตอ + Poka-Yoke + Confirmation Run บน SPC + อัปเดต PFMEA / Control Plan' },
];
export const AstM8002OcapGates: React.FC<VisualProps> = ({ caption, step }) => (
  <SvgFigure caption={caption} teachingData={false} stepCount={5} notes={<p>{uiT('โครง 5 ประตูเป็นรูปแบบของหลักสูตร อ้างแนวคิดแผนปฏิบัติเมื่อหลุดการควบคุมของ JEDEC JESD557C §5.4')}</p>}>
    <A11yTitle title={uiT('แผนผัง OCAP 5 ประตู ตรวจจับ กักกัน ทวนข้อมูลและเครื่องวัด สืบต้นตอ แก้ไขและปิดงาน')} />
    <ol className="space-y-1">
      {V2_GATES.map(
        (g, i) =>
          (step === undefined || step >= i + 1) && (
            <li key={g.name} data-gate={i + 1}>
              {i > 0 && (
                <div className="text-center text-sm font-bold leading-none text-slate-500" aria-hidden="true">
                  ↓
                </div>
              )}
              <div className="rounded-lg border-2 border-sky-400 bg-sky-50 px-3 py-1 text-sky-950">
                <div className="text-sm font-bold">{g.name}</div>
                <div className="text-xs leading-snug sm:text-sm">{uiT(g.act)}</div>
              </div>
            </li>
          ),
      )}
    </ol>
  </SvgFigure>
);

/* ========== V3 · M8L1-S03 · AST-M8-003 ========== */
export const V3_OCAP = ['หยุดเครื่อง', 'กักกัน 100% Backtrack ถึง Subgroup ที่ดีล่าสุด (Hold Zone)', 'วัดชิ้นงานเดิมซ้ำ / ตรวจเครื่องวัด', 'ดู Event Log & Stream ID (Coil · มีด · Cavity · Fixture)'];
export const AstM8003VerifyFirst: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  return (
    <SvgFigure caption={caption} teachingData={false} stepCount={2}>
      <A11yTitle title={uiT('เทียบการหมุนออฟเซตทันทีซึ่งผิด กับขั้นตอน OCAP หยุด กักกันย้อนหลัง วัดซ้ำ และดูบันทึกเหตุการณ์')} />
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {show(1) && (
          <div data-panel="wrong" className="rounded-lg border-2 border-rose-400 bg-slate-100 px-3 py-1.5 text-slate-800">
            <div className="mb-1 flex items-center justify-between gap-2">
              <span className="text-sm font-bold">{uiT('หมุน Offset ทันที')}</span>
              <span className="rounded bg-rose-600 px-1.5 text-sm font-bold text-white">{uiT('ผิด ✕')}</span>
            </div>
            <div className="text-xs leading-snug sm:text-sm">{uiT('เห็นจุดเกิน UCL → หมุน Tool Offset โดยไม่เช็กอะไร')}</div>
            <div className="mt-1 text-xs font-bold leading-snug text-rose-800 sm:text-sm">{uiT('ถ้าเหตุคือคีย์ผิดหรือแคลมป์หลวม → ทั้ง Mean และ Range พังหนักขึ้น (Tampering)')}</div>
          </div>
        )}
        {show(2) && (
          <div data-panel="ocap" className="rounded-lg border-2 border-emerald-500 bg-emerald-50 px-3 py-1.5 text-emerald-950">
            <div className="mb-1 text-sm font-bold">{uiT('✓ ทำตาม OCAP ก่อนปรับเครื่อง')}</div>
            <ol className="list-decimal space-y-0.5 pl-5 text-xs leading-snug sm:text-sm">
              {V3_OCAP.map((s) => (
                <li key={s}>{uiT(s)}</li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </SvgFigure>
  );
};

/* ========== V4 · M8L1-S04 · AST-M8-004 ========== */
export const V4_SIGNATURES = [
  { name: 'Sudden Spike (Rule 1)', first: 'Verify การวัด/คีย์ซ้ำ · เป่าทำความสะอาด Datum Pin', shape: [50, 52, 48, 51, 49, 12, 50, 51], stop: false },
  { name: 'Trend ≥ 6 จุด', first: 'ตรวจคมมีด (Tool Life) · อุณหภูมิน้ำยา · Clamp Pressure', shape: [62, 58, 52, 47, 41, 35, 30, 24], stop: false },
  { name: 'Shift (AIAG 7 จุด / ISQC 8 จุด)', first: 'ตรวจ Event Log: เปลี่ยน Coil/Lot · Shift Handover', shape: [56, 58, 55, 34, 32, 35, 33, 31], stop: false },
  { name: 'R > UCL_R', first: 'หยุดแก้ X̄ ก่อน! → แคลมป์หลวม · แยก Stream · เช็ก Gage', shape: [44, 48, 46, 47, 45, 8, 47, 46], stop: true },
  { name: 'Cyclic', first: 'จับเวลาครบรอบ (Period) เทียบวงจรเครื่อง/สภาพแวดล้อม', shape: [46, 30, 46, 62, 46, 30, 46, 62], stop: false },
];
export const AstM8004Signatures: React.FC<VisualProps> = ({ caption, step }) => (
  <SvgFigure caption={caption} teachingData={false} stepCount={5}>
    <A11yTitle title={uiT('ลายเซ็นบนกราฟควบคุม 5 แบบ และจุดตรวจแรกของแต่ละแบบ')} />
    <ul className="space-y-1">
      {V4_SIGNATURES.map(
        (s, i) =>
          (step === undefined || step >= i + 1) && (
            <li key={s.name} data-signature={i + 1} className={`flex items-center gap-2 rounded-lg border px-2 py-1 ${s.stop ? 'border-rose-400 bg-rose-50' : 'border-slate-300 bg-white'}`}>
              <svg viewBox="0 0 80 72" className="h-10 w-12 shrink-0" aria-hidden="true">
                <line x1="2" x2="78" y1="18" y2="18" stroke="#e11d48" strokeDasharray="4 3" />
                <polyline points={s.shape.map((v, k) => `${4 + k * 10.5},${v}`).join(' ')} fill="none" stroke="#0369a1" strokeWidth="2.5" />
              </svg>
              <div className="min-w-0">
                <div className="text-sm font-bold text-slate-900">{uiT(s.name)}</div>
                <div className={`text-xs leading-snug sm:text-sm ${s.stop ? 'font-bold text-rose-800' : 'text-slate-700'}`}>
                  <span aria-hidden="true">→ </span>
                  {uiT(s.first)}
                </div>
              </div>
            </li>
          ),
      )}
    </ul>
  </SvgFigure>
);

/* ========== V5 · M8L2-S01 · AST-M8-005 ========== */
export const V5_TOOLS: string[][] = [['Check Sheet'], ['Stratification'], ['Pareto'], ['Histogram'], ['Fishbone', '4M1E+M'], ['Scatter']];
export const AstM8005ToolsRing: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  return (
    <SvgFigure caption={caption} teachingData={false} stepCount={3}>
      <ResponsiveSvg
        wide={COLUMN}
        render={(w) => {
          const bw = w < 340 ? 100 : 116;
          const bh = 36;
          const cx = w / 2;
          const cy = 150;
          const rx = w / 2 - bw / 2 - 6;
          const ry = 108;
          const pos = V5_TOOLS.map((_, i) => {
            const a = ((-90 + i * 60) * Math.PI) / 180;
            return { x: cx + rx * Math.cos(a), y: cy + ry * Math.sin(a) };
          });
          const cut = (x1: number, y1: number, x2: number, y2: number, d1: number, d2: number) => {
            const L = Math.hypot(x2 - x1, y2 - y1);
            const ux = (x2 - x1) / L;
            const uy = (y2 - y1) / L;
            return { x1: x1 + ux * d1, y1: y1 + uy * d1, x2: x2 - ux * d2, y2: y2 - uy * d2 };
          };
          return (
            <SvgShell w={w} h={cy + ry + bh / 2 + 34} title={uiT('กราฟควบคุมอยู่ตรงกลาง ล้อมด้วยเครื่องมือ 6 อย่าง เช็กชีต แยกชั้น พาเรโต ฮิสโตแกรม ก้างปลา และสแคตเตอร์ แล้วย้อนกลับมายืนยันบนกราฟควบคุม')}>
              <defs>
                <marker id={`m8r-${w}`} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                  <path d="M0,0 L8,4 L0,8 z" fill="#0369a1" />
                </marker>
                <marker id={`m8g-${w}`} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                  <path d="M0,0 L8,4 L0,8 z" fill="#059669" />
                </marker>
              </defs>
              {show(1) && (
                <g data-center="">
                  <rect x={cx - 62} y={cy - 22} width={124} height={44} rx={8} fill="#0f172a" />
                  <text x={cx} y={cy - 4} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#fff">
                    7. Control Chart
                  </text>
                  <text x={cx} y={cy + 13} textAnchor="middle" fontSize={FONT} fill="#bae6fd">
                    {uiT('บอก "เมื่อไร"')}
                  </text>
                </g>
              )}
              {show(2) &&
                pos.map((p, i) => {
                  const nx = pos[(i + 1) % pos.length];
                  const seg = cut(p.x, p.y, nx.x, nx.y, 26, 28);
                  return (
                    <g key={i} data-tool={i + 1}>
                      {i < pos.length - 1 && <line {...seg} stroke="#0369a1" strokeWidth="1.5" markerEnd={`url(#m8r-${w})`} />}
                      <rect x={p.x - bw / 2} y={p.y - bh / 2} width={bw} height={bh} rx={6} fill="#e0f2fe" stroke="#0369a1" strokeWidth="1.5" />
                      {V5_TOOLS[i].map((t, k, a) => (
                        <text key={k} x={p.x} y={p.y + 4 + (k - (a.length - 1) / 2) * 13} textAnchor="middle" fontSize={FONT} fontWeight={k === 0 ? 700 : 400} fill="#0c4a6e">
                          {k === 0 ? `${i + 1}. ${t}` : t}
                        </text>
                      ))}
                    </g>
                  );
                })}
              {show(3) && (
                <g data-return="">
                  <line {...cut(pos[5].x, pos[5].y, cx, cy, 24, 30)} stroke="#059669" strokeWidth="2.2" markerEnd={`url(#m8g-${w})`} />
                  <text x={cx} y={cy + ry + bh / 2 + 26} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#047857">
                    {uiT('ย้อนกลับมายืนยันผลบน Control Chart')}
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

/* ========== V6 · M8L2-S02 · AST-M8-006 ========== */
const ParetoSvg: React.FC<{ w: number; title: string; head: string; rows: { code: string; value: number }[]; fmt: (v: number) => string; topPct: number; data: Record<string, string | number> }> = ({
  w,
  title,
  head,
  rows,
  fmt,
  topPct,
  data,
}) => {
  const PAD_L = 6;
  const PAD_R = 40;
  const top = 40;
  const plotH = 110;
  const total = rows.reduce((s, r) => s + r.value, 0);
  const plotW = w - PAD_L - PAD_R;
  const bw = plotW / rows.length;
  const sy = (v: number) => top + plotH - (v / total) * plotH;
  let cum = 0;
  const cumPts = rows.map((r, i) => {
    cum += r.value;
    return { x: PAD_L + bw * (i + 0.5), y: sy(cum), pct: (cum / total) * 100 };
  });
  return (
    <SvgShell w={w} h={top + plotH + 24} title={title} data={{ ...data, total, cum: JSON.stringify(cumPts.map((p) => round(p.pct, 2))) }}>
      <text x={PAD_L} y={14} fontSize={FONT} fontWeight={700} fill="#0f172a">
        {head}
      </text>
      <line x1={PAD_L} x2={PAD_L + plotW} y1={top + plotH} y2={top + plotH} stroke="#64748b" />
      <line x1={PAD_L + plotW} x2={PAD_L + plotW} y1={top} y2={top + plotH} stroke="#94a3b8" />
      <line x1={PAD_L} x2={PAD_L + plotW} y1={sy(total * 0.8)} y2={sy(total * 0.8)} stroke="#94a3b8" strokeDasharray="4 3" />
      <text x={PAD_L + plotW + 4} y={sy(total * 0.8) + 4} fontSize={FONT} fill="#475569">
        80%
      </text>
      <text x={PAD_L + plotW + 4} y={top + 4} fontSize={FONT} fill="#475569">
        100%
      </text>
      <text x={PAD_L + plotW + 4} y={top + plotH} fontSize={FONT} fill="#475569">
        0%
      </text>
      {rows.map((r, i) => (
        <g key={r.code} data-bar={r.code}>
          <rect x={PAD_L + bw * i + 4} y={sy(r.value)} width={bw - 8} height={top + plotH - sy(r.value)} fill={i === 0 ? '#e11d48' : '#94a3b8'} />
          {/* bar 1 top = first cumulative point (same scale), so its value goes inside the bar to keep clear of the cum% label */}
          <text x={PAD_L + bw * (i + 0.5)} y={i === 0 ? sy(r.value) + 18 : Math.min(sy(r.value) - 4, top + plotH - 4)} textAnchor="middle" fontSize={FONT} fontWeight={700} fill={i === 0 ? '#ffffff' : '#0f172a'}>
            {fmt(r.value)}
          </text>
          <text x={PAD_L + bw * (i + 0.5)} y={top + plotH + 16} textAnchor="middle" fontSize={FONT} fill="#334155">
            {r.code}
          </text>
        </g>
      ))}
      <polyline points={cumPts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')} fill="none" stroke="#0369a1" strokeWidth="1.8" />
      {cumPts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={3} fill="#0369a1" />
      ))}
      <text x={cumPts[0].x + 10} y={cumPts[0].y - 6} fontSize={FONT} fontWeight={700} fill="#be123c">
        {topPct.toFixed(1)}%
      </text>
    </SvgShell>
  );
};
export const AstM8006DualPareto: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const p = paretoNumbers();
  const n = m8Numbers();
  return (
    <SvgFigure
      caption={caption}
      stepCount={3}
      notes={
        <p>
          {uiT('จาก CSV Workshop Module 8 · ตัวแรก (DEF-01 Bore Oversize) = {0}% ของจำนวน แต่ {1}% ของต้นทุน · 2 กราฟคนละแกน · เส้น 80% และหลัก 80/20 = ค่าประมาณเพื่อการสอน', p.topCountPct.toFixed(1), p.topCostPct.toFixed(1))}
        </p>
      }
    >
      {show(1) && (
        <div data-strat="" className="rounded-lg border-2 border-amber-400 bg-amber-50 px-3 py-1.5 text-amber-950">
          <div className="text-sm font-bold">{uiT('Stratification จาก case-study (CSV Workshop Module 8)')}</div>
          <div className="mt-1 grid grid-cols-2 gap-1.5 text-xs sm:text-sm">
            <div className="rounded bg-white px-2 py-1">
              <b>FIX-B</b>: {n.oocFixB} {uiT('จาก {0} กลุ่มที่ OOC', n.ooc.length)}
            </div>
            <div className="rounded bg-white px-2 py-1">
              <b>FIX-A</b>: {uiT('{0} OOC จาก {1} กลุ่ม', n.oocFixA, n.fixA.length)}
            </div>
          </div>
        </div>
      )}
      {show(2) && (
        <ResponsiveSvg
          wide={COLUMN}
          render={(w) => (
            <ParetoSvg
              w={w}
              title={uiT('พาเรโตตามจำนวนชิ้นเสีย รวม {0} ชิ้น ตัวแรก {1} เปอร์เซ็นต์', p.totalCount, p.topCountPct.toFixed(1))}
              head={uiT('Pareto ① จำนวนชิ้นเสีย (รวม {0} ชิ้น)', p.totalCount)}
              rows={p.byCount.map((r) => ({ code: r.code, value: r.count }))}
              fmt={fmtInt}
              topPct={p.topCountPct}
              data={{ chart: 'pareto-count' }}
            />
          )}
        />
      )}
      {show(3) && (
        <ResponsiveSvg
          wide={COLUMN}
          render={(w) => (
            <ParetoSvg
              w={w}
              title={uiT('พาเรโตตามต้นทุนความสูญเสีย รวม {0} บาท ตัวแรก {1} เปอร์เซ็นต์', fmtInt(p.totalCost), p.topCostPct.toFixed(1))}
              head={uiT('Pareto ② ต้นทุน COPQ (รวม {0} THB)', fmtInt(p.totalCost))}
              rows={p.byCost.map((r) => ({ code: r.code, value: r.cost }))}
              fmt={(v) => (v >= 1000 ? `${(v / 1000).toFixed(1)}k` : String(v))}
              topPct={p.topCostPct}
              data={{ chart: 'pareto-cost' }}
            />
          )}
        />
      )}
    </SvgFigure>
  );
};

/* ========== V7 · M8L2-S03 · AST-M8-007 ========== */
export const V7_BONES: { name: string[]; side: 'L' | 'R'; extra?: string }[] = [
  { name: ['Machine'], side: 'L' },
  { name: ['Material'], side: 'R' },
  { name: ['Method'], side: 'L' },
  { name: ['Man'], side: 'R' },
  { name: ['Measurement'], side: 'L', extra: 'เตรียมต่อ Module 9' },
  { name: ['Mother Nature', '(Environment)'], side: 'R' },
];
export const AstM8007HistFishbone: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const H = histNumbers();
  return (
    <SvgFigure
      caption={caption}
      stepCount={3}
      notes={
        <p>
          {uiT('ทุกค่าดิบจาก CSV (24 กลุ่ม × 5) แยกตาม Fixture · bin 0.005 mm · FIX-A {0}–{1} · FIX-B {2}–{3} (เกิน USL {4} ค่า)', f3(H.minA), f3(H.maxA), f3(H.minB), f3(H.maxB), H.overUslB)}
        </p>
      }
    >
      {show(1) && (
        <ResponsiveSvg
          wide={COLUMN}
          render={(w) => {
            const PAD = 8;
            const top = 40;
            const plotH = 110;
            const maxC = Math.max(...H.A, ...H.B);
            const bw = (w - 2 * PAD) / H.nb;
            const sx = (v: number) => PAD + ((v - H.lo) / (H.nb * 0.005)) * (w - 2 * PAD);
            const sy = (c: number) => top + plotH - (c / maxC) * plotH;
            const ticks = [0, 4, 8, 12].filter((k) => k <= H.nb);
            return (
              <SvgShell w={w} h={top + plotH + 26} title={uiT('ฮิสโตแกรมค่าดิบจาก CSV แยกฟิกซ์เจอร์ เอ และบี ทับกัน ช่วงละ 0.005 มิลลิเมตร พร้อมเส้น USL')} data={{ chart: 'hist', bins: H.nb, a: JSON.stringify(H.A), b: JSON.stringify(H.B) }}>
                <text x={PAD} y={14} fontSize={FONT} fontWeight={700} fill="#0f172a">
                  {uiT('Histogram Bore ID (mm) แยก Fixture')}
                </text>
                <rect x={PAD} y={22} width={10} height={10} fill="#0ea5e9" fillOpacity="0.55" stroke="#0369a1" />
                <text x={PAD + 14} y={31} fontSize={FONT} fill="#0c4a6e">
                  FIX-A
                </text>
                <rect x={PAD + 64} y={22} width={10} height={10} fill="#f59e0b" fillOpacity="0.55" stroke="#b45309" />
                <text x={PAD + 78} y={31} fontSize={FONT} fill="#78350f">
                  FIX-B
                </text>
                {H.B.map((c, k) => c > 0 && <rect key={`b${k}`} data-bin-b={k} x={PAD + bw * k + 1} y={sy(c)} width={bw - 2} height={top + plotH - sy(c)} fill="#f59e0b" fillOpacity="0.55" stroke="#b45309" />)}
                {H.A.map((c, k) => c > 0 && <rect key={`a${k}`} data-bin-a={k} x={PAD + bw * k + 1} y={sy(c)} width={bw - 2} height={top + plotH - sy(c)} fill="#0ea5e9" fillOpacity="0.55" stroke="#0369a1" />)}
                <line x1={PAD} x2={w - PAD} y1={top + plotH} y2={top + plotH} stroke="#64748b" />
                {ticks.map((k) => (
                  <text key={k} x={PAD + bw * k} y={top + plotH + 16} textAnchor={k === 0 ? 'start' : 'middle'} fontSize={FONT} fill="#334155">
                    {(H.lo + k * 0.005).toFixed(2)}
                  </text>
                ))}
                {show(2) && (
                  <g data-usl="">
                    <line x1={sx(USL)} x2={sx(USL)} y1={top - 2} y2={top + plotH} stroke="#e11d48" strokeWidth="2" strokeDasharray="5 3" />
                    <text x={sx(USL) - 4} y={top + 10} textAnchor="end" fontSize={FONT} fontWeight={700} fill="#be123c">
                      USL {USL.toFixed(3)}
                    </text>
                    <text x={sx(USL) - 4} y={top + 26} textAnchor="end" fontSize={FONT} fontWeight={700} fill="#be123c">
                      {uiT('FIX-B เกิน {0} ค่า →', H.overUslB)}
                    </text>
                  </g>
                )}
              </SvgShell>
            );
          }}
        />
      )}
      {show(3) && (
        <ResponsiveSvg
          wide={COLUMN}
          render={(w) => {
            const cx = w / 2;
            const rowH = 54;
            const y0 = 30;
            const spineEnd = y0 + 3 * rowH + 6;
            return (
              <SvgShell w={w} h={spineEnd + 40} title={uiT('ก้างปลา 6 หมวด เครื่องจักร วัตถุดิบ วิธีการ คน การวัด และสภาพแวดล้อม ชี้ไปที่ปัญหารูเจาะโต')}>
                <text x={6} y={14} fontSize={FONT} fontWeight={700} fill="#0f172a">
                  {uiT('Fishbone 6 หมวด (4M1E + Measurement)')}
                </text>
                <line x1={cx} x2={cx} y1={y0} y2={spineEnd} stroke="#334155" strokeWidth="3" />
                {V7_BONES.map((b, i) => {
                  const row = Math.floor(i / 2);
                  const y = y0 + row * rowH + 12;
                  const L = b.side === 'L';
                  const tx = L ? cx - 16 : cx + 16;
                  return (
                    <g key={b.name[0]} data-bone={b.name[0]}>
                      {/* bone runs below both label lines so the second line (sub-label) never crosses it */}
                      <line x1={L ? 10 : w - 10} x2={cx} y1={y + 21} y2={y + 36} stroke="#64748b" strokeWidth="1.5" />
                      {b.name.map((t, k) => (
                        <text key={k} x={tx} y={y + k * 14} textAnchor={L ? 'end' : 'start'} fontSize={FONT} fontWeight={k === 0 ? 700 : 400} fill="#0f172a">
                          {t}
                        </text>
                      ))}
                      {b.extra && (
                        <text x={tx} y={y + 14} textAnchor={L ? 'end' : 'start'} fontSize={FONT} fontWeight={700} fill="#6d28d9">
                          {uiT(b.extra)}
                        </text>
                      )}
                    </g>
                  );
                })}
                <rect x={cx - 90} y={spineEnd} width={180} height={34} rx={6} fill="#fee2e2" stroke="#e11d48" strokeWidth="1.5" />
                <text x={cx} y={spineEnd + 21} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#881337">
                  {uiT('ผล: Bore ID โตเกิน Spec')}
                </text>
              </SvgShell>
            );
          }}
        />
      )}
    </SvgFigure>
  );
};

/* ========== V8 · M8L2-S04 · AST-M8-008 ========== */
const ScatterSvg: React.FC<{ w: number; title: string; head: string; xs: number[]; ys: number[]; xLabel: string; rText: string; fit: boolean; tone: string; data: Record<string, string | number> }> = ({
  w,
  title,
  head,
  xs,
  ys,
  xLabel,
  rText,
  fit,
  tone,
  data,
}) => {
  const PAD_L = 8;
  const PAD_R = 8;
  const top = 36;
  const plotH = 110;
  const x0 = Math.min(...xs);
  const x1 = Math.max(...xs);
  const yy0 = Math.min(...ys);
  const yy1 = Math.max(...ys);
  const px = (x1 - x0) * 0.06;
  const py = (yy1 - yy0) * 0.08;
  const sx = (v: number) => PAD_L + ((v - (x0 - px)) / (x1 - x0 + 2 * px)) * (w - PAD_L - PAD_R);
  const sy = (v: number) => top + plotH - ((v - (yy0 - py)) / (yy1 - yy0 + 2 * py)) * plotH;
  const mx = mean(xs);
  const my = mean(ys);
  const b = xs.reduce((s, x, i) => s + (x - mx) * (ys[i] - my), 0) / xs.reduce((s, x) => s + (x - mx) ** 2, 0);
  const a = my - b * mx;
  return (
    <SvgShell w={w} h={top + plotH + 42} title={title} data={data}>
      <text x={PAD_L} y={14} fontSize={FONT} fontWeight={700} fill="#0f172a">
        {head}
      </text>
      <text x={w - PAD_R} y={30} textAnchor="end" fontSize={FONT} fontWeight={700} fill={tone}>
        {rText}
      </text>
      <rect x={PAD_L} y={top} width={w - PAD_L - PAD_R} height={plotH} fill="#f8fafc" stroke="#cbd5e1" />
      {fit && <line x1={sx(x0)} x2={sx(x1)} y1={sy(a + b * x0)} y2={sy(a + b * x1)} stroke={tone} strokeWidth="1.8" strokeDasharray="5 3" />}
      {xs.map((x, i) => (
        <circle key={i} cx={sx(x)} cy={sy(ys[i])} r={3.2} fill={tone} fillOpacity="0.75" stroke="#fff" />
      ))}
      <text x={PAD_L} y={top + plotH + 16} fontSize={FONT} fill="#334155">
        {x0.toFixed(1)}
      </text>
      <text x={w - PAD_R} y={top + plotH + 16} textAnchor="end" fontSize={FONT} fill="#334155">
        {x1.toFixed(1)}
      </text>
      <text x={w / 2} y={top + plotH + 16} textAnchor="middle" fontSize={FONT} fill="#334155">
        {xLabel}
      </text>
      <text x={PAD_L} y={top + plotH + 32} fontSize={FONT} fill="#475569">
        {uiT('Y = X̄ ราย subgroup (mm)')}
      </text>
    </SvgShell>
  );
};
/** r as printed on M8L2-S04 (3 decimals) */
export const V8_PAGE_R = { clamp: -0.996, coolant: -0.207 };
export const AstM8008Scatter: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const n = m8Numbers();
  return (
    <SvgFigure
      caption={caption}
      stepCount={3}
      notes={<p>{uiT('เกณฑ์ประมาณการที่ใช้สอน: |r| ≥ 0.80 สัมพันธ์เชิงเส้นแรง · |r| < 0.30 ไม่สัมพันธ์เชิงเส้น · 24 จุด = 24 subgroup จาก CSV')}</p>}
    >
      {show(1) && (
        <ResponsiveSvg
          wide={COLUMN}
          render={(w) => (
            <ScatterSvg
              w={w}
              title={uiT('แรงดันแคลมป์เทียบเส้นผ่านศูนย์กลางรูเจาะ จุดเรียงเป็นเส้นลาดลง สัมพันธ์แรง')}
              head="Clamp Pressure vs Bore Diameter"
              xs={M8_CASE.map((r) => r.clamp)}
              ys={n.xbar}
              xLabel="Clamp (bar)"
              rText={`r = ${minus(f3(n.rClampX))}`}
              fit
              tone="#be123c"
              data={{ chart: 'scatter-clamp', r: round(n.rClampX, 6) }}
            />
          )}
        />
      )}
      {show(2) && (
        <ResponsiveSvg
          wide={COLUMN}
          render={(w) => (
            <ScatterSvg
              w={w}
              title={uiT('อุณหภูมิน้ำยาหล่อเย็นเทียบเส้นผ่านศูนย์กลางรูเจาะ จุดกระจายเป็นเมฆ ไม่สัมพันธ์')}
              head="Coolant Temp vs Bore Diameter"
              xs={M8_CASE.map((r) => r.coolant)}
              ys={n.xbar}
              xLabel="Coolant (°C)"
              rText={`r = ${minus(f3(n.rCoolantX))}`}
              fit={false}
              tone="#475569"
              data={{ chart: 'scatter-coolant', r: round(n.rCoolantX, 6) }}
            />
          )}
        />
      )}
      {show(3) && (
        <div data-causation="" className="rounded-lg border-2 border-violet-500 bg-violet-50 px-3 py-1.5 text-sm text-violet-950">
          <b>Correlation ≠ Causation</b> {uiT('— ทดสอบปรับ X จริง แล้วพิสูจน์ผลบน Control Chart')}
        </div>
      )}
    </SvgFigure>
  );
};

/* ========== V9 · M8L3-S01 · AST-M8-009 ========== */
export const V9_LEVELS = [
  { tag: 'Level 1', title: 'Symptom / Direct Cause', text: 'รูเจาะโตเกิน Spec เพราะแคลมป์ Fixture B หลวม', fix: 'แก้แค่ขันน็อต/เปลี่ยนซีล → รั่วซ้ำอีก' },
  { tag: 'Level 2', title: 'Technical Root Cause', text: 'ซีลไฮดรอลิกเสื่อมก่อนกำหนดจากเศษโลหะ + ไม่มี Pressure Switch ตัดเมื่อแรงดัน < 55 bar' },
  { tag: 'Level 3', title: 'Systemic / Control System Cause', text: 'PM Checklist ไม่มีรอบเปลี่ยนซีลเชิงป้องกัน + Control Plan ไม่แยกติดตามราย Fixture' },
];
export const AstM8009Iceberg: React.FC<VisualProps> = ({ caption, step }) => (
  <SvgFigure caption={caption} teachingData={false} stepCount={3}>
    <A11yTitle title={uiT('ภูเขาน้ำแข็งสามระดับ อาการเหนือน้ำ ต้นเหตุทางเทคนิคและต้นเหตุเชิงระบบใต้น้ำ')} />
    <Iceberg levels={V9_LEVELS.map((l) => ({ ...l, text: uiT(l.text), ...(l.fix ? { fix: uiT(l.fix) } : {}) }))} step={step} />
  </SvgFigure>
);

/* ========== V10 · M8L3-S02 · AST-M8-010 ========== */
export const V10_LEGS = [
  { leg: 'Occurrence Why', q: 'ทำไมของเสียจึงเกิด?', a: 'รูโต ← แคลมป์ FIX-B แรงดันตก ← ซีลไฮดรอลิกเสื่อมจากเศษโลหะ' },
  { leg: 'Detection Why', q: 'ทำไมระบบตรวจไม่เจอทันที?', a: 'ไม่มี Pressure Switch / Interlock ตัดเครื่อง · SPC ไม่แยก Fixture' },
  { leg: 'Systemic Why', q: 'ทำไมระบบบริหารปล่อยให้เกิด?', a: 'PM ไม่มีรอบเปลี่ยนซีล · Control Plan ไม่แยกติดตามราย Fixture' },
];
export const AstM8010ThreeLegWhy: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  return (
    <SvgFigure caption={caption} teachingData={false} stepCount={3} notes={<p>{uiT('คำตอบในแต่ละขาเป็นตัวอย่างจากเคส FIX-B ของ Module 8 (บทที่ M8L3-S01 / S03)')}</p>}>
      <A11yTitle title={uiT('ไฟว์วายสามขา เกิดได้อย่างไร ตรวจไม่เจอเพราะอะไร ระบบปล่อยผ่านเพราะอะไร และการทดสอบอ่านย้อนด้วยคำว่าดังนั้น')} />
      {show(1) && (
        <div data-banned="" className="flex flex-wrap items-center gap-2 rounded-lg border-2 border-rose-400 bg-slate-100 px-3 py-1 text-sm text-slate-800">
          <span className="font-bold line-through decoration-rose-600 decoration-2">{uiT('Operator สะเพร่า')}</span>
          <span className="rounded bg-rose-600 px-1.5 font-bold text-white">{uiT('ห้ามเป็นคำตอบสุดท้าย ✕')}</span>
        </div>
      )}
      {show(2) && (
        <div data-legs="" className="space-y-1">
          {V10_LEGS.map((l, i) => (
            <div key={l.leg} data-leg={i + 1} className="rounded-lg border-2 border-sky-400 bg-sky-50 px-3 py-1 text-sky-950">
              <div className="text-sm font-bold">
                {uiT('ขา {0}: {1} — {2}', i + 1, l.leg, uiT(l.q))}
              </div>
              <div className="text-xs leading-snug sm:text-sm">{uiT(l.a)}</div>
            </div>
          ))}
        </div>
      )}
      {show(3) && (
        <div data-therefore="" className="flex items-center gap-2 rounded-lg border-2 border-emerald-500 bg-emerald-50 px-3 py-1 text-emerald-950">
          <span className="text-2xl font-bold leading-none" aria-hidden="true">
            ↑
          </span>
          <div className="text-xs leading-snug sm:text-sm">
            <b>Therefore Test:</b> {uiT('อ่านย้อน Why 5 → Why 1 ด้วย "ดังนั้น… จึงเกิด…" — ถ้าเชื่อมเหตุผลไม่ได้ = ข้ามขั้นหรือเดา')}
          </div>
        </div>
      )}
    </SvgFigure>
  );
};

/* ========== V11 · M8L3-S03 · AST-M8-011 ========== */
export const V11_ROWS = [
  { dim: 'What', is: 'รูเจาะโต + ชิ้นงานสั่น (X̄ และ R หลุด)', not: 'ไม่ใช่วัตถุดิบ/คน (Lot และ Operator เดียวกับ FIX-A)' },
  { dim: 'Where', is: 'Fixture B', not: 'Fixture A' },
  { dim: 'When', is: 'กะบ่าย–ดึก หลังเดินเครื่องต่อเนื่อง', not: 'ช่วงก่อนเกิดเหตุ (SG-01..04) ปกติ' },
  { dim: 'Extent', is: '6 subgroup OOC บน FIX-B', not: 'FIX-A ไม่มี OOC' },
];
export const AstM8011IsIsNotFta: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  return (
    <SvgFigure caption={caption} teachingData={false} stepCount={3}>
      {show(1) && (
        <div data-isnot="" role="img" aria-label={uiT('ตาราง ใช่ และ ไม่ใช่ สี่มิติ อะไร ที่ไหน เมื่อไร และขอบเขต')} className="overflow-hidden rounded-lg border border-slate-300">
          <div className="grid grid-cols-[4.2rem_1fr_1fr] bg-slate-100 text-xs font-bold text-slate-900 sm:text-sm">
            <div className="px-2 py-1">{uiT('มิติ')}</div>
            <div className="px-2 py-1">{uiT('IS (ใช่)')}</div>
            <div className="px-2 py-1">{uiT('IS NOT (ไม่ใช่)')}</div>
          </div>
          {V11_ROWS.map((r) => (
            <div key={r.dim} data-dim={r.dim} className="grid grid-cols-[4.2rem_1fr_1fr] border-t border-slate-200 text-xs leading-snug sm:text-sm">
              <div className="px-2 py-1 font-bold">{r.dim}</div>
              <div className="min-w-0 bg-rose-50 px-2 py-1 text-rose-950">{uiT(r.is)}</div>
              <div className="min-w-0 bg-slate-50 px-2 py-1 text-slate-800">{uiT(r.not)}</div>
            </div>
          ))}
        </div>
      )}
      {show(2) && (
        <ResponsiveSvg
          wide={COLUMN}
          render={(w) => (
            <FaultTreeSvg
              w={w}
              title={uiT('ฟอลต์ทรี แอนด์เกต ของเสียหลุดถึงลูกค้าเมื่อแรงดันตก ไม่มีอินเตอร์ล็อก และไม่แยกฟิกซ์เจอร์บนกราฟ เกิดพร้อมกัน')}
              head="FTA ① AND Gate"
              top="Bore Out-of-Spec Shipped"
              gate="AND"
              gateNote={uiT('ต้องเกิดพร้อมกัน')}
              inputs={[uiT('Fixture B แรงดันตก'), uiT('ไม่มี Interlock ตัดเครื่อง'), uiT('ไม่แยก Fixture บน SPC Chart')]}
            />
          )}
        />
      )}
      {show(3) && (
        <ResponsiveSvg
          wide={COLUMN}
          render={(w) => (
            <FaultTreeSvg
              w={w}
              title={uiT('ฟอลต์ทรี ออร์เกต มีดสึก แคลมป์ลื่น หรือออฟเซตผิด อย่างใดอย่างหนึ่งก็ทำให้รูเจาะผิดขนาด')}
              head="FTA ② OR Gate"
              top={uiT('Bore ผิดขนาด')}
              gate="OR"
              gateNote={uiT('อย่างใดอย่างหนึ่ง')}
              inputs={['Tool Wear', 'Clamp Slip', 'Wrong Offset']}
            />
          )}
        />
      )}
    </SvgFigure>
  );
};

/* ========== V12 · M8L3-S04 · AST-M8-012 ========== */
export const V12_LEVELS = [
  { level: 'อ่อนที่สุด (Weak)', act: 'อบรมซ้ำ / เตือนพนักงาน / ติดป้าย "ห้ามลืม…"', why: 'คนเหนื่อยและพลาดได้เสมอ' },
  { level: 'ปานกลาง (Detection)', act: 'ตรวจ 100% / Alarm Warning', why: 'ของเสียเกิดแล้วค่อยคัดทิ้ง' },
  { level: 'แข็งแกร่ง (Preventive Poka-Yoke)', act: 'Pressure Switch < 55 bar ตัด Cycle CNC อัตโนมัติ', why: 'เครื่องผลิตของเสียไม่ได้ตั้งแต่ต้น' },
];
export const AstM8012PokaYoke: React.FC<VisualProps> = ({ caption, step }) => (
  <SvgFigure caption={caption} teachingData={false} stepCount={3}>
    <A11yTitle title={uiT('บันไดความแข็งแกร่งของการแก้ไขสามขั้น จากอบรมและป้ายเตือน ไปตรวจร้อยเปอร์เซ็นต์ ถึงโปกะโยเกะตัดเครื่องเมื่อแรงดันต่ำกว่า 55 บาร์')} />
    <div className="flex flex-col-reverse gap-1">
      {V12_LEVELS.map(
        (l, i) =>
          (step === undefined || step >= i + 1) && (
            <div
              key={l.level}
              data-level={i + 1}
              className={`rounded-lg border-2 px-3 py-1 ${['border-slate-300 bg-slate-50 text-slate-800', 'border-amber-400 bg-amber-50 text-amber-950', 'border-emerald-500 bg-emerald-50 text-emerald-950'][i]}`}
              style={{ marginLeft: `${(2 - i) * 8}%` }}
            >
              <div className="text-sm font-bold">
                {i + 1}. {uiT(l.level)}
              </div>
              <div className="text-xs leading-snug sm:text-sm">
                {uiT(l.act)} — <span className="italic">{uiT(l.why)}</span>
              </div>
            </div>
          ),
      )}
    </div>
  </SvgFigure>
);

/* ========== V13 · M8L4-S01 · AST-M8-013 ========== */
export const V13_8D = ['D1 Team', 'D2 Describe', 'D3 Contain', 'D4 RCA', 'D5–D6 CAPA', 'D7 Prevent', 'D8 Congratulate'];
export const V13_FRAMES = [
  { name: 'PDCA (Deming Wheel)', flow: 'Plan → Do → Check → Act (หมุนต่อเนื่อง)', fit: 'มาตรฐานงานหน้าไลน์ประจำวัน · ทดสอบการแก้ OOC เบื้องต้น' },
  { name: 'Kaizen', flow: 'ปรับทีละนิดเร็ว ๆ ร่วมกันหน้างาน (Gemba)', fit: 'ลด Muda · จัดสถานีวัด · Poka-Yoke เล็ก ๆ' },
  { name: 'DMAIC (Six Sigma)', flow: 'Define → Measure → Analyze → Improve → Control', fit: 'ปัญหาเรื้อรัง (Chronic Low Cpk(AIAG)) · หลายตัวแปร' },
  { name: '8D (Eight Disciplines)', flow: '', fit: 'OOC รุนแรง / Customer Claim · กักกันด่วน + Horizontal Deployment' },
];
export const AstM8013Frameworks: React.FC<VisualProps> = ({ caption, step }) => (
  <SvgFigure caption={caption} teachingData={false} stepCount={4}>
    <A11yTitle title={uiT('เปรียบเทียบกรอบปรับปรุงสี่แบบ พีดีซีเอ ไคเซ็น ดีเมก และเอตดี')} />
    <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
      {V13_FRAMES.map(
        (f, i) =>
          (step === undefined || step >= i + 1) && (
            <div key={f.name} data-frame={f.name.split(' ')[0]} className={`rounded-lg border-2 px-2.5 py-1 ${i === 3 ? 'border-rose-400 bg-rose-50 text-rose-950 sm:col-span-2' : 'border-sky-400 bg-sky-50 text-sky-950'}`}>
              <div className="text-sm font-bold">{f.name}</div>
              {f.flow && <div className="text-xs leading-snug sm:text-sm">{uiT(f.flow)}</div>}
              {i === 3 && (
                <div data-8d="" className="my-0.5 flex flex-wrap gap-1">
                  {V13_8D.map((d) => (
                    <span key={d} className="rounded bg-white px-1.5 py-0.5 text-xs font-bold sm:text-sm">
                      {d}
                    </span>
                  ))}
                </div>
              )}
              <div className="text-xs leading-snug text-slate-700 sm:text-sm">{uiT('เหมาะกับ: {0}', uiT(f.fit))}</div>
            </div>
          ),
      )}
    </div>
  </SvgFigure>
);

/* ========== X̄ chart over the case study (V14) — baseline limits only ========== */
const CaseXbarChart: React.FC<{ w: number; title: string; upto: number }> = ({ w, title, upto }) => {
  const n = m8Numbers();
  const PAD_L = 6;
  const LAB = 92;
  const top = 34;
  const plotH = 120;
  const plotW = w - PAD_L - LAB;
  const pts = n.xbar.slice(0, upto);
  const y0 = n.lclXPage - 0.004;
  const y1 = Math.max(...n.xbar) + 0.003;
  const sy = (v: number) => top + plotH - ((v - y0) / (y1 - y0)) * plotH;
  const dx = plotW / n.xbar.length;
  const sx = (i: number) => PAD_L + dx * (i + 0.5);
  const splitX = PAD_L + dx * n.after[0];
  const labs = [
    { t: `UCL ${f4(n.uclXPage)}`, y: sy(n.uclXPage), c: '#be123c' },
    { t: `CL ${f4(n.xbb)}`, y: sy(n.xbb), c: '#047857' },
    { t: `LCL ${f4(n.lclXPage)}`, y: sy(n.lclXPage), c: '#be123c' },
  ];
  for (let i = 1; i < labs.length; i++) if (labs[i].y - labs[i - 1].y < 14) labs[i].y = labs[i - 1].y + 14;
  return (
    <SvgShell w={w} h={top + plotH + 22} title={title} data={{ chart: 'case-xbar', 'limit-sets': 1, ucl: n.uclXPage, points: pts.length }}>
      <text x={PAD_L} y={14} fontSize={FONT} fontWeight={700} fill="#0f172a">
        {uiT('X̄ Chart SG-01..24 · ลิมิต baseline ชุดเดียว')}
      </text>
      <rect x={PAD_L} y={top} width={splitX - PAD_L} height={plotH} fill="#fff1f2" />
      <rect x={splitX} y={top} width={PAD_L + plotW - splitX} height={plotH} fill="#ecfdf5" />
      <rect x={PAD_L} y={top} width={plotW} height={plotH} fill="none" stroke="#cbd5e1" />
      <text x={PAD_L + 4} y={top - 6} fontSize={FONT} fontWeight={700} fill="#9f1239">
        Before SG-01..16
      </text>
      <text x={PAD_L + plotW - 2} y={top - 6} textAnchor="end" fontSize={FONT} fontWeight={700} fill="#047857">
        After 17..24
      </text>
      <line data-limit="ucl" x1={PAD_L} x2={PAD_L + plotW} y1={sy(n.uclXPage)} y2={sy(n.uclXPage)} stroke="#e11d48" strokeWidth="1.5" strokeDasharray="5 3" />
      <line data-limit="lcl" x1={PAD_L} x2={PAD_L + plotW} y1={sy(n.lclXPage)} y2={sy(n.lclXPage)} stroke="#e11d48" strokeWidth="1.5" strokeDasharray="5 3" />
      <line x1={PAD_L} x2={PAD_L + plotW} y1={sy(n.xbb)} y2={sy(n.xbb)} stroke="#059669" strokeWidth="1.5" />
      <polyline points={pts.map((v, i) => `${sx(i).toFixed(1)},${sy(v).toFixed(1)}`).join(' ')} fill="none" stroke="#0369a1" strokeWidth="1.3" />
      {pts.map((v, i) => {
        const bad = n.ooc.includes(i);
        return <circle key={i} cx={sx(i)} cy={sy(v)} r={bad ? 4.2 : 2.8} fill={bad ? '#e11d48' : '#0369a1'} stroke="#fff" strokeWidth="1" />;
      })}
      {labs.map((l) => (
        <text key={l.t} x={PAD_L + plotW + 4} y={l.y + 4} fontSize={FONT} fontWeight={700} fill={l.c}>
          {l.t}
        </text>
      ))}
      <text x={PAD_L} y={top + plotH + 16} fontSize={FONT} fill="#334155">
        {uiT('จุดแดง = OOC ({0} กลุ่ม) · After: {1} OOC', n.ooc.length, n.oocAfter)}
      </text>
    </SvgShell>
  );
};

/* ========== V14 · M8L4-S02 · AST-M8-014 ========== */
export const V14_GATES = [
  { name: 'Confirmation Run', text: 'อย่างน้อย 8–20 Subgroups (กฎของทีม) · Mean ชิด Target · 0 OOC' },
  { name: 'After Capability', text: 'Cpk(AIAG) / Cpk(JEDEC) ถึงเกณฑ์โรงงาน (AIAG ≥ 1.67 · JEDEC ≥ 1.50)' },
  { name: 'Phase I Limit Update', text: 'เฉพาะเมื่อลด Common Cause สำเร็จ (ห้ามขยายเส้นซ่อนปัญหา)' },
  { name: 'Living Documentation', text: 'PFMEA · Control Plan · WI · ขยายผล Poka-Yoke ไปเครื่องพี่น้อง' },
];
export const AstM8014BeforeAfter: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const n = m8Numbers();
  return (
    <SvgFigure
      caption={caption}
      stepCount={3}
      notes={
        show(2) && (
          <p>
            {uiT('After R̄ = {0} = baseline R̄ {1} → ไม่วาดเส้นลิมิตใหม่ที่แคบลง · Phase I update เป็นเงื่อนไข (ถ้าลด Common Cause สำเร็จ)', f4(n.rbarAfter), f4(n.rbar))}
          </p>
        )
      }
    >
      <ResponsiveSvg
        wide={COLUMN}
        render={(w) => <CaseXbarChart w={w} upto={show(2) ? n.xbar.length : n.after[0]} title={uiT('กราฟเอ็กซ์บาร์ก่อนแก้แกว่งหลุดเส้น หลังแก้กลับมานิ่งที่ค่ากลาง ใช้ลิมิตเดิมชุดเดียว')} />}
      />
      {show(3) && (
        <ol data-gates="" className="grid grid-cols-1 gap-1 sm:grid-cols-2">
          {V14_GATES.map((g, i) => (
            <li key={g.name} className="rounded-lg border-2 border-emerald-500 bg-emerald-50 px-2 py-1 text-emerald-950">
              <div className="text-sm font-bold">
                {uiT('ด่าน {0}: {1}', i + 1, g.name)}
              </div>
              <div className="text-xs leading-snug sm:text-sm">{uiT(g.text)}</div>
            </li>
          ))}
        </ol>
      )}
    </SvgFigure>
  );
};

/* ========== V15 · M8L4-S03 · AST-M8-015 ========== */
export const AstM8015CaseCard: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const n = m8Numbers();
  const p = paretoNumbers();
  return (
    <SvgFigure caption={caption} stepCount={3}>
      <A11yTitle title={uiT('การ์ดเคสรูเจาะเฮาซิ่ง สเปก ค่า baseline ข้อมูล 24 กลุ่ม และการกักล็อต')} />
      {show(1) && (
        <div data-spec="" className="rounded-lg border-2 border-sky-400 bg-sky-50 px-3 py-1.5 text-sky-950">
          <div className="text-sm font-bold">CNC Housing Bore ID — Spec 40.000 ± 0.050 mm</div>
          <div className="mt-1 grid grid-cols-2 gap-1 text-xs sm:text-sm">
            <span className="rounded bg-white px-1.5 py-0.5">X̿ {f4(n.xbb)}</span>
            <span className="rounded bg-white px-1.5 py-0.5">R̄ {f4(n.rbar)}</span>
            <span className="rounded bg-white px-1.5 py-0.5" data-ucl-x={n.uclXPage}>
              UCL_X {f4(n.uclXPage)}
            </span>
            <span className="rounded bg-white px-1.5 py-0.5">UCL_R {f4(n.uclR)}</span>
          </div>
          <div className="mt-0.5 text-xs text-sky-900">Baseline = SG-01..04 (n = 5)</div>
        </div>
      )}
      {show(2) && (
        <div data-files="" className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs leading-snug text-slate-900 sm:text-sm">
          <div>
            <b>workshop_m8_ooc_case_study.csv</b> — {uiT('{0} Subgroups × 5 = {1} ชิ้น (Before / OOC Incident / After PDCA)', M8_CASE.length, n.nParts)}
          </div>
          <div>
            <b>workshop_m8_defect_pareto.csv</b> — {p.totalCount} Defects · COPQ {fmtInt(p.totalCost)} THB
          </div>
        </div>
      )}
      {show(3) && (
        <div data-hold="" className="rounded-lg border-2 border-rose-500 bg-rose-50 px-3 py-1.5 text-rose-950">
          <span className="text-sm font-bold">Tier 3 OCAP Lot Hold</span> <span className="text-xs sm:text-sm">{uiT('(แนวปฏิบัติ) — กะดึกหลุดทั้ง UCL_X, UCL_R และ Raw > USL 40.050')}</span>
        </div>
      )}
    </SvgFigure>
  );
};

/* ========== V16 · M8L4-S05 · AST-M8-016 ========== */
const SeriesSvg: React.FC<{ w: number; title: string }> = ({ w, title }) => {
  const n = m8Numbers();
  const ix = n.seriesB;
  const PAD = 10;
  const top1 = 34;
  const h1 = 60;
  const top2 = top1 + h1 + 34;
  const h2 = 110;
  const plotW = w - 2 * PAD;
  const dx = plotW / ix.length;
  const sx = (k: number) => PAD + dx * (k + 0.5);
  const cl = ix.map((i) => M8_CASE[i].clamp);
  const xb = ix.map((i) => n.xbar[i]);
  const c0 = Math.min(...cl) - 2;
  const c1 = Math.max(...cl) + 2;
  const sy1 = (v: number) => top1 + h1 - ((v - c0) / (c1 - c0)) * h1;
  // margins leave room for the value labels: below the first point / the UCL line, above the last point
  const x0 = Math.min(...xb, n.uclXPage) - 0.009;
  const x1 = Math.max(...xb) + 0.006;
  const sy2 = (v: number) => top2 + h2 - ((v - x0) / (x1 - x0)) * h2;
  const first = ix.indexOf(n.firstOoc);
  return (
    <SvgShell w={w} h={top2 + h2 + 42} title={title} data={{ chart: 'fixb-series', sg: JSON.stringify(ix.map((i) => M8_CASE[i].id)), first: M8_CASE[n.firstOoc].id }}>
      <text x={PAD} y={14} fontSize={FONT} fontWeight={700} fill="#0f172a">
        {uiT('② FIX-B ราย subgroup: แรงดันแคลมป์ (bar)')}
      </text>
      <polyline points={cl.map((v, k) => `${sx(k).toFixed(1)},${sy1(v).toFixed(1)}`).join(' ')} fill="none" stroke="#b45309" strokeWidth="1.5" />
      {cl.map((v, k) => (
        <g key={k}>
          <circle cx={sx(k)} cy={sy1(v)} r={3.2} fill="#b45309" />
          <text x={sx(k)} y={sy1(v) - 7} textAnchor="middle" fontSize={FONT} fill="#78350f">
            {v.toFixed(1)}
          </text>
        </g>
      ))}
      <text x={PAD} y={top2 - 12} fontSize={FONT} fontWeight={700} fill="#0f172a">
        {uiT('X̄ ของ subgroup เดียวกัน (mm)')}
      </text>
      <line x1={PAD} x2={w - PAD} y1={sy2(n.uclXPage)} y2={sy2(n.uclXPage)} stroke="#e11d48" strokeDasharray="5 3" strokeWidth="1.5" />
      <text x={w - PAD} y={sy2(n.uclXPage) - 6} textAnchor="end" fontSize={FONT} fontWeight={700} fill="#be123c">
        UCL {f4(n.uclXPage)}
      </text>
      <polyline points={xb.map((v, k) => `${sx(k).toFixed(1)},${sy2(v).toFixed(1)}`).join(' ')} fill="none" stroke="#0369a1" strokeWidth="1.5" />
      {xb.map((v, k) => (
        <circle key={k} cx={sx(k)} cy={sy2(v)} r={n.ooc.includes(ix[k]) ? 4.2 : 3} fill={n.ooc.includes(ix[k]) ? '#e11d48' : '#0369a1'} stroke="#fff" />
      ))}
      <text x={Math.max(sx(0) - 14, 2)} y={sy2(xb[0]) + 17} fontSize={FONT} fill="#0c4a6e">
        {f4(xb[0])}
      </text>
      <circle data-first-ring="" cx={sx(first)} cy={sy2(xb[first])} r={8} fill="none" stroke="#be123c" strokeWidth="1.8" />
      <text x={w - PAD} y={sy2(n.uclXPage) + 15} textAnchor="end" fontSize={FONT} fontWeight={700} fill="#be123c">
        {uiT('◯ {0} = OOC แรก', M8_CASE[n.firstOoc].id)}
      </text>
      <text x={w - PAD} y={sy2(n.uclXPage) + 30} textAnchor="end" fontSize={FONT} fontWeight={700} fill="#be123c">
        X̄ = {f4(xb[first])}
      </text>
      <text x={sx(ix.length - 1) + 6} y={sy2(xb[xb.length - 1]) - 9} textAnchor="end" fontSize={FONT} fill="#0c4a6e">
        {f4(xb[xb.length - 1])}
      </text>
      {ix.map((i, k) => (
        <text key={i} x={sx(k)} y={top2 + h2 + 16} textAnchor="middle" fontSize={FONT} fill="#334155">
          {String(M8_CASE[i].sg).padStart(2, '0')}
        </text>
      ))}
      <text x={w / 2} y={top2 + h2 + 32} textAnchor="middle" fontSize={FONT} fill="#475569">
        {uiT('เลขล่าง = SG ของ FIX-B')}
      </text>
    </SvgShell>
  );
};
const V16_SERIES_TITLE = 'อนุกรมราย subgroup ของฟิกซ์เจอร์บี แรงดันแคลมป์ลดลงขณะที่ค่าเฉลี่ยรูเจาะเพิ่มขึ้น กลุ่ม SG-08 หลุดเป็นกลุ่มแรก';
export const AstM8016EvidenceBoard: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const n = m8Numbers();
  const i15 = M8_CASE.findIndex((r) => r.id === 'SG-15');
  const i16 = M8_CASE.findIndex((r) => r.id === 'SG-16');
  return (
    <SvgFigure caption={caption} mode="stacked" stepCount={4}>
      <div className="grid grid-cols-1 gap-2 lg:grid-cols-2">
        {show(1) && (
          <div data-board="1" className="rounded-lg border-2 border-rose-400 bg-rose-50 px-3 py-1.5 text-rose-950">
            <A11yTitle title={uiT('กระดานหลักฐานบานที่ 1 subgroup ที่หลุดการควบคุมหกกลุ่ม')} />
            <div className="text-sm font-bold">
              {uiT('① OOC {0} กลุ่ม (FIX-B {1} · FIX-A {2})', n.ooc.length, n.oocFixB, n.oocFixA)}
            </div>
            <div className="mt-1 flex flex-wrap gap-1">
              {n.oocIds.map((id) => (
                <span key={id} className="rounded bg-white px-1.5 py-0.5 text-xs font-bold sm:text-sm">
                  {id}
                </span>
              ))}
            </div>
            <div className="mt-1 text-xs leading-snug sm:text-sm">
              {uiT('R ของ SG-15 = {0} · SG-16 = {1} > UCL_R {2} · Max Raw SG-16 = {3} > USL {4}', f4(n.R[i15]), f4(n.R[i16]), f4(n.uclR), f3(n.maxRaw[i16]), USL.toFixed(3))}
            </div>
          </div>
        )}
        {show(2) && (
          <div data-board="2" className="rounded-lg border-2 border-amber-400 bg-white px-1 py-1.5 sm:px-2 lg:row-span-3">
            {/* own phone width: the board card is narrower than NARROW (300) on a phone, so draw at 260 to keep text >= 11 px */}
            <div className="sm:hidden">
              <SeriesSvg w={260} title={uiT(V16_SERIES_TITLE)} />
            </div>
            <div className="hidden sm:block">
              <SeriesSvg w={COLUMN} title={uiT(V16_SERIES_TITLE)} />
            </div>
          </div>
        )}
        {show(3) && (
          <div data-board="3" className="rounded-lg border-2 border-sky-400 bg-sky-50 px-3 py-1.5 text-sky-950">
            <A11yTitle title={uiT('กระดานหลักฐานบานที่ 3 ฟิกซ์เจอร์เอ แรงดันนิ่งตลอดสามกะ')} />
            <div className="text-sm font-bold">{uiT('③ FIX-A นิ่งตลอด 3 กะ')}</div>
            <div className="text-xs leading-snug sm:text-sm">
              {uiT('Clamp Pressure {0}–{1} bar · {2} กลุ่ม · OOC {3}', n.clampFixAMin.toFixed(1), n.clampFixAMax.toFixed(1), n.fixA.length, n.oocFixA)}
            </div>
          </div>
        )}
        {show(4) && (
          <div data-board="4" className="rounded-lg border-2 border-violet-400 bg-violet-50 px-3 py-1.5 text-violet-950">
            <A11yTitle title={uiT('กระดานหลักฐานบานที่ 4 ค่าสหสัมพันธ์ แรงดันแคลมป์สัมพันธ์แรงกับค่าเฉลี่ยและพิสัย อุณหภูมิน้ำยาไม่ใช่ต้นเหตุ')} />
            <div className="text-sm font-bold">④ Scatter Proof (24 subgroup)</div>
            <ul className="text-xs leading-snug sm:text-sm">
              <li>
                Clamp ~ X̄: r = <b>{minus(f4(n.rClampX))}</b>
              </li>
              <li>
                Clamp ~ R: r = <b>{minus(f4(n.rClampR))}</b>
              </li>
              <li>Coolant ~ X̄: r = {minus(f4(n.rCoolantX))} {uiT('→ ไม่ใช่ต้นเหตุ')}</li>
            </ul>
          </div>
        )}
      </div>
    </SvgFigure>
  );
};

/* ========== V17 · M8L4-S07 · AST-M8-017 ========== */
export const V17_THRESHOLDS = [1.5, 1.67];
export const AstM8017Closure: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const n = m8Numbers();
  const thr = 'เกณฑ์ JEDEC 1.50 · AIAG 1.67';
  return (
    <SvgFigure caption={caption} stepCount={3}>
      {show(1) && (
        <ResponsiveSvg
          wide={COLUMN}
          render={(w) => (
            <IndexScale
              w={w}
              title={uiT('แถวดัชนี Cpk(JEDEC) ก่อนแก้ {0} ช่วงเกิดเหตุ {1} หลังแก้ {2}', f3(n.ppkBefore), f3(n.ppkIncident), f3(n.ppkAfter))}
              head={uiT('แถว ① Cpk(JEDEC) (s overall)')}
              max={3}
              thresholds={V17_THRESHOLDS}
              thresholdLabel={uiT(thr)}
              markers={[
                { key: 'incident', v: n.ppkIncident, label: `Incident ${f3(n.ppkIncident)}`, tone: 'bad', above: false },
                { key: 'before', v: n.ppkBefore, label: `Before ${f3(n.ppkBefore)}`, tone: 'warn', above: true },
                ...(show(2) ? [{ key: 'after', v: n.ppkAfter, label: `After ${f3(n.ppkAfter)}`, tone: 'good' as const, above: true }] : []),
              ]}
              arrow={show(2) ? ['before', 'after'] : undefined}
              data={{ index: 'Cpk(JEDEC)' }}
            />
          )}
        />
      )}
      {show(2) && (
        <ResponsiveSvg
          wide={COLUMN}
          render={(w) => (
            <IndexScale
              w={w}
              title={uiT('แถวดัชนี Cpk(AIAG) เฉพาะหลังแก้ {0}', f3(n.cpkAfter))}
              head={uiT('แถว ② Cpk(AIAG) (After เท่านั้น · σ̂ = R̄/d₂)')}
              max={3}
              thresholds={V17_THRESHOLDS}
              thresholdLabel={uiT(thr)}
              markers={[{ key: 'after', v: n.cpkAfter, label: `After ${f3(n.cpkAfter)}`, tone: 'good', above: true }]}
              data={{ index: 'Cpk(AIAG)' }}
            />
          )}
        />
      )}
      {show(2) && (
        <div data-after="" className="flex flex-wrap gap-1.5 text-xs sm:text-sm">
          <span className="rounded bg-emerald-100 px-2 py-0.5 font-bold text-emerald-900">After: {n.oocAfter} OOC</span>
          <span className="rounded bg-amber-100 px-2 py-0.5 font-bold text-amber-900">
            {uiT('ค่าเบื้องต้น / ข้อมูลตัวอย่าง ({0} กลุ่ม {1} ชิ้น)', n.after.length, n.after.length * 5)}
          </span>
        </div>
      )}
      {show(3) && (
        <div data-stamp="" className="flex flex-wrap items-center gap-2">
          <span className="-rotate-3 rounded-md border-4 border-double border-emerald-600 px-2 py-0.5 text-sm font-black tracking-wide text-emerald-700">8D CLOSED &amp; YOKOTEN</span>
          <span className="text-xs text-slate-700 sm:text-sm">{uiT('ตราสรุปของหลักสูตร ไม่ใช่ผลที่วัด')}</span>
        </div>
      )}
    </SvgFigure>
  );
};

/* ========== V18 · M8L4-S08 · AST-M8-018 ========== */
export const V18_KEYS = ['OCAP 5 ด่าน', '7 QC Tools (Stratify + Pareto + Scatter)', '3-Legged 5 Why + Poka-Yoke', 'PDCA/8D + Before/After SPC Proof'];
export const V18_M9 = ['Gage R&R', 'Bias', 'Linearity', 'Stability'];
export const AstM8018Bridge: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  return (
    <SvgFigure caption={caption} teachingData={false} stepCount={3}>
      <A11yTitle title={uiT('สรุปสี่กุญแจของ Module 8 และสะพานสู่ Module 9 การวิเคราะห์ระบบการวัด')} />
      {show(1) && (
        <div data-keys="" className="flex flex-wrap items-center gap-1 text-xs font-bold sm:text-sm">
          {V18_KEYS.map((k, i) => (
            <React.Fragment key={k}>
              {i > 0 && <span aria-hidden="true">→</span>}
              <span className="rounded bg-sky-100 px-2 py-0.5 text-sky-950">{uiT(k)}</span>
            </React.Fragment>
          ))}
        </div>
      )}
      {show(2) && <ResponsiveSvg wide={COLUMN} render={(w) => <VarianceSplit w={w} title={uiT('แท่งความแปรปรวนที่เห็นแตกเป็นส่วนของชิ้นงานและส่วนของเครื่องวัด เชิงแนวคิด ไม่มีสัดส่วน')} />} />}
      {show(3) && (
        <div data-m9="" className="rounded-lg border-2 border-emerald-500 bg-emerald-50 px-3 py-1.5 text-emerald-950">
          <div className="text-sm font-bold">Module 9: MSA Connection to SPC</div>
          <div className="mt-1 flex flex-wrap gap-1">
            {V18_M9.map((t) => (
              <span key={t} className="rounded bg-white px-2 py-0.5 text-xs font-bold sm:text-sm">
                {t}
              </span>
            ))}
          </div>
        </div>
      )}
    </SvgFigure>
  );
};

/* ---------- step cues for narration_beats.json: step k → { cue, seg } (seg = index in ttsCleanTh.split(', ')) ---------- */
export const M8_STEP_CUES: Record<string, { cue: string; seg: number }[]> = {
  'M8L1-S01': [
    { cue: 'สัญญาณ OOC บนกราฟหน้าไลน์', seg: 0 },
    { cue: 'Escalate ถึงวิศวกร', seg: 1 },
    { cue: 'โล่ 4 ใบ OCAP · 7 QC · 5 Why · PDCA/8D', seg: 1 },
  ],
  'M8L1-S02': V2_GATES.map((g) => ({ cue: g.name, seg: 0 })),
  'M8L1-S03': [
    { cue: 'หมุน Offset ทันที (ผิด ✕)', seg: 0 },
    { cue: 'OCAP: หยุด → กักกัน → วัดซ้ำ → Event Log', seg: 1 },
  ],
  'M8L1-S04': V4_SIGNATURES.map((s) => ({ cue: s.name, seg: 0 })),
  'M8L2-S01': [
    { cue: 'Control Chart ตรงกลาง', seg: 0 },
    { cue: '6 เครื่องมือรอบวง', seg: 0 },
    { cue: 'ย้อนกลับยืนยันบน Control Chart', seg: 0 },
  ],
  'M8L2-S02': [
    { cue: 'Stratification FIX-B / FIX-A', seg: 0 },
    { cue: 'Pareto จำนวนชิ้น', seg: 1 },
    { cue: 'Pareto ต้นทุน COPQ', seg: 1 },
  ],
  'M8L2-S03': [
    { cue: 'Histogram แยก Fixture', seg: 0 },
    { cue: 'เส้น USL + FIX-B เกิน', seg: 0 },
    { cue: 'Fishbone 6 หมวด', seg: 1 },
  ],
  'M8L2-S04': [
    { cue: 'Scatter แรงดันแคลมป์', seg: 1 },
    { cue: 'Scatter อุณหภูมิน้ำยา', seg: 1 },
    { cue: 'Correlation ≠ Causation', seg: 2 },
  ],
  'M8L3-S01': [
    { cue: 'Level 1 เหนือน้ำ', seg: 0 },
    { cue: 'Level 2 Technical Root Cause', seg: 1 },
    { cue: 'Level 3 Systemic', seg: 1 },
  ],
  'M8L3-S02': [
    { cue: 'ห้ามจบที่ Operator สะเพร่า', seg: 0 },
    { cue: '3 ขา Occurrence · Detection · Systemic', seg: 1 },
    { cue: 'Therefore Test', seg: 2 },
  ],
  'M8L3-S03': [
    { cue: 'ตาราง Is / Is-Not', seg: 0 },
    { cue: 'FTA AND Gate', seg: 1 },
    { cue: 'FTA OR Gate', seg: 1 },
  ],
  'M8L3-S04': V12_LEVELS.map((l) => ({ cue: l.level, seg: 0 })),
  'M8L4-S01': V13_FRAMES.map((f) => ({ cue: f.name, seg: 0 })),
  'M8L4-S02': [
    { cue: 'X̄ Before แกว่งหลุด', seg: 0 },
    { cue: 'After นิ่ง 0 OOC (ลิมิตเดิม)', seg: 1 },
    { cue: '4 ด่านปิดงาน', seg: 1 },
  ],
  'M8L4-S03': [
    { cue: 'Spec + baseline', seg: 0 },
    { cue: 'ไฟล์ CSV 2 ไฟล์', seg: 0 },
    { cue: 'Tier 3 OCAP Lot Hold', seg: 0 },
  ],
  'M8L4-S05': [
    { cue: 'OOC 6 กลุ่ม', seg: 0 },
    { cue: 'อนุกรม FIX-B แรงดัน + X̄', seg: 0 },
    { cue: 'FIX-A นิ่ง', seg: 0 },
    { cue: 'Scatter r', seg: 0 },
  ],
  'M8L4-S07': [
    { cue: 'Cpk(JEDEC) Before / Incident', seg: 0 },
    { cue: 'Cpk(JEDEC) After + Cpk(AIAG) After', seg: 0 },
    { cue: 'ตราสรุปของหลักสูตร', seg: 0 },
  ],
  'M8L4-S08': [
    { cue: '4 กุญแจ Module 8', seg: 0 },
    { cue: 'σ²obs = σ²part + σ²gage', seg: 1 },
    { cue: 'Module 9 Gage R&R · Bias · Linearity · Stability', seg: 1 },
  ],
};
