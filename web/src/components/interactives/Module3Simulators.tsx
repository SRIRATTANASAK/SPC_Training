import React, { useMemo, useState } from 'react';
import { uiT } from '../../lib/uiI18n';
import abCsv from '../../../../modules/module-03/data/workshop_m3_machine_a_vs_b.csv?raw';
import { fCdf, normCdf, normInv, normPdf, seeded, tCdf, tInv } from '../visuals/kit/stats';
import { ChoiceDrill, PassBadge, SimFrame, SimPair, fx, mean, parseCsvRows, quantile, sampleSd, saveLessonScore } from '../visuals/kit/simCore';
import type { ChoiceItem } from '../visuals/kit/simCore';

// SIM-PHASE2-2026-12-06 — Module 3 simulators (spec_sim_set1.md §3.1–3.5). Scores go to the M3 progress store.

/* ======================================================================
   Pure computations (also imported by the evidence check script)
   ====================================================================== */

/** two-sided t interval x̄ ± t(1−α/2, n−1)·s/√n */
export const tInterval = (xbar: number, s: number, n: number, conf: number) => {
  const t = tInv(1 - (1 - conf) / 2, n - 1);
  const half = (t * s) / Math.sqrt(n);
  return { t, half, lo: xbar - half, hi: xbar + half };
};

/** one CI-capture round: 20 samples of size n from N(μ, s), seed fixed per round */
export const CI_MU = 100;
export const ciRound = (seed: number, n: number, s: number, conf: number) => {
  const g = seeded(seed);
  return Array.from({ length: 20 }, () => {
    const xs = Array.from({ length: n }, () => CI_MU + s * g.gauss());
    const iv = tInterval(mean(xs), sampleSd(xs), n, conf);
    return { xbar: mean(xs), ...iv, hit: iv.lo <= CI_MU && CI_MU <= iv.hi };
  });
};

/** two-sided z test on x̄ (σ units): H₀ mean 0, H₁ mean Δ, SE = 1/√n */
export const powerCalc = (alpha: number, delta: number, n: number) => {
  const zc = normInv(1 - alpha / 2);
  const shift = delta * Math.sqrt(n);
  const power = 1 - normCdf(zc - shift) + normCdf(-zc - shift);
  return { zc, crit: zc / Math.sqrt(n), se: 1 / Math.sqrt(n), power, beta: 1 - power };
};

/** Machine A vs B workshop — everything from the CSV */
export const abStats = () => {
  const rows = parseCsvRows(abCsv);
  const pick = (m: string, k: string) => rows.filter((r) => r.Machine === m).map((r) => Number(r[k]));
  const one = (m: string) => {
    const x = pick(m, 'Pull_Force_N');
    const n = x.length;
    const m_ = mean(x);
    const s = sampleSd(x);
    const ci = tInterval(m_, s, n, 0.95);
    return {
      machine: m,
      x,
      n,
      mean: m_,
      sd: s,
      se: s / Math.sqrt(n),
      ci,
      min: Math.min(...x),
      q1: quantile(x, 0.25),
      median: quantile(x, 0.5),
      q3: quantile(x, 0.75),
      max: Math.max(...x),
      cycle: mean(pick(m, 'Cycle_Time_sec')),
    };
  };
  const A = one('MC-A');
  const B = one('MC-B');
  const TARGET = 120;
  // 1-sample t of MC-A vs target
  const t1 = (A.mean - TARGET) / A.se;
  const p1 = 2 * (1 - tCdf(Math.abs(t1), A.n - 1));
  // F test of equal variances (two-sided)
  const F = A.sd ** 2 / B.sd ** 2;
  const cF = fCdf(F, A.n - 1, B.n - 1);
  const pF = 2 * Math.min(cF, 1 - cF);
  // pooled 2-sample t (B − A)
  const df = A.n + B.n - 2;
  const sp = Math.sqrt(((A.n - 1) * A.sd ** 2 + (B.n - 1) * B.sd ** 2) / df);
  const seDiff = sp * Math.sqrt(1 / A.n + 1 / B.n);
  const diff = B.mean - A.mean;
  const t2 = diff / seDiff;
  const p2 = 2 * (1 - tCdf(Math.abs(t2), df));
  const tc = tInv(0.975, df);
  return { A, B, TARGET, LSL: 105, t1, p1, F, pF, df, sp, seDiff, diff, t2, p2, tcDiff: tc, ciDiff: [diff - tc * seDiff, diff + tc * seDiff] as [number, number] };
};

const pText = (p: number) => (p < 0.0001 ? '< 0.0001' : fx(p, 3));

/* ======================================================================
   3.1 M3L1-S04 — Strategy Matcher
   ====================================================================== */
