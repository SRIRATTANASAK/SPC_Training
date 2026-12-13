import React from 'react';
import { uiT } from '../../lib/uiI18n';
import { SpcChartResponsive, makeSubgroups, mean, range, round, sd } from './kit/SpcChart';
import { SvgFigure } from './kit/SvgFigure';
import { COLUMN, FONT, ResponsiveSvg, STACKED, STACKED_MID, SvgShell } from './kit/ResponsiveSvg';
import { AttributeChart } from './kit/AttributeChart';
import { FlowDiagram } from './kit/FlowDiagram';
import { integrate, lnGamma, normCdf, seeded } from './kit/stats';
import type { VisualProps } from './Module5Visuals';

// ---------------------------------------------------------------------------
// Module 6 static visuals (PILOT-VISUALS-2026-12-05, V7–V8)
// Teaching data only. Limits are computed from the plotted points with the
// constants printed on M6L1-S03 / M6L1-S04 / M6L1-S06.
// ---------------------------------------------------------------------------

/* I-MR constants (n = 2 moving range) — M6L1-S03 / M6L1-S06 */
const E2 = 2.66;
const D2_N2 = 1.128;
const D4_N2 = 3.267;
const D3_N2 = 0;
/* X̄-R constants (n = 5) — M6L1-S04 / M6L1-S06 */
const A2_N5 = 0.577;
const D3_N5 = 0;
const D4_N5 = 2.114;

const STACKED_WIDE = 880;
const f2 = (v: number) => v.toFixed(2);
const f3 = (v: number) => v.toFixed(3);

/* ---------------- V7 · M6L1-S03 · AST-M6-003 ---------------- */
/** e.g. chemical bath temperature, one reading per batch (°C) */
export const V7_POINTS = [60.2, 60.8, 59.9, 60.5, 61.1, 60.3, 59.7, 60.6, 60.9, 60.1, 59.8, 60.4, 61.0, 60.2, 59.6, 60.7, 60.3, 60.0, 60.8, 60.4];

export const AstM6003IMR: React.FC<VisualProps> = ({ caption, step }) => {
  const x = V7_POINTS;
  const mr = x.slice(1).map((v, i) => Math.abs(v - x[i]));
  const xbar = mean(x);
  const mrbar = mean(mr);
  const uclI = xbar + E2 * mrbar;
  const lclI = xbar - E2 * mrbar;
  const uclMr = D4_N2 * mrbar;
  const lclMr = D3_N2 * mrbar; // = 0, never negative
  const mrTop = Math.max(uclMr, ...mr) * 1.12;
  return (
    <SvgFigure
      caption={caption}
      mode="stacked"
      notes={
        <>
          <p>
            X̄ = <b>{f2(xbar)}</b>, MR̄ = <b>{f2(mrbar)}</b> {uiT('(MRᵢ = |Xᵢ − Xᵢ₋₁|, {0} ค่า)', mr.length)} · σ̂ = MR̄ / d₂ = {f2(mrbar)} / {D2_N2.toFixed(3)} ={' '}
            {f2(mrbar / D2_N2)}
          </p>
          <p>
            I: UCL/LCL = X̄ ± E₂·MR̄ = {f2(xbar)} ± {E2.toFixed(3)} × {f2(mrbar)} → <b>{f2(uclI)}</b> / <b>{f2(lclI)}</b> · MR: UCL = D₄·MR̄ ={' '}
            {D4_N2.toFixed(3)} × {f2(mrbar)} = <b>{f2(uclMr)}</b>, LCL = D₃·MR̄ = <b>0</b> {uiT('(ไม่ติดลบ)')}
          </p>
        </>
      }
    >
      <SpcChartResponsive
        title={uiT('I chart ค่าเดี่ยว {0} จุด พร้อม CL UCL LCL จาก E2 คูณ MR bar', x.length)}
        points={x}
        cl={xbar}
        ucl={uclI}
        lcl={lclI}
        captionLines={[uiT('I chart — ค่าเดี่ยวทีละจุด')]}
        plotHeight={120}
        wideWidth={STACKED_WIDE}
        midWidth={560}
        widePlotHeight={120}
        step={step}
        method="imr:i"
        rawData={x}
      />
      <SpcChartResponsive
        title={uiT('MR chart ผลต่างของจุดติดกัน LCL เท่ากับศูนย์')}
        points={mr}
        cl={mrbar}
        ucl={uclMr}
        lcl={lclMr}
        yDomain={[0, mrTop]}
        slots={x.length}
        firstSlot={1}
        captionLines={[uiT('MR chart — ผลต่างจุดติดกัน (แกน x เดียวกัน)')]}
        plotHeight={100}
        wideWidth={STACKED_WIDE}
        midWidth={560}
        widePlotHeight={100}
        step={step}
        method="imr:mr"
        rawData={x}
      />
    </SvgFigure>
  );
};

/* ---------------- V8 · M6L1-S04 · AST-M6-004 ---------------- */
/** e.g. CNC shaft diameter, 5 pieces per hour (mm) */
export const V8_SUBGROUPS = makeSubgroups(91, 15, 5, () => 25, 0.05, 3);

export const AstM6004XbarR: React.FC<VisualProps> = ({ caption, step }) => {
  const xbars = V8_SUBGROUPS.map(mean);
  const ranges = V8_SUBGROUPS.map(range);
  const xbb = mean(xbars);
  const rbar = mean(ranges);
  const uclX = xbb + A2_N5 * rbar;
  const lclX = xbb - A2_N5 * rbar;
  const uclR = D4_N5 * rbar;
  const lclR = D3_N5 * rbar; // = 0 → R chart is not symmetric
  const rTop = Math.max(uclR, ...ranges) * 1.12;
  return (
    <SvgFigure
      caption={caption}
      mode="stacked"
      notes={
        <>
          <p>
            {uiT('{0} กลุ่มย่อย (n = 5):', V8_SUBGROUPS.length)} X̿ = <b>{f3(xbb)}</b>, R̄ = <b>{f3(rbar)}</b> · X̄: UCL/LCL = X̿ ± A₂R̄ = {f3(xbb)} ±{' '}
            {A2_N5.toFixed(3)} × {f3(rbar)} → <b>{f3(uclX)}</b> / <b>{f3(lclX)}</b>
          </p>
          <p>
            R: UCL = D₄R̄ = {D4_N5.toFixed(3)} × {f3(rbar)} = <b>{f3(uclR)}</b>, LCL = D₃R̄ = <b>0</b> {uiT('(D₃ = 0 เมื่อ n ≤ 6 → เส้นไม่สมมาตรรอบ R̄)')}
          </p>
        </>
      }
    >
      <SpcChartResponsive
        title={uiT('กราฟ X bar ของ {0} กลุ่มย่อย ขนาด 5 ชิ้น', V8_SUBGROUPS.length)}
        points={xbars}
        cl={xbb}
        ucl={uclX}
        lcl={lclX}
        decimals={3}
        captionLines={[uiT('X̄ chart — ค่าเฉลี่ยกลุ่มย่อย (n = 5)')]}
        plotHeight={120}
        wideWidth={STACKED_WIDE}
        midWidth={560}
        widePlotHeight={120}
        step={step}
        method="xbar-r:xbar"
        rawData={V8_SUBGROUPS}
      />
      <SpcChartResponsive
        title={uiT('R chart ช่วงกว้างในกลุ่มย่อย LCL เท่ากับศูนย์')}
        points={ranges}
        cl={rbar}
        ucl={uclR}
        lcl={lclR}
        decimals={3}
        yDomain={[0, rTop]}
        captionLines={[uiT('R chart — ช่วงกว้างในกลุ่ม (แกน x เดียวกัน)')]}
        plotHeight={100}
        wideWidth={STACKED_WIDE}
        midWidth={560}
        widePlotHeight={100}
        step={step}
        method="xbar-r:r"
        rawData={V8_SUBGROUPS}
      />
    </SvgFigure>
  );
};

// ===========================================================================
// M6-VISUALS-2026-12-05 — 17 static visuals (V1–V17), step-ready.
// Sources: (a) text on the page (module-06.json), (b) values computed here from the CSV
// rows / declared teaching data, (c) standard constants computed from their formulas.
// ===========================================================================

const sum = (a: number[]) => a.reduce((s, v) => s + v, 0);
const f4 = (v: number) => v.toFixed(4);
const sgn = (v: number, d: number) => (v < 0 ? `−${Math.abs(v).toFixed(d)}` : v.toFixed(d));

/** thin decorative svg so an HTML-only figure still exposes role="img" + a Thai name */
const A11yTitle: React.FC<{ title: string }> = ({ title }) => (
  <svg viewBox="0 0 300 4" className="block h-1 w-full" role="img">
    <title>{title}</title>
    <rect x="0" y="1" width="300" height="2" fill="#e2e8f0" />
  </svg>
);

/* ---------- workshop CSV (modules/module-06/data/workshop_m6_attribute_inspection.csv, 20 rows, copied verbatim) ---------- */
export const M6_CSV: { lot: string; n: number; d: number; c: number }[] = [
  ['LOT-01', 120, 1, 4], ['LOT-02', 150, 2, 9], ['LOT-03', 100, 4, 5], ['LOT-04', 180, 3, 9], ['LOT-05', 140, 3, 4],
  ['LOT-06', 110, 3, 11], ['LOT-07', 160, 3, 9], ['LOT-08', 130, 3, 6], ['LOT-09', 125, 6, 10], ['LOT-10', 175, 5, 13],
  ['LOT-11', 145, 2, 9], ['LOT-12', 150, 14, 16], ['LOT-13', 135, 3, 4], ['LOT-14', 165, 5, 11], ['LOT-15', 115, 3, 7],
  ['LOT-16', 155, 4, 8], ['LOT-17', 140, 4, 24], ['LOT-18', 120, 2, 6], ['LOT-19', 170, 5, 10], ['LOT-20', 150, 5, 8],
].map(([lot, n, d, c]) => ({ lot: lot as string, n: n as number, d: d as number, c: c as number }));

