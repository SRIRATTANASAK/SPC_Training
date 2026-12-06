import React from 'react';
import katex from 'katex';
import {
  SpcChartResponsive,
  individualsLimits,
  longestRunOneSide,
  longestTrend,
  makeSubgroups,
  mean,
  range,
} from './kit/SpcChart';
import { SvgFigure } from './kit/SvgFigure';

// ---------------------------------------------------------------------------
// Module 5 static visuals (PILOT-VISUALS-2026-12-05, V1–V6)
// All series below are teaching data ("ข้อมูลตัวอย่างเพื่อการสอน").
// Every CL / UCL / LCL is computed from the plotted points at render time.
// ---------------------------------------------------------------------------

export interface VisualProps {
  caption: string;
  step?: number;
}

/* Control chart constants for n = 5 — from M5L2-S03 / M6L1-S06 */
const A2_N5 = 0.577;

const COLUMN_WIDE = 380;
const tex = (s: string) => ({ __html: katex.renderToString(s, { throwOnError: false }) });
const f2 = (v: number) => v.toFixed(2);

/* ---------------- V1 · M5L2-S01 · AST-M5-005 ---------------- */
export const V1_POINTS = [
  50.2, 49.6, 50.5, 49.9, 50.8, 49.4, 50.1, 50.6, 49.7, 50.0, 49.2, 50.4, 50.9, 49.8, 50.3, 49.5, 50.7, 50.0, 49.3, 50.2, 50.6,
  49.9, 50.1, 49.4, 50.8, 49.7, 50.3, 50.0, 49.6, 50.4,
];

export const AstM5005ChartAnatomy: React.FC<VisualProps> = ({ caption, step }) => {
  const L = individualsLimits(V1_POINTS);
  return (
    <SvgFigure
      caption={caption}
      notes={
        <>
          <p>
            แถบ <b>C / B / A</b> กว้างเท่ากันแถบละ 1σ (σ = SD ของจุดตัวอย่าง = {f2(L.sigma)}) · ตัวเลข % คือ{' '}
            <b>โอกาสที่จุดตกในโซน</b> (สองฝั่งรวมกัน) ไม่ใช่ความกว้างของโซน
          </p>
          <p>
            ภายใน UCL–LCL (±3σ) = <b>99.73%</b> · นอกเส้น = <b>0.27%</b> (ประมาณ <b>1 ใน 370</b> จุด)
          </p>
        </>
      }
    >
      <SpcChartResponsive
        title={`แผนภูมิควบคุมตัวอย่าง ${V1_POINTS.length} จุด พร้อมเส้น CL UCL LCL และแถบโซน C B A`}
        points={V1_POINTS}
        cl={L.cl}
        ucl={L.ucl}
        lcl={L.lcl}
        zones
        zoneLabels={{ c: 'C 68.27%', b: 'B 27.18%', a: 'A 4.28%' }}
        captionLines={['% = โอกาสที่จุดตกในโซน']}
        plotHeight={170}
        wideWidth={COLUMN_WIDE}
        widePlotHeight={170}
        step={step}
        method="individuals-sd"
        rawData={V1_POINTS}
      />
    </SvgFigure>
  );
};

/* ---------------- V2 · M5L2-S02 · AST-M5-006 ---------------- */
export const V2_POINTS = [50.4, 50.9, 50.2, 50.7, 51.1, 50.5, 50.8, 50.3, 50.6, 51.0, 50.4, 50.7, 52.6, 50.5, 50.9, 50.2, 50.8, 51.2, 50.6, 50.4];
/** customer drawing spec for the teaching example (given, not computed) */
export const V2_SPEC = { lsl: 48.5, usl: 51.0 };
const OOC_COLOR = '#e11d48';
const OOS_COLOR = '#d97706';