const STRATEGIES = ['Random', 'Stratified', 'Rational Subgroup', 'Systematic', 'Convenience'];
const STRATEGY_ITEMS: ChoiceItem[] = [
  { id: 's1', prompt: 'IQC สุ่มตรวจรับสินค้า 30 ชิ้นจากพาเลทเพื่อประเมินคุณภาพทั้งล็อต', options: STRATEGIES, answer: 'Random', rationale: 'ทุกชิ้นในล็อตมีโอกาสถูกเลือกเท่ากัน จึงใช้ประเมินคุณภาพเฉลี่ยทั้งล็อตได้' },
  { id: 's2', prompt: 'เก็บชิ้นงานจากแม่พิมพ์ Cavity 1, 2, 3, 4 อย่างละเท่า ๆ กัน', options: STRATEGIES, answer: 'Stratified', rationale: 'แบ่งชั้นตามแหล่ง (Cavity) แล้วสุ่มทุกชั้น เพื่อเทียบความต่างระหว่างกลุ่มและไม่ตกหล่นกลุ่มเล็ก' },
  { id: 's3', prompt: 'หยิบ 5 ชิ้นที่ผลิตติดกันทุก ๆ 1 ชั่วโมง เพื่อดู Special Cause ตามเวลา', options: STRATEGIES, answer: 'Rational Subgroup', rationale: 'ในกลุ่มมีแต่ Common Cause (ผลิตติดกัน สภาวะเดียวกัน) ส่วนช่วงห่างระหว่างกลุ่มเปิดโอกาสให้จับ Special Cause' },
  { id: 's4', prompt: 'เก็บชิ้นที่ 1 ของทุก ๆ 50 ชิ้นตามรอบเครื่อง', options: STRATEGIES, answer: 'Systematic', rationale: 'เลือกตามช่วงห่างคงที่ (ทุกชิ้นที่ k) — ระวังถ้ารอบเก็บไปตรงกับคาบของกระบวนการ' },
  { id: 's5', prompt: 'ให้พนักงานหยิบชิ้นที่วางอยู่ใกล้มือที่สุดมาวัด', options: STRATEGIES, answer: 'Convenience', rationale: 'เป็นกับดัก: เลือกตามความสะดวก ข้อมูลเอนเอียง ไม่ควรใช้กับ SPC' },
];

export const StrategyMatcher: React.FC = () => {
  const [done, setDone] = useState(false);
  return (
    <SimFrame name="M3L1-S04" title={uiT('Strategy Matcher — เลือกวิธีสุ่มให้ตรงสถานการณ์หน้างาน')}>
      <p className="text-sm text-slate-700">{uiT('จับคู่ 5 สถานการณ์กับวิธีสุ่ม 1 ใน 5 แบบ · ผ่านเกณฑ์ 4/5 ข้อ')}</p>
      <ChoiceDrill
        name="strategy"
        items={STRATEGY_ITEMS.map((it) => ({ ...it, prompt: uiT(String(it.prompt)), rationale: uiT(String(it.rationale)) }))}
        passAt={4}
        onPass={() => {
          saveLessonScore('M3', 'L1', 10);
          setDone(true);
        }}
      />
      <PassBadge done={done} text={uiT('ตอบถูก ≥ 4/5 เพื่อบันทึกคะแนนบทที่ 1')} />
    </SimFrame>
  );
};

/* ======================================================================
   3.2 M3L2-S04 — CI Capture Explorer
   ====================================================================== */
const CiBars: React.FC<{ w: number; rows: ReturnType<typeof ciRound> }> = ({ w, rows }) => {
  const PL = 30;
  const PR = 8;
  const RH = 13;
  const top = 26;
  const span = Math.max(...rows.map((r) => Math.max(Math.abs(r.lo - CI_MU), Math.abs(r.hi - CI_MU)))) * 1.08;
  const sx = (v: number) => PL + ((v - (CI_MU - span)) / (2 * span)) * (w - PL - PR);
  const h = top + rows.length * RH + 24;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="block h-auto w-full" role="img" data-hits={rows.filter((r) => r.hit).length}>
      <title>{uiT('ช่วงความเชื่อมั่น 20 ช่วงจากการสุ่มซ้ำ เทียบกับค่า μ จริง 100.000')}</title>
      <line x1={sx(CI_MU)} x2={sx(CI_MU)} y1={top - 6} y2={h - 22} stroke="#0f172a" strokeWidth="1.2" strokeDasharray="4 3" />
      <text x={sx(CI_MU)} y={15} textAnchor="middle" fontSize={11} fontWeight={700} fill="#0f172a">
        μ = {fx(CI_MU, 3)}
      </text>
      {rows.map((r, i) => {
        const y = top + i * RH + RH / 2;
        const c = r.hit ? '#047857' : '#e11d48';
        return (
          <g key={i} data-ci={i} data-hit={r.hit ? 1 : 0}>
            <text x={2} y={y + 4} fontSize={11} fontWeight={700} fill={c}>
              {r.hit ? '✓' : '✕'}
              {i + 1}
            </text>
            <line x1={sx(r.lo)} x2={sx(r.hi)} y1={y} y2={y} stroke={c} strokeWidth={r.hit ? 2.2 : 3} />
            <circle cx={sx(r.xbar)} cy={y} r={2.4} fill={c} />
          </g>
        );
      })}
      <text x={PL} y={h - 7} fontSize={11} fill="#334155">
        {fx(CI_MU - span, 2)}
      </text>
      <text x={w - PR} y={h - 7} textAnchor="end" fontSize={11} fill="#334155">
        {fx(CI_MU + span, 2)}
      </text>
    </svg>
  );
};

