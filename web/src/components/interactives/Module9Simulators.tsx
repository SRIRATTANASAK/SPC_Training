import React, { useMemo, useState } from 'react';
import { getProgressStore } from '../../lib/storage';
import { uiT } from '../../lib/uiI18n';

export interface WorkshopProps {
  rows: Record<string, string>[];
}

function awardM9Score(lesson: 'L1' | 'L2' | 'L3' | 'L4', pts: number) {
  const store = getProgressStore('M9');
  const cur = store.load?.() ?? {};
  const scores = cur.var_lesson_scores ?? {};
  store.save({
    var_lesson_scores: {
      ...scores,
      [lesson]: Math.max(scores[lesson] ?? 0, pts),
    },
  });
}

function num(v: string | undefined): number {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}

// AIAG MSA 4th ed. average & range constants
const K1_TRIAL3 = 0.5908; // 3 trials
const K2_APP3 = 0.5231; // 3 appraisers
const K3_PART10 = 0.3146; // 10 parts
const TOLERANCE_T = 0.0333;

// ---------------------------------------------------------------------------
// 1. M9L1-S04 — Interactive Gage R&R Impact Simulator (+10)
// ---------------------------------------------------------------------------
const BASE_CL = 11.99361;
const BASE_UCL = 12.04029;
const BASE_LCL = 11.94693;
const BASE_EV0 = 0.00126;
const BASE_AV0 = 0.01252;
const BASE_PV = 0.02108;
const BASE_MR = 0.01755;

