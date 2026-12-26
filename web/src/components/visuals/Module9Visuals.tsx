import React from 'react';
import grrCsv from '../../../../modules/module-09/data/workshop_m9_gage_rr_study.csv?raw';
import { mean, range } from './kit/SpcChart';
import { SvgFigure } from './kit/SvgFigure';
import { COLUMN, FONT, ResponsiveSvg, SvgShell } from './kit/ResponsiveSvg';
import { BullseyeSvg, type TargetDot } from './kit/Bullseye';
import type { VisualProps } from './Module5Visuals';
import { uiT } from '../../lib/uiI18n';

// ===========================================================================
// Module 9 static visuals (M9-VISUALS-2026-12-05, V1–V21), step-ready.
// Workshop numbers are computed here from modules/module-09/data/workshop_m9_gage_rr_study.csv (raw UTF-8 text at
// build time) using ONLY the raw trial columns Trial_1_mm..Trial_3_mm. Row_Mean_mm / Row_Range_mm are pre-rounded
// and are read solely for a cross-check in the test script — never for a number on screen.
// Average & Range method (AIAG MSA 4th ed., as printed on M9L2-S03): K1 0.5908 (3 trials) · K2 0.5231 (3 appraisers)
// · K3 0.3146 (10 parts) · ndc = int(1.41·PV/GRR) · Tol = 0.200 (Pin OD 12.000 ± 0.100 mm, M9L4-S02).
// ===========================================================================

const f2 = (v: number) => v.toFixed(2);

export const K1 = 0.5908;
export const K2 = 0.5231;
export const K3 = 0.3146;
export const TOL = 0.2;
export const NOMINAL = 12.0;

const A11yTitle: React.FC<{ title: string }> = ({ title }) => (
  <svg viewBox="0 0 300 4" className="block h-1 w-full" role="img">
    <title>{title}</title>
    <rect x="0" y="1" width="300" height="2" fill="#e2e8f0" />
  </svg>
);

/* ---------- CSV (UTF-8, plain comma separated) ---------- */
export const parseCsv = (text: string) =>
  text
    .replace(/^﻿/, '')
    .trim()
    .split(/\r?\n/)
    .map((l) => l.split(','));

export interface GrrRow {
  part: string;
  appraiser: string;
  /** raw trials Trial_1_mm..Trial_3_mm — the only columns used for the numbers */
  t: number[];
}
export const GRR_ROWS: GrrRow[] = (() => {
  const [h, ...rows] = parseCsv(grrCsv);
  const c = (n: string) => h.indexOf(n);
  return rows.map((r) => ({
    part: r[c('Part_ID')],
    appraiser: r[c('Appraiser')].replace('Appraiser_', ''),
    t: ['Trial_1_mm', 'Trial_2_mm', 'Trial_3_mm'].map((k) => Number(r[c(k)])),
  }));
})();

/** every workshop number (V17, V18, V8 direction), from the raw trials only */
export const m9Numbers = () => {
  const rows = GRR_ROWS;
  const parts = [...new Set(rows.map((r) => r.part))];
  const appraisers = [...new Set(rows.map((r) => r.appraiser))];
  const trials = rows[0].t.length;
  const appraiserMean = appraisers.map((a) => mean(rows.filter((r) => r.appraiser === a).flatMap((r) => r.t)));
  const partMean = parts.map((p) => mean(rows.filter((r) => r.part === p).flatMap((r) => r.t)));
  const xdiff = range(appraiserMean);
  const rbar = mean(rows.map((r) => range(r.t)));
  const rp = range(partMean);
  const ev = rbar * K1;
  const av = Math.sqrt(Math.max(0, (xdiff * K2) ** 2 - ev ** 2 / (parts.length * trials)));
  const grr = Math.hypot(ev, av);
  const pv = rp * K3;
  const tv = Math.hypot(grr, pv);
  const ndcRaw = (1.41 * pv) / grr;
  return {
    nRows: rows.length,
    nMeasurements: rows.reduce((s, r) => s + r.t.length, 0),
    parts,
    appraisers,
    trials,
    appraiserMean,
    partMean,
    xdiff,
    rbar,
    rp,
    ev,
    av,
    grr,
    pv,
    tv,
    pctEV: (100 * ev) / tv,
    pctAV: (100 * av) / tv,
    pctGRR: (100 * grr) / tv,
    pctPV: (100 * pv) / tv,
    pctTol: (100 * 6 * grr) / TOL,
    ndcRaw,
    ndc: Math.floor(ndcRaw),
  };
};

/** M9L1-S03 theory (from the page, not the CSV): σobs = σpart / √(1 − %GRR²) with %GRR as a share of σobs */
export const SIGMA_PART = 0.01;
export const sigmaObs = (grrPct: number) => SIGMA_PART / Math.sqrt(1 - (grrPct / 100) ** 2);
/** measured Cpk as a share of the true Cpk (same relation) — used only for bar lengths, labels come from the page */
export const cpkShare = (grrPct: number) => Math.sqrt(1 - (grrPct / 100) ** 2);

/* ========== V1 · M9L1-S01 · AST-M9-001 ========== */
export const AstM9001Hero: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const pts = [40, 22, 58, 30, 66, 18, 50, 34, 62, 26];
  return (
    <SvgFigure caption={caption} teachingData={false} stepCount={2}>
      <ResponsiveSvg
        wide={COLUMN}
        render={(w) => {
          const c0 = w * 0.46;
          const sx = (i: number) => c0 + 10 + (i / (pts.length - 1)) * (w - c0 - 24);
          return (
            <SvgShell w={w} h={126} title={uiT('ไมโครมิเตอร์ส่งค่าที่แกว่งเข้าสู่กราฟควบคุม โดยมีโล่การวิเคราะห์ระบบการวัดกั้นอยู่ด้านหน้า')}>
              {/* micrometer (decorative shapes) */}
              <g aria-hidden="true">
                <path d={`M14,30 h30 a14,14 0 0 1 14,14 v22 a14,14 0 0 1 -14,14 h-30`} fill="none" stroke="#475569" strokeWidth="5" />
                <rect x={10} y={50} width={10} height={10} fill="#475569" />
                <rect x={58} y={50} width={w * 0.1} height={10} rx={2} fill="#64748b" />
                <rect x={58 + w * 0.1} y={46} width={14} height={18} rx={3} fill="#334155" />
              </g>
              <text x={8} y={104} fontSize={FONT} fill="#334155">
                {uiT('เครื่องวัด')}
              </text>
              {/* noisy readings travelling to the chart */}
              {[0, 1, 2, 3].map((k) => (
                <circle key={k} cx={86 + w * 0.02 + k * ((c0 - 100) / 4)} cy={55 + (k % 2 ? -12 : 10)} r={3.2} fill="#0369a1" fillOpacity={0.4 + k * 0.15} />
              ))}
              {/* chart */}
              <rect x={c0} y={8} width={w - c0 - 6} height={92} fill="#f8fafc" stroke="#cbd5e1" />
              <line x1={c0} x2={w - 6} y1={28} y2={28} stroke="#e11d48" strokeDasharray="5 3" />
              <line x1={c0} x2={w - 6} y1={78} y2={78} stroke="#e11d48" strokeDasharray="5 3" />
              <line x1={c0} x2={w - 6} y1={53} y2={53} stroke="#059669" />
              <polyline points={pts.map((p, i) => `${sx(i).toFixed(1)},${p + 8}`).join(' ')} fill="none" stroke="#0369a1" strokeWidth="1.3" />
              {pts.map((p, i) => (
                <circle key={i} cx={sx(i)} cy={p + 8} r={3} fill={p + 8 < 28 || p + 8 > 78 ? '#e11d48' : '#0369a1'} stroke="#fff" />
              ))}
              <text x={(c0 + w - 6) / 2} y={118} textAnchor="middle" fontSize={FONT} fill="#334155">
                {uiT('Control Chart เตือนมั่ว?')}
              </text>
              {show(2) && (
                <g data-shield="">
                  <path
                    d={`M${c0 - 34},20 l18,-8 l18,8 v26 c0,16 -10,26 -18,30 c-8,-4 -18,-14 -18,-30 z`}
                    fill="#ede9fe"
                    stroke="#6d28d9"
                    strokeWidth="2.5"
                  />
                  <text x={c0 - 16} y={52} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#4c1d95">
                    MSA
                  </text>
                </g>
              )}
            </SvgShell>
          );
        }}
      />
      {show(2) && (
        <div data-rule="" className="rounded-lg border-2 border-violet-500 bg-violet-50 px-3 py-1.5 text-sm font-bold text-violet-950">
          {uiT('กฎเหล็ก: ตรวจ MSA ให้ผ่านก่อน แล้วจึงเชื่อถือ Control Chart และ Cpk(AIAG) / Cpk(JEDEC)')}
        </div>
      )}
    </SvgFigure>
  );
};

/* ========== V2 · M9L1-S02 · AST-M9-002 ========== */
export const V2_IMPACTS = [
  { k: 'ลิมิตถ่าง / False OOC', t: 'UCL / LCL ถูกปนด้วยความแกว่งของคนวัดและเกจ → เส้นถ่างกว้าง หรือเกิดสัญญาณหลอก' },
  { k: 'Cpk(AIAG) ถูกกดให้ดูต่ำลง', t: 'Cpk(AIAG) จริง 1.67 อาจถูกกดเหลือ 1.20 → ไม่ผ่านเกณฑ์โรงงาน AIAG (≥ 1.67)' },
];
export const AstM9002VarianceStack: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  return (
    <SvgFigure caption={caption} teachingData={false} stepCount={3}>
      {show(1) && (
        <ResponsiveSvg
          wide={COLUMN}
          render={(w) => {
            const P = 8;
            const bw = w - 2 * P;
            const split = P + bw * 0.62;
            return (
              <SvgShell w={w} h={112} title={uiT('แท่งความแปรปรวนที่สังเกตได้ เท่ากับส่วนของชิ้นงานจริงซ้อนกับส่วนของเครื่องวัด')} data={{ proportion: 'concept' }}>
                <text x={w / 2} y={16} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#0f172a">
                  σ²obs = σ²part + σ²gage
                </text>
                <rect x={P} y={26} width={bw} height={24} rx={4} fill="#64748b" />
                <text x={w / 2} y={43} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#fff">
                  {uiT('σ²obs (ค่าที่อ่านได้)')}
                </text>
                <rect x={P} y={60} width={split - P} height={24} fill="#38bdf8" />
                <rect x={split} y={60} width={P + bw - split} height={24} fill="#f59e0b" />
                <text x={P + 6} y={77} fontSize={FONT} fontWeight={700} fill="#0c4a6e">
                  {uiT('σ²part (จริง)')}
                </text>
                <text x={P + bw - 6} y={77} textAnchor="end" fontSize={FONT} fontWeight={700} fill="#78350f">
                  σ²gage
                </text>
                <text x={w / 2} y={104} textAnchor="middle" fontSize={FONT} fill="#475569">
                  {uiT('ภาพเชิงแนวคิด — สัดส่วนในแท่งไม่ใช่ค่าจริง')}
                </text>
              </SvgShell>
            );
          }}
        />
      )}
      <div className="grid grid-cols-1 gap-1.5">
        {V2_IMPACTS.map(
          (c, i) =>
            show(i + 2) && (
              <div key={c.k} data-impact={i + 1} className="rounded-lg border-2 border-rose-300 bg-rose-50 px-3 py-1 text-rose-950">
                <div className="text-sm font-bold">
                  {i + 1}. {uiT(c.k)}
                </div>
                <div className="text-xs leading-snug sm:text-sm">{uiT(c.t)}</div>
              </div>
            ),
        )}
      </div>
    </SvgFigure>
  );
};