export const CiCaptureExplorer: React.FC = () => {
  const [conf, setConf] = useState(0.95);
  const [n, setN] = useState(20);
  const [s, setS] = useState(2);
  const [round, setRound] = useState(0);
  const [run, setRun] = useState<{ seed: number; n: number; s: number; conf: number; rows: ReturnType<typeof ciRound> } | null>(null);
  const [tried, setTried] = useState<number[]>([]);
  const [done, setDone] = useState(false);
  const t = tInv(1 - (1 - conf) / 2, n - 1);
  const simulate = () => {
    const r = round + 1;
    const seed = 20261206 + r;
    setRound(r);
    setRun({ seed, n, s, conf, rows: ciRound(seed, n, s, conf) });
    const nextTried = tried.includes(conf) ? tried : [...tried, conf];
    setTried(nextTried);
    if (nextTried.length >= 2) {
      saveLessonScore('M3', 'L2', 10);
      setDone(true);
    }
  };
  const hits = run ? run.rows.filter((r) => r.hit).length : 0;
  return (
    <SimFrame name="M3L2-S04" title={uiT('CI Capture Explorer — ช่วงความเชื่อมั่นจับ μ จริงได้กี่ครั้ง')}>
      <p className="text-sm text-slate-700">
        {uiT('ค่าเฉลี่ยจริงของกระบวนการ (ตั้งไว้คงที่):')} <b>μ = {fx(CI_MU, 3)}</b> · {uiT('ช่วงแต่ละเส้น = x̄ ± t(α/2, n−1)·s/√n')}
      </p>
      <div className="grid gap-3 sm:grid-cols-3">
        <fieldset className="rounded-lg border border-slate-200 bg-white p-2.5">
          <legend className="px-1 text-xs font-bold text-slate-700">{uiT('ระดับความเชื่อมั่น')}</legend>
          <div role="radiogroup" aria-label={uiT('เลือกระดับความเชื่อมั่น')} className="flex gap-1.5">
            {[0.9, 0.95, 0.99].map((c) => (
              <button key={c} type="button" role="radio" aria-checked={conf === c} aria-label={uiT('ความเชื่อมั่น {0}%', c * 100)} onClick={() => setConf(c)} className={`flex-1 rounded-md border px-2 py-1 text-sm font-bold ${conf === c ? 'border-sky-300 bg-sky-700 text-white' : 'border-slate-300 bg-slate-50 text-slate-800'}`}>
                {Math.round(c * 100)}%
              </button>
            ))}
          </div>
        </fieldset>
        <label className="rounded-lg border border-slate-200 bg-white p-2.5 text-xs font-bold text-slate-700">
          {uiT('ขนาดตัวอย่าง n =')} <span className="text-sky-800">{n}</span>
          <input type="range" min={5} max={100} step={1} value={n} onChange={(e) => setN(Number(e.target.value))} aria-label={uiT('ขนาดตัวอย่าง n ตั้งแต่ 5 ถึง 100')} className="mt-1 w-full" />
        </label>
        <label className="rounded-lg border border-slate-200 bg-white p-2.5 text-xs font-bold text-slate-700">
          {uiT('ส่วนเบี่ยงเบนมาตรฐาน s =')} <span className="text-sky-800">{fx(s, 1)}</span>
          <input type="range" min={0.5} max={5} step={0.1} value={s} onChange={(e) => setS(Number(e.target.value))} aria-label={uiT('ส่วนเบี่ยงเบนมาตรฐาน s ตั้งแต่ 0.5 ถึง 5.0')} className="mt-1 w-full" />
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <button type="button" onClick={simulate} aria-label={uiT('จำลองการสุ่มซ้ำ 20 ชุด')} className="rounded-lg bg-sky-700 px-3.5 py-1.5 font-bold text-white shadow-sm hover:bg-sky-700">
          Simulate 20 Repeated Samples
        </button>
        <span className="text-slate-700" data-tcrit={t}>
          {uiT('t({0}, df {1}) = {2} · ครึ่งความกว้างโดยประมาณ ±{3}', fx(1 - (1 - conf) / 2, 3), n - 1, fx(t, 3), fx((t * s) / Math.sqrt(n), 3))}
        </span>
      </div>
      {run && (
        <div className="rounded-lg border border-slate-200 bg-white p-2.5">
          <div className="mb-1 flex flex-wrap items-center justify-between gap-2 text-sm">
            <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-900">{uiT('ตัวอย่างการจำลอง 1 รอบ (รอบที่ {0}, seed {1})', round, run.seed)}</span>
            <span aria-live="polite" data-hits={hits} className="font-bold text-slate-900">
              {uiT('ครอบ {0}/20 · ความเชื่อมั่น {1}% · n = {2} · s = {3}', hits, Math.round(run.conf * 100), run.n, fx(run.s, 1))}
            </span>
          </div>
          <SimPair render={(w) => <CiBars w={w} rows={run.rows} />} />
          <p className="mt-1 text-xs text-slate-600">{uiT('✓ สีเขียว = ช่วงครอบ μ · ✕ สีแดง = ช่วงพลาด μ · จำนวนครอบในแต่ละรอบเปลี่ยนได้ตามโชค แต่เฉลี่ยระยะยาวใกล้ระดับความเชื่อมั่น')}</p>
        </div>
      )}
      <PassBadge done={done} text={uiT('กดจำลองอย่างน้อย 1 ครั้ง และลอง ≥ 2 ระดับความเชื่อมั่น (ลองแล้ว {0} ระดับ)', tried.length)} />
    </SimFrame>
  );
};

/* ======================================================================
   3.3 M3L3-S06 — Alpha–Beta–Power Visualizer
   ====================================================================== */
