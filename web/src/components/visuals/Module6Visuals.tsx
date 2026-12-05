import React from 'react';
import { SpcChartResponsive, makeSubgroups, mean, range } from './kit/SpcChart';
import { SvgFigure } from './kit/SvgFigure';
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
            X̄ = <b>{f2(xbar)}</b>, MR̄ = <b>{f2(mrbar)}</b> (MRᵢ = |Xᵢ − Xᵢ₋₁|, {mr.length} ค่า) · σ̂ = MR̄ / d₂ = {f2(mrbar)} / {D2_N2.toFixed(3)} ={' '}
            {f2(mrbar / D2_N2)}
          </p>
          <p>
            I: UCL/LCL = X̄ ± E₂·MR̄ = {f2(xbar)} ± {E2.toFixed(3)} × {f2(mrbar)} → <b>{f2(uclI)}</b> / <b>{f2(lclI)}</b> · MR: UCL = D₄·MR̄ ={' '}
            {D4_N2.toFixed(3)} × {f2(mrbar)} = <b>{f2(uclMr)}</b>, LCL = D₃·MR̄ = <b>0</b> (ไม่ติดลบ)
          </p>
        </>
      }
    >
      <SpcChartResponsive
        title={`I chart ค่าเดี่ยว ${x.length} จุด พร้อม CL UCL LCL จาก E2 คูณ MR bar`}
        points={x}
        cl={xbar}
        ucl={uclI}
        lcl={lclI}
        captionLines={['I chart — ค่าเดี่ยวทีละจุด']}
        plotHeight={120}
        wideWidth={STACKED_WIDE}
        midWidth={560}
        widePlotHeight={120}
        step={step}
        method="imr:i"
        rawData={x}
      />
      <SpcChartResponsive
        title="MR chart ผลต่างของจุดติดกัน LCL เท่ากับศูนย์"
        points={mr}
        cl={mrbar}
        ucl={uclMr}
        lcl={lclMr}
        yDomain={[0, mrTop]}
        slots={x.length}
        firstSlot={1}
        captionLines={['MR chart — ผลต่างจุดติดกัน (แกน x เดียวกัน)']}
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
            {V8_SUBGROUPS.length} กลุ่มย่อย (n = 5): X̿ = <b>{f3(xbb)}</b>, R̄ = <b>{f3(rbar)}</b> · X̄: UCL/LCL = X̿ ± A₂R̄ = {f3(xbb)} ±{' '}
            {A2_N5.toFixed(3)} × {f3(rbar)} → <b>{f3(uclX)}</b> / <b>{f3(lclX)}</b>
          </p>
          <p>
            R: UCL = D₄R̄ = {D4_N5.toFixed(3)} × {f3(rbar)} = <b>{f3(uclR)}</b>, LCL = D₃R̄ = <b>0</b> (D₃ = 0 เมื่อ n ≤ 6 → เส้นไม่สมมาตรรอบ R̄)
          </p>
        </>
      }
    >
      <SpcChartResponsive
        title={`กราฟ X bar ของ ${V8_SUBGROUPS.length} กลุ่มย่อย ขนาด 5 ชิ้น`}
        points={xbars}
        cl={xbb}
        ucl={uclX}
        lcl={lclX}
        decimals={3}
        captionLines={['X̄ chart — ค่าเฉลี่ยกลุ่มย่อย (n = 5)']}
        plotHeight={120}
        wideWidth={STACKED_WIDE}
        midWidth={560}
        widePlotHeight={120}
        step={step}
        method="xbar-r:xbar"
        rawData={V8_SUBGROUPS}
      />
      <SpcChartResponsive
        title="R chart ช่วงกว้างในกลุ่มย่อย LCL เท่ากับศูนย์"
        points={ranges}
        cl={rbar}
        ucl={uclR}
        lcl={lclR}
        decimals={3}
        yDomain={[0, rTop]}
        captionLines={['R chart — ช่วงกว้างในกลุ่ม (แกน x เดียวกัน)']}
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