/* ========== V3 · M9L1-S03 · AST-M9-003 ========== */
export const V3_PAGE = { s8: 0.01003, s50: 0.01155 };
export const AstM9003CpkTenToOne: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  return (
    <SvgFigure caption={caption} teachingData={false} stepCount={3} notes={<p>{uiT('σpart = 0.010 mm ตามตัวอย่างในบท · ความยาวแท่ง Cpk(AIAG) คำนวณจาก σobs = σpart / √(1 − %GRR²) · ข้อความบนแท่งเป็นค่าตามบท')}</p>}>
      {show(1) && (
        <div data-sigma="" className="grid grid-cols-2 gap-1.5 text-sm">
          <div className="rounded-lg border-2 border-emerald-400 bg-emerald-50 px-2 py-1 text-emerald-950">
            <div className="font-bold">{uiT('%GRR = 8% (เกจดี)')}</div>
            <div className="text-xs sm:text-sm">{uiT('σobs ≈ {0} → แทบไม่เพี้ยน', V3_PAGE.s8.toFixed(5))}</div>
          </div>
          <div className="rounded-lg border-2 border-rose-400 bg-rose-50 px-2 py-1 text-rose-950">
            <div className="font-bold">{uiT('%GRR = 50% (เกจแย่)')}</div>
            <div className="text-xs sm:text-sm">{uiT('σobs พองเป็น {0}', V3_PAGE.s50.toFixed(5))}</div>
          </div>
        </div>
      )}
      {show(2) && (
        <ResponsiveSvg
          wide={COLUMN}
          render={(w) => {
            const P = 8;
            const full = w - 2 * P;
            const bars = [
              { g: 8, label: '%GRR 8% → Cpk(AIAG) แทบไม่เพี้ยน', fill: '#059669' },
              { g: 70, label: '%GRR 70% → Cpk(AIAG) หดเกือบ 30%', fill: '#e11d48' },
            ];
            return (
              <SvgShell w={w} h={112} title={uiT('แท่ง Cpk(AIAG) ที่วัดได้ เมื่อเปอร์เซ็นต์จีอาร์อาร์ 8 เปอร์เซ็นต์แทบเท่าเดิม แต่ 70 เปอร์เซ็นต์หดลงเกือบ 30 เปอร์เซ็นต์')} data={{ chart: 'cpk-shrink', share8: cpkShare(8).toFixed(4), share70: cpkShare(70).toFixed(4) }}>
                <text x={P} y={14} fontSize={FONT} fontWeight={700} fill="#0f172a">
                  {uiT('Cpk(AIAG) ที่วัดได้ เทียบ Cpk(AIAG) จริง (เต็มแท่ง)')}
                </text>
                {bars.map((b, i) => {
                  const y = 26 + i * 42;
                  return (
                    <g key={b.g} data-bar={b.g}>
                      <rect x={P} y={y} width={full} height={14} rx={3} fill="#e2e8f0" />
                      <rect x={P} y={y} width={full * cpkShare(b.g)} height={14} rx={3} fill={b.fill} />
                      <text x={P} y={y + 30} fontSize={FONT} fontWeight={700} fill={b.fill}>
                        {uiT(b.label)}
                      </text>
                    </g>
                  );
                })}
              </SvgShell>
            );
          }}
        />
      )}
      {show(3) && (
        <div data-ten-to-one="" className="rounded-lg border border-slate-300 bg-white px-2 py-1.5">
          <div className="text-sm font-bold text-slate-900">{uiT('กฎ 10-to-1: Spec ±0.05 mm (Tol 0.10) → ความละเอียดอย่างน้อย 1 ใน 10')}</div>
          <div className="mt-1 grid grid-cols-2 gap-1.5 text-xs font-bold sm:text-sm">
            <div data-tool="vernier" className="rounded bg-rose-100 px-2 py-1 text-rose-900">
              {uiT('เวอร์เนียร์ 0.05 mm ✕ ห้ามใช้')}
            </div>
            <div data-tool="micrometer" className="rounded bg-emerald-100 px-2 py-1 text-emerald-900">
              {uiT('ไมโครมิเตอร์ 0.001–0.01 mm ✓')}
            </div>
          </div>
        </div>
      )}
    </SvgFigure>
  );
};

/* ========== V4 · M9L2-S01 · AST-M9-004 ========== */
const EV_DOTS: TargetDot[] = [
  [0.12, -0.3],
  [-0.28, 0.1],
  [0.34, 0.22],
  [-0.1, 0.38],
  [0.3, -0.05],
  [-0.36, -0.22],
  [0.05, 0.12],
  [-0.15, -0.42],
  [0.42, 0.42],
].map(([x, y]) => ({ x, y }));
const AV_CLUSTERS = [
  { tag: 'A', cx: -0.38, cy: -0.3, c: '#0369a1' },
  { tag: 'B', cx: 0.42, cy: -0.12, c: '#b45309' },
  { tag: 'C', cx: -0.05, cy: 0.45, c: '#6d28d9' },
];
const AV_DOTS: TargetDot[] = AV_CLUSTERS.flatMap((k) =>
  [
    [0.05, 0.03],
    [-0.06, 0.05],
    [0.02, -0.07],
  ].map(([x, y]) => ({ x: k.cx + x, y: k.cy + y, c: k.c })),
);
export const AstM9004EvAv: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  return (
    <SvgFigure caption={caption} teachingData={false} stepCount={2}>
      <div className="grid grid-cols-2 gap-2">
        {show(1) && (
          <div data-target="ev" className="rounded-lg border-2 border-sky-400 bg-sky-50 px-2 py-1.5 text-sky-950">
            <div className="text-sm font-bold">EV — Repeatability</div>
            <div className="mx-auto max-w-[180px]">
              <BullseyeSvg size={112} title={uiT('เป้าของรีพีททะบิลิตี้ คนเดิมเครื่องเดิมชิ้นเดิมวัดซ้ำ จุดกระจายรอบตำแหน่งเดิม')} dots={EV_DOTS} />
            </div>
            <div className="text-xs leading-snug sm:text-sm">{uiT('คนเดิม + เครื่องเดิม + ชิ้นเดิม วัดซ้ำแล้วค่าแกว่ง → สะท้อนตัวเครื่องวัด / Fixture')}</div>
          </div>
        )}
        {show(2) && (
          <div data-target="av" className="rounded-lg border-2 border-amber-400 bg-amber-50 px-2 py-1.5 text-amber-950">
            <div className="text-sm font-bold">AV — Reproducibility</div>
            <div className="mx-auto max-w-[180px]">
            <BullseyeSvg
              size={112}
              title={uiT('เป้าของรีโพรดิวซิบิลิตี้ คนวัดเอบีซีได้กลุ่มจุดคนละตำแหน่ง ค่าเฉลี่ยต่างกัน')}
              dots={AV_DOTS}
              tags={AV_CLUSTERS.map((k) => ({ x: k.cx, y: k.cy - 0.17, text: k.tag, c: k.c }))}
            />
            </div>
            <div className="text-xs leading-snug sm:text-sm">{uiT('คนละคน (A / B / C) วัดชิ้นเดียวกัน ค่าเฉลี่ยต่างกัน → สะท้อนวิธีจับ / แรงกด')}</div>
          </div>
        )}
      </div>
    </SvgFigure>
  );
};