const PowerPlot: React.FC<{ w: number; alpha: number; delta: number; n: number }> = ({ w, alpha, delta, n }) => {
  const { crit, se } = powerCalc(alpha, delta, n);
  const h = 204;
  const top = 26;
  const base = 158;
  const lo = Math.min(-4 * se, -crit - se);
  const hi = Math.max(delta + 4 * se, crit + se);
  const sx = (v: number) => 6 + ((v - lo) / (hi - lo)) * (w - 12);
  const peak = normPdf(0, 0, se);
  const sy = (p: number) => base - (p / peak) * (base - top);
  const N = 160;
  const path = (mu: number, a: number, b: number, close: boolean) => {
    const pts = Array.from({ length: N + 1 }, (_, i) => a + ((b - a) * i) / N).map((x) => `${sx(x).toFixed(1)},${sy(normPdf(x, mu, se)).toFixed(1)}`);
    return close ? `M${sx(a).toFixed(1)},${base} L${pts.join(' L')} L${sx(b).toFixed(1)},${base} Z` : `M${pts.join(' L')}`;
  };
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="block h-auto w-full" role="img">
      <title>{uiT('โค้ง H₀ และ H₁ พร้อมพื้นที่ α β และ Power')}</title>
      <path d={path(delta, -crit, crit, true)} fill="#f97316" fillOpacity={0.45} data-area="beta" />
      <path d={path(delta, crit, hi, true)} fill="#10b981" fillOpacity={0.35} data-area="power" />
      <path d={path(delta, lo, -crit, true)} fill="#10b981" fillOpacity={0.35} />
      <path d={path(0, crit, hi, true)} fill="#e11d48" fillOpacity={0.6} data-area="alpha" />
      <path d={path(0, lo, -crit, true)} fill="#e11d48" fillOpacity={0.6} />
      <path d={path(0, lo, hi, false)} fill="none" stroke="#334155" strokeWidth="1.6" />
      <path d={path(delta, lo, hi, false)} fill="none" stroke="#0369a1" strokeWidth="1.6" />
      <line x1={6} x2={w - 6} y1={base} y2={base} stroke="#64748b" />
      {[-crit, crit].map((c) => (
        <line key={c} x1={sx(c)} x2={sx(c)} y1={top - 8} y2={base} stroke="#e11d48" strokeWidth="1.2" strokeDasharray="4 3" />
      ))}
      <text x={sx(crit) + 3} y={top - 12} fontSize={11} fontWeight={700} fill="#be123c">
        α/2
      </text>
      <text x={sx(-crit) - 3} y={top - 12} textAnchor="end" fontSize={11} fontWeight={700} fill="#be123c">
        α/2
      </text>
      <text x={sx(0)} y={base + 14} textAnchor="middle" fontSize={11} fontWeight={700} fill="#334155">
        H₀: 0
      </text>
      <text x={sx(delta)} y={base + 28} textAnchor="middle" fontSize={11} fontWeight={700} fill="#0369a1">
        H₁: Δ = {fx(delta, 1)}
      </text>
    </svg>
  );
};

