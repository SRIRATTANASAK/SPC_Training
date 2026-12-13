import React, { useMemo, useState } from 'react';
import sgCsv from '../../../../modules/module-05/data/workshop_m5_control_chart_subgroups.csv?raw';
import { seeded } from '../visuals/kit/stats';
import { ChoiceDrill, PassBadge, RULE_LABEL, SimChart, SimFrame, SimPair, evalRules, fx, mean, parseCsvRows, range, saveLessonScore } from '../visuals/kit/simCore';
import type { ChoiceItem, RuleKey } from '../visuals/kit/simCore';
import { uiT } from '../../lib/uiI18n';

// SIM-PHASE2-2026-12-06 — Module 5 simulators (spec_sim_set1.md §3.6–3.10). Scores go to the M5 progress store.

/* ======================================================================
   Pure computations (also imported by the evidence check script)
   ====================================================================== */

/** X̄-R constants for n = 5, as declared in the course (M5L4-S07): A2, D3, D4, d2 */
export const N5 = { A2: 0.577, D3: 0, D4: 2.114, d2: 2.326 };
export const SPEC = { LSL: 24.92, USL: 25.08 };

export interface Subgroup {
  id: string;
  values: number[];
  xbar: number;
  r: number;
}
export const subgroups = (): Subgroup[] => {
  const rows = parseCsvRows(sgCsv);
  const ids = [...new Set(rows.map((r) => r.Subgroup_ID))];
  return ids.map((id) => {
    const values = rows.filter((r) => r.Subgroup_ID === id).map((r) => Number(r.Shaft_OD_mm));
    return { id, values, xbar: mean(values), r: range(values) };
  });
};
export const xrLimits = (g: Subgroup[]) => {
  const cl = mean(g.map((s) => s.xbar));
  const rbar = mean(g.map((s) => s.r));
  const sigmaX = (N5.A2 * rbar) / 3;
  return { k: g.length, cl, rbar, ucl: cl + N5.A2 * rbar, lcl: cl - N5.A2 * rbar, uclR: N5.D4 * rbar, lclR: N5.D3 * rbar, sigmaX };
};
export type Limits = ReturnType<typeof xrLimits>;

/** WE/Nelson rules on the X̄ chart (z in σ_X̄ units) + Rule 1 on the R chart (upper only, LCL_R = 0) */
export const analyzeXR = (g: Subgroup[], L: Limits) => {
  const z = g.map((s) => (s.xbar - L.cl) / L.sigmaX);
  const x = evalRules(z, 'two');
  const rHigh = g.map((s, i) => (s.r > L.uclR ? i : -1)).filter((i) => i >= 0);
  const special = new Set<number>([...x.r1, ...rHigh, ...x.we2, ...x.we3]);
  // a 7-point run signals the whole run, not just the 7th point
  x.run7.forEach((i) => [0, 1, 2, 3, 4, 5, 6].forEach((d) => special.add(i - d)));
  return { z, x, rHigh, special: [...special].sort((a, b) => a - b) };
};

/** AST-M5-020 panel 2: lower-is-better characteristic declared in the spec (mean 0.10, SD 0.09, n 5) */
export const astM5020 = () => {
  const m = 0.1;
  const sd = 0.09;
  const n = 5;
  const rbar = sd * N5.d2;
  return { m, sd, n, rbar, ucl: m + N5.A2 * rbar, lcl: m - N5.A2 * rbar };
};

/** M5L4-S06 teaching events (σ units, declared data) — which rule fires is computed by evalRules */
const BASE = [0.3, -0.6, 1.2, -0.2, 0.5, -1.1, 0.1, 0.6, 0.9, 1.3, -0.7, 0.2, -0.3, 0.8, -1.2, 0.4, -0.5, -0.9, 0.1, 0.3];
export const RULE_EVENTS: { key: string; label: string; target: RuleKey; z: number[] }[] = [
  { key: 'e1', label: '1 จุดเกิน 3σ', target: 'r1', z: [...BASE.slice(0, 6), -3.4, ...BASE.slice(7, 16), 3.6, 0.2, -0.4, 0.5] },
  { key: 'e2', label: '2 ใน 3 จุดใน Zone A', target: 'we2', z: [...BASE.slice(0, 15), 2.4, 0.5, 2.5, -0.3, 0.2] },
  { key: 'e3', label: '4 ใน 5 จุดใน Zone B', target: 'we3', z: [...BASE.slice(0, 12), -0.4, -0.6, 1.4, 1.6, 0.6, 1.3, 1.5, -0.2] },
  { key: 'e4', label: '7 จุดฝั่งเดียว (AIAG)', target: 'run7', z: [...BASE.slice(0, 11), -0.5, 0.4, 0.8, 0.3, 0.9, 0.5, 0.7, 0.4, -0.6] },
  { key: 'e5', label: 'Trend 6 จุด', target: 'trend6', z: [...BASE.slice(0, 12), -0.3, -1.0, -0.6, -0.1, 0.4, 0.9, 1.4, 0.2] },
  { key: 'e6', label: '14 จุดสลับขึ้นลง (Nelson)', target: 'alt14', z: [...BASE.slice(0, 4), 0.7, -0.6, 1.1, -0.5, 0.8, -1.1, 0.6, -0.7, 0.9, -0.4, 1.2, -0.8, 0.5, -0.6, 0.3, -0.2] },
  { key: 'e7', label: '15 จุดเกาะกลาง (Nelson)', target: 'hug15', z: [...BASE.slice(0, 4), 0.3, 0.4, -0.2, -0.5, 0.1, 0.5, 0.2, -0.3, -0.4, 0.2, 0.4, -0.1, -0.3, 0.3, 0.5, -0.2] },
];

/** M5L3-S06 teaching patterns, seeded (σ units, CL 0, limits ±3) */
export const PATTERNS = (() => {
  const mk = (seed: number, f: (i: number, e: number, prev: number) => number) => {
    const g = seeded(seed);
    const out: number[] = [];
    for (let i = 0; i < 25; i++) out.push(f(i, g.gauss(), out[i - 1] ?? 0));
    return out;
  };
  const g4 = seeded(504);
  return {
    shift: mk(501, (i, e) => (i < 12 ? 0 : 1.8) + 0.55 * e),
    trend: mk(502, (i, e) => -1.5 + 0.13 * i + 0.3 * e),
    cyclic: mk(503, (i, e) => 1.8 * Math.sin((2 * Math.PI * i) / 8) + 0.3 * e),
    mixture: Array.from({ length: 25 }, () => (g4.r() < 0.5 ? 1.7 : -1.7) + 0.35 * g4.gauss()),
    stratification: mk(505, (_i, e) => 0.28 * e),
    tampering: mk(506, (_i, e, prev) => e - 0.85 * prev),
  };
})();