/* ========== V5 · M9L2-S02 · AST-M9-005 ========== */
/** deterministic shuffle (LCG) so every build draws the same random-looking order */
const shuffled = (n: number, seed: number) => {
  const a = Array.from({ length: n }, (_, i) => i + 1);
  let s = seed;
  for (let i = n - 1; i > 0; i--) {
    s = (s * 1103515245 + 12345) % 2147483648;
    const j = s % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
export const V5_APPRAISERS = ['A', 'B', 'C'];
export const V5_PARTS = 10;
export const V5_TRIALS = 3;
export const AstM9005StudyMatrix: React.FC<VisualProps> = ({ caption, step }) => (
  <SvgFigure
    caption={caption}
    teachingData={false}
    stepCount={3}
    notes={
      <p>
        {uiT('{0} ชิ้น × {1} ผู้วัด × {2} รอบ = {3} การวัด · เลขในช่อง = ลำดับที่สุ่มวัดในรอบนั้น (ตัวอย่างการสุ่ม) · คนวัดเห็นเพียงรหัสสุ่ม ไม่เห็นเบอร์ชิ้น', V5_PARTS, V5_APPRAISERS.length, V5_TRIALS, V5_PARTS * V5_APPRAISERS.length * V5_TRIALS)}
      </p>
    }
  >
    <A11yTitle title={uiT('ตารางแผนการทดลอง 10 ชิ้น 3 ผู้วัด 3 รอบ รวม 90 ช่อง ปิดเบอร์และสุ่มลำดับการวัด')} />
    <div className="text-sm font-bold text-slate-900">{uiT('Blind & Randomized: ปิดเบอร์ชิ้นงาน + สุ่มลำดับวัด')}</div>
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
      {V5_APPRAISERS.map(
        (a, ai) =>
          (step === undefined || step >= ai + 1) && (
            <table key={a} data-appraiser={a} className="w-full table-fixed border-collapse rounded-lg text-center text-xs">
              <caption className="pb-0.5 text-left text-sm font-bold text-slate-900">{uiT('ผู้วัด {0}', a)}</caption>
              <thead>
                <tr className="bg-slate-100 text-slate-900">
                  <th className="px-0.5 py-0.5 font-bold">{uiT('ชิ้น')}</th>
                  {Array.from({ length: V5_TRIALS }, (_, t) => (
                    <th key={t} className="px-0.5 py-0.5 font-bold">
                      T{t + 1}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: V5_PARTS }, (_, p) => (
                  <tr key={p} className={p % 2 ? 'bg-slate-50' : 'bg-white'}>
                    <th className="border border-slate-200 px-0.5 font-bold text-slate-700">P{String(p + 1).padStart(2, '0')}</th>
                    {Array.from({ length: V5_TRIALS }, (_, t) => (
                      <td key={t} data-cell={`${a}-${p + 1}-${t + 1}`} className="border border-slate-200 px-0.5 text-slate-800">
                        {shuffled(V5_PARTS, 7 + ai * 31 + t * 101)[p]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          ),
      )}
    </div>
  </SvgFigure>
);

/* ========== V6 · M9L2-S03 · AST-M9-006 ========== */
export const V6_FORMULAS = [
  { k: 'EV', f: 'EV = R̿ × K₁', n: 'm = 3 Trials → K₁ = 0.5908' },
  { k: 'AV', f: 'AV = √( (X̄diff × K₂)² − EV² / (n·r) )', n: 'k = 3 Appraisers → K₂ = 0.5231' },
  { k: 'GRR', f: 'GRR = √(EV² + AV²) · PV = Rp × K₃ · TV = √(GRR² + PV²)', n: 'n = 10 Parts → K₃ = 0.3146' },
];
export const V6_METRICS = [
  { k: '%GRR (%Study Var)', f: '= GRR / TV × 100%', use: 'ใช้ดูว่าเกจแยกความต่างของกระบวนการได้ดีเพียงใด', tone: 'border-violet-400 bg-violet-50 text-violet-950' },
  { k: '%Tolerance', f: '= 6 × GRR / (USL − LSL) × 100%', use: 'เกณฑ์ตัดสินของโรงงาน (เทียบช่วงสเปก)', tone: 'border-sky-400 bg-sky-50 text-sky-950' },
  { k: 'ndc', f: '= int(1.41 × PV / GRR)', use: 'จำนวนกลุ่มข้อมูลที่เครื่องวัดแยกแยะได้', tone: 'border-emerald-400 bg-emerald-50 text-emerald-950' },
];
export const AstM9006Formulas: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  return (
    <SvgFigure caption={caption} teachingData={false} stepCount={2}>
      <A11yTitle title={uiT('การ์ดสูตรเกจอาร์แอนด์อาร์ อีวี เอวี จีอาร์อาร์ พีวี ทีวี และตัวชี้วัดสามตัว')} />
      {show(1) && (
        <div data-formulas="" className="space-y-1">
          {V6_FORMULAS.map((c) => (
            <div key={c.k} className="rounded-lg border border-slate-300 bg-white px-2 py-1">
              <div className="break-words font-mono text-sm font-bold text-slate-900">{c.f}</div>
              <div className="text-xs text-slate-600 sm:text-sm">{c.n}</div>
            </div>
          ))}
        </div>
      )}
      {show(2) && (
        <div data-metrics="" className="grid grid-cols-1 gap-1.5">
          {V6_METRICS.map((c, i) => (
            <div key={c.k} className={`rounded-lg border-2 px-2 py-1 ${c.tone}`}>
              <div className="text-sm font-bold">
                {i + 1}. {c.k} <span className="font-mono font-normal">{c.f}</span>
              </div>
              <div className="text-xs font-bold sm:text-sm">→ {uiT(c.use)}</div>
            </div>
          ))}
        </div>
      )}
    </SvgFigure>
  );
};

/* ========== V7 · M9L2-S04 · AST-M9-007 ========== */
export const V7_LIGHTS = [
  { key: 'green', range: '≤ 10%', label: 'ผ่าน (Acceptable)', tone: 'bg-emerald-500', ink: 'text-emerald-950', box: 'border-emerald-400 bg-emerald-50' },
  { key: 'amber', range: '> 10% – 30%', label: 'ใช้ได้แต่ต้องระวัง — ให้ Management ทวนสอบ', tone: 'bg-amber-400', ink: 'text-amber-950', box: 'border-amber-400 bg-amber-50' },
  { key: 'red', range: '> 30%', label: 'ห้ามใช้ — ติดป้ายและนำออกจากไลน์', tone: 'bg-rose-600', ink: 'text-rose-950', box: 'border-rose-400 bg-rose-50' },
];
export const AstM9007TrafficLight: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  return (
    <SvgFigure caption={caption} teachingData={false} stepCount={4}>
      <A11yTitle title={uiT('ไฟจราจรเกณฑ์ MSA น้อยกว่าหรือเท่ากับ 10 เปอร์เซ็นต์เขียว มากกว่า 10 ถึง 30 เหลือง มากกว่า 30 แดง และ ndc อย่างน้อย 5')} />
      <div className="text-sm font-bold text-slate-900">{uiT('%GRR และ %Tolerance')}</div>
      <ul className="space-y-1">
        {V7_LIGHTS.map(
          (l, i) =>
            show(i + 1) && (
              <li key={l.key} data-light={l.key} className={`flex items-center gap-2 rounded-lg border-2 px-2 py-1 ${l.box}`}>
                <span className={`h-6 w-6 shrink-0 rounded-full ${l.tone}`} aria-hidden="true" />
                <span className={`min-w-0 text-sm ${l.ink}`}>
                  <b>{l.range}</b> {uiT(l.label)}
                </span>
              </li>
            ),
        )}
      </ul>
      {show(4) && (
        <>
          <div data-ndc="" className="rounded-lg border-2 border-emerald-500 bg-white px-2 py-1 text-sm text-slate-900">
            <b>ndc ≥ 5</b> {uiT('ผ่าน ·')} <b>ndc &lt; 5</b> {uiT('ห้ามใช้')} <span className="text-xs text-slate-600 sm:text-sm">{uiT('(เกณฑ์ AIAG ใช้ ≥ 5 อย่างเดียว)')}</span>
          </div>
          <div data-warning="" className="rounded-lg border-2 border-amber-500 bg-amber-50 px-2 py-1 text-amber-950">
            <div className="text-sm font-bold">{uiT('⚠ ข้อควรระวัง')}</div>
            <div className="text-xs leading-snug sm:text-sm">
              {uiT('ต้องผ่านทั้ง %GRR และ ndc · มีทั้ง %Tolerance และ %SV ให้ยึด %Tolerance')}
            </div>
          </div>
        </>
      )}
    </SvgFigure>
  );
};

/* ========== V8 · M9L2-S05 · AST-M9-008 ========== */
export const V8_ROUTES = [
  { key: 'ev', when: 'EV > AV', what: 'ปัญหา Repeatability: ตัวเครื่องวัด / Fixture ไม่นิ่ง', fixes: ['ตรวจความหลวมของเกจ', 'สภาพหัววัด (Probe)', 'ความสะอาด', 'เปลี่ยนเครื่องวัดที่ละเอียดขึ้น'], tone: 'border-sky-400 bg-sky-50 text-sky-950' },
  { key: 'av', when: 'AV > EV', what: 'ปัญหา Reproducibility: คนวัดแต่ละคนวัดไม่เหมือนกัน', fixes: ['มาตรฐานวิธีจับชิ้นงาน (WI)', 'Ratchet Stop / Constant-Force Micrometer', 'อบรม Appraiser ที่ค่าเฉลี่ยเพี้ยน'], tone: 'border-amber-400 bg-amber-50 text-amber-950' },
];
export const AstM9008FixRouter: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const n = m9Numbers();
  const caseRoute = n.av > n.ev ? 'av' : 'ev';
  return (
    <SvgFigure caption={caption} teachingData={false} stepCount={3}>
      <A11yTitle title={uiT('ตัวแยกทาง ถ้าอีวีมากกว่าเอวีให้ซ่อมเกจหรือฟิกซ์เจอร์ ถ้าเอวีมากกว่าอีวีให้ปรับวิธีจับและใช้แรตเชตสต็อป')} />
      {show(1) && <div className="text-center text-sm font-bold text-slate-900">{uiT('ผลไม่ผ่าน → ดูว่า EV หรือ AV ใหญ่กว่ากัน')}</div>}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {V8_ROUTES.map(
          (r, i) =>
            show(i + 2) && (
              <div key={r.key} data-route={r.key} className={`rounded-lg border-2 px-2 py-1.5 ${r.tone}`}>
                <div className="text-sm font-bold">{uiT('ถ้า {0}', r.when)}</div>
                <div className="text-xs leading-snug sm:text-sm">{uiT(r.what)}</div>
                <ul className="mt-0.5 list-disc pl-4 text-xs font-bold leading-snug sm:text-sm">
                  {r.fixes.map((f) => (
                    <li key={f}>{uiT(f)}</li>
                  ))}
                </ul>
                {r.key === caseRoute && (
                  <div data-case-route="" className="mt-1 rounded bg-white px-1.5 py-0.5 text-xs font-bold text-slate-800 sm:text-sm">
                    {uiT('เคส Pin OD ใน Workshop (บทที่ 4) ตกฝั่งนี้')}
                  </div>
                )}
              </div>
            ),
        )}
      </div>
    </SvgFigure>
  );
};

/* ========== V9 · M9L2-S07 · AST-M9-019 ========== */
export const V9_ROWS = ['หลักการ', 'จุดเด่น', 'ข้อจำกัด', 'เมื่อไรใช้'];
export const V9_METHODS = [
  {
    key: 'xr',
    name: 'X̄-R Method (Average & Range)',
    cells: ['ค่าเฉลี่ยและพิสัย (R̿, X̄diff, Rp) × K₁, K₂, K₃', 'คำนวณมือ / Excel ง่าย รวดเร็ว', 'แยก Interaction ไม่ได้ · ใช้กับข้อมูลไม่สมดุลไม่ได้', 'Quick Check หน้าไลน์ / สอนพื้นฐาน'],
    hot: 2,
    tone: 'border-slate-400 bg-slate-50 text-slate-900',
  },
  {
    key: 'anova',
    name: 'ANOVA Method (Analysis of Variance)',
    cells: ['วิเคราะห์ความแปรปรวนแยกองค์ประกอบทั้งหมด', 'แม่นยำกว่า · แยก Part × Appraiser Interaction ได้', 'ต้องใช้ซอฟต์แวร์สถิติ (Minitab, JMP, R/Python)', 'รายงานส่งลูกค้า (PPAP) / สงสัย Interaction'],
    hot: 1,
    tone: 'border-violet-400 bg-violet-50 text-violet-950',
  },
];
export const AstM9019XrVsAnova: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  return (
    <SvgFigure caption={caption} teachingData={false} stepCount={3}>
      <A11yTitle title={uiT('เทียบวิธีเอ็กซ์บาร์อาร์กับอะโนวา อะโนวาแยกปฏิสัมพันธ์ระหว่างชิ้นงานกับผู้วัดได้ เอ็กซ์บาร์อาร์แยกไม่ได้')} />
      <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
        {V9_METHODS.map(
          (m, i) =>
            show(i + 1) && (
              <div key={m.key} data-method={m.key} className={`rounded-lg border-2 px-2 py-1.5 ${m.tone}`}>
                <div className="text-sm font-bold">{m.name}</div>
                <dl className="mt-0.5 space-y-0.5 text-xs leading-snug sm:text-sm">
                  {m.cells.map((c, k) => (
                    <div key={V9_ROWS[k]} className={show(3) && k === m.hot ? 'rounded bg-white px-1 font-bold ring-2 ring-rose-400' : ''}>
                      <dt className="inline font-bold">{uiT(V9_ROWS[k])}: </dt>
                      <dd className="inline">{uiT(c)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ),
        )}
      </div>
      {show(3) && <div data-interaction="" className="text-center text-sm font-bold text-rose-800">{uiT('จุดตัดสิน: Part × Appraiser Interaction — ANOVA แยกได้ · X̄-R แยกไม่ได้')}</div>}
    </SvgFigure>
  );
};

/* ========== V10 · M9L2-S08 · AST-M9-020 ========== */
export const AstM9020DestructiveSplit: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const chip = 'rounded px-1.5 py-0.5 text-xs font-bold sm:text-sm';
  return (
    <SvgFigure caption={caption} teachingData={false} stepCount={2}>
      <A11yTitle title={uiT('เทียบการศึกษาแบบไม่ทำลายชิ้นงานใช้ครอสสตัดดี้ กับแบบทำลายชิ้นงานใช้เนสเต็ดสตัดดี้จากแบตช์เดียวกัน')} />
      <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
        {show(1) && (
          <div data-study="crossed" className="rounded-lg border-2 border-sky-400 bg-sky-50 px-2 py-1.5 text-sky-950">
            <div className="text-sm font-bold">Non-Destructive → Crossed Study</div>
            <div className="text-xs leading-snug sm:text-sm">{uiT('ไมโครมิเตอร์ · CMM · เวอร์เนียร์ — ชิ้นเดิมวัดซ้ำได้')}</div>
            <div className="mt-1 space-y-0.5">
              {['A', 'B', 'C'].map((a) => (
                <div key={a} className="flex flex-wrap items-center gap-1">
                  <span className={`${chip} bg-slate-100 text-slate-900`}>{a}</span>
                  {[1, 2, 3].map((t) => (
                    <span key={t} className={`${chip} bg-white text-sky-900`}>
                      P-01
                    </span>
                  ))}
                </div>
              ))}
            </div>
            <div className="mt-1 text-xs font-bold sm:text-sm">{uiT('ชิ้นเดียวกันวนให้ทุกคน · 10 × 3 × 3 = 90 การวัด')}</div>
          </div>
        )}
        {show(2) && (
          <div data-study="nested" className="rounded-lg border-2 border-amber-400 bg-amber-50 px-2 py-1.5 text-amber-950">
            <div className="text-sm font-bold">Destructive → Nested Study</div>
            <div className="text-xs leading-snug sm:text-sm">{uiT('Pull Test · Weld Strength · Burst Test · Cross-Section — วัดซ้ำชิ้นเดิมไม่ได้')}</div>
            <div className="mt-1 space-y-0.5">
              {['A', 'B', 'C'].map((a, ai) => (
                <div key={a} className="flex flex-wrap items-center gap-1">
                  <span className={`${chip} bg-slate-100 text-slate-900`}>{a}</span>
                  {[1, 2, 3].map((t) => (
                    <span key={t} className={`${chip} bg-white text-amber-900`}>
                      S{ai * 3 + t}
                    </span>
                  ))}
                </div>
              ))}
            </div>
            <div className="mt-1 text-xs font-bold sm:text-sm">{uiT('S1–S9 จาก Batch เดียวกันที่ผลิตต่อเนื่องในสภาวะนิ่ง · เช่น 10 Batches × 3 Appraisers × 3 Samples')}</div>
          </div>
        )}
      </div>
    </SvgFigure>
  );
};

/* ========== V11 · M9L2-S09 · AST-M9-021 ========== */
export const AstM9021SpecialCases: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  return (
    <SvgFigure caption={caption} teachingData={false} stepCount={2}>
      <A11yTitle title={uiT('กรณีพิเศษ ผู้วัดคนเดียวทำเกจอาร์แอนด์อาร์ไม่ได้ให้ทำไทป์วัน และเครื่องวัดอัตโนมัติให้ประเมินอีวีและสลับคนโหลดงาน')} />
      <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
        {show(1) && (
          <div data-case="one-appraiser" className="rounded-lg border-2 border-rose-400 bg-rose-50 px-2 py-1.5 text-rose-950">
            <div className="text-sm font-bold">{uiT('① Appraiser = 1 → Gage R&R มาตรฐาน ✕')}</div>
            <div className="text-xs leading-snug sm:text-sm">{uiT('ไม่มีคนเทียบ → หา AV ไม่ได้ (ได้แค่ EV)')}</div>
            <ul className="mt-0.5 list-disc pl-4 text-xs font-bold leading-snug sm:text-sm">
              <li>{uiT('มีคนวัดจริงหลายคน → เพิ่มเป็น 2–3 คน')}</li>
              <li>{uiT('คนเดียวจริง ๆ → Type 1 Gage Study (วัด Master ซ้ำ 50 ครั้ง หา Cg, Cgk)')}</li>
              <li>{uiT('หรือ Repeatability Study (EV + Bias + Stability) + หมายเหตุในรายงาน')}</li>
            </ul>
          </div>
        )}
        {show(2) && (
          <div data-case="automated" className="rounded-lg border-2 border-sky-400 bg-sky-50 px-2 py-1.5 text-sky-950">
            <div className="text-sm font-bold">{uiT('② เครื่องวัดอัตโนมัติ (CMM / Vision / Auto Tester)')}</div>
            <div className="text-xs leading-snug sm:text-sm">{uiT('คนแค่ Load งานแล้วกดปุ่ม')}</div>
            <ul className="mt-0.5 list-disc pl-4 text-xs font-bold leading-snug sm:text-sm">
              <li>{uiT('Automated Gage / Type 1 Study: 1 Appraiser × 10 Parts × 3–5 Trials → ประเมิน EV')}</li>
              <li>{uiT('Pro Tip: สลับ 2–3 คนมา Load ชิ้นงาน เพื่อพิสูจน์ว่า AV ≈ 0')}</li>
            </ul>
          </div>
        )}
      </div>
    </SvgFigure>
  );
};

/* ========== V12 · M9L3-S01 · AST-M9-009 ========== */
const spread = (cx: number, cy: number, k: number): TargetDot[] =>
  [
    [0, 0],
    [0.9, 0.3],
    [-0.7, 0.6],
    [0.4, -0.9],
    [-0.8, -0.4],
    [0.2, 0.95],
  ].map(([x, y]) => ({ x: cx + x * k, y: cy + y * k }));
export const V12_TARGETS = [
  { key: 'acc-prec', acc: true, prec: true, label: 'ตรงเป้า + เกาะกลุ่ม', dots: spread(0, 0, 0.12) },
  { key: 'acc-noprec', acc: true, prec: false, label: 'ตรงเป้า + กระจาย', dots: spread(0, 0, 0.55) },
  { key: 'noacc-prec', acc: false, prec: true, label: 'คลาดเป้า + เกาะกลุ่ม', dots: spread(0.45, -0.4, 0.12) },
  { key: 'noacc-noprec', acc: false, prec: false, label: 'คลาดเป้า + กระจาย', dots: spread(0.35, -0.3, 0.5) },
];
export const V12_STEPS = ['Discrimination (10-to-1 + Calibration)', 'Stability', 'Accuracy (Bias & Linearity)', 'Precision (Gage R&R ≤ 10% · ndc ≥ 5)'];
export const AstM9009AccPrec: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const mark = (ok: boolean) => (ok ? '✓' : '✕');
  return (
    <SvgFigure caption={caption} teachingData={false} stepCount={3}>
      {show(1) && (
        <div className="grid grid-cols-2 gap-1.5">
          {V12_TARGETS.map((t) => (
            <div key={t.key} data-quad={t.key} className="rounded-lg border border-slate-300 bg-white px-1.5 py-1 text-center">
              <div className="text-xs font-bold text-slate-900 sm:text-sm">{uiT(t.label)}</div>
              <div className="mx-auto max-w-[150px]">
                <BullseyeSvg size={120} title={uiT('เป้า{0}', uiT(t.label))} dots={t.dots} />
              </div>
              <div className="text-xs sm:text-sm">
                <span className={t.acc ? 'text-emerald-700' : 'text-rose-700'}>Accuracy {mark(t.acc)}</span> · <span className={t.prec ? 'text-emerald-700' : 'text-rose-700'}>Precision {mark(t.prec)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
      {show(2) && (
        <div data-legend="" className="grid grid-cols-1 gap-1 text-xs font-bold sm:grid-cols-2 sm:text-sm">
          <div className="rounded bg-violet-100 px-2 py-1 text-violet-950">{uiT('Precision (เกาะกลุ่ม) = Gage R&R: EV & AV')}</div>
          <div className="rounded bg-sky-100 px-2 py-1 text-sky-950">{uiT('Accuracy (ตรงเป้า) = Bias · Linearity · Stability')}</div>
        </div>
      )}
      {show(3) && (
        <ol data-order="" className="space-y-0.5">
          {V12_STEPS.map((s, i) => (
            <li key={s} className="flex items-center gap-1.5 rounded border border-slate-300 bg-slate-50 px-2 py-0.5 text-xs sm:text-sm">
              <span className="shrink-0 rounded bg-slate-100 px-1.5 font-bold text-slate-900">{i + 1}</span>
              <span className="min-w-0 font-bold text-slate-900">{s}</span>
            </li>
          ))}
        </ol>
      )}
    </SvgFigure>
  );
};

/* ========== V13 · M9L3-S02 · AST-M9-010 ========== */
const bellPath = (cx: number, s: number, base: number, H: number) =>
  Array.from({ length: 41 }, (_, i) => {
    const t = -3 + (i * 6) / 40;
    return `${i ? 'L' : 'M'}${(cx + t * s).toFixed(1)},${(base - H * Math.exp((-t * t) / 2)).toFixed(1)}`;
  }).join(' ');
export const AstM9010Bias: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  return (
    <SvgFigure caption={caption} teachingData={false} stepCount={3} notes={<p>{uiT('วิธีตรวจ: วัด Master ชิ้นเดียวซ้ำ 10–15 ครั้ง แล้วดูว่า 0 อยู่ในช่วง 95% CI ของ Bias หรือไม่ (ภาพเชิงแนวคิด ไม่มีสเกลตัวเลข)')}</p>}>
      <ResponsiveSvg
        wide={COLUMN}
        render={(w) => {
          const ref = w * 0.34;
          const obs = w * 0.64;
          const s = w * 0.07;
          const base = 112;
          return (
            <SvgShell w={w} h={186} title={uiT('การกระจายของค่าที่วัดเลื่อนออกจากค่าอ้างอิงมาสเตอร์ ระยะห่างคือไบแอส ช่วงความเชื่อมั่นไม่คร่อมศูนย์ ต้องซีโร่หรือคาลิเบรต')}>
              <line x1={ref} x2={ref} y1={20} y2={base} stroke="#334155" strokeWidth="2" strokeDasharray="5 3" />
              <text x={ref} y={14} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#334155">
                Master Ref
              </text>
              <line x1={8} x2={w - 8} y1={base} y2={base} stroke="#94a3b8" />
              {show(1) && (
                <g data-shifted="">
                  <path d={bellPath(obs, s, base, 70)} fill="#fde68a" fillOpacity="0.6" stroke="#b45309" strokeWidth="1.8" />
                  <line x1={obs} x2={obs} y1={36} y2={base} stroke="#b45309" strokeWidth="1.5" />
                  <text x={obs + 6} y={36} fontSize={FONT} fontWeight={700} fill="#92400e">
                    X̄obs
                  </text>
                  <line x1={ref + 3} x2={obs - 3} y1={base + 14} y2={base + 14} stroke="#e11d48" strokeWidth="2" />
                  <text x={(ref + obs) / 2} y={base + 30} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#be123c">
                    Bias = X̄obs − Ref
                  </text>
                </g>
              )}
              {show(2) && (
                <g data-ci="" data-covers-zero="false">
                  <line x1={obs - s * 0.9} x2={obs + s * 0.9} y1={base + 46} y2={base + 46} stroke="#7c3aed" strokeWidth="3" />
                  <line x1={obs - s * 0.9} x2={obs - s * 0.9} y1={base + 40} y2={base + 52} stroke="#7c3aed" strokeWidth="2" />
                  <line x1={obs + s * 0.9} x2={obs + s * 0.9} y1={base + 40} y2={base + 52} stroke="#7c3aed" strokeWidth="2" />
                  <text x={8} y={base + 62} fontSize={FONT} fontWeight={700} fill="#6d28d9">
                    {uiT('95% CI ไม่คร่อม 0 → มี Bias')}
                  </text>
                </g>
              )}
              {show(3) && (
                <g data-calibrate="">
                  <path d={bellPath(ref, s, base, 70)} fill="none" stroke="#059669" strokeWidth="2" strokeDasharray="4 3" />
                  <defs>
                    <marker id={`m9-snap-${w}`} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                      <path d="M0,0 L8,4 L0,8 z" fill="#059669" />
                    </marker>
                  </defs>
                  <line x1={obs - 4} x2={ref + 10} y1={30} y2={30} stroke="#059669" strokeWidth="2.5" markerEnd={`url(#m9-snap-${w})`} />
                  <text x={w - 8} y={56} textAnchor="end" fontSize={FONT} fontWeight={700} fill="#047857">
                    Zero / Calibrate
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

/* ========== V14 · M9L3-S03 · AST-M9-011 ========== */
export const V14_SIZES = [10, 20, 30, 40, 50];
/** illustrative bias shape in plot units (−1…1): flat vs growing with size — no measured values */
const V14_GOOD = [0.05, -0.04, 0.03, -0.02, 0.04];
const V14_BAD = [0.02, 0.2, 0.4, 0.62, 0.85];
export const AstM9011Linearity: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  return (
    <SvgFigure caption={caption} stepCount={2} notes={<p>{uiT('Master อย่างน้อย 5 ขนาด (แนวปฏิบัติทั่วไป) ครอบคลุมช่วงใช้งานจริง · รูปแบบเส้นเป็นภาพตัวอย่าง ไม่ใช่ค่าวัดจริง')}</p>}>
      <ResponsiveSvg
        wide={COLUMN}
        render={(w) => {
          const L = 44;
          const Rr = 10;
          const top = 26;
          const ph = 110;
          const sx = (i: number) => L + (i / (V14_SIZES.length - 1)) * (w - L - Rr - 10) + 5;
          const sy = (v: number) => top + ph / 2 - v * (ph / 2 - 6);
          const line = (vs: number[]) => vs.map((v, i) => `${sx(i).toFixed(1)},${sy(v).toFixed(1)}`).join(' ');
          return (
            <SvgShell w={w} h={top + ph + 44} title={uiT('กราฟไบแอสเทียบค่าอ้างอิงห้าขนาด เส้นแบนความชันใกล้ศูนย์ดี เส้นเอียงชันแย่')} data={{ sizes: V14_SIZES.join(',') }}>
              <text x={4} y={14} fontSize={FONT} fontWeight={700} fill="#0f172a">
                Bias vs Reference Value
              </text>
              <rect x={L} y={top} width={w - L - Rr} height={ph} fill="#f8fafc" stroke="#cbd5e1" />
              <line x1={L} x2={w - Rr} y1={sy(0)} y2={sy(0)} stroke="#64748b" strokeDasharray="4 3" />
              <text x={L - 4} y={sy(0) + 4} textAnchor="end" fontSize={FONT} fill="#334155">
                Bias 0
              </text>
              {V14_SIZES.map((s, i) => (
                <text key={s} x={sx(i)} y={top + ph + 16} textAnchor="middle" fontSize={FONT} fill="#334155">
                  {s}
                </text>
              ))}
              <text x={(L + w - Rr) / 2} y={top + ph + 32} textAnchor="middle" fontSize={FONT} fill="#475569">
                Reference (mm)
              </text>
              {show(1) && (
                <g data-line="good">
                  <polyline points={line(V14_GOOD)} fill="none" stroke="#059669" strokeWidth="2.2" />
                  {V14_GOOD.map((v, i) => (
                    <circle key={i} cx={sx(i)} cy={sy(v)} r={3.5} fill="#059669" />
                  ))}
                  <text x={w - Rr - 4} y={sy(0) + 20} textAnchor="end" fontSize={FONT} fontWeight={700} fill="#047857">
                    {uiT('Slope ≈ 0 ✓ Linearity ดี')}
                  </text>
                </g>
              )}
              {show(2) && (
                <g data-line="bad">
                  <polyline points={line(V14_BAD)} fill="none" stroke="#e11d48" strokeWidth="2.2" />
                  {V14_BAD.map((v, i) => (
                    <circle key={i} cx={sx(i)} cy={sy(v)} r={3.5} fill="#e11d48" />
                  ))}
                  <text x={L + 6} y={top + 16} fontSize={FONT} fontWeight={700} fill="#be123c">
                    {uiT('เอียงชัน ✕ ชิ้นใหญ่เพี้ยน → สอบเทียบ/ซ่อม')}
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

/* ========== V15 · M9L3-S04 · AST-M9-012 ========== */
/** illustrative daily Master Check Standard shape (plot units, limits at ±1): steady, then drifting out */
const V15_X = [0.1, -0.3, 0.25, -0.15, 0.05, 0.3, -0.2, 0.15, 0.55, 0.85, 1.25, 1.5];
const V15_R = [0.4, 0.55, 0.35, 0.6, 0.45, 0.5, 0.4, 0.55, 0.5, 0.6, 0.55, 0.65];
export const AstM9012Stability: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const nShow = show(2) ? V15_X.length : 8;
  return (
    <SvgFigure caption={caption} stepCount={3} notes={<p>{uiT('นำ Master Check Standard มาวัดซ้ำทุกกะ / ทุกวัน (ตัวอย่างการตั้งค่า n = 3–5 ครั้ง) แล้วพล็อตบน X̄-R Chart · รูปแบบจุดเป็นภาพตัวอย่าง')}</p>}>
      {show(1) && (
        <ResponsiveSvg
          wide={COLUMN}
          render={(w) => {
            const L = 8;
            const Rr = 44;
            const sx = (i: number) => L + 8 + (i / (V15_X.length - 1)) * (w - L - Rr - 16);
            const t1 = 24;
            const h1 = 80;
            const y1 = (v: number) => t1 + h1 / 2 - v * (h1 / 2 - 14);
            const t2 = t1 + h1 + 30;
            const h2 = 44;
            const y2 = (v: number) => t2 + h2 - v * (h2 - 10);
            const ooc = (i: number) => Math.abs(V15_X[i]) > 1;
            return (
              <SvgShell w={w} h={t2 + h2 + 22} title={uiT('กราฟเอ็กซ์บาร์อาร์ของมาสเตอร์เช็กสแตนดาร์ดรายวัน ช่วงแรกนิ่ง แล้วลอยออกนอกเส้นควบคุม เครื่องวัดเริ่มดริฟต์')} data={{ chart: 'stability', ooc: V15_X.filter((_, i) => i < nShow && ooc(i)).length }}>
                <text x={L} y={14} fontSize={FONT} fontWeight={700} fill="#0f172a">
                  {uiT('X̄ Chart (Master Check Standard รายวัน)')}
                </text>
                {[1, -1].map((v) => (
                  <line key={v} x1={L} x2={w - Rr} y1={y1(v)} y2={y1(v)} stroke="#e11d48" strokeDasharray="5 3" />
                ))}
                <text x={w - Rr + 4} y={y1(1) + 4} fontSize={FONT} fill="#be123c">
                  UCL
                </text>
                <text x={w - Rr + 4} y={y1(-1) + 4} fontSize={FONT} fill="#be123c">
                  LCL
                </text>
                <line x1={L} x2={w - Rr} y1={y1(0)} y2={y1(0)} stroke="#059669" />
                <polyline points={V15_X.slice(0, nShow).map((v, i) => `${sx(i).toFixed(1)},${y1(v).toFixed(1)}`).join(' ')} fill="none" stroke="#0369a1" strokeWidth="1.5" />
                {V15_X.slice(0, nShow).map((v, i) => (
                  <circle key={i} cx={sx(i)} cy={y1(v)} r={ooc(i) ? 4.5 : 3} fill={ooc(i) ? '#e11d48' : '#0369a1'} stroke="#fff" />
                ))}
                {show(2) && (
                  <text x={sx(V15_X.length - 1) - 10} y={t1 + 2} textAnchor="end" fontSize={FONT} fontWeight={700} fill="#be123c">
                    Drift → OOC
                  </text>
                )}
                <text x={L} y={t2 - 8} fontSize={FONT} fontWeight={700} fill="#0f172a">
                  R Chart
                </text>
                <line x1={L} x2={w - Rr} y1={y2(1)} y2={y2(1)} stroke="#e11d48" strokeDasharray="5 3" />
                <text x={w - Rr + 4} y={y2(1) + 4} fontSize={FONT} fill="#be123c">
                  UCL
                </text>
                <polyline points={V15_R.slice(0, nShow).map((v, i) => `${sx(i).toFixed(1)},${y2(v).toFixed(1)}`).join(' ')} fill="none" stroke="#0369a1" strokeWidth="1.5" />
                {V15_R.slice(0, nShow).map((v, i) => (
                  <circle key={i} cx={sx(i)} cy={y2(v)} r={3} fill="#0369a1" stroke="#fff" />
                ))}
                <text x={(L + w - Rr) / 2} y={t2 + h2 + 16} textAnchor="middle" fontSize={FONT} fill="#475569">
                  {uiT('วัน / กะ →')}
                </text>
              </SvgShell>
            );
          }}
        />
      )}
      {show(3) && (
        <div data-alert="" className="rounded-lg border-2 border-rose-500 bg-rose-50 px-2 py-1 text-sm font-bold text-rose-900">
          {uiT('จุด OOC = เครื่องวัดเริ่ม Drift → หยุดใช้งานและ Calibrate ทันที')}
        </div>
      )}
    </SvgFigure>
  );
};

/* ========== V16 · M9L4-S01 · AST-M9-013 ========== */
/** schematic shapes only (no case results): what a healthy report looks like */
const P_W = 300;
const P_H = 136;
const PanelSvg: React.FC<{ title: string; head: string; children: React.ReactNode; data?: Record<string, string | number> }> = ({ title, head, children, data }) => (
  <SvgShell w={P_W} h={P_H} title={title} data={data}>
    <text x={6} y={14} fontSize={FONT} fontWeight={700} fill="#0f172a">
      {head}
    </text>
    {children}
  </SvgShell>
);
const V16_PART = [0.15, 0.3, 0.38, 0.47, 0.54, 0.6, 0.68, 0.75, 0.84, 0.94];
const V16_RVALS = [0.4, 0.5, 0.35, 0.55, 0.45, 0.6, 0.4, 0.5, 0.45, 0.55];
export const V16_PANELS = ['Components of Variation', 'R Chart by Appraiser', 'Xbar Chart by Appraiser', 'By Part', 'By Appraiser', 'Part × Appraiser Interaction'];
export const AstM9013ReportPanels: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const x0 = 12;
  const pw = P_W - 24;
  const top = 26;
  const ph = 70;
  const sxN = (k: number, n: number) => x0 + 6 + (k / (n - 1)) * (pw - 12);
  const verdict = (y: number, ok: string, tone = '#047857') => (
    <text x={6} y={y} fontSize={FONT} fontWeight={700} fill={tone}>
      {ok}
    </text>
  );
  const box = (
    <rect x={x0} y={top} width={pw} height={ph} fill="#f8fafc" stroke="#cbd5e1" />
  );
  const appraiserColor = ['#0369a1', '#b45309', '#6d28d9'];
  const panels = [
    <PanelSvg key={1} head="① Components of Variation" title={uiT('แผงองค์ประกอบความแปรปรวน เทียบรีพีททะบิลิตี้ รีโพรดิวซิบิลิตี้ และชิ้นงานต่อชิ้นงาน')} data={{ panel: 1 }}>
      {box}
      {[
        { k: 'Repeat', v: 0.18 },
        { k: 'Reprod', v: 0.14 },
        { k: 'Part-to-Part', v: 0.9 },
      ].map((b, i) => {
        const bx = x0 + 16 + i * ((pw - 20) / 3);
        const hh = b.v * (ph - 8);
        return (
          <g key={b.k}>
            <rect x={bx} y={top + ph - hh} width={(pw - 20) / 3 - 22} height={hh} fill={i === 2 ? '#059669' : '#94a3b8'} />
            <text x={bx + ((pw - 20) / 3 - 22) / 2} y={top + ph + 14} textAnchor="middle" fontSize={FONT} fill="#334155">
              {b.k}
            </text>
          </g>
        );
      })}
      {verdict(P_H - 8, uiT('Part-to-Part ควรสูงสุด'))}
    </PanelSvg>,
    <PanelSvg key={2} head="② R Chart by Appraiser" title={uiT('แผงอาร์ชาร์ทแยกผู้วัด ทุกจุดต้องอยู่ในลิมิต แปลว่าคนวัดสม่ำเสมอ')} data={{ panel: 2, want: 'in-control' }}>
      {box}
      <line x1={x0} x2={x0 + pw} y1={top + 10} y2={top + 10} stroke="#e11d48" strokeDasharray="5 3" />
      <text x={x0 + pw - 2} y={top + 24} textAnchor="end" fontSize={FONT} fill="#be123c">
        UCL_R
      </text>
      {[0, 1, 2].map((a) => {
        const pts = V16_RVALS.slice(0, 8).map((v, k) => ({
          x: x0 + 8 + a * (pw / 3) + k * ((pw / 3 - 14) / 7),
          y: top + ph - 4 - v * (ph - 22),
        }));
        return (
          <g key={a}>
            <polyline points={pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')} fill="none" stroke={appraiserColor[a]} strokeWidth="1.2" />
            {pts.map((p, k) => (
              <circle key={`${a}-${k}`} cx={p.x} cy={p.y} r={2.6} fill={appraiserColor[a]} />
            ))}
          </g>
        );
      })}
      {verdict(P_H - 25, uiT('✓ ต้องอยู่ในลิมิตทุกจุด'))}
      {verdict(P_H - 8, uiT('= คนวัดสม่ำเสมอ (จุดเกิน = คนนั้นวัดไม่นิ่ง)'), '#334155')}
    </PanelSvg>,
    <PanelSvg key={3} head="③ Xbar Chart by Appraiser" title={uiT('แผงเอ็กซ์บาร์ชาร์ทแยกผู้วัด จุดควรออกนอกลิมิตให้มากที่สุด แปลว่าเครื่องวัดแยกชิ้นงานได้')} data={{ panel: 3, want: 'out-of-control' }}>
      {box}
      <line x1={x0} x2={x0 + pw} y1={top + ph / 2 - 8} y2={top + ph / 2 - 8} stroke="#e11d48" strokeDasharray="5 3" />
      <line x1={x0} x2={x0 + pw} y1={top + ph / 2 + 8} y2={top + ph / 2 + 8} stroke="#e11d48" strokeDasharray="5 3" />
      {[0, 1, 2].map((a) => {
        const pts = V16_PART.slice(0, 8).map((_, k) => ({
          x: x0 + 8 + a * (pw / 3) + k * ((pw / 3 - 14) / 7),
          y: top + ph - 6 - [0.05, 0.92, 0.15, 0.85, 0.25, 0.75, 0.1, 0.95][k] * (ph - 12),
        }));
        return (
          <g key={a}>
            <polyline points={pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')} fill="none" stroke={appraiserColor[a]} strokeWidth="1.2" />
            {pts.map((p, k) => (
              <circle key={`${a}-${k}`} cx={p.x} cy={p.y} r={2.6} fill={appraiserColor[a]} />
            ))}
          </g>
        );
      })}
      {verdict(P_H - 25, uiT('✓ ต้องออกนอกลิมิตให้มากที่สุด'))}
      {verdict(P_H - 8, uiT('= เครื่องวัดแยกความต่างระหว่าง Part ได้'), '#334155')}
    </PanelSvg>,
    <PanelSvg key={4} head="④ By Part" title={uiT('แผงค่าเฉลี่ยรายชิ้นงาน ชิ้นงานต่างกันชัดเจน')} data={{ panel: 4 }}>
      {box}
      <polyline points={V16_PART.map((v, k) => `${sxN(k, 10).toFixed(1)},${(top + ph - 6 - v * (ph - 12)).toFixed(1)}`).join(' ')} fill="none" stroke="#0369a1" strokeWidth="1.8" />
      {V16_PART.map((v, k) => (
        <circle key={k} cx={sxN(k, 10)} cy={top + ph - 6 - v * (ph - 12)} r={3} fill="#0369a1" />
      ))}
      {verdict(P_H - 12, uiT('ชิ้นงานแต่ละชิ้นต่างกันชัด'), '#334155')}
    </PanelSvg>,
    <PanelSvg key={5} head="⑤ By Appraiser" title={uiT('แผงค่าเฉลี่ยรายผู้วัด เอบีซีควรอยู่ระดับใกล้กัน')} data={{ panel: 5 }}>
      {box}
      {['A', 'B', 'C'].map((a, i) => {
        const cx = x0 + pw * (0.2 + i * 0.3);
        return (
          <g key={a}>
            <rect x={cx - 16} y={top + 20} width={32} height={30} fill="#e0f2fe" stroke={appraiserColor[i]} strokeWidth="1.5" />
            <line x1={cx - 16} x2={cx + 16} y1={top + 35} y2={top + 35} stroke={appraiserColor[i]} strokeWidth="2" />
            <text x={cx} y={top + ph + 14} textAnchor="middle" fontSize={FONT} fontWeight={700} fill={appraiserColor[i]}>
              {a}
            </text>
          </g>
        );
      })}
      <line x1={x0} x2={x0 + pw} y1={top + 35} y2={top + 35} stroke="#94a3b8" strokeDasharray="3 3" />
      {verdict(P_H - 8, uiT('ค่าเฉลี่ย A, B, C ใกล้กัน = ดี'))}
    </PanelSvg>,
    <PanelSvg key={6} head="⑥ Part × Appraiser Interaction" title={uiT('แผงปฏิสัมพันธ์ชิ้นงานกับผู้วัด เส้นของเอบีซีขนานกันดี เส้นตัดไขว้แปลว่ามีปฏิสัมพันธ์')} data={{ panel: 6 }}>
      {box}
      {[0, 1, 2].map((a) => (
        <polyline
          key={a}
          points={V16_PART.map((v, k) => `${sxN(k, 10).toFixed(1)},${(top + ph - 8 - v * (ph - 16) + (a - 1) * 2.5).toFixed(1)}`).join(' ')}
          fill="none"
          stroke={appraiserColor[a]}
          strokeWidth="1.6"
        />
      ))}
      {verdict(P_H - 25, uiT('เส้น A, B, C ขนาน / ทับกัน = ดี'))}
      {verdict(P_H - 8, uiT('เส้นตัดไขว้ไปมา = มี Interaction ✕'), '#be123c')}
    </PanelSvg>,
  ];
  return (
    <SvgFigure caption={caption} teachingData={false} mode="stacked" stepCount={6} notes={<p>{uiT('เป็นรูปแบบรายงานทั่วไป (ภาพตัวอย่างของรายงานที่ดี) ไม่ใช่ผลของเคส Pin OD')}</p>}>
      <div data-rule="" className="rounded-lg border-2 border-violet-500 bg-violet-50 px-2 py-1 text-sm text-violet-950">
        <b>{uiT('อ่านกลับด้านกับ SPC ปกติ:')}</b> {uiT('R Chart ต้อง')} <b>{uiT('อยู่ในลิมิต')}</b> {uiT('(คนวัดสม่ำเสมอ) แต่ Xbar Chart ต้องมีจุด')} <b>{uiT('ออกนอกลิมิตมาก')}</b> {uiT('(แยก Part ได้)')}
      </div>
      <div className="grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-3">
        {panels.map(
          (p, i) =>
            show(i + 1) && (
              <div key={i} data-report-panel={i + 1} className={`rounded-lg border px-1 py-1 ${i === 1 || i === 2 ? 'border-violet-400 bg-white' : 'border-slate-300 bg-white'}`}>
                {p}
              </div>
            ),
        )}
      </div>
    </SvgFigure>
  );
};

/* ========== V17 · M9L4-S02 · AST-M9-014 ========== */
export const AstM9014Brief: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const n = m9Numbers();
  const p1 = GRR_ROWS.filter((r) => r.part === n.parts[0]);
  const tone = ['bg-sky-100 text-sky-950', 'bg-amber-100 text-amber-950', 'bg-violet-100 text-violet-950'];
  return (
    <SvgFigure caption={caption} stepCount={3}>
      <A11yTitle title={uiT('การ์ดโจทย์เวิร์กช็อป พินโอดี 12.000 บวกลบ 0.100 มิลลิเมตร สิบชิ้น สามผู้วัด สามรอบ รวมเก้าสิบการวัด')} />
      {show(1) && (
        <div data-spec="" className="rounded-lg border-2 border-sky-400 bg-sky-50 px-3 py-1.5 text-sky-950">
          <div className="text-sm font-bold">
            Pin OD — Spec {NOMINAL.toFixed(3)} ± {(TOL / 2).toFixed(3)} mm
          </div>
          <div className="text-xs sm:text-sm">{uiT('Tolerance = {0} mm (ข้อกำหนดสมมติของโจทย์)', TOL.toFixed(3))}</div>
        </div>
      )}
      {show(2) && (
        <div data-design="" className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900">
          <b>
            {uiT('{0} ชิ้น × {1} ผู้วัด × {2} รอบ = {3} การวัด', n.parts.length, n.appraisers.length, n.trials, n.nMeasurements)}
          </b>
          <div className="text-xs text-slate-700 sm:text-sm">{uiT('workshop_m9_gage_rr_study.csv · {0} แถว', n.nRows)}</div>
          <div className="text-xs font-bold text-slate-700 sm:text-sm">{uiT('ภารกิจ: อ่าน EV, AV, %GRR, %Tol, ndc → ชี้ตัวการ → เลือกมาตรการแก้')}</div>
        </div>
      )}
      {show(3) && (
        <table data-preview="" className="w-full table-fixed border-collapse text-center text-xs sm:text-sm">
          <caption className="pb-0.5 text-left text-xs font-bold text-slate-700 sm:text-sm">{uiT('ตัวอย่างแถวใน CSV: {0} (mm)', n.parts[0])}</caption>
          <thead>
            <tr className="bg-slate-100 text-slate-900">
              <th className="py-0.5">{uiT('ผู้วัด')}</th>
              <th>T1</th>
              <th>T2</th>
              <th>T3</th>
            </tr>
          </thead>
          <tbody>
            {p1.map((r, i) => (
              <tr key={r.appraiser} data-row={r.appraiser} className={tone[i % 3]}>
                <th className="py-0.5 font-bold">{r.appraiser}</th>
                {r.t.map((v, k) => (
                  <td key={k}>{v.toFixed(4)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </SvgFigure>
  );
};

/* ========== V18 · M9L4-S04 · AST-M9-015 ========== */
export const V18_AFTER = { grr: 8, tol: 6, ndc: 15 };
export const V18_HYPO_LABEL = 'ผลหลังแก้เป็นข้อมูลสมมติเพื่อการสอน (ยังไม่มีชุดข้อมูลจริงในหลักสูตร)';
const MetricBars: React.FC<{ w: number; title: string; rows: { k: string; v: number; text: string; bound?: boolean }[]; tone: string; foot: string; data?: Record<string, string | number> }> = ({ w, title, rows, tone, foot, data }) => {
  const L = 52;
  const Rr = 10;
  const max = 60;
  const sx = (v: number) => L + (v / max) * (w - L - Rr);
  return (
    <SvgShell w={w} h={rows.length * 30 + 46} title={title} data={data}>
      {[10, 30].map((t) => (
        <g key={t}>
          <line x1={sx(t)} x2={sx(t)} y1={4} y2={rows.length * 30 + 8} stroke="#334155" strokeDasharray="3 2" />
          <text x={sx(t)} y={rows.length * 30 + 22} textAnchor="middle" fontSize={FONT} fill="#475569">
            {t}%
          </text>
        </g>
      ))}
      {rows.map((r, i) => {
        const y = 8 + i * 30;
        return (
          <g key={r.k} data-metric={r.k}>
            <text x={4} y={y + 13} fontSize={FONT} fontWeight={700} fill="#0f172a">
              {r.k}
            </text>
            <rect x={L} y={y} width={sx(r.v) - L} height={18} fill={tone} strokeDasharray={r.bound ? '4 2' : undefined} stroke={r.bound ? '#047857' : 'none'} fillOpacity={r.bound ? 0.55 : 1} />
            <text x={sx(r.v) + 4} y={y + 13} textAnchor={sx(r.v) + 60 > w ? 'end' : 'start'} dx={sx(r.v) + 60 > w ? -8 : 0} fontSize={FONT} fontWeight={700} fill={sx(r.v) + 60 > w ? '#fff' : '#0f172a'} stroke={sx(r.v) + 60 > w ? 'none' : '#fff'} strokeWidth={4} paintOrder="stroke">
              {r.text}
            </text>
          </g>
        );
      })}
      <text x={4} y={rows.length * 30 + 40} fontSize={FONT} fontWeight={700} fill={tone}>
        {foot}
      </text>
    </SvgShell>
  );
};
/** SVG inside a bordered panel: the panel is narrower than NARROW (300) on a phone, so draw at 260 there (text ≥ 11 px) */
const PanelSvgPair: React.FC<{ render: (w: number) => React.ReactNode }> = ({ render }) => (
  <>
    <div className="sm:hidden">{render(260)}</div>
    <div className="hidden sm:block lg:hidden">{render(COLUMN)}</div>
    {/* lg: the 5/12 column panel is only ~280 px wide at 1024, so draw at 280 to keep text ≥ 12 px there */}
    <div className="hidden lg:block">{render(280)}</div>
  </>
);
export const AstM9015BeforeAfter: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const n = m9Numbers();
  return (
    <SvgFigure caption={caption} teachingData={false} stepCount={2}>
      {show(1) && (
        <div data-panel="before" className="rounded-lg border-2 border-rose-400 bg-rose-50 px-2 py-1.5">
          <div className="text-sm font-bold text-rose-900">{uiT('Before — คำนวณจาก CSV Workshop ({0} การวัด)', n.nMeasurements)}</div>
          <PanelSvgPair
            render={(w) => (
              <MetricBars
                w={w}
                title={uiT('ก่อนแก้ เปอร์เซ็นต์จีอาร์อาร์ 51.25 เปอร์เซ็นต์ เปอร์เซ็นต์ทอเลอแรนซ์ 37.74 เปอร์เซ็นต์ ndc เท่ากับ 2 คุมเอสพีซีไม่ได้')}
                tone="#e11d48"
                rows={[
                  { k: '%GRR', v: n.pctGRR, text: `${f2(n.pctGRR)}%` },
                  { k: '%Tol', v: n.pctTol, text: `${f2(n.pctTol)}%` },
                ]}
                foot={uiT('ndc = {0} → ห้ามใช้ ✕', n.ndc)}
                data={{ grr: f2(n.pctGRR), tol: f2(n.pctTol), ndc: n.ndc }}
              />
            )}
          />
        </div>
      )}
      {show(2) && (
        <div data-panel="after" className="rounded-lg border-2 border-emerald-500 bg-emerald-50 px-2 py-1.5">
          <div className="text-sm font-bold text-emerald-900">{uiT('After — Standardizing Ratchet Stop (AV ลดลงมาก)')}</div>
          <div data-hypothetical="" className="my-1 inline-block rounded bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-900">
            {uiT(V18_HYPO_LABEL)}
          </div>
          <PanelSvgPair
            render={(w) => (
              <MetricBars
                w={w}
                title={uiT('หลังแก้เป็นข้อมูลสมมติเพื่อการสอน เปอร์เซ็นต์จีอาร์อาร์ต่ำกว่า 8 เปอร์เซ็นต์ ทอเลอแรนซ์ต่ำกว่า 6 เปอร์เซ็นต์ ndc อย่างน้อย 15')}
                tone="#059669"
                rows={[
                  { k: '%GRR', v: V18_AFTER.grr, text: `< ${V18_AFTER.grr}%`, bound: true },
                  { k: '%Tol', v: V18_AFTER.tol, text: `< ${V18_AFTER.tol}%`, bound: true },
                ]}
                foot={uiT('ndc ≥ {0} → ผ่านทุกเกณฑ์ ✓ (ข้อมูลสมมติ)', V18_AFTER.ndc)}
                data={{ hypothetical: 'true' }}
              />
            )}
          />
        </div>
      )}
    </SvgFigure>
  );
};

/* ========== V19 · M9L4-S05 · AST-M9-016 ========== */
export const AstM9016Kappa: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  return (
    <SvgFigure caption={caption} teachingData={false} stepCount={3} notes={<p>{uiT('κ ≥ 0.75 และ κ < 0.40 เป็นกฎทั่วไป (rule of thumb) · ดู %Agreement ประกอบ (ตัวเองซ้ำกัน · ตรงกับ Master · ตรงกันทุกคน)')}</p>}>
      {show(1) && (
        <ResponsiveSvg
          wide={COLUMN}
          render={(w) => {
            const L = 10;
            const Rr = 10;
            const sx = (v: number) => L + v * (w - L - Rr);
            const y = 34;
            return (
              <SvgShell w={w} h={96} title={uiT('มาตรวัดแคปป้า น้อยกว่า 0.40 แย่ มากกว่าหรือเท่ากับ 0.75 ยอมรับได้ดี')} data={{ poor: 0.4, good: 0.75 }}>
                <text x={L} y={14} fontSize={FONT} fontWeight={700} fill="#0f172a">
                  Kappa (κ)
                </text>
                <rect x={sx(0)} y={y} width={sx(0.4) - sx(0)} height={14} fill="#fecdd3" />
                <rect x={sx(0.4)} y={y} width={sx(0.75) - sx(0.4)} height={14} fill="#e2e8f0" />
                <rect x={sx(0.75)} y={y} width={sx(1) - sx(0.75)} height={14} fill="#a7f3d0" />
                {[0, 0.4, 0.75, 1].map((v) => (
                  <text key={v} x={sx(v)} y={y + 30} textAnchor={v === 0 ? 'start' : v === 1 ? 'end' : 'middle'} fontSize={FONT} fill="#334155">
                    {v === 0 || v === 1 ? v : v.toFixed(2)}
                  </text>
                ))}
                <text x={sx(0.2)} y={y + 50} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#be123c">
                  {'< 0.40 Poor'}
                </text>
                <text x={sx(1)} y={y + 50} textAnchor="end" fontSize={FONT} fontWeight={700} fill="#047857">
                  ≥ 0.75 Good
                </text>
              </SvgShell>
            );
          }}
        />
      )}
      {show(2) && (
        <div data-prep="" className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-slate-900">
          <div className="text-sm font-bold">{uiT('เตรียมชิ้นงาน 50 ชิ้น + Master / Expert Reference')}</div>
          <div className="mt-1 flex flex-wrap gap-1 text-xs font-bold sm:text-sm">
            <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-emerald-900">{uiT('ดีชัดเจน (Good)')}</span>
            <span className="rounded bg-rose-100 px-1.5 py-0.5 text-rose-900">{uiT('เสียชัดเจน (Bad)')}</span>
            <span className="rounded bg-amber-100 px-1.5 py-0.5 text-amber-900">{uiT('ก้ำกึ่ง Marginal ~20–30%')}</span>
          </div>
          <div className="mt-1 text-xs leading-snug sm:text-sm">{uiT('2–3 Appraisers ตรวจซ้ำคนละ 2–3 รอบ แบบ Blind & Randomized')}</div>
        </div>
      )}
      {show(3) && (
        <div data-boundary="" className="rounded-lg border-2 border-rose-400 bg-rose-50 px-2 py-1 text-xs font-bold text-rose-900 sm:text-sm">
          {uiT('κ < 0.40 → ทำ Visual Boundary Samples วางเทียบหน้าจุดตรวจ + อบรมใหม่')}
        </div>
      )}
    </SvgFigure>
  );
};

/* ========== V20 · M9L4-S06 · AST-M9-017 ========== */
export const V20_KEYS = ['σ²obs = σ²part + σ²gage', 'Stability', 'Bias / Linearity', 'Gage R&R: EV vs AV (%GRR ≤ 10%, ndc ≥ 5) + เฝ้า Stability', 'Attribute Kappa'];
export const V20_CASES = ['Machining X̄-R + Cpk(AIAG)', 'Assembly I-MR', 'Defect p/u Chart', 'PPAP Cpk(AIAG) Release Study'];
export const AstM9017Bridge: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  return (
    <SvgFigure caption={caption} teachingData={false} stepCount={3}>
      <A11yTitle title={uiT('สรุปกุญแจของ Module 9 โล่ระบบการวัดล็อกเข้ากับกราฟควบคุม และสี่กรณีศึกษาของ Module 10')} />
      {show(1) && (
        <div data-keys="" className="flex flex-wrap items-center gap-1 text-xs font-bold sm:text-sm">
          {V20_KEYS.map((k, i) => (
            <React.Fragment key={k}>
              {i > 0 && <span aria-hidden="true">→</span>}
              <span className="rounded bg-violet-100 px-2 py-0.5 text-violet-950">{uiT(k)}</span>
            </React.Fragment>
          ))}
        </div>
      )}
      {show(2) && (
        <div data-lock="" className="flex items-center gap-2 rounded-lg border-2 border-violet-500 bg-white px-2 py-1">
          <svg viewBox="0 0 120 60" className="h-12 w-24 shrink-0" aria-hidden="true">
            <path d="M10,10 l14,-6 l14,6 v20 c0,12 -8,20 -14,23 c-6,-3 -14,-11 -14,-23 z" fill="#ede9fe" stroke="#6d28d9" strokeWidth="2.5" />
            <path d="M17,28 l5,5 l10,-11" fill="none" stroke="#059669" strokeWidth="3" />
            <rect x="48" y="8" width="68" height="44" fill="#f8fafc" stroke="#cbd5e1" />
            <polyline points="52,32 62,28 72,34 82,30 92,31 102,29 112,32" fill="none" stroke="#0369a1" strokeWidth="2" />
            <line x1="48" x2="116" y1="18" y2="18" stroke="#e11d48" strokeDasharray="4 3" />
            <line x1="48" x2="116" y1="44" y2="44" stroke="#e11d48" strokeDasharray="4 3" />
          </svg>
          <div className="min-w-0 text-sm font-bold text-violet-950">{uiT('ระบบวัดผ่าน MSA แล้ว → เชื่อ Control Chart และ Cpk(AIAG) ได้')}</div>
        </div>
      )}
      {show(3) && (
        <div data-m10="" className="rounded-lg border-2 border-emerald-500 bg-emerald-50 px-2 py-1.5 text-emerald-950">
          <div className="text-sm font-bold">{uiT('Module 10: 4 กรณีศึกษาอุตสาหกรรมมาตรฐาน AIAG')}</div>
          <div className="mt-1 grid grid-cols-2 gap-1">
            {V20_CASES.map((c) => (
              <span key={c} className="rounded bg-white px-2 py-0.5 text-xs font-bold sm:text-sm">
                {c}
              </span>
            ))}
          </div>
        </div>
      )}
    </SvgFigure>
  );
};

/* ========== V21 · M9L4-S08 · AST-M9-018 ========== */
/** every value below must appear verbatim (token) in module-09.json — checked by the test script (P10) */
export const V21_ITEMS = [
  { show: '%GRR ≤ 10% (> 10–30% ระวัง · > 30% ห้ามใช้)', tokens: ['≤ 10%', '> 10% – 30%', '> 30%'], src: 'M9L2-S04' },
  { show: 'ndc ≥ 5 (ต่ำกว่า 5 ห้ามใช้)', tokens: ['>= 5'], src: 'M9L2-S04' },
  { show: 'กฎ 10-to-1: ความละเอียด ≥ 1 ใน 10 ของ Tolerance', tokens: ['10-to-1', '1 ใน 10 ของ Tolerance'], src: 'M9L1-S03' },
  { show: 'Attribute: Kappa ≥ 0.75 ดี · < 0.40 แย่', tokens: ['0.75', '0.40'], src: 'M9L4-S05' },
  { show: 'EV > AV → ซ่อมเกจ · AV > EV → WI / Ratchet Stop', tokens: ['EV > AV', 'AV > EV', 'Ratchet Stop'], src: 'M9L2-S05' },
  { show: 'อ่านรายงาน Gage R&R 6 กราฟ: R ในลิมิต · Xbar นอกลิมิต', tokens: ['6 กราฟ', 'UCL_R', 'Xbar'], src: 'M9L4-S01' },
];
export const AstM9018QuickRef: React.FC<VisualProps> = ({ caption, step }) => (
  <SvgFigure caption={caption} teachingData={false} stepCount={V21_ITEMS.length} notes={<p>{uiT('ทุกค่าบนการ์ดมาจากหน้าอื่นใน Module 9 (หน้าที่มาระบุท้ายบรรทัด)')}</p>}>
    <A11yTitle title={uiT('การ์ดสรุปเกณฑ์ AIAG MSA ฉบับพกพา ก่อนสอบปลายบท')} />
    <ul className="space-y-1">
      {V21_ITEMS.map(
        (it, i) =>
          (step === undefined || step >= i + 1) && (
            <li key={it.show} data-check={i + 1} className="flex items-start gap-1.5 rounded border border-emerald-300 bg-emerald-50 px-2 py-1 text-sm text-emerald-950">
              <span className="font-bold" aria-hidden="true">
                ✓
              </span>
              <span className="min-w-0">
                <b>{uiT(it.show)}</b> <span className="text-xs text-slate-600">({it.src})</span>
              </span>
            </li>
          ),
      )}
    </ul>
  </SvgFigure>
);

/* ---------- step cues for narration_beats.json: step k → { cue, seg } (seg = index in ttsCleanTh.split(', ')) ---------- */
export const M9_STEP_CUES: Record<string, { cue: string; seg: number }[]> = {
  'M9L1-S01': [
    { cue: 'เครื่องวัดส่งค่าแกว่งเข้า Control Chart', seg: 0 },
    { cue: 'โล่ MSA ต้องผ่านก่อนเชื่อกราฟ', seg: 1 },
  ],
  'M9L1-S02': [
    { cue: 'แท่ง σ²obs = σ²part + σ²gage', seg: 0 },
    ...V2_IMPACTS.map((c) => ({ cue: c.k, seg: 0 })),
  ],
  'M9L1-S03': [
    { cue: 'σobs ที่ %GRR 8% / 50%', seg: 0 },
    { cue: 'Cpk(AIAG) หดเกือบ 30% ที่ %GRR 70%', seg: 0 },
    { cue: 'กฎ 10-to-1: เวอร์เนียร์ 0.05 ✕ / ไมโครมิเตอร์ ✓', seg: 1 },
  ],
  'M9L2-S01': [
    { cue: 'เป้า EV Repeatability', seg: 0 },
    { cue: 'เป้า AV Reproducibility A/B/C', seg: 1 },
  ],
  'M9L2-S02': V5_APPRAISERS.map((a) => ({ cue: `ตารางผู้วัด ${a} (10 × 3)`, seg: 0 })),
  'M9L2-S03': [
    { cue: 'สูตร EV · AV · GRR · PV · TV', seg: 0 },
    { cue: '%GRR · %Tol · ndc', seg: 0 },
  ],
  'M9L2-S04': [
    { cue: '≤ 10% ผ่าน', seg: 0 },
    { cue: '> 10–30% ใช้ได้แต่ต้องระวัง', seg: 1 },
    { cue: '> 30% ห้ามใช้', seg: 2 },
    { cue: 'ndc ≥ 5 + กล่องเตือน', seg: 3 },
  ],
  'M9L2-S05': [
    { cue: 'ดูว่า EV หรือ AV ใหญ่กว่า', seg: 0 },
    { cue: 'EV > AV → ซ่อมเกจ / Fixture', seg: 0 },
    { cue: 'AV > EV → WI / Ratchet Stop', seg: 0 },
  ],
  'M9L2-S07': [
    { cue: 'X̄-R Method', seg: 0 },
    { cue: 'ANOVA Method', seg: 0 },
    { cue: 'Part × Appraiser Interaction', seg: 0 },
  ],
  'M9L2-S08': [
    { cue: 'Non-Destructive → Crossed', seg: 0 },
    { cue: 'Destructive → Nested', seg: 0 },
  ],
  'M9L2-S09': [
    { cue: 'Appraiser = 1 → Type 1 (50 ครั้ง)', seg: 0 },
    { cue: 'เครื่องวัดอัตโนมัติ → EV + สลับคน Load', seg: 1 },
  ],
  'M9L3-S01': [
    { cue: 'เป้า 4 ช่อง Accuracy × Precision', seg: 0 },
    { cue: 'Precision = Gage R&R · Accuracy = Bias/Linearity/Stability', seg: 0 },
    { cue: 'ลำดับ 4 ขั้น', seg: 0 },
  ],
  'M9L3-S02': [
    { cue: 'การกระจายเลื่อนจาก Master Ref = Bias', seg: 0 },
    { cue: '95% CI ไม่คร่อม 0', seg: 0 },
    { cue: 'Zero / Calibrate', seg: 0 },
  ],
  'M9L3-S03': [
    { cue: 'เส้นแบน Slope ≈ 0', seg: 0 },
    { cue: 'เส้นเอียงชัน', seg: 0 },
  ],
  'M9L3-S04': [
    { cue: 'X̄-R ของ Master Check Standard ช่วงนิ่ง', seg: 0 },
    { cue: 'Drift → OOC', seg: 0 },
    { cue: 'หยุดใช้ → Calibrate', seg: 0 },
  ],
  'M9L4-S01': V16_PANELS.map((p) => ({ cue: p, seg: 0 })),
  'M9L4-S02': [
    { cue: 'Spec Pin OD 12.000 ± 0.100', seg: 0 },
    { cue: '10 × 3 × 3 = 90', seg: 0 },
    { cue: 'ตัวอย่างแถว A/B/C', seg: 0 },
  ],
  'M9L4-S04': [
    { cue: 'Before %GRR 51.25% · %Tol 37.74% · ndc 2', seg: 0 },
    { cue: 'After (ข้อมูลสมมติ) < 8% · < 6% · ndc ≥ 15', seg: 0 },
  ],
  'M9L4-S05': [
    { cue: 'มาตร Kappa', seg: 0 },
    { cue: 'เตรียม 50 ชิ้น + Blind', seg: 0 },
    { cue: 'Visual Boundary Samples', seg: 0 },
  ],
  'M9L4-S06': [
    { cue: 'กุญแจของ Module 9', seg: 0 },
    { cue: 'โล่ MSA ล็อก Control Chart', seg: 1 },
    { cue: '4 กรณีศึกษา Module 10', seg: 1 },
  ],
  'M9L4-S08': V21_ITEMS.map((it) => ({ cue: it.show, seg: 0 })),
};