export const PowerVisualizer: React.FC = () => {
  const N0 = 10;
  const [alpha, setAlpha] = useState(0.05);
  const [delta, setDelta] = useState(0.5);
  const [n, setN] = useState(N0);
  const [raisedN, setRaisedN] = useState(false);
  const [done, setDone] = useState(false);
  const r = powerCalc(alpha, delta, n);
  const onN = (v: number) => {
    const up = v > n;
    setN(v);
    if (up) setRaisedN(true);
    const pw = powerCalc(alpha, delta, v).power;
    if ((up || raisedN) && v > N0 && pw >= 0.8 && !done) {
      saveLessonScore('M3', 'L3', 10);
      setDone(true);
    }
  };
  return (
    <SimFrame name="M3L3-S06" title={uiT('Alpha–Beta–Power Visualizer (การทดสอบสองทาง)')}>
      <p className="min-w-0 border-l-4 border-sky-600 bg-sky-50 px-3 py-1.5 text-xs text-sky-900 sm:text-sm" data-howto>
        {uiT('เลื่อนสไลเดอร์ 3 ตัวข้างล่าง แล้วดูพื้นที่สีขยับทันที: แดง = α · ส้ม = β · เขียว = Power')}
      </p>
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="rounded-lg border border-slate-200 bg-white p-2.5 text-xs font-bold text-slate-700">
          α = <span className="text-rose-700">{fx(alpha, 2)}</span>
          <input type="range" min={0.01} max={0.1} step={0.01} value={alpha} onChange={(e) => setAlpha(Number(e.target.value))} aria-label={uiT('ระดับนัยสำคัญ α ตั้งแต่ 0.01 ถึง 0.10')} className="mt-1 w-full" />
        </label>
        <label className="rounded-lg border border-slate-200 bg-white p-2.5 text-xs font-bold text-slate-700">
          {uiT('Δ (หน่วย σ) =')} <span className="text-sky-800">{fx(delta, 1)}</span>
          <input type="range" min={0.2} max={2} step={0.1} value={delta} onChange={(e) => setDelta(Number(e.target.value))} aria-label={uiT('ขนาดผลต่าง Δ ในหน่วย σ ตั้งแต่ 0.2 ถึง 2.0')} className="mt-1 w-full" />
        </label>
        <label className="rounded-lg border border-slate-200 bg-white p-2.5 text-xs font-bold text-slate-700">
          n = <span className="text-sky-800">{n}</span>
          <input type="range" min={5} max={100} step={1} value={n} onChange={(e) => onN(Number(e.target.value))} aria-label={uiT('ขนาดตัวอย่าง n ตั้งแต่ 5 ถึง 100')} className="mt-1 w-full" />
        </label>
      </div>
      <div className="rounded-lg border border-slate-200 bg-white p-2.5">
        <SimPair render={(w) => <PowerPlot w={w} alpha={alpha} delta={delta} n={n} />} />
        <div aria-live="polite" className="mt-1 grid grid-cols-3 gap-2 text-center text-xs sm:text-sm" data-power={r.power} data-beta={r.beta}>
          <div className="rounded bg-rose-50 px-1 py-1 text-rose-900">
            {uiT('α (แดง)')} <b>{fx(alpha * 100, 0)}%</b>
          </div>
          <div className="rounded bg-orange-50 px-1 py-1 text-orange-900">
            {uiT('β (ส้ม)')} <b>{fx(r.beta * 100, 1)}%</b>
          </div>
          <div className="rounded bg-emerald-50 px-1 py-1 text-emerald-900">
            {uiT('Power (เขียว)')} <b>{fx(r.power * 100, 1)}%</b>
          </div>
        </div>
        <p className="mt-1 text-xs text-slate-600">
          {uiT('แกนนอน = ค่าเฉลี่ยตัวอย่างในหน่วย σ · ค่าวิกฤต ±z(1−α/2)/√n = ±{0} · ใช้ z (ประมาณแบบรู้ σ) · β = พื้นที่ใต้ H₁ ระหว่างค่าวิกฤต', fx(r.crit, 3))}
        </p>
      </div>
      <section className="min-w-0 space-y-2 rounded-lg border border-sky-200 bg-white p-3 text-xs leading-relaxed text-slate-800 sm:text-sm" data-explainer>
        <h5 className="text-sm font-bold text-sky-900 sm:text-base">{uiT('อ่านกราฟนี้อย่างไร (สำหรับผู้เริ่มต้น)')}</h5>
        <p>{uiT('เรามีข้อมูลตัวอย่างชุดหนึ่ง แล้วต้องตัดสินว่า "ความต่างที่สงสัยมีจริง หรือเป็นแค่ความผันแปรปกติ" — นี่คือหัวใจของ Hypothesis Test')}</p>
        <ol className="list-decimal space-y-1 pl-5" data-explainer-list>
          <li>{uiT('เส้นโค้งซ้าย (H₀: 0) = สมมติฐานว่า "ยังไม่มีอะไรเปลี่ยน" · เส้นโค้งขวา (H₁: Δ) = สมมติฐานว่า "มีความต่างจริง Δ หน่วย σ"')}</li>
          <li>{uiT('เส้นประแดง = ค่าวิกฤต — ถ้าค่าเฉลี่ยตัวอย่างตกนอกเส้นนี้ เราฟันธงว่า "มีนัยสำคัญ"')}</li>
          <li>{uiT('แดง (α) = ระดับนัยสำคัญที่ยอมรับได้: โอกาสฟันธงว่า "มีของ" ทั้งที่จริงไม่มี = เตือนผิด (False Alarm)')}</li>
          <li>{uiT('ส้ม (β) = มีของจริงแต่ตรวจไม่เจอ = พลาดของจริง (พื้นที่ใต้ H₁ ระหว่างค่าวิกฤต)')}</li>
          <li>{uiT('เขียว (Power = 1−β) = พื้นที่ใต้ H₁ ที่ตกนอกค่าวิกฤตทั้งสองข้าง = จับของจริงได้ — เป้า ≥ 80%')}</li>
        </ol>
        <div className="min-w-0 space-y-1 rounded-md bg-amber-50 p-2 text-amber-950" aria-live="polite" data-live-example>
          <p>
            {uiT('ตอนนี้ α = {0}%, Δ = {1}σ, n = {2} → β = {3}%, Power = {4}%', fx(alpha * 100, 0), fx(delta, 1), n, fx(r.beta * 100, 1), fx(r.power * 100, 1))}
          </p>
          <p>
            {uiT('ถ้ามีของจริงขนาด {0}σ และตรวจซ้ำ 100 ครั้ง → จับได้ประมาณ {1} ครั้ง พลาดประมาณ {2} ครั้ง · ถ้าไม่มีของจริงเลย → ฟันธงผิด (เตือนผิด) ประมาณ {3} ครั้ง จาก 100', fx(delta, 1), Math.round(r.power * 100), Math.round(r.beta * 100), Math.round(alpha * 100))}
          </p>
        </div>
        <div className="font-bold text-sky-900">{uiT('ลองทำ 3 อย่าง')}</div>
        <ol className="list-decimal space-y-1 pl-5" data-try-list>
          <li>{uiT('ลาก α ลงเป็น 0.01 → แดงเล็กลง แต่ส้มใหญ่ขึ้น = พลาดของจริงมากขึ้น')}</li>
          <li>{uiT('ลาก Δ ขึ้น → โค้งขวาถอยห่างจาก H₀ → Power สูงขึ้น (ของต่างกันชัด = จับง่าย)')}</li>
          <li>{uiT('ลาก n ขึ้น → โค้งแคบลงทั้งสอง → β ลด และ Power เพิ่ม โดย α คงเดิม')}</li>
        </ol>
        <p className="text-slate-700">{uiT('ตัวอย่างจากสูตร: α = 0.05, Δ = 0.5σ → n = 10 ได้ Power 35.3% · n = 30 ได้ 78.2% · n = 64 ได้ 97.9%')}</p>
      </section>
      <PassBadge
        done={done}
        text={uiT('ภารกิจบทนี้: เพิ่ม n จนได้ Power ≥ 80% → รับ 10 คะแนนกิจกรรม (ไม่ใช่ข้อสอบ)')}
        doneText="✓ ภารกิจบทนี้สำเร็จ — ได้ 10 คะแนนกิจกรรมแล้ว"
      />
    </SimFrame>
  );
};