/* ======================================================================
   3.6 M5L2-S05 — Control vs Spec & Phase I Builder
   ====================================================================== */
export const LimitBuilder: React.FC = () => {
  const all = useMemo(() => subgroups().slice(0, 17), []);
  const trial = useMemo(() => xrLimits(all), [all]);
  const flagged = useMemo(() => all.map((s, i) => (s.xbar > trial.ucl || s.xbar < trial.lcl || s.r > trial.uclR ? i : -1)).filter((i) => i >= 0), [all, trial]);
  const [mode, setMode] = useState<'spec' | 'control'>('spec');
  const [seen, setSeen] = useState({ spec: true, control: false });
  const [excluded, setExcluded] = useState<number[]>([]);
  const [done, setDone] = useState(false);
  const kept = all.filter((_, i) => !excluded.includes(i));
  const L = xrLimits(kept);
  const check = (s: typeof seen, ex: number[]) => {
    if (!done && s.spec && s.control && flagged.every((i) => ex.includes(i))) {
      saveLessonScore('M5', 'L2', 10);
      setDone(true);
    }
  };
  const pick = (m: 'spec' | 'control') => {
    setMode(m);
    const s = { ...seen, [m]: true };
    setSeen(s);
    check(s, excluded);
  };
  const toggle = (i: number) => {
    const ex = excluded.includes(i) ? excluded.filter((x) => x !== i) : [...excluded, i];
    setExcluded(ex);
    check(seen, ex);
  };
  const label = (i: number) => all[i].id;
  const ticks = [0, 4, 8, 12, 16];
  const mark = (i: number) => (excluded.includes(i) ? 'off' : flagged.includes(i) ? 'bad' : undefined);
  return (
    <SimFrame name="M5L2-S05" title={uiT('Control vs Spec Limit & Phase I Builder (SG-01 ถึง SG-17)')}>
      <div role="radiogroup" aria-label={uiT('เลือกโหมดเส้นบนกราฟ')} className="flex flex-wrap gap-1.5">
        {(
          [
            ['spec', '(ก) วาด Spec หลอกตา'],
            ['control', '(ข) Control Limits จริง'],
          ] as const
        ).map(([m, t]) => (
          <button key={m} type="button" role="radio" aria-checked={mode === m} aria-label={uiT('โหมด {0}', uiT(t))} onClick={() => pick(m)} className={`rounded-md border px-3 py-1 text-sm font-bold ${mode === m ? 'border-sky-300 bg-sky-700 text-white' : 'border-slate-300 bg-white text-slate-800'}`}>
            {uiT(t)}
          </button>
        ))}
      </div>
      {mode === 'spec' && (
        <div role="alert" className="rounded-lg border border-rose-300 bg-rose-50 px-3 py-1.5 text-sm font-bold text-rose-900">
          {uiT('⚠ Spec ไม่ใช่ Control Limit — เส้น USL {0} / LSL {1} เป็นเสียงของลูกค้า ใช้ตัดสินชิ้นงานรายชิ้น ไม่ใช่ใช้ตัดสินความเสถียรของค่าเฉลี่ย', fx(SPEC.USL, 3), fx(SPEC.LSL, 3))}
        </div>
      )}
      <div className="rounded-lg border border-slate-200 bg-white p-2.5">
        <SimPair
          render={(w) => (
            <SimChart
              w={w}
              title={uiT('กราฟ X̄ ของ SG-01 ถึง SG-17')}
              points={all.map((s) => s.xbar)}
              lines={
                mode === 'spec'
                  ? [
                      { v: SPEC.USL, label: `USL ${fx(SPEC.USL, 3)}`, color: '#7c3aed', dash: '6 3', kind: 'usl' },
                      { v: L.cl, label: `CL ${fx(L.cl, 4)}`, color: '#334155', kind: 'cl' },
                      { v: SPEC.LSL, label: `LSL ${fx(SPEC.LSL, 3)}`, color: '#7c3aed', dash: '6 3', kind: 'lsl' },
                    ]
                  : [
                      { v: L.ucl, label: `UCL ${fx(L.ucl, 4)}`, color: '#e11d48', kind: 'ucl' },
                      { v: L.cl, label: `CL ${fx(L.cl, 4)}`, color: '#334155', kind: 'cl' },
                      { v: L.lcl, label: `LCL ${fx(L.lcl, 4)}`, color: '#e11d48', kind: 'lcl' },
                    ]
              }
              mark={mode === 'control' ? mark : (i) => (excluded.includes(i) ? 'off' : undefined)}
              xLabel={label}
              xTicks={ticks}
              pointTitle={(i) => `${all[i].id} · X̄ ${fx(all[i].xbar, 4)} · R ${fx(all[i].r, 3)}`}
              data={{ chart: 'xbar', mode }}
            />
          )}
        />
        {mode === 'control' && (
          <SimPair
            render={(w) => (
              <SimChart
                w={w}
                title={uiT('กราฟ R ของ SG-01 ถึง SG-17')}
                points={all.map((s) => s.r)}
                lines={[
                  { v: L.uclR, label: `UCL_R ${fx(L.uclR, 4)}`, color: '#e11d48', kind: 'uclr' },
                  { v: L.rbar, label: `R̄ ${fx(L.rbar, 4)}`, color: '#334155', kind: 'rbar' },
                  { v: 0, label: 'LCL_R 0', color: '#94a3b8', kind: 'lclr' },
                ]}
                mark={mark}
                xLabel={label}
                xTicks={ticks}
                plotH={90}
                pointTitle={(i) => `${all[i].id} · R ${fx(all[i].r, 3)}`}
                data={{ chart: 'r' }}
              />
            )}
          />
        )}
      </div>
      <div className="rounded-lg border border-slate-200 bg-white p-2.5">
        <div className="mb-1.5 text-xs font-bold text-slate-700">{uiT('Phase I: กดเลือก Subgroup ที่มี Special Cause เพื่อตัดออก (จุดแดง = เกิน Control Limit จากการคำนวณ)')}</div>
        <div className="flex flex-wrap gap-1">
          {all.map((s, i) => (
            <button key={s.id} type="button" aria-pressed={excluded.includes(i)} aria-label={`${uiT(excluded.includes(i) ? 'นำกลับ' : 'ตัดออก')} ${s.id}`} onClick={() => toggle(i)} className={`rounded border px-1.5 py-0.5 font-mono text-xs ${excluded.includes(i) ? 'border-slate-400 bg-slate-200 text-slate-500 line-through' : flagged.includes(i) ? 'border-rose-500 bg-rose-50 font-bold text-rose-800' : 'border-slate-300 bg-white text-slate-800'}`}>
              {s.id}
            </button>
          ))}
        </div>
      </div>
      <div aria-live="polite" className="overflow-x-auto rounded-lg border border-slate-200 bg-white" data-limits={JSON.stringify(L)}>
        <table className="w-full text-xs sm:text-sm">
          <thead className="bg-slate-100">
            <tr>
              <th className="px-2 py-1 text-left">{uiT('ลิมิต')}</th>
              <th className="px-2 py-1 text-right">{uiT('Trial ({0} กลุ่ม)', trial.k)}</th>
              <th className="px-2 py-1 text-right">{uiT('ปัจจุบัน ({0} กลุ่ม)', L.k)}</th>
            </tr>
          </thead>
          <tbody className="font-mono">
            {(
              [
                ['CL (X̄̄)', 'cl'],
                ['R̄', 'rbar'],
                ['UCL_X', 'ucl'],
                ['LCL_X', 'lcl'],
                ['UCL_R', 'uclR'],
                ['LCL_R', 'lclR'],
              ] as const
            ).map(([t, k]) => (
              <tr key={k} className="border-t border-slate-100">
                <td className="px-2 py-1 font-sans">{t}</td>
                <td className="px-2 py-1 text-right">{fx(trial[k], 4)}</td>
                <td className="px-2 py-1 text-right font-bold">{fx(L[k], 4)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-slate-600">{uiT('สูตร: UCL/LCL = X̄̄ ± A2·R̄ · UCL_R = D4·R̄ · LCL_R = D3·R̄ · n = 5: A2 {0}, D3 {1}, D4 {2}', N5.A2, N5.D3, N5.D4)}</p>
      <PassBadge done={done} text={uiT('ดูครบทั้ง 2 โหมด และตัด Subgroup ที่เกินลิมิตออก เพื่อบันทึกคะแนนบทที่ 2')} />
    </SimFrame>
  );
};

/* ======================================================================
   3.7 M5L3-S06 — Pattern Matcher
   ====================================================================== */
const CAUSES = ['เปลี่ยนล็อตวัสดุ / มีดบิ่น', 'Tool wear (มีดสึกตามเวลา)', 'อุณหภูมิ / รอบเครื่องเป็นคาบ', 'สองเครื่อง / สองกระบวนการผสมในกราฟเดียว', 'ค่าจากหลายแหล่งรวมกันจนลิมิตกว้างผิดปกติ', 'ปรับเครื่องทุกจุดตามจุดสุ่ม (over-adjustment)'];
const FIXES = ['ตรวจล็อต + เปลี่ยนมีด', 'เปลี่ยนมีดตามอายุ / ชดเชย offset', 'คุมอุณหภูมิ / ปรับรอบ', 'แยกกราฟตามเครื่อง', 'แยกแหล่ง / ใช้ Rational Subgroup', 'หยุดปรับ ปล่อยให้กระบวนการนิ่ง'];
const PATTERN_ITEMS: { key: keyof typeof PATTERNS; name: string; cause: number; fix: number }[] = [
  { key: 'shift', name: 'Sudden Shift', cause: 0, fix: 0 },
  { key: 'trend', name: 'Trend', cause: 1, fix: 1 },
  { key: 'cyclic', name: 'Cyclic', cause: 2, fix: 2 },
  { key: 'mixture', name: 'Mixture', cause: 3, fix: 3 },
  { key: 'stratification', name: 'Stratification', cause: 4, fix: 4 },
  { key: 'tampering', name: 'Tampering', cause: 5, fix: 5 },
];

export const PatternMatcher: React.FC = () => {
  const [ans, setAns] = useState<Record<string, { c?: number; f?: number }>>({});
  const [checked, setChecked] = useState(false);
  const [done, setDone] = useState(false);
  const ok = (k: string, it: (typeof PATTERN_ITEMS)[number]) => ans[k]?.c === it.cause && ans[k]?.f === it.fix;
  const score = PATTERN_ITEMS.filter((it) => ok(it.key, it)).length;
  const all = PATTERN_ITEMS.every((it) => ans[it.key]?.c !== undefined && ans[it.key]?.f !== undefined);
  const set = (k: string, v: { c?: number; f?: number }) => {
    setAns((a) => ({ ...a, [k]: { ...a[k], ...v } }));
    setChecked(false);
  };
  const check = () => {
    setChecked(true);
    if (score >= 5 && !done) {
      saveLessonScore('M5', 'L3', 10);
      setDone(true);
    }
  };
  return (
    <SimFrame name="M5L3-S06" title={uiT('Pattern Diagnosis Matcher — อ่านรูปแบบ เลือกต้นเหตุและวิธีแก้')} badge={uiT('กราฟจำลองเพื่อการสอน')}>
      <p className="text-xs text-slate-600">{uiT('ข้อมูลกราฟสร้างในโค้ดด้วย seed คงที่ (หน่วย σ, CL = 0, ลิมิต ±3σ) ไม่ใช่ข้อมูลโรงงานจริง · ผ่านเกณฑ์ 5/6 รูป (ต้องถูกทั้งต้นเหตุและวิธีแก้)')}</p>
      <div className="grid gap-2 md:grid-cols-2 xl:grid-cols-3">
        {PATTERN_ITEMS.map((it, k) => (
          <div key={it.key} data-pattern={it.key} className="rounded-lg border border-slate-200 bg-white p-2 text-sm">
            <div className="font-bold text-slate-900">
              {uiT('รูปที่ {0}: {1}', k + 1, it.name)}
            </div>
            <SimPair
              phone={250}
              wide={300}
              render={(w) => (
                <SimChart
                  w={w}
                  title={uiT('กราฟจำลองรูปแบบ {0}', it.name)}
                  points={PATTERNS[it.key]}
                  lines={[
                    { v: 3, label: 'UCL', color: '#e11d48' },
                    { v: 0, label: 'CL', color: '#334155' },
                    { v: -3, label: 'LCL', color: '#e11d48' },
                  ]}
                  zones={[-2, -1, 1, 2]}
                  domain={[-4.2, 4.2]}
                  plotH={84}
                />
              )}
            />
            <div className="mt-1 grid gap-1">
              <select aria-label={uiT('ต้นเหตุหน้างานของรูปที่ {0}', k + 1)} value={ans[it.key]?.c ?? ''} onChange={(e) => set(it.key, { c: Number(e.target.value) })} className="w-full rounded border border-slate-300 bg-white px-1.5 py-1 text-xs sm:text-sm">
                <option value="" disabled>
                  {uiT('เลือกต้นเหตุหน้างาน…')}
                </option>
                {CAUSES.map((c, i) => (
                  <option key={c} value={i}>
                    {uiT(c)}
                  </option>
                ))}
              </select>
              <select aria-label={uiT('วิธีแก้ของรูปที่ {0}', k + 1)} value={ans[it.key]?.f ?? ''} onChange={(e) => set(it.key, { f: Number(e.target.value) })} className="w-full rounded border border-slate-300 bg-white px-1.5 py-1 text-xs sm:text-sm">
                <option value="" disabled>
                  {uiT('เลือกวิธีแก้…')}
                </option>
                {FIXES.map((c, i) => (
                  <option key={c} value={i}>
                    {uiT(c)}
                  </option>
                ))}
              </select>
            </div>
            {checked && (
              <div data-result={ok(it.key, it) ? 'ok' : 'wrong'} className={`mt-1 rounded px-2 py-1 text-xs ${ok(it.key, it) ? 'bg-emerald-50 text-emerald-900' : 'bg-rose-50 text-rose-900'}`}>
                {ok(it.key, it) ? uiT('✓ ถูก') : uiT('✕ เฉลย: {0} → {1}', uiT(CAUSES[it.cause]), uiT(FIXES[it.fix]))}
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" disabled={!all} onClick={check} aria-label={uiT('ตรวจคำตอบทั้ง 6 รูป')} className="rounded-lg bg-sky-700 px-3.5 py-1.5 text-sm font-bold text-white hover:bg-sky-700 disabled:bg-slate-300">
          {uiT('ตรวจคำตอบ')}
        </button>
        {checked && (
          <span aria-live="polite" data-score={score} className="text-sm font-bold">
            {uiT('ได้ {0}/6', score)}
          </span>
        )}
      </div>
      <PassBadge done={done} text={uiT('จับคู่ถูก ≥ 5/6 รูป เพื่อบันทึกคะแนนบทที่ 3')} />
    </SimFrame>
  );
};

/* ======================================================================
   3.8 M5L4-S04 — AST-M5-020 + Optional-Rule Selector
   ====================================================================== */
const BoundPanel: React.FC<{ kind: 'mean' | 'lib' | 'r' }> = ({ kind }) => {
  const w = 220;
  const h = 182;
  const a = astM5020();
  const y = { ucl: 40, cl: 80, lcl: 120 };
  const title = { mean: 'แผง 1: กราฟ Mean ปกติ ตรวจ Rule 1 สองฝั่ง', lib: 'แผง 2: ค่ายิ่งน้อยยิ่งดี LCL ติดลบ ไม่ Valid', r: 'แผง 3: กราฟ R ที่ LCL_R เท่ากับ 0' }[kind];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="block h-auto w-full" role="img" data-panel={kind}>
      <title>{uiT(title)}</title>
      <rect x={4} y={22} width={w - 8} height={118} fill="#f8fafc" stroke="#cbd5e1" />
      <text x={8} y={15} fontSize={12} fontWeight={700} fill="#0f172a">
        {uiT(kind === 'mean' ? '1) Mean ปกติ (two-sided)' : kind === 'lib' ? '2) Lower-is-Better ใกล้ 0' : '3) Variation R Chart')}
      </text>
      <line x1={4} x2={w - 4} y1={y.ucl} y2={y.ucl} stroke="#e11d48" strokeWidth="1.6" />
      <line x1={4} x2={w - 4} y1={y.cl} y2={y.cl} stroke="#334155" strokeWidth="1.2" />
      <text x={8} y={y.ucl - 4} fontSize={11} fontWeight={700} fill="#be123c">
        {uiT('{0} · ตรวจ > UCL ✓', kind === 'lib' ? `UCL = ${fx(a.ucl, 4)}` : kind === 'r' ? 'UCL_R' : 'UCL')}
      </text>
      <text x={8} y={y.cl - 4} fontSize={11} fill="#334155">
        {kind === 'lib' ? `CL = ${fx(a.m, 2)}` : kind === 'r' ? 'R̄' : 'CL'}
      </text>
      {kind === 'mean' && (
        <>
          <line x1={4} x2={w - 4} y1={y.lcl} y2={y.lcl} stroke="#e11d48" strokeWidth="1.6" />
          <text x={8} y={y.lcl - 4} fontSize={11} fontWeight={700} fill="#be123c">
            {uiT('LCL · ตรวจ < LCL ✓')}
          </text>
        </>
      )}
      {kind === 'lib' && (
        <>
          <line x1={4} x2={w - 4} y1={y.lcl} y2={y.lcl} stroke="#475569" strokeWidth="1.4" />
          <text x={8} y={y.lcl - 4} fontSize={11} fill="#475569">
            {uiT('0 = ขอบล่างทางกายภาพ')}
          </text>
          <line x1={4} x2={w - 4} y1={134} y2={134} stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="4 3" data-lcl={a.lcl} />
          <text x={8} y={156} fontSize={11} fontWeight={700} fill="#b91c1c">
            LCL = {fx(a.lcl, 4)} · Invalid LCL &lt; 0
          </text>
          <text x={8} y={168} fontSize={11} fill="#b91c1c">
            {uiT('ปิดกฎ < LCL (ตรวจเฉพาะ UCL)')}
          </text>
        </>
      )}
      {kind === 'r' && (
        <>
          <line x1={4} x2={w - 4} y1={y.lcl} y2={y.lcl} stroke="#94a3b8" strokeWidth="1.4" strokeDasharray="4 3" />
          <text x={8} y={y.lcl - 4} fontSize={11} fill="#475569">
            LCL_R = 0
          </text>
          <text x={8} y={156} fontSize={11} fontWeight={700} fill="#b91c1c">
            {uiT('ปิดกฎ < LCL_R')}
          </text>
          <text x={8} y={168} fontSize={11} fill="#b91c1c">
            {uiT('(ความแปรปรวนต่ำกว่า 0 ไม่ได้)')}
          </text>
        </>
      )}
      {kind === 'mean' && (
        <text x={8} y={156} fontSize={11} fill="#047857" fontWeight={700}>
          {uiT('Rule 1 ตรวจทั้งเหนือ UCL และต่ำกว่า LCL')}
        </text>
      )}
    </svg>
  );
};

const OPTIONAL: { key: RuleKey; why: string }[] = [
  { key: 'we2', why: 'จับ Shift ขนาดกลางได้เร็วกว่ารอให้ทะลุ 3σ' },
  { key: 'we3', why: 'จับ Shift เล็กที่ค้างอยู่หลายจุด' },
  { key: 'run7', why: 'เปลี่ยนล็อต / Offset → ค่าเฉลี่ยเลื่อนค้าง (AIAG 7 จุด; ISQC 8)' },
  { key: 'trend6', why: 'มีดสึก / Thermal drift → ค่าเลื่อนต่อเนื่อง' },
];

const ArlNote: React.FC<{ optional: number }> = ({ optional }) => (
  <div className="rounded-lg border border-amber-300 bg-amber-50 p-2.5 text-xs text-amber-950 sm:text-sm" data-arl>
    <b>{uiT('ARL Trade-off (ค่าประมาณตามบท M5L4-S03 — ไม่ได้คำนวณใหม่):')}</b>
    {uiT(' Rule 1 อย่างเดียว False Alarm เฉลี่ยทุก ≈ 370 จุด · เปิดชุด Western Electric 4 กฎ ≈ ทุก 91 จุด (ค่าของชุด WE ที่ Rule 4 = 8 จุด) · ตอนนี้เปิดกฎเสริม ')}
    <b>{optional}</b>
    {uiT(' ข้อ — ยิ่งเปิดกฎมาก False Alarm ยิ่งถี่ เสี่ยง Alarm Fatigue')}
  </div>
);

export const RuleSelector: React.FC = () => {
  const [on, setOn] = useState<RuleKey[]>([]);
  const a = astM5020();
  return (
    <SimFrame name="M5L4-S04" title={uiT('ขอบเขต Rule 1 ตามชนิดข้อมูล + เลือก Optional Rule')}>
      <figure className="space-y-2 rounded-lg border border-slate-200 bg-white p-2.5" data-asset="AST-M5-020">
        <div className="mx-auto grid max-w-3xl gap-2 sm:grid-cols-3">
          <BoundPanel kind="mean" />
          <BoundPanel kind="lib" />
          <BoundPanel kind="r" />
        </div>
        <figcaption className="text-xs text-slate-700">
          {uiT('AST-M5-020 · แผง 2 คำนวณจากค่าตัวอย่าง mean {0}, SD {1}, n {2}: R̄ = SD × d2 = {1} × {3} = {4} → LCL = {0} − {5}({4}) = {6} (ค่าติดลบดิบ ก่อนตัดทิ้งเป็น N/A) · UCL = {7}', fx(a.m, 2), fx(a.sd, 2), a.n, N5.d2, fx(a.rbar, 4), N5.A2, fx(a.lcl, 4), fx(a.ucl, 4))}
        </figcaption>
      </figure>
      <div className="grid gap-2 sm:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-white p-2.5 text-sm">
          <b>{uiT('Mandatory (เปิดเสมอ)')}</b>
          <ul className="mt-1 list-disc pl-5 text-xs sm:text-sm">
            <li>{uiT('Rule 1 · จุดออกนอก UCL / LCL ที่ Valid')}</li>
            <li>{uiT('Raw Data รายชิ้น vs Spec (> USL / < LSL)')}</li>
          </ul>
        </div>
        <fieldset className="rounded-lg border border-slate-200 bg-white p-2.5 text-sm">
          <legend className="px-1 font-bold">{uiT('Optional (เลือกอย่างน้อย 1)')}</legend>
          {OPTIONAL.map((o) => (
            <label key={o.key} className="flex items-start gap-2 py-0.5 text-xs sm:text-sm">
              <input type="checkbox" checked={on.includes(o.key)} onChange={() => setOn((s) => (s.includes(o.key) ? s.filter((x) => x !== o.key) : [...s, o.key]))} aria-label={uiT('เปิดกฎเสริม {0}', uiT(RULE_LABEL[o.key]))} className="mt-1" />
              <span>
                <b>{uiT(RULE_LABEL[o.key])}</b> — {uiT(o.why)}
              </span>
            </label>
          ))}
        </fieldset>
      </div>
      <p className="text-xs text-slate-700">{uiT('เลือกจาก 2 เสาหลัก: (1) Engineering Judgement — ความเสี่ยงของเครื่องจักรและต้นทุน False Alarm (2) Process Characteristic — ข้อมูลสมมาตรหรือเบ้ชิดศูนย์')}</p>
      <div aria-live="polite" data-valid={on.length >= 1 ? 1 : 0} className={`rounded-lg px-3 py-1.5 text-xs font-bold sm:text-sm ${on.length >= 1 ? 'bg-emerald-100 text-emerald-900' : 'bg-rose-50 text-rose-900'}`}>
        {on.length >= 1 ? uiT('✓ ชุดกฎครบ: Mandatory 2 ข้อ + Optional {0} ข้อ', on.length) : uiT('✕ ยังไม่ได้เลือก Optional Rule — ควรเลือกอย่างน้อย 1 ข้อ')}
      </div>
      <ArlNote optional={on.length} />
    </SimFrame>
  );
};

/* ======================================================================
   3.9 M5L4-S06 — Rule Trigger Lab
   ====================================================================== */
const PROFILES = {
  mean: { name: 'Normal Mean', bounds: 'two' as const, why: 'ข้อมูลสมมาตร LCL มีความหมาย → Rule 1 ตรวจสองฝั่ง' },
  lib: { name: 'Lower-is-Better Near-Zero', bounds: 'upper' as const, why: 'Flatness / Roughness: LCL ที่คำนวณได้ติดลบ ไม่ Valid → ตรวจเฉพาะ UCL' },
  r: { name: 'Variation R Chart', bounds: 'upper' as const, why: 'LCL_R = 0 (n = 2–6) → ไม่ตั้งกฎต่ำกว่า LCL ตรวจเฉพาะ UCL' },
};
const NELSON_INFO: RuleKey[] = ['alt14', 'hug15'];

export const RuleTriggerLab: React.FC = () => {
  const [profile, setProfile] = useState<keyof typeof PROFILES>('mean');
  const [on, setOn] = useState<RuleKey[]>([]);
  const [ev, setEv] = useState<number | null>(null);
  const [fired, setFired] = useState<RuleKey[]>([]);
  const [done, setDone] = useState(false);
  const P = PROFILES[profile];
  const valid = on.length >= 1;
  const res = ev === null ? null : evalRules(RULE_EVENTS[ev].z, P.bounds);
  const enabled = (k: RuleKey) => k === 'r1' || on.includes(k);
  const run = (i: number) => {
    setEv(i);
    if (!valid) return;
    const r = evalRules(RULE_EVENTS[i].z, P.bounds);
    const add = (Object.keys(r) as RuleKey[]).filter((k) => r[k].length && enabled(k));
    const next = [...new Set([...fired, ...add])];
    setFired(next);
    if (next.length >= 4 && !done) {
      saveLessonScore('M5', 'L4', 10);
      setDone(true);
    }
  };
  // run-type rules light up the whole run, not only the point that completes it
  const SPAN: Partial<Record<RuleKey, number>> = { run7: 6, trend6: 5 };
  const flaggedPts = res
    ? new Set((Object.keys(res) as RuleKey[]).filter((k) => enabled(k)).flatMap((k) => res[k].flatMap((i) => Array.from({ length: (SPAN[k] ?? 0) + 1 }, (_, d) => i - d))))
    : new Set<number>();
  return (
    <SimFrame name="M5L4-S06" title="WE / Nelson Rule Trigger Lab" badge={uiT('ข้อมูลจำลองเพื่อการสอน')}>
      <div role="radiogroup" aria-label={uiT('เลือก Process Profile')} className="flex flex-wrap gap-1.5">
        {(Object.keys(PROFILES) as (keyof typeof PROFILES)[]).map((k) => (
          <button key={k} type="button" role="radio" aria-checked={profile === k} aria-label={uiT('โปรไฟล์ {0}', PROFILES[k].name)} onClick={() => setProfile(k)} className={`rounded-md border px-2.5 py-1 text-xs font-bold sm:text-sm ${profile === k ? 'border-sky-300 bg-sky-700 text-white' : 'border-slate-300 bg-white text-slate-800'}`}>
            {PROFILES[k].name}
          </button>
        ))}
      </div>
      <p className="rounded bg-sky-50 px-2 py-1 text-xs text-sky-900 sm:text-sm" data-bounds={P.bounds}>
        {uiT('ขอบเขต Rule 1: ')}<b>{uiT(P.bounds === 'two' ? 'สองฝั่ง (UCL และ LCL)' : 'เฉพาะ UCL')}</b> — {uiT(P.why)}
      </p>
      <div className="grid gap-2 sm:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-white p-2.5 text-xs sm:text-sm">
          <b>{uiT('Mandatory (เปิดตายตัว)')}</b>
          <ul className="mt-1 list-disc pl-5">
            <li>{uiT('{0} (ขอบเขตที่ Valid)', uiT(RULE_LABEL.r1))}</li>
            <li>{uiT('Raw Data รายชิ้น vs Spec — ตรวจคู่ขนานที่ระดับชิ้นงาน ไม่ใช่เส้นบนกราฟนี้')}</li>
          </ul>
        </div>
        <fieldset className="rounded-lg border border-slate-200 bg-white p-2.5 text-xs sm:text-sm">
          <legend className="px-1 font-bold">{uiT('Optional (เลือก ≥ 1 จาก 4)')}</legend>
          {(['we2', 'we3', 'run7', 'trend6'] as RuleKey[]).map((k) => (
            <label key={k} className="flex items-center gap-2 py-0.5">
              <input type="checkbox" checked={on.includes(k)} onChange={() => setOn((s) => (s.includes(k) ? s.filter((x) => x !== k) : [...s, k]))} aria-label={uiT('เปิดกฎเสริม {0}', uiT(RULE_LABEL[k]))} />
              {uiT(RULE_LABEL[k])}
            </label>
          ))}
        </fieldset>
      </div>
      <ArlNote optional={on.length} />
      <div>
        <div className="mb-1 text-xs font-bold text-slate-700">{uiT('จำลองเหตุการณ์ (7 แบบ)')}</div>
        <div className="flex flex-wrap gap-1.5">
          {RULE_EVENTS.map((e, i) => (
            <button key={e.key} type="button" aria-pressed={ev === i} aria-label={uiT('จำลองเหตุการณ์ {0}', uiT(e.label))} onClick={() => run(i)} className={`rounded-md border px-2 py-1 text-xs font-bold sm:text-sm ${ev === i ? 'border-amber-600 bg-amber-500 text-white' : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'}`}>
              {uiT(e.label)}
            </button>
          ))}
        </div>
      </div>
      {!valid && <div className="rounded bg-rose-50 px-2 py-1 text-xs font-bold text-rose-900 sm:text-sm">{uiT('ตั้งค่ายังไม่ Valid: เลือก Optional Rule อย่างน้อย 1 ข้อก่อน ผลการจำลองจึงจะนับ')}</div>}
      {ev !== null && res && (
        <div className="rounded-lg border border-slate-200 bg-white p-2.5">
          <SimPair
            render={(w) => (
              <SimChart
                w={w}
                title={uiT('เหตุการณ์จำลอง {0}', uiT(RULE_EVENTS[ev].label))}
                points={RULE_EVENTS[ev].z}
                lines={[
                  { v: 3, label: profile === 'r' ? 'UCL_R' : 'UCL (+3σ)', color: '#e11d48' },
                  { v: 0, label: profile === 'r' ? 'R̄' : 'CL', color: '#334155' },
                  { v: -3, label: P.bounds === 'two' ? 'LCL (−3σ)' : uiT('LCL ปิดกฎ'), color: P.bounds === 'two' ? '#e11d48' : '#94a3b8', dash: P.bounds === 'two' ? undefined : '4 3' },
                ]}
                zones={[-2, -1, 1, 2]}
                domain={[-4.2, 4.2]}
                mark={(i) => (flaggedPts.has(i) ? 'bad' : undefined)}
                pointTitle={(i) => uiT('จุดที่ {0}: {1}σ', i + 1, fx(RULE_EVENTS[ev].z[i], 1))}
                data={{ event: RULE_EVENTS[ev].key }}
              />
            )}
          />
          <ul aria-live="polite" className="mt-1 space-y-0.5 text-xs sm:text-sm" data-fired={JSON.stringify(Object.fromEntries(Object.entries(res).filter(([, v]) => v.length)))}>
            {(Object.keys(res) as RuleKey[])
              .filter((k) => res[k].length)
              .map((k) => (
                <li key={k} className={enabled(k) ? 'font-bold text-rose-800' : 'text-slate-600'}>
                  {uiT(enabled(k) ? '🔔 เตือน' : NELSON_INFO.includes(k) ? '○ พบรูปแบบ (Nelson — ไม่อยู่ในชุดกฎที่เปิด จึงไม่เตือน)' : '○ พบรูปแบบ แต่กฎนี้ปิดอยู่')} · {uiT(RULE_LABEL[k])} · {uiT('จุดที่ {0}', res[k].map((i) => i + 1).join(', '))}
                </li>
              ))}
            {(Object.keys(res) as RuleKey[]).every((k) => !res[k].length) && <li className="text-slate-600">{uiT('ไม่มีกฎใดทำงาน (ขอบเขตของโปรไฟล์นี้ไม่ตรวจฝั่งนี้)')}</li>}
          </ul>
        </div>
      )}
      <PassBadge done={done} text={uiT('ตั้งค่าให้ Valid แล้วทำให้เกิดการเตือน ≥ 4 กฎต่างกัน (ตอนนี้ {0}: {1})', fired.length, fired.map((k) => uiT(RULE_LABEL[k]).split(' · ')[0]).join(', ') || '—')} />
    </SimFrame>
  );
};

/* ======================================================================
   3.10 M5L4-S07 — X̄-R Analyzer (full CSV)
   ====================================================================== */
export const XbarRAnalyzer: React.FC = () => {
  const g = useMemo(subgroups, []);
  const L = useMemo(() => xrLimits(g), [g]);
  const A = useMemo(() => analyzeXR(g, L), [g, L]);
  const revised = useMemo(() => xrLimits(g.filter((_, i) => !A.special.includes(i))), [g, A]);
  const [separated, setSeparated] = useState(false);
  const [showRev, setShowRev] = useState(false);
  const [done, setDone] = useState(false);
  const raw = g.flatMap((s) => s.values);
  const minV = Math.min(...raw);
  const maxV = Math.max(...raw);
  const outSpec = raw.filter((v) => v < SPEC.LSL || v > SPEC.USL).length;
  const cur = showRev ? revised : L;
  const sgName = (is: number[]) => is.map((i) => g[i].id).join(', ');
  const rulesAt = (i: number) =>
    [A.x.r1.includes(i) && 'R1-X̄', A.rHigh.includes(i) && 'R1-R', A.x.we2.includes(i) && 'R2', A.x.we3.includes(i) && 'R3', A.x.run7.includes(i) && 'R4'].filter(Boolean).join(' ');
  const ticks = [0, 5, 10, 15, 20, 24];
  const mark = (i: number) => (separated && A.special.includes(i) ? (A.x.r1.includes(i) || A.rHigh.includes(i) || A.x.we2.includes(i) || A.x.we3.includes(i) || A.x.run7.includes(i) ? 'bad' : 'off') : undefined);
  const s11 = A.x.r1[0] ?? 0;
  const first = (k: RuleKey) => (A.x[k].length ? g[A.x[k][0]].id : '—');
  const items: ChoiceItem[] = [
    { id: 'q1', prompt: uiT('{0} ติดกฎใด', g[s11].id), options: [uiT('Rule 1 ทั้งกราฟ X̄ และ R'), uiT('Rule 1 เฉพาะกราฟ X̄'), uiT('Rule 4 (7 จุดฝั่งเดียว)')], answer: uiT('Rule 1 ทั้งกราฟ X̄ และ R'), rationale: uiT('X̄ {0} > UCL {1} และ R {2} > UCL_R {3}', fx(g[s11].xbar, 4), fx(L.ucl, 4), fx(g[s11].r, 4), fx(L.uclR, 4)) },
    { id: 'q2', prompt: uiT('ช่วง SG-18 ถึง SG-25 ตรวจจับได้ด้วยกฎใด'), options: [uiT('Rule 4 + Rule 2 + Rule 3 (ทั้งที่ไม่มีจุดทะลุ UCL)'), uiT('Rule 1 เพราะมีจุดทะลุ UCL'), uiT('ไม่มีกฎใดตรวจพบ')], answer: uiT('Rule 4 + Rule 2 + Rule 3 (ทั้งที่ไม่มีจุดทะลุ UCL)'), rationale: uiT('Rule 4 เริ่ม {0} · Rule 2 เริ่ม {1} · Rule 3 เริ่ม {2} · จุดนอก UCL_X มีเฉพาะ {3}', first('run7'), first('we2'), first('we3'), sgName(A.x.r1)) },
    { id: 'q3', prompt: uiT('ถ้าเปิดแค่ Rule 1 จะเจออะไร'), options: [uiT('เจอแค่ SG-11 และพลาด Shift ช่วงท้าย'), uiT('เจอครบทุกจุดผิดปกติ'), uiT('ไม่เจออะไรเลย')], answer: uiT('เจอแค่ SG-11 และพลาด Shift ช่วงท้าย'), rationale: uiT('Rule 1 ทำงานที่ {0} เท่านั้น', sgName([...new Set([...A.x.r1, ...A.rHigh])])) },
    { id: 'q4', prompt: uiT('หลังตัด {0} กลุ่ม เส้น UCL ของกราฟ X̄ เปลี่ยนไปทางไหน', A.special.length), options: [uiT('UCL ลดลง'), uiT('UCL สูงขึ้น'), uiT('เท่าเดิม')], answer: uiT(revised.ucl < L.ucl ? 'UCL ลดลง' : revised.ucl > L.ucl ? 'UCL สูงขึ้น' : 'เท่าเดิม'), rationale: uiT('UCL {0} → {1} · CL {2} → {3} · LCL {4} → {5} · UCL_R {6} → {7} (ความกว้าง UCL−LCL {8} → {9} เพราะ R̄ {10} → {11})', fx(L.ucl, 4), fx(revised.ucl, 4), fx(L.cl, 4), fx(revised.cl, 4), fx(L.lcl, 4), fx(revised.lcl, 4), fx(L.uclR, 4), fx(revised.uclR, 4), fx(L.ucl - L.lcl, 4), fx(revised.ucl - revised.lcl, 4), fx(L.rbar, 4), fx(revised.rbar, 4)) },
  ];
  const sx = L.sigmaX;
  return (
    <SimFrame name="M5L4-S07" title={uiT('X̄-R Analyzer — Workshop ข้อมูลจริง 25 Subgroups × 5')}>
      <p className="text-xs text-slate-600">
        {uiT('workshop_m5_control_chart_subgroups.csv · {0} ชิ้น · Spec {1}–{2} mm · n = 5: A2 {3}, D3 {4}, D4 {5}', raw.length, fx(SPEC.LSL, 3), fx(SPEC.USL, 3), N5.A2, N5.D3, N5.D4)}
      </p>
      <div className="flex flex-wrap gap-2">
        <button type="button" aria-pressed={separated} aria-label={uiT('แยกจุด Special Cause จากผลการตรวจกฎ')} onClick={() => setSeparated(true)} className="rounded-lg bg-sky-700 px-3 py-1.5 text-sm font-bold text-white hover:bg-sky-700">
          {uiT('แยกจุด Special Cause')}
        </button>
        <button type="button" aria-pressed={showRev} disabled={!separated} aria-label={uiT('สลับแสดง Revised Limits')} onClick={() => setShowRev((v) => !v)} className={`rounded-lg border px-3 py-1.5 text-sm font-bold disabled:opacity-50 ${showRev ? 'border-emerald-300 bg-emerald-700 text-white' : 'border-slate-300 bg-white text-slate-800'}`}>
          {uiT('Revised Limits: {0}', uiT(showRev ? 'เปิด' : 'ปิด'))}
        </button>
      </div>
      <div className="rounded-lg border border-slate-200 bg-white p-2.5">
        <SimPair
          render={(w) => (
            <SimChart
              w={w}
              title={uiT('กราฟ X̄ ของ 25 Subgroups')}
              points={g.map((s) => s.xbar)}
              lines={[
                { v: cur.ucl, label: `UCL ${fx(cur.ucl, 4)}`, color: '#e11d48', kind: 'ucl' },
                { v: cur.cl, label: `CL ${fx(cur.cl, 4)}`, color: '#334155', kind: 'cl' },
                { v: cur.lcl, label: `LCL ${fx(cur.lcl, 4)}`, color: '#e11d48', kind: 'lcl' },
              ]}
              zones={showRev ? [] : [L.cl - 2 * sx, L.cl - sx, L.cl + sx, L.cl + 2 * sx]}
              mark={mark}
              xLabel={(i) => g[i].id}
              xTicks={ticks}
              pointTitle={(i) => `${g[i].id} · X̄ ${fx(g[i].xbar, 4)} · R ${fx(g[i].r, 3)}${rulesAt(i) ? ` · ${rulesAt(i)}` : ''}`}
              data={{ chart: 'xbar', revised: showRev ? 1 : 0 }}
            />
          )}
        />
        <SimPair
          render={(w) => (
            <SimChart
              w={w}
              title={uiT('กราฟ R ของ 25 Subgroups')}
              points={g.map((s) => s.r)}
              lines={[
                { v: cur.uclR, label: `UCL_R ${fx(cur.uclR, 4)}`, color: '#e11d48', kind: 'uclr' },
                { v: cur.rbar, label: `R̄ ${fx(cur.rbar, 4)}`, color: '#334155', kind: 'rbar' },
                { v: 0, label: 'LCL_R 0', color: '#94a3b8', kind: 'lclr' },
              ]}
              mark={mark}
              xLabel={(i) => g[i].id}
              xTicks={ticks}
              plotH={90}
              pointTitle={(i) => `${g[i].id} · R ${fx(g[i].r, 3)}`}
              data={{ chart: 'r' }}
            />
          )}
        />
        <p className="text-xs text-slate-600">
          {uiT('เส้นประจาง = โซน ±1σ ({0} / {1}) และ ±2σ ({2} / {3}) · σ_X̄ = A2·R̄/3 = {4} · แตะ/ชี้จุดเพื่อดูค่า', fx(L.cl - sx, 4), fx(L.cl + sx, 4), fx(L.cl - 2 * sx, 4), fx(L.cl + 2 * sx, 4), fx(sx, 4))}
        </p>
      </div>
      {separated && (
        <div aria-live="polite" className="rounded-lg border border-rose-200 bg-rose-50 p-2.5 text-xs text-rose-950 sm:text-sm" data-special={JSON.stringify(A.special.map((i) => g[i].id))}>
          <b>{uiT('Special Cause ที่แยกได้ ({0} กลุ่ม):', A.special.length)}</b> {sgName(A.special)}
          <ul className="mt-1 list-disc pl-5">
            <li>Rule 1 (X̄): {sgName(A.x.r1) || '—'} · Rule 1 (R): {sgName(A.rHigh) || '—'}</li>
            <li>{uiT('Rule 4 · 7 จุดฝั่งเดียว (AIAG): ทำงานที่ {0}', sgName(A.x.run7) || '—')}</li>
            <li>{uiT('Rule 2 · 2 ใน 3 เกิน 2σ: {0} · Rule 3 · 4 ใน 5 เกิน 1σ: {1}', sgName(A.x.we2) || '—', sgName(A.x.we3) || '—')}</li>
            <li>
              {uiT('Revised ({0} กลุ่ม): CL {1} · UCL {2} · LCL {3} · UCL_R {4}', revised.k, fx(revised.cl, 4), fx(revised.ucl, 4), fx(revised.lcl, 4), fx(revised.uclR, 4))}
            </li>
          </ul>
        </div>
      )}
      <p className="rounded bg-emerald-50 px-2 py-1 text-xs text-emerald-900 sm:text-sm" data-spec-out={outSpec}>
        {uiT('ตรวจ Raw Data vs Spec: ต่ำสุด {0} / สูงสุด {1} mm · หลุด Spec {2} ชิ้น', fx(minV, 3), fx(maxV, 3), outSpec)}
      </p>
      <details className="rounded-lg border border-slate-200 bg-white">
        <summary className="cursor-pointer px-2.5 py-1.5 text-sm font-bold text-slate-800">{uiT('ตาราง X̄ / R ครบ 25 แถว')}</summary>
        <div className="max-h-72 overflow-auto">
          <table className="w-full text-xs sm:text-sm" data-table="xr">
            <thead className="sticky top-0 bg-slate-100">
              <tr>
                <th className="px-2 py-1 text-left">Subgroup</th>
                <th className="px-2 py-1 text-right">X̄</th>
                <th className="px-2 py-1 text-right">R</th>
                <th className="px-2 py-1 text-left">{uiT('กฎที่ทำงาน')}</th>
              </tr>
            </thead>
            <tbody className="font-mono">
              {g.map((s, i) => (
                <tr key={s.id} className={`border-t border-slate-100 ${separated && A.special.includes(i) ? 'bg-rose-50' : ''}`}>
                  <td className="px-2 py-0.5">{s.id}</td>
                  <td className="px-2 py-0.5 text-right">{fx(s.xbar, 4)}</td>
                  <td className="px-2 py-0.5 text-right">{fx(s.r, 3)}</td>
                  <td className="px-2 py-0.5">{rulesAt(i)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
      <ChoiceDrill
        name="xr-questions"
        items={items}
        passAt={3}
        onPass={() => {
          saveLessonScore('M5', 'L4', 10);
          setDone(true);
        }}
      />
      <PassBadge done={done} text={uiT('ตอบคำถามวิเคราะห์ถูก ≥ 3/4 เพื่อบันทึกคะแนนบทที่ 4')} />
    </SimFrame>
  );
};