/** p chart with per-lot (staircase) limits */
export const pChart = (n: number[], d: number[]) => {
  const pbar = sum(d) / sum(n);
  const p = d.map((v, i) => v / n[i]);
  const half = n.map((ni) => 3 * Math.sqrt((pbar * (1 - pbar)) / ni));
  const ucl = half.map((h) => pbar + h);
  const lclRaw = half.map((h) => pbar - h);
  const ooc = p.flatMap((v, i) => (v > ucl[i] ? [i] : []));
  return { pbar, p, ucl, lclRaw, ooc };
};
/** u chart with per-lot (staircase) limits */
export const uChart = (n: number[], c: number[]) => {
  const ubar = sum(c) / sum(n);
  const u = c.map((v, i) => v / n[i]);
  const half = n.map((ni) => 3 * Math.sqrt(ubar / ni));
  const ucl = half.map((h) => ubar + h);
  const lclRaw = half.map((h) => ubar - h);
  const ooc = u.flatMap((v, i) => (v > ucl[i] ? [i] : []));
  return { ubar, u, ucl, lclRaw, ooc };
};
/** np chart (straight limits — valid only when every n is the same) */
export const npChart = (n: number[], d: number[]) => {
  const pbar = sum(d) / sum(n);
  const npbar = sum(d) / d.length;
  const half = 3 * Math.sqrt(npbar * (1 - pbar));
  return { pbar, npbar, ucl: npbar + half, lclRaw: npbar - half, ooc: d.flatMap((v, i) => (v > npbar + half ? [i] : [])) };
};
/** c chart (straight limits — constant inspection unit) */
export const cChart = (c: number[]) => {
  const cbar = mean(c);
  const half = 3 * Math.sqrt(cbar);
  return { cbar, ucl: cbar + half, lclRaw: cbar - half, ooc: c.flatMap((v, i) => (v > cbar + half ? [i] : [])) };
};

export const m6Workshop = () => {
  const n = M6_CSV.map((r) => r.n);
  const d = M6_CSV.map((r) => r.d);
  const c = M6_CSV.map((r) => r.c);
  const P = pChart(n, d);
  const U = uChart(n, c);
  const i12 = M6_CSV.findIndex((r) => r.lot === 'LOT-12');
  const i17 = M6_CSV.findIndex((r) => r.lot === 'LOT-17');
  const keep = M6_CSV.map((_, i) => i).filter((i) => !P.ooc.includes(i));
  const Pr = pChart(keep.map((i) => n[i]), keep.map((i) => d[i]));
  return {
    n, d, c, P, U, i12, i17,
    sumD: sum(d), sumC: sum(c), sumN: sum(n),
    pRevised: Pr.pbar,
    revisedOoc: Pr.ooc.length,
    lclPNeg: P.lclRaw.filter((v) => v < 0).length,
    lclUNeg: U.lclRaw.filter((v) => v < 0).length,
    lclPMin: Math.min(...P.lclRaw),
    lclPMax: Math.max(...P.lclRaw),
    lclUNegMin: Math.min(...U.lclRaw),
    lclUNegMax: Math.max(...U.lclRaw.filter((v) => v < 0)),
    npPass: n.filter((ni) => ni * P.pbar >= 5).length,
    npMin: Math.min(...n) * P.pbar,
    npMax: Math.max(...n) * P.pbar,
    npbar: sum(d) / d.length,
  };
};

/* ---------- variable-chart constants from their formulas (no table lookup) ---------- */
export const c4 = (n: number) => Math.sqrt(2 / (n - 1)) * Math.exp(lnGamma(n / 2) - lnGamma((n - 1) / 2));
/** d2 = E[R/σ] = ∫ 1 − Φ(x)ⁿ − (1 − Φ(x))ⁿ dx */
export const d2 = (n: number) => integrate((x) => 1 - normCdf(x) ** n - (1 - normCdf(x)) ** n, -8, 8, 4000);
const D3_CACHE = new Map<number, number>();
/** d3 = SD[R/σ]; E[R²] = 2∬_{x<y} 1 − Φ(y)ⁿ − (1 − Φ(x))ⁿ + (Φ(y) − Φ(x))ⁿ dx dy (trapezoid grid) */
export const d3 = (n: number) => {
  const hit = D3_CACHE.get(n);
  if (hit !== undefined) return hit;
  const h = 0.02;
  const xs = Array.from({ length: Math.round(14 / h) + 1 }, (_, i) => -7 + i * h);
  const F = xs.map((x) => normCdf(x));
  let s = 0;
  for (let j = 0; j < xs.length; j++)
    for (let i = 0; i <= j; i++) {
      const v = 1 - F[j] ** n - (1 - F[i]) ** n + (F[j] - F[i]) ** n;
      s += i === j ? v / 2 : v;
    }
  const er2 = 2 * s * h * h;
  const out = Math.sqrt(er2 - d2(n) ** 2);
  D3_CACHE.set(n, out);
  return out;
};
export const varConstants = (n: number) => {
  const D2 = d2(n);
  const C4 = c4(n);
  const sR = n <= 10 ? 3 * d3(n) / D2 : NaN;
  const sS = (3 * Math.sqrt(1 - C4 * C4)) / C4;
  return {
    n,
    d2: D2,
    A2: 3 / (D2 * Math.sqrt(n)),
    D3raw: 1 - sR,
    D3: Math.max(0, 1 - sR),
    D4: 1 + sR,
    A3: 3 / (C4 * Math.sqrt(n)),
    B3raw: 1 - sS,
    B3: Math.max(0, 1 - sS),
    B4: 1 + sS,
    c4: C4,
  };
};
/** E2 = 3 / d2(2) with d2 rounded to the 3 decimals printed in the page table (1.128) */
export const E2_FROM_TABLE = () => 3 / round(d2(2), 3);
export const firstPositiveB3 = () => {
  for (let n = 2; n <= 25; n++) if (varConstants(n).B3raw > 0) return n;
  return NaN;
};

/* ========== V1 · M6L1-S01 · AST-M6-001 ========== */
/** declared teaching data: defectives per day, inspected quantity changes every day */
export const V1_DAYS = { n: [100, 120, 90, 110, 400, 100, 40, 105, 95, 100], d: [4, 5, 3, 4, 20, 4, 7, 4, 4, 4] };
export const v1Numbers = () => {
  const { n, d } = V1_DAYS;
  const P = pChart(n, d);
  const NP = npChart(n, d);
  const big = n.indexOf(Math.max(...n));
  const small = n.indexOf(Math.min(...n));
  return {
    P, NP, big, small,
    falseAlarm: d[big] > NP.ucl && P.p[big] <= P.ucl[big],
    hidden: P.p[small] > P.ucl[small] && d[small] <= NP.ucl,
  };
};
const dayLabels = (k: number) => Object.fromEntries(Array.from({ length: k }, (_, i) => [i, String(i + 1)]));
export const AstM6001WrongChart: React.FC<VisualProps> = ({ caption, step }) => {
  const v = v1Numbers();
  const { n, d } = V1_DAYS;
  const show = (k: number) => step === undefined || step >= k;
  return (
    <SvgFigure
      caption={caption}
      stepCount={4}
      notes={
        show(4) && (
          <>
            <p>
              p̄ = {d.reduce((a, b) => a + b)}/{n.reduce((a, b) => a + b)} = {f4(v.P.pbar)} · np̄ = {f2(v.NP.npbar)} · UCL_np = np̄ + 3√(np̄(1 − p̄)) = <b>{f2(v.NP.ucl)}</b>
            </p>
            {v.falseAlarm && (
              <p>
                {uiT('วันที่ {0} (n = {1}): np = {2} > {3} → np เตือนหลอก ทั้งที่ p = {4} ยังต่ำกว่า UCL ของวันนั้น {5}', v.big + 1, n[v.big], d[v.big], f2(v.NP.ucl), f3(v.P.p[v.big]), f3(v.P.ucl[v.big]))}
              </p>
            )}
            {v.hidden && (
              <p>
                {uiT('วันที่ {0} (n = {1}): p = {2} > UCL {3} แต่ np = {4} ยังต่ำกว่า {5} → np ซ่อนของเสีย', v.small + 1, n[v.small], f3(v.P.p[v.small]), f3(v.P.ucl[v.small]), d[v.small], f2(v.NP.ucl))}
              </p>
            )}
          </>
        )
      }
    >
      <ResponsiveSvg
        wide={COLUMN}
        render={(w) => (
          <AttributeChart
            w={w}
            title={uiT('แผง ก p chart ของข้อมูลตัวอย่าง 10 วัน ขนาดตรวจเปลี่ยนทุกวัน ลิมิตเป็นขั้นบันได')}
            points={v.P.p}
            cl={v.P.pbar}
            ucl={v.P.ucl}
            lclRaw={v.P.lclRaw}
            headLines={[uiT('(ก) p Chart — n เปลี่ยน ลิมิตขั้นบันได'), uiT('สัดส่วนของเสีย ราย วันที่ 1–10')]}
            xLabels={dayLabels(n.length)}
            oocLabel={(i) => uiT('n={0} เกิน UCL', n[i])}
            step={step}
            data={{ chart: 'p' }}
          />
        )}
      />
      <ResponsiveSvg
        wide={COLUMN}
        render={(w) => (
          <AttributeChart
            w={w}
            title={uiT('แผง ข np chart บนข้อมูลชุดเดียวกันที่ขนาดตรวจเปลี่ยน ใช้ผิด วันที่ตรวจมากเตือนหลอก วันที่ตรวจน้อยซ่อนของเสีย')}
            points={d}
            cl={v.NP.npbar}
            ucl={v.NP.ucl}
            lclRaw={v.NP.lclRaw}
            decimals={2}
            headLines={[uiT('(ข) np Chart บน n เปลี่ยน'), uiT('จำนวนชิ้นเสีย ราย วันที่ 1–10')]}
            wrongBadge={uiT('ใช้ผิด ✕')}
            xLabels={dayLabels(n.length)}
            oocLabel={(i) => uiT('n={0} เตือนหลอก', n[i])}
            marks={v.hidden ? [{ i: v.small, label: uiT('n={0} ซ่อนอยู่', n[v.small]), color: '#b45309' }] : []}
            step={step}
            data={{ chart: 'np-wrong' }}
          />
        )}
      />
    </SvgFigure>
  );
};

/* ========== V2 · M6L1-S02 · AST-M6-002 ========== */
export const AstM6002VariableBranches: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  return (
    <SvgFigure caption={caption} teachingData={false} stepCount={4}>
      <div data-panel="a" className="space-y-1.5">
        <div className="text-sm font-bold text-slate-900">{uiT('(ก) Variable Data — วัดค่าต่อเนื่องได้')}</div>
        {show(1) && (
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
            {[
              ['ความยาว', 'mm'],
              ['แรงบิด', 'N·m'],
              ['อุณหภูมิ', '°C'],
              ['ความต้านทาน', 'Ω'],
              ['ความหยาบผิว', 'Ra'],
            ].map(([a, b]) => (
              <div key={a} className="rounded-md border border-sky-300 bg-sky-50 px-2 py-1 text-xs text-sky-950 sm:text-sm">
                {uiT(a)} <b>({b})</b>
              </div>
            ))}
          </div>
        )}
      </div>
      <div data-panel="b">
        <div className="mb-1 text-sm font-bold text-slate-900">{uiT('(ข) คำถามเดียว: Rational Subgroup Size (n) = ?')}</div>
        <FlowDiagram
          title={uiT('แผนผังแยกสาย n เท่ากับ 1 ใช้ I-MR n 2 ถึง 10 ใช้ X bar R n มากกว่า 10 ใช้ X bar S')}
          step={step}
          nodes={[]}
          branches={[
            { title: 'n = 1', lines: [uiT('วัดทีละ 1 ค่าต่อช่วงเวลา/Batch'), '→ I-MR Chart'], tone: 'sky', step: 2 },
            { title: 'n = 2–10', lines: [uiT('มักใช้ n = 3–5 (ไม่ใช่ข้อบังคับ)'), '→ X̄-R Chart'], tone: 'emerald', step: 3 },
            { title: 'n > 10', lines: [uiT('กลุ่มใหญ่ / Automated Inspection'), '→ X̄-S Chart'], tone: 'amber', step: 4 },
          ]}
        />
      </div>
    </SvgFigure>
  );
};