/* ======================================================================
   3.4 M3L4-S05 — Test Selection Wizard
   ====================================================================== */
const TESTS = ['1-Sample t', '2-Sample t', 'Paired t', 'One-Way ANOVA', 'Equal-Variance F-test', 'Non-parametric'];
const TEST_ITEMS: ChoiceItem[] = [
  { id: 't1', prompt: 'เทียบแรงดึงเฉลี่ยของเครื่องเดียวกับเป้า 120 N', options: TESTS, answer: '1-Sample t', rationale: 'มี 1 กลุ่มเทียบกับค่าเป้าคงที่ ไม่รู้ σ ประชากร → 1-Sample t' },
  { id: 't2', prompt: 'เทียบแรงดึงเฉลี่ย MC-A กับ MC-B (คนละเครื่อง ชิ้นงานไม่เกี่ยวกัน)', options: TESTS, answer: '2-Sample t', rationale: '2 กลุ่มที่เป็นอิสระต่อกัน (ไม่ได้จับคู่ชิ้นเดียวกัน) → 2-Sample t' },
  { id: 't3', prompt: 'วัดชิ้นเดียวกันก่อนและหลังอบ แล้วดูว่าค่าเปลี่ยนไหม', options: TESTS, answer: 'Paired t', rationale: 'ข้อมูลจับคู่ชิ้นเดียวกันก่อน/หลัง ต้องใช้ผลต่างรายคู่ → Paired t' },
  { id: 't4', prompt: 'เทียบค่าเฉลี่ยของ 4 Cavity พร้อมกันในครั้งเดียว', options: TESTS, answer: 'One-Way ANOVA', rationale: 'มี ≥ 3 กลุ่ม การทำ t หลายคู่ทำให้ α สะสม → One-Way ANOVA' },
  { id: 't5', prompt: 'ตรวจว่าสองเครื่องมี SD ต่างกันจริงไหม', options: TESTS, answer: 'Equal-Variance F-test', rationale: 'คำถามเรื่องความแปรปรวน ไม่ใช่ค่าเฉลี่ย → F-test (s₁²/s₂²)' },
  { id: 't6', prompt: 'ข้อมูล 20 จุด เบ้มาก ตรวจ Normality ไม่ผ่าน', options: TESTS, answer: 'Non-parametric', rationale: 'ตัวอย่างเล็กและไม่ปกติ เงื่อนไขของ t ไม่เป็นจริง → ใช้วิธี Non-parametric (เทียบมัธยฐาน/อันดับ)' },
];

export const TestSelectionWizard: React.FC = () => {
  const [done, setDone] = useState(false);
  return (
    <SimFrame name="M3L4-S05" title={uiT('Test Selection Wizard — เลือกการทดสอบให้ตรงโจทย์')}>
      <p className="text-sm text-slate-700">{uiT('6 สถานการณ์จากโรงงาน · ผ่านเกณฑ์ 5/6 ข้อ')}</p>
      <ChoiceDrill
        name="tests"
        items={TEST_ITEMS.map((it) => ({ ...it, prompt: uiT(String(it.prompt)), rationale: uiT(String(it.rationale)) }))}
        passAt={5}
        onPass={() => {
          saveLessonScore('M3', 'L4', 10);
          setDone(true);
        }}
      />
      <PassBadge done={done} text={uiT('ตอบถูก ≥ 5/6 เพื่อบันทึกคะแนนบทที่ 4')} />
    </SimFrame>
  );
};

/* ======================================================================
   3.5 M3L4-S06 — Hypothesis Test Lab (Machine A vs B)
   ====================================================================== */