export const AstM5006ControlVsSpec: React.FC<VisualProps> = ({ caption, step }) => {
  const L = individualsLimits(V2_POINTS);
  const all = [...V2_POINTS, L.ucl, L.lcl, V2_SPEC.lsl, V2_SPEC.usl];
  const pad = (Math.max(...all) - Math.min(...all)) * 0.06;
  const yDomain: [number, number] = [Math.min(...all) - pad, Math.max(...all) + pad];
  const ooc = V2_POINTS.filter((v) => v > L.ucl || v < L.lcl).length;
  const oos = V2_POINTS.filter((v) => v > V2_SPEC.usl || v < V2_SPEC.lsl).length;
  return (
    <SvgFigure
      caption={caption}
      notes={
        <>
          <p>
            ทั้งสองแผงคือ <b>ค่าชิ้นงานเดี่ยวชุดเดียวกัน</b> ({V2_POINTS.length} ชิ้น, สเกล I-chart) · ซ้าย CL = X̄ ของจุด, UCL/LCL = X̄ ± 3σ
            (σ = SD ของจุด) · ขวา LSL/USL = สเปกจาก Drawing
          </p>
          <p className="flex flex-wrap gap-x-4 gap-y-1">
            <span>
              <span className="mr-1 inline-block h-2.5 w-2.5 rounded-full align-middle" style={{ background: OOC_COLOR }} />
              หลุดลิมิตควบคุม {ooc} จุด → สัญญาณ special cause
            </span>
            <span>
              <span className="mr-1 inline-block h-2.5 w-2.5 rounded-full align-middle" style={{ background: OOS_COLOR }} />
              หลุดสเปก {oos} ชิ้น → ของเสีย
            </span>
          </p>
          <p>
            ห้ามวาด <b>USL/LSL</b> แทน <b>UCL/LCL</b> บนแกนเดียวกัน — สองเส้นนี้ตอบคนละคำถาม
          </p>
        </>
      }
    >
      <SpcChartResponsive
        title="แผงซ้าย ค่าชิ้นงานเดี่ยวกับลิมิตควบคุมที่คำนวณจากกระบวนการ"
        points={V2_POINTS}
        cl={L.cl}
        ucl={L.ucl}
        lcl={L.lcl}
        yDomain={yDomain}
        pointColor={(v) => (v > L.ucl || v < L.lcl ? OOC_COLOR : undefined)}
        captionLines={['ซ้าย: ลิมิตควบคุม (Voice of Process)']}
        plotHeight={120}
        wideWidth={COLUMN_WIDE}
        widePlotHeight={110}
        step={step}
        method="individuals-sd"
        rawData={V2_POINTS}
      />
      <SpcChartResponsive
        title="แผงขวา ค่าชิ้นงานเดี่ยวชุดเดียวกันกับสเปกลูกค้า LSL USL"
        points={V2_POINTS}
        specLines={V2_SPEC}
        yDomain={yDomain}
        pointColor={(v) => (v > V2_SPEC.usl || v < V2_SPEC.lsl ? OOS_COLOR : undefined)}
        captionLines={['ขวา: สเปกลูกค้า (Voice of Customer)']}
        plotHeight={120}
        wideWidth={COLUMN_WIDE}
        widePlotHeight={110}
        step={step}
        method="spec"
        rawData={{ points: V2_POINTS, spec: V2_SPEC }}
      />
    </SvgFigure>
  );
};

/* ---------------- V3 · M5L2-S03 · AST-M5-007 ---------------- */
const V3_N = 5;
export const V3_SUBGROUPS = makeSubgroups(31, 12, V3_N, () => 50, 0.5);
const CONSTANTS_TABLE = [
  { n: 2, a2: '1.880', d3: '0', d4: '3.267', d2: '1.128' },
  { n: 3, a2: '1.023', d3: '0', d4: '2.574', d2: '1.693' },
  { n: 4, a2: '0.729', d3: '0', d4: '2.282', d2: '2.059' },
  { n: 5, a2: '0.577', d3: '0', d4: '2.114', d2: '2.326' },
];