export const GageRrImpactSimulator: React.FC<WorkshopProps> = ({ rows }) => {
  const [ev, setEv] = useState(BASE_EV0);
  const [av, setAv] = useState(BASE_AV0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [passed, setPassed] = useState(false);

  const stats = useMemo(() => {
    const partSums: Record<string, { sum: number; count: number }> = {};
    const appSums: Record<string, { sum: number; count: number }> = {};
    for (const r of rows) {
      const m = num(r.Row_Mean_mm);
      const p = r.Part_ID;
      const a = r.Appraiser;
      if (!partSums[p]) partSums[p] = { sum: 0, count: 0 };
      partSums[p].sum += m;
      partSums[p].count += 1;
      if (!appSums[a]) appSums[a] = { sum: 0, count: 0 };
      appSums[a].sum += m;
      appSums[a].count += 1;
    }

    const kEV = ev / BASE_EV0;
    const kAV = av / BASE_AV0;

    const points = rows.map((r, idx) => {
      const rowMean = num(r.Row_Mean_mm);
      const pEntry = partSums[r.Part_ID];
      const aEntry = appSums[r.Appraiser];
      const partMean = pEntry && pEntry.count > 0 ? pEntry.sum / pEntry.count : BASE_CL;
      const appMean = aEntry && aEntry.count > 0 ? aEntry.sum / aEntry.count : BASE_CL;
      const x = BASE_CL + (partMean - BASE_CL) + (rowMean - partMean) * kEV + (appMean - BASE_CL) * (kAV - 1);
      const ooc = x > BASE_UCL || x < BASE_LCL;
      return { idx, id: `${r.Part_ID}/${r.Appraiser}`, x, ooc };
    });

    let mrSum = 0;
    for (let i = 1; i < points.length; i++) {
      mrSum += Math.abs(points[i].x - points[i - 1].x);
    }
    const mrBar = points.length > 1 ? mrSum / (points.length - 1) : 0;
    const falseSignals = points.filter((p) => p.ooc).length;

    const grr = Math.sqrt(ev * ev + av * av);
    const tv = Math.sqrt(grr * grr + BASE_PV * BASE_PV);
    const pctSv = tv > 0 ? (100 * grr) / tv : 0;
    const pctTol = (100 * grr) / TOLERANCE_T;
    const ndc = grr > 0 ? (1.41 * BASE_PV) / grr : 99.99;
    const g = tv > 0 ? grr / tv : 0;
    const observedCpk = g < 1 ? 2.0 / Math.sqrt(1 + (g * g) / (1 - g * g)) : 0;

    return { points, mrBar, falseSignals, grr, tv, pctSv, pctTol, ndc, observedCpk };
  }, [rows, ev, av]);

  const aiagStatus =
    stats.ndc < 5 || stats.pctTol > 30
      ? uiT('ห้ามใช้ (ndc < 5 หรือ %Tol > 30%)')
      : stats.pctTol <= 10
        ? uiT('ผ่าน (%Tol ≤ 10% และ ndc ≥ 5)')
        : uiT('ใช้ได้แต่ต้องระวัง (%Tol > 10–30%)');

  const handleCheck = () => {
    if (stats.pctSv < 60) {
      setFeedback(uiT('ลองเพิ่ม EV หรือ AV ให้ %GRR เกิน 60% เพื่อให้เห็นจุด False Signal และ Cpk(AIAG) ที่ลดลง'));
      return;
    }
    awardM9Score('L1', 10);
    setPassed(true);
    setFeedback(uiT('Cpk(AIAG) ลดจาก 2.00 เหลือ {0}', stats.observedCpk.toFixed(2)));
  };

  // SVG chart bounds
  const svgW = 620;
  const svgH = 140;
  const padX = 24;
  const padY = 16;
  const allVals = stats.points.map((p) => p.x).concat([BASE_UCL, BASE_LCL]);
  const minY = Math.min(...allVals) - 0.005;
  const maxY = Math.max(...allVals) + 0.005;
  const mapX = (i: number) => padX + (i / Math.max(1, stats.points.length - 1)) * (svgW - 2 * padX);
  const mapY = (v: number) => svgH - padY - ((v - minY) / Math.max(1e-6, maxY - minY)) * (svgH - 2 * padY);

  return (
    <div className="space-y-3 text-slate-800">
      <div className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
        <h3 className="text-sm font-bold text-slate-900">
          {uiT('จำลองผลกระทบของ Gage R&R ต่อกราฟควบคุมและค่า Cpk(AIAG)')}
        </h3>
        <div className="mt-1 text-[11px] text-slate-600">
          {uiT('ช่วงพิกัด T = 0.0333 mm | PV = 0.02108 mm | เส้นควบคุมตรึง: UCL 12.04029 / LCL 11.94693 | MR̄ ฐาน = 0.01755')}
        </div>
        <div className="mt-0.5 text-[11px] text-slate-500">
          {uiT('ค่าฐาน EV 0.00126 / AV 0.01252 mm = 3.78% / 37.60% ของพิกัด (EV 3.78% / AV 37.60% ของ T)')}
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-2 text-xs">
          <label className="block">
            <div className="font-semibold">EV (mm): {ev.toFixed(5)}</div>
            <input
              type="range"
              min={0}
              max={0.01}
              step={0.0001}
              value={ev}
              aria-label={uiT('EV ความคลาดเคลื่อนซ้ำได้ {0} มิลลิเมตร', ev.toFixed(5))}
              onChange={(e) => { setEv(Number(e.target.value)); setFeedback(null); }}
              className="mt-1 w-full"
            />
          </label>
          <label className="block">
            <div className="font-semibold">AV (mm): {av.toFixed(5)}</div>
            <input
              type="range"
              min={0}
              max={0.03}
              step={0.0001}
              value={av}
              aria-label={uiT('AV ความคลาดเคลื่อนจากผู้วัด {0} มิลลิเมตร', av.toFixed(5))}
              onChange={(e) => { setAv(Number(e.target.value)); setFeedback(null); }}
              className="mt-1 w-full"
            />
          </label>
        </div>

        <div className="mt-3 grid gap-2 sm:grid-cols-3 text-xs">
          <div className="rounded border border-slate-200 bg-slate-50 p-2">
            <div className="font-bold">%GRR (SV): {stats.pctSv.toFixed(2)}%</div>
            <div>%GRR (Tol): {stats.pctTol.toFixed(2)}% | ndc: {Math.floor(stats.ndc)}</div>
            <div className="font-semibold text-rose-700">{aiagStatus}</div>
          </div>
          <div className="rounded border border-slate-200 bg-slate-50 p-2">
            <div className="font-bold">Observed Cpk(AIAG): {stats.observedCpk.toFixed(2)}</div>
            <div className="text-slate-600">{uiT('เทียบค่าจริง')} 2.00</div>
          </div>
          <div className="rounded border border-slate-200 bg-slate-50 p-2">
            <div className="font-bold">{uiT('จุด False Signal = {0} / 30', String(stats.falseSignals))}</div>
            <div className="text-slate-600">MR̄ = {stats.mrBar.toFixed(5)} ({uiT('ฐาน')} {BASE_MR})</div>
          </div>
        </div>

        <div className="mt-3 overflow-x-auto rounded border border-slate-200 bg-slate-50 p-2">
          <svg viewBox={`0 0 ${svgW} ${svgH}`} className="h-32 w-full">
            <line x1={padX} y1={mapY(BASE_UCL)} x2={svgW - padX} y2={mapY(BASE_UCL)} stroke="#dc2626" strokeDasharray="4 3" strokeWidth={1.2} />
            <line x1={padX} y1={mapY(BASE_CL)} x2={svgW - padX} y2={mapY(BASE_CL)} stroke="#64748b" strokeWidth={1} />
            <line x1={padX} y1={mapY(BASE_LCL)} x2={svgW - padX} y2={mapY(BASE_LCL)} stroke="#dc2626" strokeDasharray="4 3" strokeWidth={1.2} />
            <polyline
              fill="none"
              stroke="#2563eb"
              strokeWidth={1.2}
              points={stats.points.map((p, i) => `${mapX(i)},${mapY(p.x)}`).join(' ')}
            />
            {stats.points.map((p, i) => (
              <circle
                key={p.id}
                cx={mapX(i)}
                cy={mapY(p.x)}
                r={p.ooc ? 4 : 2.5}
                fill={p.ooc ? '#dc2626' : '#2563eb'}
              />
            ))}
          </svg>
        </div>

        <div className="mt-3 flex items-center gap-3">
          <button
            type="button"
            onClick={handleCheck}
            className="rounded-md bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
          >
            {uiT('ดูผลกระทบต่อ Cpk(AIAG)')}
          </button>
          {passed && <span className="text-xs font-bold text-emerald-700">+10</span>}
        </div>
        {feedback && <p className="mt-2 text-xs font-medium text-slate-700">{feedback}</p>}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// 2. M9L2-S06 — Repeatability vs Reproducibility Lab (+10)
// ---------------------------------------------------------------------------
type FixOpt = 'reduce_ev' | 'reduce_av' | 'add_trials';

export const RepeatabilityVsReproducibilityLab: React.FC = () => {
  const [active, setActive] = useState<'A' | 'B'>('A');
  const [pickA, setPickA] = useState<FixOpt | null>(null);
  const [pickB, setPickB] = useState<FixOpt | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [passed, setPassed] = useState(false);

  const scenarios = {
    A: {
      label: uiT('สถานการณ์ A: EV > AV (เครื่องวัดไม่นิ่ง)'),
      ev: 0.015,
      av: 0.00126,
      note: uiT('ค่าสมมติเพื่อการสอน (EV ตั้งขึ้น 0.01500 mm) + AV จากข้อมูลจริง'),
      correct: 'reduce_ev' as FixOpt,
    },
    B: {
      label: uiT('สถานการณ์ B: AV > EV (Appraiser B กดแรง)'),
      ev: 0.00126,
      av: 0.01252,
      note: uiT('ค่าจริงจาก CSV'),
      correct: 'reduce_av' as FixOpt,
    },
  };

  const computeMetrics = (evVal: number, avVal: number) => {
    const grr = Math.sqrt(evVal * evVal + avVal * avVal);
    const tv = Math.sqrt(grr * grr + BASE_PV * BASE_PV);
    const pctSv = tv > 0 ? (100 * grr) / tv : 0;
    const pctTol = (100 * grr) / TOLERANCE_T;
    const ndc = grr > 0 ? (1.41 * BASE_PV) / grr : 99.99;
    return { pctSv, pctTol, ndc };
  };

  const curScen = scenarios[active];
  const curPick = active === 'A' ? pickA : pickB;
  const before = computeMetrics(curScen.ev, curScen.av);

  const after = useMemo(() => {
    if (!curPick) return null;
    const nextEv = curPick === 'reduce_ev' ? curScen.ev * 0.1 : curScen.ev;
    const nextAv = curPick === 'reduce_av' ? curScen.av * 0.1 : curScen.av;
    return computeMetrics(nextEv, nextAv);
  }, [curPick, curScen.ev, curScen.av]);

  const options: { id: FixOpt; label: string }[] = [
    { id: 'reduce_ev', label: uiT('Reduce repeatability: ฟิกซ์เจอร์ยึดชิ้นงาน / ซ่อมเครื่องวัด / ลดการสั่นสะเทือน') },
    { id: 'reduce_av', label: uiT('Reduce reproducibility: มาตรฐานแรงกด + อบรมพนักงาน + WI วัดแรง') },
    { id: 'add_trials', label: uiT('เพิ่มจำนวน Trial อย่างเดียว') },
  ];

  const handleSelect = (opt: FixOpt) => {
    if (active === 'A') setPickA(opt);
    else setPickB(opt);
    setFeedback(null);
  };

  const handleCheck = () => {
    const okA = pickA === scenarios.A.correct;
    const okB = pickB === scenarios.B.correct;
    if (okA && okB) {
      awardM9Score('L2', 10);
      setPassed(true);
      setFeedback(uiT('ถูกต้องทั้ง 2 สถานการณ์! %Tol ≤ 10% และ ndc ≥ 5 (+10 คะแนน)'));
    } else if (okA || okB) {
      setPassed(false);
      setFeedback(uiT('ถูก 1 จาก 2 สถานการณ์ — สลับไปอีกสถานการณ์แล้วเลือกวิธีแก้ให้ตรงสาเหตุด้วย'));
    } else {
      setPassed(false);
      setFeedback(uiT('ยังไม่ถูกต้อง: เลือกวิธีแก้ที่ลดตัวแปรหลัก (EV หรือ AV) ของแต่ละสถานการณ์'));
    }
  };

  return (
    <div className="space-y-3 text-slate-800">
      <div className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
        <h3 className="text-sm font-bold text-slate-900">
          {uiT('Lab เปรียบเทียบ Repeatability (EV) vs Reproducibility (AV)')}
        </h3>

        <div className="mt-2 flex gap-2">
          {(['A', 'B'] as const).map((k) => (
            <button
              key={k}
              type="button"
              aria-label={scenarios[k].label}
              aria-pressed={active === k}
              onClick={() => setActive(k)}
              className={`rounded border px-3 py-1.5 text-xs font-semibold ${
                active === k ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300 bg-slate-50 text-slate-700'
              }`}
            >
              {scenarios[k].label}
            </button>
          ))}
        </div>

        <div className="mt-3 rounded border border-slate-200 bg-slate-50 p-2.5 text-xs">
          <div className="font-semibold text-slate-900">
            EV = {curScen.ev.toFixed(5)} mm | AV = {curScen.av.toFixed(5)} mm | PV = {BASE_PV} mm
          </div>
          <div className="text-[11px] text-slate-500">{curScen.note}</div>
          <div className="mt-1.5 font-medium">
            {uiT('ก่อนแก้')}: %GRR (SV) = {before.pctSv.toFixed(2)}% | %Tol = {before.pctTol.toFixed(2)}% | ndc = {Math.floor(before.ndc)}
          </div>
          {after && (
            <div className={`mt-1 font-bold ${after.pctTol <= 10 && after.ndc >= 5 ? 'text-emerald-700' : 'text-rose-700'}`}>
              {uiT('หลังแก้')}: %GRR (SV) = {after.pctSv.toFixed(2)}% | %Tol = {after.pctTol.toFixed(2)}% | ndc = {Math.floor(after.ndc)}
              {after.pctTol <= 10 && after.ndc >= 5 ? ` — ${uiT('%Tol ≤ 10% และ ndc ≥ 5')}` : ''}
            </div>
          )}
        </div>

        <div className="mt-3 space-y-1.5">
          {options.map((o) => (
            <button
              key={o.id}
              type="button"
              aria-label={o.label}
              aria-pressed={curPick === o.id}
              onClick={() => handleSelect(o.id)}
              className={`block w-full rounded-md border px-3 py-2 text-left text-xs ${
                curPick === o.id
                  ? 'border-blue-600 bg-blue-50 font-semibold text-blue-900'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>

        <div className="mt-3 flex items-center gap-3">
          <button
            type="button"
            onClick={handleCheck}
            className="rounded-md bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
          >
            {uiT('ตรวจคำตอบ')}
          </button>
          {passed && <span className="text-xs font-bold text-emerald-700">+10</span>}
        </div>
        {feedback && <p className="mt-2 text-xs font-medium text-slate-700">{feedback}</p>}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// 3. M9L3-S05 — Interactive Bias, Linearity & Stability Diagnostic (+10)
// ---------------------------------------------------------------------------
type DiagFix = 'zero_cal' | 'repair_scale' | 'recall_gage' | 'add_parts';

export const BiasLinearityStabilityDiagnostic: React.FC = () => {
  const [picks, setPicks] = useState<Record<string, DiagFix>>({});
  const [feedback, setFeedback] = useState<string | null>(null);
  const [passed, setPassed] = useState(false);

  const cards = [
    {
      id: 'Bias',
      detail: uiT('ค่าเฉลี่ยวัด 12.0102 vs ค่าอ้างอิง 12.0000 → Bias = +0.0102 mm (เกณฑ์ ±0.005 mm → เกิน)'),
      correct: 'zero_cal' as DiagFix,
    },
    {
      id: 'Linearity',
      detail: uiT('ช่วงใช้งาน 11.950–12.050 mm (กว้าง 0.1000) · Bias ที่ 11.950 = +0.0010 · ที่ 12.050 = +0.0092 → โตขึ้น 0.0082 mm (เกณฑ์ ≤0.0030 mm → เกิน)'),
      correct: 'repair_scale' as DiagFix,
    },
    {
      id: 'Stability',
      detail: uiT('ค่าเฉลี่ยรายวัน 12.0001 · 12.0019 · 12.0049 · 12.0067 · 12.0098 · UCL = 12.0058 (เกิน UCL ตั้งแต่วันที่ 4)'),
      correct: 'recall_gage' as DiagFix,
    },
  ];

  const options: { id: DiagFix; label: string }[] = [
    { id: 'zero_cal', label: uiT('Zero / Calibrate ที่ค่าอ้างอิง') },
    { id: 'repair_scale', label: uiT('Repair / ปรับสเกลเครื่องวัด (Linearity)') },
    { id: 'recall_gage', label: uiT('Recall Gage + ตรวจ Stability ใหม่') },
    { id: 'add_parts', label: uiT('เพิ่มจำนวนชิ้นงานตัวอย่าง') },
  ];

  const handleCheck = () => {
    const wrong = cards.filter((c) => picks[c.id] !== c.correct).map((c) => c.id);
    if (wrong.length === 0) {
      awardM9Score('L3', 10);
      setPassed(true);
      setFeedback(uiT('จับคู่ถูกครบทั้ง 3 อาการ! (+10 คะแนน)'));
    } else {
      setPassed(false);
      setFeedback(uiT('การ์ดที่ยังไม่ตรง: {0}', wrong.join(', ')));
    }
  };

  return (
    <div className="space-y-3 text-slate-800">
      <div className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900">
            {uiT('วินิจฉัย Bias, Linearity และ Stability')}
          </h3>
          <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
            {uiT('ค่าตัวอย่างการสอน')}
          </span>
        </div>

        <div className="mt-3 space-y-2.5">
          {cards.map((c) => (
            <div key={c.id} className="rounded border border-slate-200 bg-slate-50 p-2.5 text-xs">
              <div className="font-bold text-slate-900">{c.id}</div>
              <div className="mt-0.5 text-slate-700">{c.detail}</div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {options.map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    aria-label={`${c.id}: ${o.label}`}
                    aria-pressed={picks[c.id] === o.id}
                    onClick={() => { setPicks((prev) => ({ ...prev, [c.id]: o.id })); setFeedback(null); }}
                    className={`rounded border px-2.5 py-1 text-[11px] font-semibold ${
                      picks[c.id] === o.id
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-center gap-3">
          <button
            type="button"
            onClick={handleCheck}
            className="rounded-md bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
          >
            {uiT('ตรวจคำตอบ')}
          </button>
          {passed && <span className="text-xs font-bold text-emerald-700">+10</span>}
        </div>
        {feedback && <p className="mt-2 text-xs font-medium text-slate-700">{feedback}</p>}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// 4. M9L4-S03 — Workshop: Reading & Fixing the Gage R&R Report (+15)
// ---------------------------------------------------------------------------
export const GageRrReportWorkshop: React.FC<WorkshopProps> = ({ rows }) => {
  const msa = useMemo(() => {
    const partMap: Record<string, { sum: number; count: number }> = {};
    const appMap: Record<string, { sum: number; count: number }> = {};
    let rSum = 0;

    const appKey = (s: string) => s.trim().replace(/^Appraiser[\s_-]*/i, '').toUpperCase();
    for (const r of rows) {
      const m = num(r.Row_Mean_mm);
      const rng = num(r.Row_Range_mm);
      rSum += rng;
      if (!partMap[r.Part_ID]) partMap[r.Part_ID] = { sum: 0, count: 0 };
      partMap[r.Part_ID].sum += m;
      partMap[r.Part_ID].count += 1;
      const ak = appKey(r.Appraiser);
      if (!appMap[ak]) appMap[ak] = { sum: 0, count: 0 };
      appMap[ak].sum += m;
      appMap[ak].count += 1;
    }

    const rBar = rows.length > 0 ? rSum / rows.length : 0;
    const partMeans = Object.values(partMap).map((p) => (p.count > 0 ? p.sum / p.count : 0));
    const appMeansByKey: Record<string, number> = {};
    for (const [k, v] of Object.entries(appMap)) {
      appMeansByKey[k] = v.count > 0 ? v.sum / v.count : 0;
    }
    const appMeans = Object.values(appMeansByKey);

    const rp = partMeans.length > 0 ? Math.max(...partMeans) - Math.min(...partMeans) : 0;
    const xDiff = appMeans.length > 0 ? Math.max(...appMeans) - Math.min(...appMeans) : 0;

    const n = partMeans.length || 10;
    const r = 3;
    const ev = rBar * K1_TRIAL3;
    const av = Math.sqrt(Math.max(0, (xDiff * K2_APP3) ** 2 - (ev * ev) / (n * r)));
    const grr = Math.sqrt(ev * ev + av * av);
    const pv = rp * K3_PART10;
    const tv = Math.sqrt(grr * grr + pv * pv);
    const pctSv = tv > 0 ? (100 * grr) / tv : 0;
    const pctTol = (100 * grr) / TOLERANCE_T;
    const ndc = grr > 0 ? (1.41 * pv) / grr : 0;

    const meanA = appMeansByKey.A ?? 0;
    const meanB = appMeansByKey.B ?? 0;
    const meanC = appMeansByKey.C ?? 0;
    const diffAB = Math.abs(meanA - meanB);
    const diffCB = Math.abs(meanC - meanB);

    return {
      rBar,
      ev,
      av,
      grr,
      pv,
      tv,
      pctSv,
      pctTol,
      ndc,
      meanA,
      meanB,
      meanC,
      diffMin: Math.min(diffAB, diffCB),
      diffMax: Math.max(diffAB, diffCB),
    };
  }, [rows]);

  const [calculated, setCalculated] = useState(false);
  const [culpritVar, setCulpritVar] = useState<'EV' | 'AV' | 'PV' | null>(null);
  const [culpritApp, setCulpritApp] = useState<'A' | 'B' | 'C' | null>(null);
  const [fixPick, setFixPick] = useState<'wi' | 'buy' | 'parts' | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [passed, setPassed] = useState(false);

  const handleCheck = () => {
    if (!calculated) {
      setFeedback(uiT('ยังเหลือขั้นที่ 1: กดปุ่ม คำนวณรายงาน ก่อน'));
      return;
    }
    if (culpritVar !== 'AV') {
      setFeedback(uiT('ดูว่า EV กับ AV ต่างกันกี่เท่า'));
      return;
    }
    if (culpritApp !== 'B' || fixPick !== 'wi') {
      setFeedback(uiT('ยังเหลือขั้นที่ 3: เลือก Appraiser ที่ค่าเฉลี่ยต่างจากพวก และวิธีแก้ที่ตรงจุด'));
      return;
    }
    awardM9Score('L4', 15);
    setPassed(true);
    setFeedback(uiT('ถูกต้องครบทั้ง 3 ขั้น! (+15 คะแนน)'));
  };

  return (
    <div className="space-y-3 text-slate-800">
      <div className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm text-xs">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900">
            {uiT('Workshop: อ่านรายงานและแก้ไขปัญหา Gage R&R')}
          </h3>
          <button
            type="button"
            onClick={() => { setCalculated(true); setFeedback(null); }}
            className="rounded-md bg-blue-600 px-3 py-1 text-xs font-semibold text-white hover:bg-blue-700"
          >
            {uiT('คำนวณรายงาน')}
          </button>
        </div>

        {calculated && (
          <div className="mt-2.5 space-y-2">
            <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-5 rounded border border-slate-200 bg-slate-50 p-2 text-[11px]">
              <div>R̄: <strong>{msa.rBar.toFixed(5)}</strong></div>
              <div>EV: <strong>{msa.ev.toFixed(5)}</strong></div>
              <div>AV: <strong>{msa.av.toFixed(5)}</strong></div>
              <div>GRR: <strong>{msa.grr.toFixed(5)}</strong></div>
              <div>PV: <strong>{msa.pv.toFixed(5)}</strong></div>
              <div>TV: <strong>{msa.tv.toFixed(5)}</strong></div>
              <div>%GRR (SV): <strong>{msa.pctSv.toFixed(2)}%</strong></div>
              <div>%GRR (Tol): <strong>{msa.pctTol.toFixed(2)}%</strong></div>
              <div>ndc: <strong>{msa.ndc.toFixed(2)} ({Math.floor(msa.ndc)})</strong></div>
            </div>
            <div className="text-[11px] text-slate-600">
              A = {msa.meanA.toFixed(4)} | B = {msa.meanB.toFixed(4)} | C = {msa.meanC.toFixed(4)} mm —{' '}
              {uiT('Appraiser B ต่ำกว่า A/C {0}–{1} mm', msa.diffMin.toFixed(3), msa.diffMax.toFixed(3))}
            </div>
          </div>
        )}

        <div className="mt-3 space-y-2">
          <div>
            <div className="font-semibold">{uiT('ขั้นที่ 2: ชี้ตัวการของความคลาดเคลื่อน')}</div>
            <div className="mt-1 flex flex-wrap gap-1.5">
              {[
                { id: 'EV' as const, label: 'Repeatability (EV)' },
                { id: 'AV' as const, label: 'Reproducibility (AV)' },
                { id: 'PV' as const, label: 'Part Variation (PV)' },
              ].map((v) => (
                <button
                  key={v.id}
                  type="button"
                  aria-label={v.label}
                  aria-pressed={culpritVar === v.id}
                  onClick={() => { setCulpritVar(v.id); setFeedback(null); }}
                  className={`rounded border px-2.5 py-1 font-semibold ${
                    culpritVar === v.id ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="font-semibold">{uiT('ขั้นที่ 3: ชี้ตัวบุคคลและเลือกวิธีแก้')}</div>
            <div className="mt-1 flex flex-wrap gap-1.5">
              {(['A', 'B', 'C'] as const).map((a) => (
                <button
                  key={a}
                  type="button"
                  aria-label={`Appraiser ${a}`}
                  aria-pressed={culpritApp === a}
                  onClick={() => { setCulpritApp(a); setFeedback(null); }}
                  className={`rounded border px-3 py-1 font-semibold ${
                    culpritApp === a ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  {`Appraiser ${a}`}
                </button>
              ))}
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {[
                { id: 'wi' as const, label: uiT('ปรับมาตรฐานแรงกด + Ratchet Stop / Constant-Force Micrometer + WI') },
                { id: 'buy' as const, label: uiT('ซื้อเครื่องวัดใหม่ทั้งชุด') },
                { id: 'parts' as const, label: uiT('เพิ่มชิ้นงานอีก 30 ชิ้น') },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  aria-label={f.label}
                  aria-pressed={fixPick === f.id}
                  onClick={() => { setFixPick(f.id); setFeedback(null); }}
                  className={`rounded border px-2.5 py-1 text-left font-semibold ${
                    fixPick === f.id ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-3">
          <button
            type="button"
            onClick={handleCheck}
            className="rounded-md bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
          >
            {uiT('ตรวจคำตอบ')}
          </button>
          {passed && <span className="text-xs font-bold text-emerald-700">+15</span>}
        </div>
        {feedback && <p className="mt-2 text-xs font-medium text-slate-700">{feedback}</p>}
      </div>
    </div>
  );
};