/* ========== V3 · M6L1-S05 · AST-M6-005 ========== */
/** declared teaching subgroup, n = 15 (mm) */
export const V3_SUBGROUP = (() => {
  const { gauss } = seeded(615);
  return Array.from({ length: 15 }, () => round(25 + 0.02 * gauss(), 3));
})();
const DotPanel: React.FC<{ w: number; mode: 'R' | 'S'; step?: number }> = ({ w, mode, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const x = V3_SUBGROUP;
  const lo = Math.min(...x);
  const hi = Math.max(...x);
  const m = mean(x);
  const PAD = 14;
  const top = 40;
  const rowH = 7;
  const plotH = x.length * rowH;
  const sx = (v: number) => PAD + ((v - lo) / (hi - lo)) * (w - 2 * PAD);
  const iMax = x.indexOf(hi);
  const iMin = x.indexOf(lo);
  const active = mode === 'R' ? show(2) : show(3);
  const h = top + plotH + 26;
  return (
    <SvgShell
      w={w}
      h={h}
      title={uiT(mode === 'R' ? 'แผง R ใช้แค่ค่ามากสุดและน้อยสุด 2 จุดจาก 15 จุด' : 'แผง S ใช้ทุกจุดทั้ง 15 จุดคำนวณส่วนเบี่ยงเบนมาตรฐาน')}
      data={{ mode, n: x.length, value: mode === 'R' ? range(x) : sd(x) }}
    >
      <text x={4} y={14} fontSize={FONT} fontWeight={700} fill="#0f172a">
        {uiT(mode === 'R' ? 'R ใช้ 2 จุด (มากสุด − น้อยสุด)' : 'S ใช้ทุกจุด (ทั้ง 15 จุด)')}
      </text>
      {active && mode === 'R' && (
        <g data-range="">
          <line x1={sx(lo)} x2={sx(hi)} y1={top - 10} y2={top - 10} stroke="#be123c" strokeWidth="2" />
          <line x1={sx(lo)} x2={sx(lo)} y1={top - 14} y2={top + plotH} stroke="#be123c" strokeDasharray="3 2" />
          <line x1={sx(hi)} x2={sx(hi)} y1={top - 14} y2={top + plotH} stroke="#be123c" strokeDasharray="3 2" />
          <text x={w / 2} y={top - 15} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#be123c">
            R = {f3(range(x))}
          </text>
        </g>
      )}
      {active && mode === 'S' && (
        <g data-sd="">
          <line x1={sx(m)} x2={sx(m)} y1={top - 6} y2={top + plotH} stroke="#059669" strokeWidth="1.6" />
          {x.map((v, i) => (
            <line key={i} x1={sx(m)} x2={sx(v)} y1={top + i * rowH + rowH / 2} y2={top + i * rowH + rowH / 2} stroke="#059669" strokeWidth="1.2" />
          ))}
          <text x={w / 2} y={top - 15} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#047857">
            S = {f4(sd(x))}
          </text>
        </g>
      )}
      {show(1) &&
        x.map((v, i) => {
          const key = i === iMax || i === iMin;
          const strong = !active || mode === 'S' || key;
          return (
            <circle
              key={i}
              data-dot={i}
              data-used={mode === 'S' || key ? 1 : 0}
              cx={sx(v)}
              cy={top + i * rowH + rowH / 2}
              r={key && mode === 'R' && active ? 4 : 3}
              fill={key && mode === 'R' && active ? '#be123c' : '#0369a1'}
              opacity={strong ? 1 : 0.2}
            />
          );
        })}
      <line x1={PAD} x2={w - PAD} y1={top + plotH + 4} y2={top + plotH + 4} stroke="#64748b" />
      <text x={PAD} y={top + plotH + 19} fontSize={FONT} fill="#334155">
        {f3(lo)}
      </text>
      <text x={w - PAD} y={top + plotH + 19} textAnchor="end" fontSize={FONT} fill="#334155">
        {f3(hi)} mm
      </text>
    </SvgShell>
  );
};
export const AstM6005XbarS: React.FC<VisualProps> = ({ caption, step }) => {
  const k = varConstants(15);
  const k5 = varConstants(5);
  const show = (s: number) => step === undefined || step >= s;
  return (
    <SvgFigure
      caption={caption}
      stepCount={3}
      notes={
        show(3) && (
          <>
            <p>
              {uiT('n = 15 (คำนวณจากสูตร c₄):')} A₃ = <b>{f3(k.A3)}</b> · B₃ = <b>{f3(k.B3)}</b> · B₄ = <b>{f3(k.B4)}</b> · c₄ = <b>{f4(k.c4)}</b>
            </p>
            <p>
              {uiT('B₃ > 0 ครั้งแรกที่ n = {0} · ที่ n ≤ 5 B₃ ดิบติดลบ (n = 5: {1}) จึงปัดเป็น 0 · ไม่วาดลิมิต R-chart ของ n = 15 (ตารางในบท: ไม่แนะนำ)', firstPositiveB3(), sgn(k5.B3raw, 3))}
            </p>
          </>
        )
      }
    >
      <ResponsiveSvg wide={COLUMN} render={(w) => <DotPanel w={w} mode="R" step={step} />} />
      <ResponsiveSvg wide={COLUMN} render={(w) => <DotPanel w={w} mode="S" step={step} />} />
    </SvgFigure>
  );
};

/* ========== V4 · M6L1-S06 · AST-M6-006 ========== */
export const V4_NS = [2, 4, 5, 10, 15];
const B3Chart: React.FC<{ w: number; step?: number }> = ({ w, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const ns = Array.from({ length: 14 }, (_, i) => i + 2);
  const raw = ns.map((n) => varConstants(n).B3raw);
  const first = firstPositiveB3();
  const PAD_L = 40;
  const top = 26;
  const plotH = 110;
  const y0 = -1.4;
  const y1 = 0.6;
  const sx = (n: number) => PAD_L + ((n - 2) / 13) * (w - PAD_L - 12);
  const sy = (v: number) => top + plotH - ((v - y0) / (y1 - y0)) * plotH;
  const h = top + plotH + 40;
  return (
    <SvgShell w={w} h={h} title={uiT('กราฟ B3 ตาม n ค่าดิบจากสูตรติดลบเมื่อ n ไม่เกิน 5 เส้นที่ใช้จริงปัดเป็นศูนย์')} data={{ 'b3-raw': JSON.stringify(raw.map((v) => round(v, 4))), 'first-positive': first }}>
      <text x={4} y={14} fontSize={FONT} fontWeight={700} fill="#0f172a">
        {uiT('B₃ ตาม n: ค่าดิบ (- - -) กับค่าที่ใช้ (—)')}
      </text>
      <rect x={PAD_L} y={top} width={w - PAD_L - 12} height={plotH} fill="#f8fafc" stroke="#cbd5e1" />
      {[-1, 0, 0.5].map((t) => (
        <text key={t} x={PAD_L - 4} y={sy(t) + 4} textAnchor="end" fontSize={FONT} fill="#334155">
          {sgn(t, 1)}
        </text>
      ))}
      <line x1={PAD_L} x2={w - 12} y1={sy(0)} y2={sy(0)} stroke="#64748b" />
      {show(3) && (
        <g data-b3="">
          <polyline points={ns.map((n, i) => `${sx(n)},${sy(raw[i])}`).join(' ')} fill="none" stroke="#e11d48" strokeWidth="1.4" strokeDasharray="4 3" />
          <polyline points={ns.map((n, i) => `${sx(n)},${sy(Math.max(0, raw[i]))}`).join(' ')} fill="none" stroke="#0369a1" strokeWidth="2.2" />
          {ns.map((n, i) => (
            <circle key={n} cx={sx(n)} cy={sy(raw[i])} r={2.4} fill={raw[i] < 0 ? '#e11d48' : '#0369a1'} />
          ))}
          <circle cx={sx(first)} cy={sy(raw[first - 2])} r={6} fill="none" stroke="#b45309" strokeWidth="2" />
          <text x={Math.min(sx(first) + 8, w - 130)} y={sy(0) + 24} fontSize={FONT} fontWeight={700} fill="#b45309">
            {uiT('n = {0}: B₃ > 0 ครั้งแรก', first)}
          </text>
        </g>
      )}
      {[2, 5, 10, 15].map((n) => (
        <text key={n} x={sx(n)} y={top + plotH + 15} textAnchor="middle" fontSize={FONT} fill="#334155">
          {n}
        </text>
      ))}
      <text x={(PAD_L + w) / 2} y={top + plotH + 30} textAnchor="middle" fontSize={FONT} fill="#475569">
        {uiT('ขนาดกลุ่ม n')}
      </text>
    </SvgShell>
  );
};
/** standard constants as printed in the M6L1-S06 table (source (c) of the spec); cross-checked against varConstants() in numbers_check */
export const V4_TABLE: Record<number, Record<string, string>> = {
  2: { A2: '1.880', D3: '0', D4: '3.267', d2: '1.128', A3: '2.659', B3: '0', B4: '3.267', c4: '0.7979' },
  4: { A2: '0.729', D3: '0', D4: '2.282', d2: '2.059', A3: '1.628', B3: '0', B4: '2.266', c4: '0.9213' },
  5: { A2: '0.577', D3: '0', D4: '2.114', d2: '2.326', A3: '1.427', B3: '0', B4: '2.089', c4: '0.9400' },
  10: { A2: '0.308', D3: '0.223', D4: '1.777', d2: '3.078', A3: '0.975', B3: '0.284', B4: '1.716', c4: '0.9727' },
  15: { A2: '—', D3: '—', D4: '—', d2: '—', A3: '0.789', B3: '0.428', B4: '1.572', c4: '0.9823' },
};
export const AstM6006Constants: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const cols = V4_NS.map(varConstants);
  const cell = (key: string) => (c: ReturnType<typeof varConstants>) => V4_TABLE[c.n][key];
  const rows: [string, (c: ReturnType<typeof varConstants>) => string][] = [
    ['A₂', cell('A2')],
    ['D₃', cell('D3')],
    ['D₄', cell('D4')],
    ['d₂', cell('d2')],
    ['A₃', cell('A3')],
    ['B₃', cell('B3')],
    ['B₄', cell('B4')],
    ['c₄', cell('c4')],
  ];
  const rChartRow = (r: string) => ['A₂', 'D₃', 'D₄', 'd₂'].includes(r);
  const hl = (n: number) => (show(2) && n === 5 ? 'bg-amber-100 font-bold' : show(3) && n === 15 ? 'bg-sky-100 font-bold' : '');
  return (
    <SvgFigure
      caption={caption}
      mode="stacked"
      teachingData={false}
      stepCount={3}
      notes={
        <p>
          {uiT('ค่าในตาราง = ค่าคงที่มาตรฐานตามตารางในบท · ตรวจไขว้กับค่าที่คำนวณจากสูตร (d₂, d₃ อินทิเกรตเชิงตัวเลข · c₄ จากฟังก์ชันแกมมา) ต่างไม่เกิน 0.001 · เส้น B₃ ในกราฟคำนวณจากสูตร · n = 2 (MR): E₂ = 3/d₂ =')} <b>{f3(E2_FROM_TABLE())}</b> {uiT('ใช้กับ I-MR · n = 15: ไม่แนะนำ X̄-R')}
        </p>
      }
    >
      <A11yTitle title={uiT('ตารางค่าคงที่ของกราฟแวริเอเบิล n เท่ากับ 2 4 5 10 15 เน้น n เท่ากับ 5')} />
      <div className="grid grid-cols-1 items-start gap-3 lg:grid-cols-2">
      <table data-constants="" className="w-full table-fixed border-collapse text-center font-mono text-xs sm:text-sm">
        <thead>
          <tr className="bg-slate-100 text-slate-900">
            <th className="px-1 py-1 text-left">n</th>
            {V4_NS.map((n) => (
              <th key={n} className="px-1 py-1">
                {n}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, fn]) => (
            <tr key={name} className="border-b border-slate-200">
              <td className="px-1 py-0.5 text-left font-bold">{name}</td>
              {cols.map((c) => (
                <td key={c.n} data-n={c.n} className={`px-1 py-0.5 ${hl(c.n)}`}>
                  {c.n === 15 && rChartRow(name) ? '—' : show(1) ? fn(c) : ''}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <ResponsiveSvg wide={COLUMN} mid={STACKED_MID} render={(w) => <B3Chart w={w} step={step} />} />
      </div>
    </SvgFigure>
  );
};

/* ========== V5 · M6L2-S01 · AST-M6-007 ========== */
export const AstM6007AttributeWhy: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  return (
    <SvgFigure caption={caption} stepCount={3} notes={<p>{uiT('จากบท: Attribute มักต้องใช้ Sample Size ใหญ่กว่า Variable มาก (หลายสิบถึงหลายร้อยชิ้นต่อจุด) — แท่งด้านบนเป็นภาพเชิงคุณภาพ ไม่ใช่ตัวเลขจริง')}</p>}>
      <ResponsiveSvg
        wide={COLUMN}
        render={(w) => (
          <SvgShell w={w} h={196} title={uiT('แผง ก เวอร์เนียร์ให้ตัวเลข เกจ Go No-Go ให้แค่ผ่านหรือไม่ผ่าน แผง ข attribute ต้องใช้ตัวอย่างมากกว่า เชิงคุณภาพ')}>
            <text x={4} y={14} fontSize={FONT} fontWeight={700} fill="#0f172a">
              {uiT('(ก) ชนิดการวัด')}
            </text>
            {show(1) && (
              <g data-row="variable">
                <rect x={6} y={24} width={70} height={14} rx={2} fill="#cbd5e1" stroke="#475569" />
                {Array.from({ length: 8 }, (_, i) => (
                  <line key={i} x1={12 + i * 8} x2={12 + i * 8} y1={24} y2={30} stroke="#475569" />
                ))}
                <text x={84} y={36} fontSize={FONT} fill="#0f172a">
                  {uiT('Vernier → ตัวเลข เช่น 25.03 mm')}
                </text>
              </g>
            )}
            {show(2) && (
              <g data-row="attribute">
                <rect x={6} y={50} width={30} height={14} rx={2} fill="#059669" />
                <rect x={44} y={50} width={30} height={14} rx={2} fill="#e11d48" />
                <text x={84} y={62} fontSize={FONT} fill="#0f172a">
                  {uiT('Go/No-Go → Pass / Fail เท่านั้น')}
                </text>
              </g>
            )}
            <text x={4} y={92} fontSize={FONT} fontWeight={700} fill="#0f172a">
              {uiT('(ข) จำนวนตัวอย่างต่อจุด (เชิงคุณภาพ)')}
            </text>
            {show(3) && (
              <g data-bars="">
                <text x={4} y={116} fontSize={FONT} fill="#0f172a">
                  Variable
                </text>
                <rect x={70} y={106} width={(w - 80) * 0.15} height={14} fill="#0369a1" />
                <text x={4} y={142} fontSize={FONT} fill="#0f172a">
                  Attribute
                </text>
                <rect x={70} y={132} width={(w - 80) * 0.95} height={14} fill="#b45309" />
                <text x={4} y={170} fontSize={FONT} fill="#475569">
                  {uiT('น้อย → เห็น Drift ได้เร็ว')}
                </text>
                <text x={4} y={188} fontSize={FONT} fill="#475569">
                  {uiT('มากกว่าหลายเท่า → ถึงจะจับความผิดปกติได้')}
                </text>
              </g>
            )}
          </SvgShell>
        )}
      />
    </SvgFigure>
  );
};

/* ========== V6 · M6L2-S02 · AST-M6-008 ========== */
export const V6_MARKS = 5;
export const AstM6008DefectiveVsDefect: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const defective = Math.min(1, V6_MARKS); // Binomial: one unit counts at most once
  const defects = V6_MARKS; // Poisson: every mark counts
  return (
    <SvgFigure caption={caption} stepCount={4}>
      <ResponsiveSvg
        wide={COLUMN}
        render={(w) => {
          const half = (w - 12) / 2;
          return (
            <SvgShell w={w} h={272} title={uiT('แผ่น PCB 1 แผ่นมีรอยตำหนิ 5 จุด นับเป็นชิ้นเสีย 1 ชิ้น หรือจุดตำหนิ 5 จุด')} data={{ defective, defects }}>
              {show(1) && (
                <g data-pcb="">
                  <rect x={w / 2 - 70} y={6} width={140} height={64} rx={4} fill="#166534" />
                  {[
                    [20, 14],
                    [60, 30],
                    [100, 18],
                    [40, 48],
                    [118, 50],
                  ]
                    .slice(0, V6_MARKS)
                    .map(([dx, dy], i) => (
                      <text key={i} x={w / 2 - 70 + dx} y={6 + dy + 4} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#fde047">
                        ✕
                      </text>
                    ))}
                  <text x={w / 2} y={88} textAnchor="middle" fontSize={FONT} fill="#0f172a">
                    {uiT('PCB 1 แผ่น · ตำหนิ {0} จุด', V6_MARKS)}
                  </text>
                </g>
              )}
              {show(2) && (
                <g data-count="defective">
                  <rect x={4} y={98} width={half} height={50} rx={4} fill="#e0f2fe" stroke="#0369a1" />
                  <text x={4 + half / 2} y={118} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#0c4a6e">
                    {defective} Defective
                  </text>
                  <text x={4 + half / 2} y={138} textAnchor="middle" fontSize={FONT} fill="#0c4a6e">
                    p / np
                  </text>
                </g>
              )}
              {show(3) && (
                <g data-count="defects">
                  <rect x={8 + half} y={98} width={half} height={50} rx={4} fill="#fef3c7" stroke="#b45309" />
                  <text x={8 + half * 1.5} y={118} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#78350f">
                    {defects} Defects
                  </text>
                  <text x={8 + half * 1.5} y={138} textAnchor="middle" fontSize={FONT} fill="#78350f">
                    c / u
                  </text>
                </g>
              )}
              {show(4) && (
                <g data-dist="">
                  <text x={4} y={170} fontSize={FONT} fontWeight={700} fill="#0c4a6e">
                    {uiT('Binomial: ต่อชิ้นนับได้')}
                  </text>
                  {[0, 1].map((v, i) => (
                    <g key={v}>
                      <circle cx={20 + i * 30} cy={186} r={9} fill="#0369a1" />
                      <text x={20 + i * 30} y={190} textAnchor="middle" fontSize={FONT} fill="#fff">
                        {v}
                      </text>
                    </g>
                  ))}
                  <text x={86} y={190} fontSize={FONT} fill="#0c4a6e">
                    {uiT('สูงสุด 1')}
                  </text>
                  <text x={4} y={214} fontSize={FONT} fontWeight={700} fill="#78350f">
                    {uiT('Poisson: ต่อชิ้นนับได้')}
                  </text>
                  {[0, 1, 2, 3, 4, 5].map((v, i) => (
                    <g key={v}>
                      <circle cx={20 + i * 26} cy={230} r={9} fill="#b45309" />
                      <text x={20 + i * 26} y={234} textAnchor="middle" fontSize={FONT} fill="#fff">
                        {v}
                      </text>
                    </g>
                  ))}
                  <text x={20 + 6 * 26} y={234} fontSize={FONT} fill="#78350f">
                    …
                  </text>
                  <rect x={4} y={248} width={w - 8} height={20} rx={4} fill="#e11d48" />
                  <text x={w / 2} y={262} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#fff">
                    {uiT('{0} จุดบน 1 ชิ้น ≠ เสีย {1}%', V6_MARKS, V6_MARKS * 100)}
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

/* ========== V7 · M6L2-S03 · AST-M6-009 ========== */
/** declared teaching data for np: exactly n = 100 inspected every shift (20 shifts) */
export const V7_NP = { n: 100, d: [3, 5, 2, 4, 6, 3, 4, 2, 5, 3, 4, 7, 3, 2, 4, 5, 3, 4, 2, 4] };
export const v7Numbers = () => {
  const W = m6Workshop();
  const NP = npChart(V7_NP.d.map(() => V7_NP.n), V7_NP.d);
  return { W, NP };
};
/** figure step → step of one 4-step chart that occupies figure steps [a, a+1] */
const sub = (step: number | undefined, a: number) => (step === undefined ? undefined : step >= a + 1 ? 4 : step >= a ? 2 : 0);
const lotLabels = { 0: '1', 11: '12', 16: '17', 19: '20' };
export const AstM6009PvsNp: React.FC<VisualProps> = ({ caption, step }) => {
  const { W, NP } = v7Numbers();
  return (
    <SvgFigure
      caption={caption}
      stepCount={4}
      notes={
        <>
          <p>
            p (CSV 20 lot): p̄ = {W.sumD}/{W.sumN} = {f4(W.P.pbar)} · UCLᵢ = p̄ + 3√(p̄(1 − p̄)/nᵢ) {uiT('เปลี่ยนตาม nᵢ')} · LOT-12 p = {f4(W.P.p[W.i12])} &gt; UCL {f4(W.P.ucl[W.i12])}
          </p>
          <p>
            {uiT('np (ชุดแยก n = {0} คงที่ {1} กะ):', V7_NP.n, V7_NP.d.length)} np̄ = {f2(NP.npbar)} · UCL = np̄ + 3√(np̄(1 − p̄)) = {f2(NP.ucl)} · {uiT('LCL ดิบ')} {sgn(NP.lclRaw, 2)} → 0
          </p>
        </>
      }
    >
      <ResponsiveSvg
        wide={COLUMN}
        render={(w) => (
          <AttributeChart
            w={w}
            title={uiT('p chart จากข้อมูลเวิร์กช็อป 20 lot ขนาดตรวจไม่เท่ากัน ลิมิตขั้นบันได LOT-12 เกิน UCL')}
            points={W.P.p}
            cl={W.P.pbar}
            ucl={W.P.ucl}
            lclRaw={W.P.lclRaw}
            headLines={[uiT('p Chart — n เปลี่ยน (ไฟล์ CSV เวิร์กช็อป)'), uiT('สัดส่วนชิ้นเสีย ราย lot 1–20')]}
            xLabels={lotLabels}
            oocLabel={(i) => M6_CSV[i].lot}
            step={sub(step, 1)}
            data={{ chart: 'p', source: 'workshop_m6_attribute_inspection.csv' }}
          />
        )}
      />
      <ResponsiveSvg
        wide={COLUMN}
        render={(w) => (
          <AttributeChart
            w={w}
            title={uiT('np chart ชุดข้อมูลแยกที่ตรวจคงที่ {0} ชิ้นทุกกะ ลิมิตเป็นเส้นตรง', V7_NP.n)}
            points={V7_NP.d}
            cl={NP.npbar}
            ucl={NP.ucl}
            lclRaw={NP.lclRaw}
            decimals={2}
            headLines={[uiT('np Chart — n = {0} คงที่ (ชุดแยก)', V7_NP.n), uiT('จำนวนชิ้นเสีย ราย กะ 1–{0}', V7_NP.d.length)]}
            xLabels={{ 0: '1', 19: '20' }}
            step={sub(step, 3)}
            data={{ chart: 'np', n: V7_NP.n }}
          />
        )}
      />
    </SvgFigure>
  );
};

/* ========== V8 · M6L2-S04 · AST-M6-010 ========== */
/** declared teaching data for c: paint marks on one car body of the same model (constant unit), 20 cars */
export const V8_C = [6, 4, 7, 5, 8, 6, 3, 5, 7, 6, 4, 9, 5, 6, 4, 7, 5, 6, 8, 5];
export const AstM6010CvsU: React.FC<VisualProps> = ({ caption, step }) => {
  const W = m6Workshop();
  const C = cChart(V8_C);
  return (
    <SvgFigure
      caption={caption}
      stepCount={4}
      notes={
        <>
          <p>
            {uiT('c (ชุดแยก รถ 1 คันรุ่นเดิม {0} คัน):', V8_C.length)} c̄ = {f2(C.cbar)} · UCL = c̄ + 3√c̄ = {f2(C.ucl)} · {uiT('LCL ดิบ')} = {sgn(C.lclRaw, 2)}
            {C.lclRaw < 0 ? ' → 0' : ''}
          </p>
          <p>
            u (CSV 20 lot): ū = {W.sumC}/{W.sumN} = {f4(W.U.ubar)} · UCLᵢ = ū + 3√(ū/nᵢ) · LOT-17 u = {f4(W.U.u[W.i17])} &gt; UCL {f4(W.U.ucl[W.i17])}
          </p>
        </>
      }
    >
      <ResponsiveSvg
        wide={COLUMN}
        render={(w) => (
          <AttributeChart
            w={w}
            title={uiT('c chart ชุดข้อมูลแยก หน่วยตรวจคงที่ รถ 1 คันรุ่นเดิม ลิมิตเป็นเส้นตรง')}
            points={V8_C}
            cl={C.cbar}
            ucl={C.ucl}
            lclRaw={C.lclRaw}
            decimals={2}
            headLines={[uiT('c Chart — หน่วยตรวจคงที่ (ชุดแยก)'), uiT('จุดตำหนิต่อรถ 1 คัน ราย คัน 1–20')]}
            xLabels={{ 0: '1', 19: '20' }}
            step={sub(step, 1)}
            data={{ chart: 'c' }}
          />
        )}
      />
      <ResponsiveSvg
        wide={COLUMN}
        render={(w) => (
          <AttributeChart
            w={w}
            title={uiT('u chart จากข้อมูลเวิร์กช็อป หน่วยตรวจไม่เท่ากัน ลิมิตขั้นบันได LOT-17 เกิน UCL')}
            points={W.U.u}
            cl={W.U.ubar}
            ucl={W.U.ucl}
            lclRaw={W.U.lclRaw}
            headLines={[uiT('u Chart — หน่วยเปลี่ยน (ไฟล์ CSV เวิร์กช็อป)'), uiT('จุดตำหนิต่อชิ้น ราย lot 1–20')]}
            xLabels={lotLabels}
            oocLabel={(i) => M6_CSV[i].lot}
            step={sub(step, 3)}
            data={{ chart: 'u', source: 'workshop_m6_attribute_inspection.csv' }}
          />
        )}
      />
    </SvgFigure>
  );
};

/* ========== V9 · M6L2-S05 · AST-M6-011 ========== */
const LclBars: React.FC<{ w: number; title: string; head: string; raw: number[]; step?: number; data: Record<string, string | number> }> = ({ w, title, head, raw, data }) => {
  const PAD_L = 52;
  const top = 26;
  const plotH = 90;
  const lo = Math.min(...raw, 0);
  const hi = Math.max(...raw, 0.01);
  const sy = (v: number) => top + plotH - ((v - lo) / (hi - lo)) * plotH;
  const dx = (w - PAD_L - 8) / raw.length;
  return (
    <SvgShell w={w} h={top + plotH + 22} title={title} data={{ ...data, raw: JSON.stringify(raw.map((v) => round(v, 5))), negative: raw.filter((v) => v < 0).length }}>
      <text x={4} y={14} fontSize={FONT} fontWeight={700} fill="#0f172a">
        {head}
      </text>
      {raw.map((v, i) => (
        <rect key={i} data-lot={i} data-neg={v < 0 ? 1 : 0} x={PAD_L + i * dx + 1} y={Math.min(sy(v), sy(0))} width={dx - 2} height={Math.abs(sy(v) - sy(0))} fill={v < 0 ? '#e11d48' : '#0369a1'} />
      ))}
      <line x1={PAD_L} x2={w - 8} y1={sy(0)} y2={sy(0)} stroke="#0f172a" strokeWidth="2" />
      <text x={PAD_L - 4} y={sy(0) + 4} textAnchor="end" fontSize={FONT} fontWeight={700} fill="#0f172a">
        0
      </text>
      <text x={PAD_L - 4} y={sy(lo) + 4} textAnchor="end" fontSize={FONT} fill="#be123c">
        {sgn(lo, 4)}
      </text>
      <text x={PAD_L} y={top + plotH + 16} fontSize={FONT} fill="#334155">
        lot 1
      </text>
      <text x={w - 8} y={top + plotH + 16} textAnchor="end" fontSize={FONT} fill="#334155">
        lot 20
      </text>
    </SvgShell>
  );
};
export const AstM6011ZeroBound: React.FC<VisualProps> = ({ caption, step }) => {
  const W = m6Workshop();
  const show = (k: number) => step === undefined || step >= k;
  return (
    <SvgFigure
      caption={caption}
      stepCount={3}
      notes={
        <>
          {show(1) && (
            <p>
              {uiT('LCL_p ดิบ (CSV): ติดลบ')} <b>{W.lclPNeg}/20</b> lot ({sgn(W.lclPMin, 4)} {uiT('ถึง')} {sgn(W.lclPMax, 4)}) → {uiT('บนกราฟใช้')} <b>LCL = 0</b>
            </p>
          )}
          {show(2) && (
            <p>
              {uiT('LCL_u ดิบ (CSV): ติดลบเพียง')} <b>{W.lclUNeg}/20</b> lot ({sgn(W.lclUNegMin, 4)} {uiT('ถึง')} {sgn(W.lclUNegMax, 4)}) → {uiT('lot เหล่านั้นใช้ 0 · อีก {0} lot LCL > 0 จริง', 20 - W.lclUNeg)}
            </p>
          )}
          {show(3) && (
            <>
              <p>
                LCL = 0 → <b>{uiT('ไม่ตั้งกฎ < LCL')}</b> {uiT('คุมเฉพาะ > UCL · ถ้า LCL > 0 จริงแล้วจุดต่ำกว่า = อาจเป็น Improvement หรือคนตรวจหลุดเกณฑ์')}
              </p>
              <p className="rounded border border-violet-300 bg-violet-50 px-2 py-1">
                {uiT('Laney p′ / u′ Chart: ใช้เมื่อ n ใหญ่มาก (หลายหมื่นชิ้นต่อวัน) จนลิมิตแคบเกินจริงเพราะ Overdispersion — ปรับ Scaling ความแปรปรวนตามข้อมูลจริง (ภาพนี้ไม่คำนวณลิมิต Laney)')}
              </p>
            </>
          )}
        </>
      }
    >
      {show(1) && (
        <ResponsiveSvg
          wide={COLUMN}
          render={(w) => <LclBars w={w} title={uiT('แท่ง LCL ของ p ดิบราย lot ติดลบทั้ง 20 lot')} head={uiT('LCL_p ดิบ ราย lot (แดง = ติดลบ)')} raw={W.P.lclRaw} data={{ chart: 'p' }} />}
        />
      )}
      {show(2) && (
        <ResponsiveSvg
          wide={COLUMN}
          render={(w) => <LclBars w={w} title={uiT('แท่ง LCL ของ u ดิบราย lot ติดลบ 8 จาก 20 lot')} head={uiT('LCL_u ดิบ ราย lot (แดง = ติดลบ)')} raw={W.U.lclRaw} data={{ chart: 'u' }} />}
        />
      )}
    </SvgFigure>
  );
};

/* ========== V10 · M6L3-S01 · AST-M6-012 (full width) ========== */
const Chip: React.FC<{ children: React.ReactNode; tone?: string }> = ({ children, tone = 'border-emerald-500 bg-emerald-50 text-emerald-950' }) => (
  <div className={`rounded-md border-2 px-2 py-1 text-xs sm:text-sm ${tone}`}>{children}</div>
);
export const AstM6012DecisionTree: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const q = 'rounded-lg bg-slate-100 px-3 py-1.5 text-sm font-bold text-slate-900';
  return (
    <SvgFigure caption={caption} mode="stacked" teachingData={false} stepCount={3}>
      <A11yTitle title={uiT('แผนผังตัดสินใจ 3 ขั้น ชนิดข้อมูล โครงสร้างหรือขนาด n และ n คงที่หรือไม่ จบที่ 7 กราฟ')} />
      <div className={q}>{uiT('Step 1 — ข้อมูลเป็นแบบใด?')}</div>
      {show(1) && (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div data-branch="variable" className="space-y-2 rounded-lg border-2 border-sky-400 bg-sky-50/50 p-2">
            <div className="text-sm font-bold text-sky-900">{uiT('Variable — วัดค่าต่อเนื่องมีหน่วย (mm, °C, g, N·m, Ω)')}</div>
            {show(2) && (
              <>
                <div className={q}>{uiT('Step 2 — Subgroup Size n เท่าไร?')}</div>
                <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-3">
                  <Chip>n = 1 → I-MR</Chip>
                  <Chip>n = 2–10 → X̄-R</Chip>
                  <Chip>n &gt; 10 → X̄-S</Chip>
                </div>
                <div className="rounded border border-amber-400 bg-amber-50 px-2 py-1 text-xs text-amber-950 sm:text-sm">
                  {uiT('ข้อยกเว้น: n > 10 แต่มาจากคนละจุด/คนละ stream (16 จุดบนแผ่นเดียว, 12 หัวเครื่อง) → I-MR แยกราย stream')}
                </div>
              </>
            )}
          </div>
          <div data-branch="attribute" className="space-y-2 rounded-lg border-2 border-amber-400 bg-amber-50/50 p-2">
            <div className="text-sm font-bold text-amber-900">{uiT('Attribute — นับ Pass/Fail หรือจำนวนตำหนิ')}</div>
            {show(2) && <div className={q}>{uiT('Step 2 — นับชิ้นเสีย (Defective) หรือจุดตำหนิ (Defect)?')}</div>}
            {show(3) && (
              <>
                <div className={q}>{uiT('Step 3 — ขนาดกลุ่มตัวอย่างคงที่หรือไม่?')}</div>
                <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                  <div className="space-y-1">
                    <div className="text-xs font-bold text-slate-700 sm:text-sm">Defective</div>
                    <Chip>{uiT('n คงที่ → np หรือ p')}</Chip>
                    <Chip>{uiT('n ไม่คงที่ → p เท่านั้น')}</Chip>
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs font-bold text-slate-700 sm:text-sm">Defect</div>
                    <Chip>{uiT('หน่วยคงที่ → c หรือ u')}</Chip>
                    <Chip>{uiT('ไม่คงที่ → u เท่านั้น')}</Chip>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
      {show(3) && (
        <div data-endpoints="" className="flex flex-wrap items-center gap-1.5">
          <span className="text-sm font-bold text-slate-800">{uiT('จบที่ 7 กราฟ:')}</span>
          {['I-MR', 'X̄-R', 'X̄-S', 'p', 'np', 'c', 'u'].map((c) => (
            <span key={c} className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-900 sm:text-sm">
              {c}
            </span>
          ))}
        </div>
      )}
    </SvgFigure>
  );
};

/* ========== V11 · M6L3-S02 · AST-M6-013 (full width) ========== */
export const V11_ROWS = [
  { chart: 'I-MR', type: 'Variable', plot: 'ค่าเดี่ยว (Xᵢ) & Moving Range', n: 'n = 1', formula: 'X̄ ± 2.660·MR̄', example: 'Temp อ่างเคมี, Destructive Pull' },
  { chart: 'X̄-R', type: 'Variable', plot: 'ค่าเฉลี่ย (X̄) & Range (R)', n: 'n = 2–10 (3–5)', formula: 'X̿ ± A₂R̄', example: 'CNC Diameter, Injection Weight' },
  { chart: 'X̄-S', type: 'Variable', plot: 'ค่าเฉลี่ย (X̄) & SD (S)', n: 'n > 10', formula: 'X̿ ± A₃S̄', example: '—' },
  { chart: 'p', type: 'Attribute (Defective)', plot: 'สัดส่วนชิ้นเสีย (pᵢ)', n: 'คงที่ หรือ ไม่คงที่', formula: 'p̄ ± 3√(p̄(1−p̄)/nᵢ)', example: '% Scrap ตรวจ Lot ยอดไม่เท่ากัน' },
  { chart: 'np', type: 'Attribute (Defective)', plot: 'จำนวนชิ้นเสีย (dᵢ)', n: 'ต้องคงที่ 100%', formula: 'np̄ ± 3√(np̄(1−p̄))', example: 'จำนวนชิ้นเสียใน 100 ชิ้น/กะ' },
  { chart: 'c', type: 'Attribute (Defect)', plot: 'จำนวนจุดตำหนิ (cᵢ)', n: 'หน่วยคงที่ 100%', formula: 'c̄ ± 3√c̄', example: 'รอยสีรถ 1 คัน, ตำหนิ PCB รุ่นเดียว' },
  { chart: 'u', type: 'Attribute (Defect)', plot: 'จุดตำหนิต่อหน่วย (uᵢ)', n: 'คงที่ หรือ ไม่คงที่', formula: 'ū ± 3√(ū/nᵢ)', example: 'Solder defects/แผง เมื่อยอดแผงเปลี่ยน' },
];
export const AstM6013Matrix: React.FC<VisualProps> = ({ caption, step }) => {
  const rowShown = (i: number) => step === undefined || step >= (i < 3 ? 1 : 2);
  const label = 'ตารางเลือกคอนโทรลชาร์ท 7 ชนิด ชนิดข้อมูล สิ่งที่พล็อต ขนาดตัวอย่าง สูตรเส้นควบคุม';
  return (
    <SvgFigure caption={caption} mode="stacked" teachingData={false} stepCount={2}>
      <div data-mode="table" role="img" aria-label={uiT(label)} className="hidden md:block">
        <table className="w-full table-fixed border-collapse text-left text-sm">
          <thead>
            <tr className="bg-slate-100 text-slate-900">
              {['Control Chart', 'ชนิดข้อมูล', 'สิ่งที่พล็อต', 'ขนาด n', 'สูตรเส้นควบคุมหลัก', 'ตัวอย่างหน้างาน'].map((h) => (
                <th key={h} className="px-2 py-1.5">
                  {uiT(h)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {V11_ROWS.map(
              (r, i) =>
                rowShown(i) && (
                  <tr key={r.chart} data-row={i} className={`border-b border-slate-200 ${i < 3 ? 'bg-sky-50' : 'bg-amber-50'}`}>
                    <td className="px-2 py-1 font-bold">{r.chart}</td>
                    <td className="px-2 py-1">{r.type}</td>
                    <td className="px-2 py-1">{uiT(r.plot)}</td>
                    <td className="px-2 py-1 font-bold">{uiT(r.n)}</td>
                    <td className="px-2 py-1 font-mono">{r.formula}</td>
                    <td className="px-2 py-1">{uiT(r.example)}</td>
                  </tr>
                ),
            )}
          </tbody>
        </table>
      </div>
      <div data-mode="cards" role="img" aria-label={uiT(label)} className="space-y-1.5 md:hidden">
        {V11_ROWS.map(
          (r, i) =>
            rowShown(i) && (
              <div key={r.chart} data-card={i} className={`rounded-lg border-2 px-2.5 py-1.5 ${i < 3 ? 'border-sky-400 bg-sky-50' : 'border-amber-400 bg-amber-50'}`}>
                <div className="text-sm font-bold text-slate-900">
                  {r.chart} <span className="font-normal text-slate-700">· {r.type}</span>
                </div>
                <div className="text-xs text-slate-800">
                  n: <b>{uiT(r.n)}</b>
                </div>
                <div className="font-mono text-xs text-slate-800">{r.formula}</div>
              </div>
            ),
        )}
        <p className="text-xs text-slate-600">{uiT('ตัวอย่างหน้างานของแต่ละกราฟดูได้ในตารางของบทด้านล่าง')}</p>
      </div>
    </SvgFigure>
  );
};

/* ========== V12 · M6L3-S03 · AST-M6-014 ========== */
type Glyph = 'merge' | 'range' | 'spike' | 'over' | 'loss';
const MiniGlyph: React.FC<{ kind: Glyph; title: string }> = ({ kind, title }) => (
  <svg viewBox="0 0 80 40" className="h-10 w-20 shrink-0" role="img" data-glyph={kind}>
    <title>{title}</title>
    <rect x="0" y="0" width="80" height="40" rx="4" fill="#f1f5f9" />
    {kind === 'merge' && [0, 1, 2, 3, 4].map((i) => <rect key={i} x={6 + i * 14} y={10 + (i % 2) * 8} width={10} height={12} fill="#94a3b8" />)}
    {kind === 'merge' && <rect x="3" y="6" width="74" height="28" fill="none" stroke="#e11d48" strokeWidth="2" strokeDasharray="4 2" />}
    {kind === 'range' && [8, 16, 24, 32, 40, 48, 56, 64, 72].map((x, i) => <circle key={x} cx={x} cy={20} r={3} fill={i === 0 || i === 8 ? '#e11d48' : '#cbd5e1'} />)}
    {kind === 'spike' && (
      <>
        <line x1="4" x2="76" y1="14" y2="14" stroke="#e11d48" strokeDasharray="4 2" />
        <polyline points="6,28 18,27 30,29 42,6 54,28 66,27 76,29" fill="none" stroke="#0369a1" strokeWidth="2" />
      </>
    )}
    {kind === 'over' && (
      <>
        <line x1="4" x2="76" y1="16" y2="16" stroke="#0f172a" strokeDasharray="3 2" />
        <rect x="30" y="4" width="20" height="32" fill="#e11d48" />
      </>
    )}
    {kind === 'loss' && (
      <>
        <polyline points="6,30 20,26 34,22 48,18 62,14 74,10" fill="none" stroke="#0369a1" strokeWidth="2" />
        <polyline points="6,34 62,34 62,6 74,6" fill="none" stroke="#94a3b8" strokeWidth="2" />
      </>
    )}
  </svg>
);
export const V12_MISTAKES: { wrong: string; right: string; glyph: Glyph }[] = [
  { wrong: 'จับข้อมูล n = 1 ของ 5 ชั่วโมงมารวมเป็น 1 Subgroup แล้วใช้ X̄-R', right: 'ผิด Rational Subgroup (R บวมข้ามกะ) → ใช้ I-MR', glyph: 'merge' },
  { wrong: 'ใช้ X̄-R กับ n = 20', right: 'Range ใช้แค่ Max–Min ทิ้ง 18 ตัวกลาง → มักใช้ X̄-S', glyph: 'range' },
  { wrong: 'ใช้ np หรือ c ทั้งที่ยอดตรวจแต่ละวันไม่เท่ากัน', right: 'วันผลิตเยอะจุดพุ่งทะลุ UCL หลอก → ใช้ p หรือ u', glyph: 'spike' },
  { wrong: 'นับตำหนิหลายจุดต่อชิ้น แต่ใส่ np หรือ p', right: 'ค่ารวมเกิน 100% ทันที → นับตำหนิใช้ c / u', glyph: 'over' },
  { wrong: 'วัดด้วย Vernier ได้ตัวเลข แต่บันทึกแค่ Pass/Fail ลง p Chart', right: 'เสียความไวเตือนล่วงหน้า → เก็บเป็น Variable', glyph: 'loss' },
];
export const AstM6014Mistakes: React.FC<VisualProps> = ({ caption, step }) => (
  <SvgFigure caption={caption} teachingData={false} stepCount={5} notes={<p>{uiT('กราฟจิ๋วเป็นภาพเชิงสัญลักษณ์ (illustrative) ไม่ใช่ข้อมูลจริง')}</p>}>
    <div className="space-y-1.5">
      {V12_MISTAKES.map(
        (m, i) =>
          (step === undefined || step >= i + 1) && (
            <div key={i} data-mistake={i + 1} className="flex items-start gap-2 rounded-lg border border-slate-300 bg-white px-2 py-1.5">
              <MiniGlyph kind={m.glyph} title={uiT('ภาพเชิงสัญลักษณ์ ความผิดพลาดข้อ {0}', i + 1)} />
              <div className="min-w-0 text-xs leading-snug sm:text-sm">
                <div className="text-rose-800">
                  <b>{uiT('{0}. ทำผิด:', i + 1)}</b> {uiT(m.wrong)}
                </div>
                <div className="text-emerald-800">
                  <b>{uiT('ควรเป็น:')}</b> {uiT(m.right)}
                </div>
              </div>
            </div>
          ),
      )}
    </div>
  </SvgFigure>
);

/* ========== V13 / V14 · M6L4-S02 / S03 · AST-M6-015 / 016 ========== */
export interface Scen {
  id: string;
  what: string;
  data: string;
  n: string;
  chart: string;
  why: string;
}
export const SCENARIOS: Scen[] = [
  { id: 'SCEN-01', what: 'Chemical Bath Temp, 1 reading/4hr', data: 'Variable', n: 'n = 1', chart: 'I-MR', why: 'วัดทีละค่า' },
  { id: 'SCEN-02', what: 'CNC Shaft OD, 5 parts/hr', data: 'Variable', n: 'n = 5 (2–10)', chart: 'X̄-R', why: 'กลุ่มย่อย 2–10' },
  { id: 'SCEN-03', what: 'Wafer Oxide Thickness, 16 จุดต่อแผ่น', data: 'Variable', n: '16 จุด/แผ่น (คนละตำแหน่ง)', chart: 'I-MR ของค่าเฉลี่ยต่อ wafer', why: 'ไม่รวม 16 จุดเป็น subgroup ของ X̄-S' },
  { id: 'SCEN-04', what: 'PCB Solder Defects, 8–20 panels', data: 'Attribute Defects', n: 'ขนาดเปลี่ยน', chart: 'u', why: 'นับตำหนิ + หน่วยไม่คงที่' },
  { id: 'SCEN-05', what: 'Fixed 100 Motors/Shift, Pass/Fail', data: 'Attribute Defective', n: 'n = 100 คงที่', chart: 'np (p ก็ได้)', why: 'นับชิ้นเสีย + n คงที่' },
  { id: 'SCEN-06', what: 'Incoming Brackets % Defective, Lot n = 80..250', data: 'Attribute Defective', n: 'n เปลี่ยน', chart: 'p', why: 'นับชิ้นเสีย + n ไม่คงที่' },
  { id: 'SCEN-07', what: 'Paint Scratches per 1 Car Body', data: 'Attribute Defects', n: 'หน่วยคงที่ (รถ 1 คัน)', chart: 'c', why: 'นับตำหนิ + หน่วยคงที่' },
  { id: 'SCEN-08', what: 'Destructive Weld Pull-Force, 1 part/shift', data: 'Variable', n: 'n = 1', chart: 'I-MR', why: 'ทดสอบทำลาย ได้ทีละค่า' },
  { id: 'SCEN-09', what: '12-Spindle Hole Size, หัวละ 1 ค่า ทุก 2 ชม.', data: 'Variable', n: '12 stream × 1 ค่า', chart: 'I-MR แยกราย Spindle (12 stream)', why: 'คนละ stream ไม่รวมเป็น subgroup เดียว (หรือ Group Chart)' },
  { id: 'SCEN-10', what: 'Plastic Cover Weight, 4 parts/hr', data: 'Variable', n: 'n = 4 (2–10)', chart: 'X̄-R', why: 'กลุ่มย่อย 2–10' },
];
const WaferExtra: React.FC = () => (
  <div data-wafer="" className="mt-1 flex items-center gap-2 rounded border border-sky-300 bg-sky-50 px-2 py-1">
    <svg viewBox="0 0 44 44" className="h-11 w-11 shrink-0" role="img">
      <title>{uiT('เวเฟอร์ 1 แผ่นมี 16 จุดวัด')}</title>
      <circle cx="22" cy="22" r="20" fill="#e0f2fe" stroke="#0369a1" />
      {Array.from({ length: 16 }, (_, i) => {
        const r = i < 8 ? 14 : 7;
        const a = (i % 8) * (Math.PI / 4) + (i < 8 ? 0 : Math.PI / 8);
        return <circle key={i} cx={22 + r * Math.cos(a)} cy={22 + r * Math.sin(a)} r="1.8" fill="#0369a1" />;
      })}
    </svg>
    <div className="min-w-0 text-xs leading-snug text-sky-950 sm:text-sm">
      {uiT('① ค่าเฉลี่ย 16 จุด → 1 ค่าต่อ wafer →')} <b>I-MR</b>
      <br />{uiT('② ความแปรปรวนภายใน wafer →')} <b>{uiT('chart แยกอีกอัน')}</b>
    </div>
  </div>
);
const ScenarioRows: React.FC<{ from: number; step?: number; title: string }> = ({ from, step, title }) => (
  <div className="space-y-1.5">
    <A11yTitle title={uiT(title)} />
    {SCENARIOS.slice(from, from + 5).map(
      (s, i) =>
        (step === undefined || step >= i + 1) && (
          <div key={s.id} data-scen={s.id} className="rounded-lg border border-slate-300 bg-white px-2 py-1.5">
            <div className="text-xs font-bold text-slate-900 sm:text-sm">
              {s.id} · {uiT(s.what)}
            </div>
            <div className="mt-0.5 flex flex-wrap items-center gap-1 text-xs sm:text-sm">
              <span className="rounded bg-slate-100 px-1.5 py-0.5">{s.data}</span>
              <span aria-hidden="true">→</span>
              <span className="rounded bg-slate-100 px-1.5 py-0.5">{uiT(s.n)}</span>
              <span aria-hidden="true">→</span>
              <span className="rounded bg-emerald-600 px-1.5 py-0.5 font-bold text-white">{uiT(s.chart)}</span>
            </div>
            <div className="text-xs text-slate-600 sm:text-sm">{uiT('เหตุผล:')} {uiT(s.why)}</div>
            {s.id === 'SCEN-03' && <WaferExtra />}
          </div>
        ),
    )}
  </div>
);
export const AstM6015Scen1to5: React.FC<VisualProps> = ({ caption, step }) => (
  <SvgFigure caption={caption} teachingData={false} stepCount={5}>
    <ScenarioRows from={0} step={step} title="เฉลยสถานการณ์ 1 ถึง 5 ชนิดข้อมูล ขนาด n และกราฟที่เลือก" />
  </SvgFigure>
);
export const AstM6016Scen6to10: React.FC<VisualProps> = ({ caption, step }) => (
  <SvgFigure caption={caption} teachingData={false} stepCount={5}>
    <ScenarioRows from={5} step={step} title="เฉลยสถานการณ์ 6 ถึง 10 ชนิดข้อมูล ขนาด n และกราฟที่เลือก" />
  </SvgFigure>
);

/* ========== V15 · M6L4-S05 · AST-M6-017 (full width) ========== */
export const AstM6017WorkshopB: React.FC<VisualProps> = ({ caption, step }) => {
  const W = m6Workshop();
  const show = (k: number) => step === undefined || step >= k;
  const cell = 'border border-slate-300 px-2 py-1';
  return (
    <SvgFigure
      caption={caption}
      mode="stacked"
      teachingData={false}
      stepCount={4}
      notes={
        <>
          {show(2) && (
            <p>
              p: p̄ = {W.sumD}/{W.sumN} = <b>{f4(W.P.pbar)}</b> · LOT-12 p = {f4(W.P.p[W.i12])} &gt; UCL {f4(W.P.ucl[W.i12])} → {uiT('ตัด LOT-12 แล้ว p̄ revised =')}{' '}
              <b>{(W.pRevised).toFixed(5)}</b> · {uiT('เหลือจุดหลุด {0} จุด', W.revisedOoc)}
            </p>
          )}
          {show(4) && (
            <p>
              u: ū = {W.sumC}/{W.sumN} = <b>{(W.U.ubar).toFixed(5)}</b> · LOT-17 u = {f4(W.U.u[W.i17])} &gt; UCL {f4(W.U.ucl[W.i17])} · {uiT('แต่ LOT-17 p = {0} อยู่ในการควบคุมของ p chart', f4(W.P.p[W.i17]))}
            </p>
          )}
        </>
      }
    >
      <ResponsiveSvg
        wide={STACKED}
        mid={STACKED_MID}
        render={(w) => (
          <AttributeChart
            w={w}
            title={uiT('p chart เวิร์กช็อป 20 lot ลิมิตขั้นบันได LOT-12 เกิน UCL')}
            points={W.P.p}
            cl={W.P.pbar}
            ucl={W.P.ucl}
            lclRaw={W.P.lclRaw}
            headLines={[uiT('p Chart — ลิมิตขั้นบันได, LCL ปัดเป็น 0')]}
            xLabels={lotLabels}
            oocLabel={(i) => M6_CSV[i].lot}
            step={sub(step, 1)}
            plotH={110}
            data={{ chart: 'p', source: 'workshop_m6_attribute_inspection.csv' }}
          />
        )}
      />
      {show(3) && (
        <ResponsiveSvg
          wide={STACKED}
          mid={STACKED_MID}
          render={(w) => (
            <AttributeChart
              w={w}
              title={uiT('u chart เวิร์กช็อป 20 lot ลิมิตขั้นบันได LOT-17 เกิน UCL')}
              points={W.U.u}
              cl={W.U.ubar}
              ucl={W.U.ucl}
              lclRaw={W.U.lclRaw}
              headLines={[uiT('u Chart — ลิมิตขั้นบันได')]}
              xLabels={lotLabels}
              oocLabel={(i) => M6_CSV[i].lot}
              step={sub(step, 3)}
              plotH={110}
              data={{ chart: 'u', source: 'workshop_m6_attribute_inspection.csv' }}
            />
          )}
        />
      )}
      {show(4) && (
        <div className="space-y-1">
          <table data-zero-bound="" className="w-full table-fixed border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-100 text-slate-900">
                <th className="px-2 py-1">Zero-Bound</th>
                <th className="px-2 py-1">{uiT('LCL_p ดิบ')}</th>
                <th className="px-2 py-1">{uiT('LCL_u ดิบ')}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={cell}>{uiT('lot ที่ติดลบ')}</td>
                <td className={`${cell} font-bold`} data-lcl-p-neg={W.lclPNeg}>
                  {W.lclPNeg}/20
                </td>
                <td className={`${cell} font-bold`} data-lcl-u-neg={W.lclUNeg}>
                  {W.lclUNeg}/20
                </td>
              </tr>
              <tr>
                <td className={cell}>{uiT('ช่วงค่าติดลบ')}</td>
                <td className={cell}>
                  {sgn(W.lclPMin, 4)} … {sgn(W.lclPMax, 4)}
                </td>
                <td className={cell}>
                  {sgn(W.lclUNegMin, 4)} … {sgn(W.lclUNegMax, 4)}
                </td>
              </tr>
              <tr>
                <td className={cell}>{uiT('บนกราฟ')}</td>
                <td className={cell}>{uiT('ปัดเป็น 0 ทุก lot')}</td>
                <td className={cell}>{uiT('ปัดเป็น 0 เฉพาะ {0} lot', W.lclUNeg)}</td>
              </tr>
            </tbody>
          </table>
          <p className="text-xs text-slate-700 sm:text-sm">
            {uiT('เงื่อนไข n·p̄ ≥ 5: ข้อมูลชุดนี้ n·p̄ ≈ {0}–{1} ผ่านเพียง', W.npMin.toFixed(1), W.npMax.toFixed(1))} <b>{W.npPass}/20</b> {uiT('lot → เส้น p Chart เป็นค่าประมาณหยาบ')}
          </p>
        </div>
      )}
    </SvgFigure>
  );
};

/* ========== V16 · M6L4-S06 · AST-M6-018 ========== */
export const V16_FIELDS = ['CTQ', 'เครื่องมือวัด', 'Chart Type', 'Subgroup n', 'ความถี่ (Sampling Frequency)', 'กฎ Mandatory + Optional Rules', 'Reaction Plan'];
export const AstM6018ControlPlan: React.FC<VisualProps> = ({ caption, step }) => (
  <SvgFigure caption={caption} teachingData={false} stepCount={7}>
    <A11yTitle title={uiT('ผังลูกศร 7 ช่องของ Control Plan จาก CTQ ถึง Reaction Plan')} />
    <div className="space-y-0.5">
      {V16_FIELDS.map(
        (f, i) =>
          (step === undefined || step >= i + 1) && (
            <React.Fragment key={f}>
              {i > 0 && (
                <div className="text-center text-sm font-bold text-slate-500" aria-hidden="true">
                  ↓
                </div>
              )}
              <div data-field={i + 1} className={`rounded-lg border-2 px-3 py-1 text-sm font-bold ${i === 6 ? 'border-rose-400 bg-rose-50 text-rose-950' : 'border-sky-400 bg-sky-50 text-sky-950'}`}>
                {i + 1}. {uiT(f)}
              </div>
            </React.Fragment>
          ),
      )}
    </div>
  </SvgFigure>
);

/* ========== V17 · M6L4-S07 · AST-M6-019 ========== */
export const AstM6019Summary: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  return (
    <SvgFigure caption={caption} teachingData={false} stepCount={2}>
      <A11yTitle title={uiT('สรุป Module 6 กราฟ 7 ชนิด และลูกศรไป Module 7')} />
      {show(1) && (
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {[
            ['I-MR', 'Variable'],
            ['X̄-R', 'Variable'],
            ['X̄-S', 'Variable'],
            ['p', 'Defective'],
            ['np', 'Defective'],
            ['c', 'Defect'],
            ['u', 'Defect'],
          ].map(([c, t]) => (
            <div key={c} data-chart-card={c} className={`rounded-lg border-2 px-2 py-1 text-center ${t === 'Variable' ? 'border-sky-400 bg-sky-50' : 'border-amber-400 bg-amber-50'}`}>
              <div className="text-sm font-bold text-slate-900">{c}</div>
              <div className="text-xs text-slate-700">{t}</div>
            </div>
          ))}
        </div>
      )}
      {show(2) && (
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-slate-500" aria-hidden="true">
            →
          </span>
          <div data-next="" className="flex-1 rounded-lg border-2 border-emerald-500 bg-emerald-50 px-3 py-1.5 text-emerald-950">
            <div className="text-sm font-bold">Module 7: SPC for Manufacturing Process</div>
            <div className="text-xs sm:text-sm">Roadmap · Sampling Plan · Machining/Assembly/Injection/Stamping · Escalation &amp; LPA</div>
          </div>
        </div>
      )}
    </SvgFigure>
  );
};

/* ---------- step cues for narration_beats.json: step k → { cue, seg } (seg = index in ttsCleanTh.split(', ')) ---------- */
export const M6_STEP_CUES: Record<string, { cue: string; seg: number }[]> = {
  'M6L1-S01': [
    { cue: 'จุดข้อมูล 10 วัน (p และ np)', seg: 1 },
    { cue: 'เส้น CL', seg: 1 },
    { cue: 'ลิมิต: p ขั้นบันได / np เส้นตรง', seg: 1 },
    { cue: 'ไฮไลต์เตือนหลอก + ซ่อนของเสีย', seg: 1 },
  ],
  'M6L1-S02': [
    { cue: '(ก) ตัวอย่าง Variable Data', seg: 0 },
    { cue: 'n = 1 → I-MR', seg: 1 },
    { cue: 'n = 2–10 → X̄-R', seg: 2 },
    { cue: 'n > 10 → X̄-S', seg: 3 },
  ],
  'M6L1-S05': [
    { cue: 'จุดข้อมูล n = 15', seg: 0 },
    { cue: 'R ใช้แค่ 2 จุด', seg: 1 },
    { cue: 'S ใช้ทุกจุด + ค่าคงที่ A3 B3 B4 c4', seg: 1 },
  ],
  'M6L1-S06': [
    { cue: 'ตารางค่าคงที่ (n = 2, E2)', seg: 0 },
    { cue: 'เน้น n = 5', seg: 1 },
    { cue: 'เน้น n = 15 + กราฟ B3', seg: 2 },
  ],
  'M6L2-S01': [
    { cue: 'Vernier → ตัวเลข', seg: 0 },
    { cue: 'Go/No-Go → Pass/Fail', seg: 0 },
    { cue: 'แท่งจำนวนตัวอย่างเชิงคุณภาพ', seg: 0 },
  ],
  'M6L2-S02': [
    { cue: 'PCB 1 แผ่น 5 จุด', seg: 1 },
    { cue: '1 Defective → p/np', seg: 2 },
    { cue: '5 Defects → c/u', seg: 3 },
    { cue: 'Binomial vs Poisson + ≠ 500%', seg: 3 },
  ],
  'M6L2-S03': [
    { cue: 'p chart: จุด + CL', seg: 0 },
    { cue: 'p chart: ลิมิตขั้นบันได + LOT-12', seg: 0 },
    { cue: 'np chart: จุด + CL (n คงที่)', seg: 1 },
    { cue: 'np chart: ลิมิตเส้นตรง', seg: 1 },
  ],
  'M6L2-S04': [
    { cue: 'c chart: จุด + CL', seg: 0 },
    { cue: 'c chart: ลิมิตเส้นตรง', seg: 0 },
    { cue: 'u chart: จุด + CL', seg: 1 },
    { cue: 'u chart: ลิมิตขั้นบันได + LOT-17', seg: 1 },
  ],
  'M6L2-S05': [
    { cue: 'LCL_p ดิบติดลบ 20/20', seg: 0 },
    { cue: 'LCL_u ดิบติดลบ 8/20', seg: 0 },
    { cue: 'กฎ LCL = 0 + กล่อง Laney', seg: 0 },
  ],
  'M6L3-S01': [
    { cue: 'Step 1 Variable / Attribute', seg: 1 },
    { cue: 'Step 2 ขนาด n / Defective-Defect', seg: 2 },
    { cue: 'Step 3 n คงที่หรือไม่ → 7 กราฟ', seg: 3 },
  ],
  'M6L3-S02': [
    { cue: 'แถว Variable 3 กราฟ', seg: 0 },
    { cue: 'แถว Attribute 4 กราฟ', seg: 0 },
  ],
  'M6L3-S03': [
    { cue: 'ข้อ 1 n = 1 ยัดเป็น subgroup', seg: 1 },
    { cue: 'ข้อ 2 X̄-R กับ n = 20', seg: 1 },
    { cue: 'ข้อ 3 np/c กับยอดไม่เท่า', seg: 1 },
    { cue: 'ข้อ 4 ตำหนิหลายจุดใส่ np/p', seg: 1 },
    { cue: 'ข้อ 5 Vernier แต่บันทึก Pass/Fail', seg: 1 },
  ],
  'M6L4-S02': [1, 2, 3, 4, 5].map((k) => ({ cue: `SCEN-0${k}`, seg: k - 1 })),
  'M6L4-S03': [6, 7, 8, 9, 10].map((k) => ({ cue: `SCEN-${String(k).padStart(2, '0')}`, seg: k - 6 })),
  'M6L4-S05': [
    { cue: 'p chart ลิมิตขั้นบันได', seg: 0 },
    { cue: 'LOT-12 หลุด + p̄ revised', seg: 0 },
    { cue: 'u chart ลิมิตขั้นบันได', seg: 1 },
    { cue: 'LOT-17 หลุด + ตาราง Zero-Bound', seg: 1 },
  ],
  'M6L4-S06': V16_FIELDS.map((f) => ({ cue: f, seg: 0 })),
  'M6L4-S07': [
    { cue: 'การ์ด 7 กราฟ', seg: 0 },
    { cue: 'ลูกศรไป Module 7', seg: 0 },
  ],
};