export const AstM5007LimitCalc: React.FC<VisualProps> = ({ caption, step }) => {
  const xbars = V3_SUBGROUPS.map(mean);
  const ranges = V3_SUBGROUPS.map(range);
  const xbb = mean(xbars);
  const rbar = mean(ranges);
  const ucl = xbb + A2_N5 * rbar;
  const lcl = xbb - A2_N5 * rbar;
  return (
    <SvgFigure caption={caption} mode="stacked">
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        <div className="rounded-lg border border-sky-200 bg-sky-50/70 p-3 text-sm lg:col-span-3">
          <div className="mb-1 text-xs font-bold text-sky-900">สูตรเส้นควบคุม X̄-R</div>
          <div className="space-y-1.5 overflow-x-auto">
            <div dangerouslySetInnerHTML={tex('\\text{CL}_{\\bar X} = \\bar{\\bar{x}}')} />
            <div dangerouslySetInnerHTML={tex('\\text{UCL}_{\\bar X} = \\bar{\\bar{x}} + A_2\\bar R')} />
            <div dangerouslySetInnerHTML={tex('\\text{LCL}_{\\bar X} = \\bar{\\bar{x}} - A_2\\bar R')} />
            <div dangerouslySetInnerHTML={tex('\\text{UCL}_R = D_4\\bar R,\\; \\text{LCL}_R = D_3\\bar R')} />
          </div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 lg:col-span-4">
          <div className="mb-1 text-xs font-bold text-slate-800">ค่าคงที่มาตรฐาน (AIAG SPC)</div>
          <table className="w-full text-center text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-300 text-slate-700">
                <th className="py-1">n</th>
                <th>A2</th>
                <th>D3</th>
                <th>D4</th>
                <th>d2</th>
              </tr>
            </thead>
            <tbody className="font-mono">
              {CONSTANTS_TABLE.map((r) => (
                <tr key={r.n} className={r.n === V3_N ? 'bg-amber-100 font-bold text-amber-950' : 'text-slate-700'}>
                  <td className="py-1">{r.n}</td>
                  <td>{r.a2}</td>
                  <td>{r.d3}</td>
                  <td>{r.d4}</td>
                  <td>{r.d2}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-2 rounded bg-white p-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
            จากจุดตัวอย่าง {V3_SUBGROUPS.length} กลุ่ม (n = {V3_N}): X̿ = <b>{f2(xbb)}</b>, R̄ = <b>{f2(rbar)}</b>
            <br />
            UCL = {f2(xbb)} + {A2_N5.toFixed(3)} × {f2(rbar)} = <b>{f2(ucl)}</b>
            <br />
            LCL = {f2(xbb)} − {A2_N5.toFixed(3)} × {f2(rbar)} = <b>{f2(lcl)}</b>
          </div>
        </div>
        <div className="min-w-0 lg:col-span-5">
          <SpcChartResponsive
            title={`กราฟ X bar ของกลุ่มย่อยตัวอย่าง ${V3_SUBGROUPS.length} กลุ่ม พร้อม UCL CL LCL ที่คำนวณจาก A2 คูณ R bar`}
            points={xbars}
            cl={xbb}
            ucl={ucl}
            lcl={lcl}
            captionLines={[`กราฟ X̄ ผลลัพธ์ (n = ${V3_N})`]}
            plotHeight={150}
            wideWidth={400}
            widePlotHeight={150}
            step={step}
            method="xbar-r:xbar"
            rawData={V3_SUBGROUPS}
          />
        </div>
      </div>
    </SvgFigure>
  );
};

/* ---------------- V4 · M5L3-S02 · AST-M5-010 ---------------- */
export const V4_SHIFT = [49.8, 50.3, 49.6, 50.1, 49.9, 50.4, 49.7, 50.2, 49.5, 50.0, 49.8, 49.6, 50.9, 51.2, 50.8, 51.1, 50.7, 51.3, 50.9, 51.0];
export const V4_TREND = [50.1, 49.7, 50.3, 49.8, 50.2, 49.9, 50.4, 49.6, 49.8, 50.0, 50.3, 50.6, 50.9, 50.5, 50.1, 49.8, 50.2, 49.9, 50.3, 50.0];

export const AstM5010ShiftTrend: React.FC<VisualProps> = ({ caption, step }) => {
  const Ls = individualsLimits(V4_SHIFT);
  const run = longestRunOneSide(V4_SHIFT, Ls.cl);
  const Lt = individualsLimits(V4_TREND);
  const tr = longestTrend(V4_TREND);
  return (
    <SvgFigure
      caption={caption}
      notes={
        <p>
          เกณฑ์ในบท: <b>shift</b> = จุดติดกันข้างเดียวของ CL 8 จุด (AIAG ใช้ 7) · <b>trend</b> = จุดไต่ทิศเดียวต่อเนื่อง 6 จุด (AIAG ใช้ 7) ·
          ภาพนี้วาด shift {run.len} จุด และ trend {tr.len} จุด
        </p>
      }
    >
      <SpcChartResponsive
        title={`กราฟตัวอย่าง shift มี ${run.len} จุดติดกันอยู่ข้างเดียวของ CL`}
        points={V4_SHIFT}
        cl={Ls.cl}
        ucl={Ls.ucl}
        lcl={Ls.lcl}
        highlight={{ from: run.from, to: run.to, label: `${run.len} จุดติดกัน${run.side > 0 ? 'เหนือ' : 'ใต้'} CL` }}
        pointColor={(_, i) => (i >= run.from && i <= run.to ? '#d97706' : undefined)}
        captionLines={['(ก) Shift — กระโดดเปลี่ยนระดับ']}
        plotHeight={120}
        wideWidth={COLUMN_WIDE}
        widePlotHeight={110}
        step={step}
        method="individuals-sd"
        rawData={V4_SHIFT}
      />
      <SpcChartResponsive
        title={`กราฟตัวอย่าง trend มี ${tr.len} จุดไต่ขึ้นต่อเนื่อง`}
        points={V4_TREND}
        cl={Lt.cl}
        ucl={Lt.ucl}
        lcl={Lt.lcl}
        highlight={{ from: tr.from, to: tr.to, label: `${tr.len} จุด${tr.dir > 0 ? 'ไต่ขึ้น' : 'ลดลง'}ต่อเนื่อง` }}
        pointColor={(_, i) => (i >= tr.from && i <= tr.to ? '#d97706' : undefined)}
        captionLines={['(ข) Trend — เอียงต่อเนื่อง']}
        plotHeight={120}
        wideWidth={COLUMN_WIDE}
        widePlotHeight={110}
        step={step}
        method="individuals-sd"
        rawData={V4_TREND}
      />
    </SvgFigure>
  );
};

/* ---------------- V5 · M5L3-S03 · AST-M5-011 ---------------- */
export const V5_CYCLIC = makeSubgroups(57, 20, 5, (i) => 50 + 0.22 * Math.sin((2 * Math.PI * i) / 8), 0.22);
export const V5_MIXTURE = makeSubgroups(73, 20, 5, (i) => 50 + (i % 2 ? -0.42 : 0.42), 0.4);

const xbarLimits = (sg: number[][]) => {
  const xbars = sg.map(mean);
  const rbar = mean(sg.map(range));
  const cl = mean(xbars);
  return { xbars, rbar, cl, ucl: cl + A2_N5 * rbar, lcl: cl - A2_N5 * rbar };
};

export const AstM5011CyclicMixture: React.FC<VisualProps> = ({ caption, step }) => {
  const c = xbarLimits(V5_CYCLIC);
  const m = xbarLimits(V5_MIXTURE);
  const band = (m.ucl - m.cl) / 3;
  const nearCenter = m.xbars.filter((v) => Math.abs(v - m.cl) < band).length;
  return (
    <SvgFigure
      caption={caption}
      notes={
        <p>
          กราฟ X̄ (n = 5) · UCL/LCL = X̿ ± A₂R̄ คำนวณจากกลุ่มย่อยชุดเดียวกับที่พล็อต · Mixture: มีเพียง {nearCenter} จาก{' '}
          {m.xbars.length} จุดที่อยู่ใกล้ CL (ภายใน 1/3 ของระยะถึงลิมิต) → ข้อมูล 2 แหล่งปนกัน ให้ Stratify แยกกราฟ
        </p>
      }
    >
      <SpcChartResponsive
        title="กราฟ X bar ตัวอย่างแบบ cyclic ขึ้นลงเป็นรอบสม่ำเสมอ"
        points={c.xbars}
        cl={c.cl}
        ucl={c.ucl}
        lcl={c.lcl}
        captionLines={['(ก) Cyclic — ขึ้นลงเป็นรอบซ้ำ']}
        plotHeight={120}
        wideWidth={COLUMN_WIDE}
        widePlotHeight={110}
        step={step}
        method="xbar-r:xbar"
        rawData={V5_CYCLIC}
      />
      <SpcChartResponsive
        title="กราฟ X bar ตัวอย่างแบบ mixture จุดเกาะใกล้ UCL และ LCL หลบกลาง"
        points={m.xbars}
        cl={m.cl}
        ucl={m.ucl}
        lcl={m.lcl}
        pointColor={(v) => (Math.abs(v - m.cl) >= band ? '#d97706' : undefined)}
        captionLines={['(ข) Mixture — สลับชิดขอบบน/ล่าง']}
        plotHeight={120}
        wideWidth={COLUMN_WIDE}
        widePlotHeight={110}
        step={step}
        method="xbar-r:xbar"
        rawData={V5_MIXTURE}
      />
    </SvgFigure>
  );
};

/* ---------------- V6 · M5L4-S02 · AST-M5-015 ---------------- */
export const V6_RULES = {
  r1: [50.1, 49.8, 50.3, 49.9, 50.2, 49.7, 50.0, 50.4, 49.8, 50.1, 49.9, 52.4, 50.2, 49.8, 50.0, 50.3, 49.7, 50.1, 49.9, 50.2],
  r2: [50.0, 49.7, 50.3, 49.8, 50.1, 49.9, 50.2, 49.6, 50.0, 50.3, 51.3, 50.2, 51.4, 50.0, 49.8, 50.1, 49.7, 50.2, 49.9, 49.8],
  r3: [50.0, 49.6, 50.2, 49.8, 50.1, 49.7, 50.3, 49.9, 50.0, 50.7, 50.8, 50.1, 50.7, 50.9, 49.9, 50.2, 49.6, 50.0, 49.8, 49.7],
  r4: [49.9, 49.3, 50.4, 49.5, 50.0, 49.2, 50.6, 49.6, 49.4, 50.3, 50.2, 50.5, 50.1, 50.4, 50.3, 50.2, 50.6, 49.6, 49.5, 49.8],
};

/** first window of `size` points where at least `need` points are beyond `k`σ on the same side */
const firstWindow = (x: number[], cl: number, s: number, size: number, need: number, k: number) => {
  for (let i = 0; i + size <= x.length; i++) {
    const w = x.slice(i, i + size);
    for (const side of [1, -1]) {
      const hits = w.filter((v) => side * (v - cl) > k * s).length;
      if (hits >= need) return { from: i, to: i + size - 1, hits, side };
    }
  }
  return undefined;
};

export const AstM5015WeRules: React.FC<VisualProps> = ({ caption, step }) => {
  const panels = (['r1', 'r2', 'r3', 'r4'] as const).map((key) => {
    const x = V6_RULES[key];
    const L = individualsLimits(x);
    const s = L.sigma;
    let hl: { from: number; to: number; label: string } | undefined;
    let mark: (v: number, i: number) => boolean = () => false;
    let head = '';
    if (key === 'r1') {
      const i = x.findIndex((v) => Math.abs(v - L.cl) > 3 * s);
      head = 'กฎ 1: 1 จุดนอก 3σ';
      if (i >= 0) {
        hl = { from: i, to: i, label: 'นอก UCL' };
        mark = (_, j) => j === i;
      }
    } else if (key === 'r2') {
      const w = firstWindow(x, L.cl, s, 3, 2, 2);
      head = 'กฎ 2: 2 ใน 3 จุดเลย 2σ ข้างเดียวกัน';
      if (w) {
        hl = { ...w, label: `${w.hits} ใน 3 จุดเลย 2σ` };
        mark = (v, j) => j >= w.from && j <= w.to && w.side * (v - L.cl) > 2 * s;
      }
    } else if (key === 'r3') {
      const w = firstWindow(x, L.cl, s, 5, 4, 1);
      head = 'กฎ 3: 4 ใน 5 จุดเลย 1σ ข้างเดียวกัน';
      if (w) {
        hl = { ...w, label: `${w.hits} ใน 5 จุดเลย 1σ` };
        mark = (v, j) => j >= w.from && j <= w.to && w.side * (v - L.cl) > 1 * s;
      }
    } else {
      const r = longestRunOneSide(x, L.cl);
      head = 'กฎ 4: 7 (AIAG) / 8 (WE, ISQC)';
      hl = { from: r.from, to: r.to, label: `${r.len} จุดติดกันข้างเดียว` };
      mark = (_, j) => j >= r.from && j <= r.to;
    }
    return { key, x, L, hl, mark, head };
  });
  return (
    <SvgFigure
      caption={caption}
      mode="stacked"
      notes={
        <p>
          ทุกแผงคำนวณ CL และ σ จากจุดของแผงนั้นเอง (σ = SD ของจุด) · แถบ C/B/A = ±1σ/±2σ/±3σ · กฎ 4: AIAG ใช้ 7 จุด, WE Rule 4 และ ISQC ใช้ 8
          จุด — ภาพนี้วาด {longestRunOneSide(V6_RULES.r4, individualsLimits(V6_RULES.r4).cl).len} จุด
        </p>
      }
    >
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        {panels.map((p) => (
          <div key={p.key} className="min-w-0 sm:rounded-lg sm:border sm:border-slate-200 sm:p-1.5">
            <SpcChartResponsive
              title={`ตัวอย่าง Western Electric ${p.head}`}
              points={p.x}
              cl={p.L.cl}
              ucl={p.L.ucl}
              lcl={p.L.lcl}
              zones
              zoneLabels={{ c: 'C', b: 'B', a: 'A' }}
              highlight={p.hl}
              pointColor={(v, i) => (p.mark(v, i) ? '#e11d48' : undefined)}
              captionLines={[p.head]}
              plotHeight={130}
              wideWidth={480}
              widePlotHeight={130}
              step={step}
              method="individuals-sd"
              rawData={p.x}
            />
          </div>
        ))}
      </div>
    </SvgFigure>
  );
};

/* ---------------- REVIEW-2026-12-06 add.1 · M5L2-S03 · AST-M5-021 — control chart selection tree ---------------- */
const TreeBox: React.FC<{ tone: string; children: React.ReactNode }> = ({ tone, children }) => (
  <div className={`rounded-md border px-2 py-1 text-xs sm:text-sm ${tone}`}>{children}</div>
);
export const AstM5021ChartSelection: React.FC<VisualProps> = ({ caption }) => (
  <SvgFigure caption={caption} teachingData={false} mode="stacked">
    <div role="group" aria-label="แผนผังเลือก Control Chart ตามชนิดข้อมูล ขนาดตัวอย่าง และการแจกแจง" data-tree="m5-021" className="space-y-2">
      <div className="rounded-lg bg-slate-900 px-3 py-1.5 text-center text-sm font-bold text-white">ชนิดข้อมูล?</div>
      <div className="grid gap-3 md:grid-cols-2">
        <section className="space-y-2 rounded-lg border border-sky-300 bg-white p-2.5" data-branch="continuous">
          <h4 className="text-sm font-bold text-sky-800">Continuous (ข้อมูลต่อเนื่อง)</h4>
          <div className="text-xs font-bold text-slate-700 sm:text-sm">ขนาดตัวอย่าง n?</div>
          <TreeBox tone="border-sky-300 bg-sky-50"><b>n = 1</b> → <b>X–MR</b></TreeBox>
          <TreeBox tone="border-sky-300 bg-sky-50"><b>n &gt; 1</b> → <b>X̄–R</b> / <b>X̄–s</b> / <b>X̄–σ</b> <span className="text-slate-600">(เลือกตาม n และความสะดวกในการเก็บ)</span></TreeBox>
          <div className="text-xs font-bold text-slate-700 sm:text-sm">ข้อมูลที่พล็อตแจกแจงปกติไหม?</div>
          <TreeBox tone="border-amber-300 bg-amber-50"><b>ไม่ปกติ:</b> (1) แปลงข้อมูลให้ปกติ หรือ (2) ใช้ percentile control limits</TreeBox>
          <TreeBox tone="border-emerald-300 bg-emerald-50"><b>ข้อมูลค่าเฉลี่ย:</b> ใช้ R̄/d2 หรือ s̄/c4 · หรือ robust sigma จาก median MR (Clifford) · หรือ long-term common-cause sigma (Levey–Jennings)</TreeBox>
        </section>
        <section className="space-y-2 rounded-lg border border-emerald-300 bg-white p-2.5" data-branch="attribute">
          <h4 className="text-sm font-bold text-emerald-800">Attribute (ข้อมูลนับ)</h4>
          <TreeBox tone="border-emerald-300 bg-emerald-50"><b>Defectives (ชิ้นเสีย)</b> → <b>p</b> (สัดส่วนของเสีย) / <b>np</b> (จำนวนของเสีย)</TreeBox>
          <TreeBox tone="border-emerald-300 bg-emerald-50"><b>Defects (จุดบกพร่อง)</b> → <b>c</b> (จำนวนจุดบกพร่อง) / <b>u</b> (จุดบกพร่องต่อหน่วย)</TreeBox>
        </section>
      </div>
      <div className="rounded-md border border-violet-300 bg-violet-50 px-2 py-1 text-xs text-violet-950 sm:text-sm" data-special>
        <b>Special Cases:</b> ข้อมูล correlated (lag) → diff charts / ปรับลิมิต · หลาย stream ต่าง target หรือการกระจาย → D2T หรือ standardized chart · shift เล็กต่อเนื่อง → high-order rules, MA/EWMA/CUSUM หรือ APC
      </div>
      <p className="text-xs text-slate-700 sm:text-sm">ค่าคงที่ A2 / d2 / D3 / D4 ดูที่ภาพ AST-M5-007 และไฟล์ CSV ของ Workshop (ไม่ซ้ำในภาพนี้)</p>
      <p className="text-xs font-semibold text-slate-600 sm:text-sm" data-source>ที่มา: Control_Limits_Selection.pdf p.43–46 (Appendix B1–B4)</p>
    </div>
  </SvgFigure>
);