type Ab = ReturnType<typeof abStats>;
const AbPlot: React.FC<{ w: number; st: Ab }> = ({ w, st }) => {
  const groups = [st.A, st.B];
  const all = [...st.A.x, ...st.B.x, st.TARGET];
  const lo = Math.floor(Math.min(...all) - 1);
  const hi = Math.ceil(Math.max(...all) + 1);
  const PL = 44;
  const sx = (v: number) => PL + ((v - lo) / (hi - lo)) * (w - PL - 8);
  const rowH = 58;
  const h = 24 + groups.length * rowH + 24;
  const ticks = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).filter((v) => v % 2 === 0);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="block h-auto w-full" role="img">
      <title>{uiT('Box plot และ 95% CI ของแรงดึง MC-A เทียบ MC-B พร้อมเส้นเป้า 120 N')}</title>
      <line x1={sx(st.TARGET)} x2={sx(st.TARGET)} y1={18} y2={h - 22} stroke="#7c3aed" strokeDasharray="4 3" strokeWidth="1.3" />
      <text x={sx(st.TARGET)} y={14} textAnchor="middle" fontSize={11} fontWeight={700} fill="#6d28d9">
        {uiT('เป้า {0}', fx(st.TARGET, 1))}
      </text>
      {groups.map((g, k) => {
        const y = 24 + k * rowH;
        const c = k === 0 ? '#0369a1' : '#047857';
        return (
          <g key={g.machine} data-box={g.machine}>
            <text x={2} y={y + 22} fontSize={11} fontWeight={700} fill={c}>
              {g.machine}
            </text>
            <line x1={sx(g.min)} x2={sx(g.max)} y1={y + 18} y2={y + 18} stroke={c} />
            <rect x={sx(g.q1)} y={y + 8} width={sx(g.q3) - sx(g.q1)} height={20} fill={c} fillOpacity={0.15} stroke={c} />
            <line x1={sx(g.median)} x2={sx(g.median)} y1={y + 8} y2={y + 28} stroke={c} strokeWidth="2" />
            {[g.min, g.max].map((v, i) => (
              <line key={i} x1={sx(v)} x2={sx(v)} y1={y + 12} y2={y + 24} stroke={c} />
            ))}
            <line x1={sx(g.ci.lo)} x2={sx(g.ci.hi)} y1={y + 40} y2={y + 40} stroke="#0f172a" strokeWidth="2" />
            {[g.ci.lo, g.ci.hi].map((v, i) => (
              <line key={i} x1={sx(v)} x2={sx(v)} y1={y + 35} y2={y + 45} stroke="#0f172a" strokeWidth="1.5" />
            ))}
            <circle cx={sx(g.mean)} cy={y + 40} r={3} fill="#0f172a" />
            <text x={2} y={y + 44} fontSize={11} fill="#334155">
              95% CI
            </text>
          </g>
        );
      })}
      <line x1={PL} x2={w - 8} y1={h - 22} y2={h - 22} stroke="#94a3b8" />
      {ticks.map((v) => (
        <text key={v} x={sx(v)} y={h - 8} textAnchor="middle" fontSize={11} fill="#334155">
          {v}
        </text>
      ))}
    </svg>
  );
};

export const HypothesisTestLab: React.FC = () => {
  const st = useMemo(abStats, []);
  const [calc, setCalc] = useState(false);
  const [done, setDone] = useState(false);
  const inCi = st.A.ci.lo <= st.TARGET && st.TARGET <= st.A.ci.hi;
  const varsDiffer = st.pF < 0.05;
  const meansDiffer = st.p2 < 0.05;
  const bBetter = st.diff > 0 && st.B.sd < st.A.sd && st.B.cycle < st.A.cycle;
  const items: ChoiceItem[] = [
    {
      id: 'q1',
      prompt: uiT('{0} N อยู่ใน 95% CI ของ MC-A ไหม และสรุป 1-Sample t อย่างไร', fx(st.TARGET, 1)),
      options: [uiT('อยู่ใน CI → ไม่ปฏิเสธ H₀ (fail to reject)'), uiT('อยู่นอก CI → ปฏิเสธ H₀')],
      answer: uiT(inCi ? 'อยู่ใน CI → ไม่ปฏิเสธ H₀ (fail to reject)' : 'อยู่นอก CI → ปฏิเสธ H₀'),
      rationale: uiT('CI ของ MC-A = [{0}, {1}] · t = {2}, p = {3}', fx(st.A.ci.lo, 3), fx(st.A.ci.hi, 3), fx(st.t1, 3), pText(st.p1)),
    },
    {
      id: 'q2',
      prompt: uiT('F-test สรุปเรื่องความแปรปรวนของสองเครื่องว่าอย่างไร'),
      options: [uiT('ความแปรปรวนไม่ต่างกัน (ใช้ pooled SD ได้)'), uiT('ความแปรปรวนต่างกันชัดเจน')],
      answer: uiT(varsDiffer ? 'ความแปรปรวนต่างกันชัดเจน' : 'ความแปรปรวนไม่ต่างกัน (ใช้ pooled SD ได้)'),
      rationale: `F = ${fx(st.F, 3)}, p = ${pText(st.pF)} (df ${st.A.n - 1}, ${st.B.n - 1}) ${varsDiffer ? '< 0.05' : '> 0.05'}`,
    },
    {
      id: 'q3',
      prompt: uiT('2-Sample t ได้ p {0} หมายความว่าอะไร', pText(st.p2)),
      options: [uiT('ค่าเฉลี่ยสองเครื่องต่างกันจริงทางสถิติ'), uiT('ค่าเฉลี่ยสองเครื่องไม่ต่างกัน')],
      answer: uiT(meansDiffer ? 'ค่าเฉลี่ยสองเครื่องต่างกันจริงทางสถิติ' : 'ค่าเฉลี่ยสองเครื่องไม่ต่างกัน'),
      rationale: uiT('t = {0} (df {1}) · 95% CI ของผลต่าง [{2}, {3}] {4}', fx(st.t2, 3), st.df, fx(st.ciDiff[0], 3), fx(st.ciDiff[1], 3), uiT(st.ciDiff[0] > 0 || st.ciDiff[1] < 0 ? 'ไม่ครอบ 0' : 'ครอบ 0')),
    },
    {
      id: 'q4',
      prompt: uiT('ควรเปลี่ยนไปใช้ MC-B เป็นหลักไหม'),
      options: [uiT('ควร — แรงดึงสูงกว่า SD ต่ำกว่า และรอบเร็วกว่า'), uiT('ไม่ควร — ต่างแค่ทางสถิติ ไม่มีผลหน้างาน')],
      answer: uiT(bBetter ? 'ควร — แรงดึงสูงกว่า SD ต่ำกว่า และรอบเร็วกว่า' : 'ไม่ควร — ต่างแค่ทางสถิติ ไม่มีผลหน้างาน'),
      rationale: uiT('ต่าง +{0} N · SD {1} → {2} · Cycle time เฉลี่ยจาก CSV {3} → {4} s', fx(st.diff, 2), fx(st.A.sd, 4), fx(st.B.sd, 4), fx(st.A.cycle, 3), fx(st.B.cycle, 3)),
    },
  ];
  const rowsT: [string, (g: Ab['A']) => string][] = [
    ['n', (g) => String(g.n)],
    [uiT('ค่าเฉลี่ย (N)'), (g) => fx(g.mean, 3)],
    ['SD', (g) => fx(g.sd, 4)],
    ['SE = SD/√n', (g) => fx(g.se, 4)],
    ['95% CI', (g) => `[${fx(g.ci.lo, 3)}, ${fx(g.ci.hi, 3)}]`],
    [uiT('Cycle time เฉลี่ย (s)'), (g) => fx(g.cycle, 3)],
  ];
  return (
    <SimFrame name="M3L4-S06" title={uiT('Hypothesis Test Lab — Machine A vs Machine B (ข้อมูลจริงจาก CSV)')}>
      <p className="text-xs text-slate-600">
        {uiT('ไฟล์ workshop_m3_machine_a_vs_b.csv · Pull_Force_N · MC-A {0} ชิ้น / MC-B {1} ชิ้น · เป้า {2} N · LSL {3} N', st.A.n, st.B.n, fx(st.TARGET, 1), fx(st.LSL, 1))}
      </p>
      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="w-full text-xs sm:text-sm" data-table="ab">
          <thead className="bg-slate-100 text-slate-800">
            <tr>
              <th className="px-2 py-1 text-left">{uiT('ค่าสถิติ')}</th>
              <th className="px-2 py-1 text-right">MC-A</th>
              <th className="px-2 py-1 text-right">MC-B</th>
            </tr>
          </thead>
          <tbody>
            {rowsT.map(([k, f]) => (
              <tr key={k} className="border-t border-slate-100">
                <td className="px-2 py-1 text-slate-700">{k}</td>
                <td className="px-2 py-1 text-right font-mono">{f(st.A)}</td>
                <td className="px-2 py-1 text-right font-mono">{f(st.B)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="rounded-lg border border-slate-200 bg-white p-2.5">
        <SimPair render={(w) => <AbPlot w={w} st={st} />} />
        <p className="text-xs text-slate-600">{uiT('กล่อง = Q1–Q3 · เส้นในกล่อง = มัธยฐาน · หนวด = ค่าต่ำสุด–สูงสุด · แถบดำ = 95% CI ของค่าเฉลี่ย')}</p>
      </div>
      <button type="button" onClick={() => setCalc(true)} aria-label={uiT('คำนวณการทดสอบสมมติฐาน')} className="rounded-lg bg-sky-700 px-3.5 py-1.5 text-sm font-bold text-white shadow-sm hover:bg-sky-700">
        {uiT('คำนวณ')}
      </button>
      {calc && (
        <div aria-live="polite" className="grid gap-2 text-xs sm:grid-cols-3 sm:text-sm" data-results="ab">
          <div className="rounded-lg border border-slate-200 bg-white p-2">
            <b>1) 1-Sample t (MC-A vs {fx(st.TARGET, 1)})</b>
            <div>t = {fx(st.t1, 3)} · df {st.A.n - 1}</div>
            <div>p = {pText(st.p1)}</div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-2">
            <b>{uiT('2) F-test ความแปรปรวน')}</b>
            <div>F = s²A/s²B = {fx(st.F, 3)}</div>
            <div>{uiT('p (สองทาง) = {0}', pText(st.pF))}</div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-2">
            <b>3) 2-Sample t (B − A, pooled)</b>
            <div>{uiT('ผลต่าง +{0} N · Sp {1} · SE {2}', fx(st.diff, 3), fx(st.sp, 4), fx(st.seDiff, 4))}</div>
            <div>
              t = {fx(st.t2, 3)} (df {st.df}) · p {pText(st.p2)}
            </div>
            <div>
              95% CI [{fx(st.ciDiff[0], 3)}, {fx(st.ciDiff[1], 3)}]
            </div>
          </div>
        </div>
      )}
      {calc && (
        <>
          <ChoiceDrill
            name="ab-questions"
            items={items}
            passAt={3}
            onPass={() => {
              saveLessonScore('M3', 'L4', 10);
              setDone(true);
            }}
          />
          <p className="text-xs text-slate-600">
            {uiT('หมายเหตุ: Cycle time คำนวณจาก CSV ได้ {0} → {1} s', fx(st.A.cycle, 3), fx(st.B.cycle, 3))}
          </p>
        </>
      )}
      <PassBadge done={done} text={uiT(calc ? 'ตอบคำถามวิเคราะห์ถูก ≥ 3/4 เพื่อบันทึกคะแนนบทที่ 4' : 'กด "คำนวณ" แล้วตอบคำถามวิเคราะห์ 4 ข้อ')} />
    </SimFrame>
  );
};
