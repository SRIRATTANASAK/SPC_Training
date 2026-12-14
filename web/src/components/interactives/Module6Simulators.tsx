import React, { useMemo, useState } from 'react';
import { getProgressStore } from '../../lib/storage';
import { uiT } from '../../lib/uiI18n';

export interface WorkshopProps {
  rows: Record<string, string>[];
}

function awardM6Score(lesson: 'L1' | 'L2' | 'L3' | 'L4') {
  const store = getProgressStore('M6');
  const cur = store.load?.() ?? {};
  const scores = cur.var_lesson_scores ?? {};
  store.save({
    var_lesson_scores: {
      ...scores,
      [lesson]: Math.max(scores[lesson] ?? 0, 15),
    },
  });
}

function num(v: string | undefined): number {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}

const CHART_TYPES = ['I-MR', 'Xbar-R', 'Xbar-S', 'p', 'np', 'c', 'u'] as const;

function getChartEnSummary(chart: string): string {
  switch (chart) {
    case 'I-MR':
      return uiT('ค่าต่อเนื่อง วัดทีละ 1 ชิ้นต่อช่วงเวลา (n = 1)');
    case 'Xbar-R':
      return uiT('ค่าต่อเนื่อง เก็บเป็นกลุ่มย่อยขนาดเล็ก (n = 2–10)');
    case 'Xbar-S':
      return uiT('ค่าต่อเนื่อง เก็บเป็นกลุ่มย่อยขนาดใหญ่ (n > 10)');
    case 'p':
      return uiT('นับจำนวนชิ้นเสีย (Defective) โดยขนาดตัวอย่าง n เปลี่ยนแปลง');
    case 'np':
      return uiT('นับจำนวนชิ้นเสีย (Defective) โดยขนาดตัวอย่าง n คงที่');
    case 'c':
      return uiT('นับจำนวนตำหนิ (Defects) ต่อหน่วย/พื้นที่คงที่');
    case 'u':
      return uiT('นับจำนวนตำหนิ (Defects) โดยขนาดตัวอย่าง n เปลี่ยนแปลง');
    default:
      return '';
  }
}

// ---------------------------------------------------------------------------
// 1. M6L1-S07 — Variable Chart & Subgroup Size Efficiency Lab (L1)
// ---------------------------------------------------------------------------
type VarMode = 1 | 5 | 15;

export const VariableChartEfficiencyLab: React.FC = () => {
  const [sigma, setSigma] = useState(0.01);
  const [mode, setMode] = useState<VarMode>(1);
  const [visited, setVisited] = useState<Set<VarMode>>(() => new Set([1]));
  const [mcqIdx, setMcqIdx] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [passed, setPassed] = useState(false);

  const selectMode = (m: VarMode) => {
    setMode(m);
    setVisited((prev) => new Set(prev).add(m));
    setFeedback(null);
  };

  const calc = useMemo(() => {
    if (mode === 1) {
      const mrBar = 1.128 * sigma;
      const halfWidth = 2.66 * mrBar;
      const threeSigmaRootN = 3 * sigma;
      return {
        chartName: 'I-MR',
        formula: '±2.66·MR̄ (MR̄ = 1.128·σ)',
        constants: 'E2 = 2.66, D4(MR) = 3.267',
        spreadLabel: `MR̄ = ${mrBar.toFixed(5)} · MR UCL = ${(3.267 * mrBar).toFixed(5)}`,
        halfWidth,
        width: 2 * halfWidth,
        threeSigmaRootN,
      };
    }
    if (mode === 5) {
      const rBar = 2.326 * sigma;
      const halfWidth = 0.577 * rBar;
      const threeSigmaRootN = (3 * sigma) / Math.sqrt(5);
      return {
        chartName: 'X̄-R',
        formula: '±A2·R̄ (R̄ = 2.326·σ)',
        constants: 'A2 = 0.577, D3 = 0, D4 = 2.114',
        spreadLabel: `R̄ = ${rBar.toFixed(5)} · R UCL = ${(2.114 * rBar).toFixed(5)}`,
        halfWidth,
        width: 2 * halfWidth,
        threeSigmaRootN,
      };
    }
    const sBar = 0.9823 * sigma;
    const halfWidth = 0.789 * sBar;
    const threeSigmaRootN = (3 * sigma) / Math.sqrt(15);
    return {
      chartName: 'X̄-S',
      formula: '±A3·S̄ (S̄ = 0.9823·σ)',
      constants: 'A3 = 0.789, B3 = 0.428, B4 = 1.572',
      spreadLabel: `S̄ = ${sBar.toFixed(5)} · S LCL = ${(0.428 * sBar).toFixed(5)} · S UCL = ${(1.572 * sBar).toFixed(5)}`,
      halfWidth,
      width: 2 * halfWidth,
      threeSigmaRootN,
    };
  }, [mode, sigma]);

  const options = [
    uiT('เพราะค่าคงที่ A3 น้อยกว่า A2 โดยไม่เกี่ยวกับขนาดกลุ่ม'),
    uiT('SD ของค่าเฉลี่ย (σ/√n) เล็กลงเมื่อ n มากขึ้น'),
    uiT('เพราะกราฟ X̄-S ตัดค่าผิดปกติทิ้งอัตโนมัติ'),
  ];

  const handleCheck = () => {
    if (visited.size < 3) {
      setFeedback(uiT('กรุณากดดูครบทั้ง 3 โหมด (n = 1, n = 5, n = 15) ก่อนตรวจคำตอบ'));
      return;
    }
    if (mcqIdx !== 1) {
      setFeedback(uiT('ยังไม่ถูกต้อง: ลองสังเกตบรรทัด 3σ/√n เมื่อ n เพิ่มขึ้น'));
      return;
    }
    awardM6Score('L1');
    setPassed(true);
    setFeedback(uiT('ถูกต้อง! เส้นควบคุมแคบลงตาม 3σ/√n เมื่อ n ใหญ่ขึ้น (+15 คะแนน)'));
  };

  return (
    <div className="space-y-4 text-slate-800">
      <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <h3 className="text-base font-bold text-slate-900">
          {uiT('การเทียบสูตรจากค่า σ ที่เลือก: ประสิทธิภาพของกราฟ Variable (n = 1 / 5 / 15)')}
        </h3>
        <p className="mt-1 text-xs text-slate-600">
          {uiT('ปรับค่า σ ภายในกลุ่ม แล้วสลับโหมด n = 1, n = 5, n = 15 เพื่อเทียบสูตรและความกว้างเส้นควบคุม')}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-2 text-xs font-medium">
            <span>{uiT('σ ภายในกลุ่ม')}: <strong>{sigma.toFixed(3)}</strong></span>
            <input
              type="range"
              min={0.004}
              max={0.02}
              step={0.001}
              value={sigma}
              aria-label={uiT('σ ภายในกลุ่ม')}
              onChange={(e) => setSigma(Number(e.target.value))}
              className="w-40"
            />
          </label>

          <div className="flex gap-2">
            {([1, 5, 15] as VarMode[]).map((m) => (
              <button
                key={m}
                type="button"
                aria-label={`n = ${m}`}
                aria-pressed={mode === m}
                onClick={() => selectMode(m)}
                className={`rounded-md border px-3 py-1.5 text-xs font-semibold ${
                  mode === m
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : 'border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {`n = ${m}`} {visited.has(m) ? '✓' : ''}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid gap-3 rounded-md border border-slate-200 bg-slate-50 p-3 text-xs sm:grid-cols-2">
          <div>
            <div className="font-semibold text-slate-900">{uiT('ชนิดกราฟ')}: {calc.chartName}</div>
            <div className="mt-1 text-slate-700">{uiT('สูตรเส้นควบคุม')}: {calc.formula}</div>
            <div className="mt-1 text-slate-600">{uiT('ค่าคงที่ AIAG')}: {calc.constants}</div>
          </div>
          <div>
            <div className="font-semibold text-slate-900">
              {uiT('ความกว้างเส้นควบคุม = UCL − LCL = {0}', calc.width.toFixed(5))}
            </div>
            <div className="mt-1 text-slate-700">
              {uiT('ครึ่งความกว้าง = {0} | เทียบ 3σ/√n = {1}', calc.halfWidth.toFixed(5), calc.threeSigmaRootN.toFixed(5))}
            </div>
            <div className="mt-1 text-slate-600">{calc.spreadLabel}</div>
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <div className="text-xs font-bold text-slate-900">
          {uiT('ทำไมเส้นควบคุมของ n = 15 จึงแคบกว่า n = 5')}
        </div>
        <div className="mt-2 space-y-1.5">
          {options.map((opt, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={opt}
              aria-pressed={mcqIdx === idx}
              onClick={() => { setMcqIdx(idx); setFeedback(null); }}
              className={`block w-full rounded-md border px-3 py-2 text-left text-xs ${
                mcqIdx === idx
                  ? 'border-blue-600 bg-blue-50 font-semibold text-blue-900'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {opt}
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
          {passed && <span className="text-xs font-bold text-emerald-700">+15</span>}
        </div>
        {feedback && <p className="mt-2 text-xs font-medium text-slate-700">{feedback}</p>}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// 2. M6L2-S06 — Defective vs Defect & Attribute Staircase Calculator (L2)
// ---------------------------------------------------------------------------
const STAIRCASE_NS = [100, 110, 120, 130, 140, 150, 160, 170, 180];

export const AttributeStaircaseCalculator: React.FC<WorkshopProps> = ({ rows }) => {
  const { pBar, uBar } = useMemo(() => {
    let sumN = 0;
    let sumDefective = 0;
    let sumDefects = 0;
    for (const r of rows) {
      sumN += num(r.Sample_Size_n);
      sumDefective += num(r.Defective_Parts);
      sumDefects += num(r.Total_Defects);
    }
    return {
      pBar: sumN > 0 ? sumDefective / sumN : 0,
      uBar: sumN > 0 ? sumDefects / sumN : 0,
    };
  }, [rows]);

  const [sampleN, setSampleN] = useState(150);
  const [defective, setDefective] = useState(4);
  const [defects, setDefects] = useState(8);
  const [goalP, setGoalP] = useState(false);
  const [goalU, setGoalU] = useState(false);
  const [mcqIdx, setMcqIdx] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [passed, setPassed] = useState(false);

  const valid = defects >= defective;
  const p = sampleN > 0 ? defective / sampleN : 0;
  const u = sampleN > 0 ? defects / sampleN : 0;
  const uclP = sampleN > 0 ? pBar + 3 * Math.sqrt((pBar * (1 - pBar)) / sampleN) : 0;
  const uclU = sampleN > 0 ? uBar + 3 * Math.sqrt(uBar / sampleN) : 0;

  const pOoc = valid && p > uclP;
  const uOoc = valid && u > uclU;

  const updateValues = (nextN: number, nextDefective: number, nextDefects: number) => {
    setSampleN(nextN);
    setDefective(nextDefective);
    setDefects(nextDefects);
    setFeedback(null);
    if (nextDefects >= nextDefective && nextN > 0) {
      const np = nextDefective / nextN;
      const nu = nextDefects / nextN;
      const nuclP = pBar + 3 * Math.sqrt((pBar * (1 - pBar)) / nextN);
      const nuclU = uBar + 3 * Math.sqrt(uBar / nextN);
      if (np > nuclP) setGoalP(true);
      if (nu > nuclU && np <= nuclP) setGoalU(true);
    }
  };

  const options = [
    uiT('ขนาดตัวอย่างใหญ่เกินไป ต้องลด n ลง'),
    uiT('มีตำหนิหลายจุดต่อชิ้น (severity) ต้องแก้ที่กระบวนการ ไม่ใช่แค่คัดของเสียออก'),
    uiT('ข้อมูลผิดพลาด เพราะจำนวนตำหนิต้องน้อยกว่าจำนวนชิ้นเสียเสมอ'),
  ];

  const handleCheck = () => {
    if (!valid) {
      setFeedback(uiT('จำนวนตำหนิ (Defects) ต้องมากกว่าหรือเท่ากับจำนวนชิ้นเสีย (Defective)'));
      return;
    }
    if (!goalP || !goalU) {
      setFeedback(uiT('กรุณาทดลองตั้งค่าให้ครบทั้ง 2 เงื่อนไข: (1) p เกิน UCL_p และ (2) u เกิน UCL_u โดย p ปกติ'));
      return;
    }
    if (mcqIdx !== 1) {
      setFeedback(uiT('คำตอบยังไม่ถูกต้อง: ลองพิจารณาความต่างระหว่างจำนวนชิ้นเสียกับจำนวนตำหนิต่อชิ้น'));
      return;
    }
    awardM6Score('L2');
    setPassed(true);
    setFeedback(uiT('ครบทั้ง 3 เงื่อนไข! (+15 คะแนน)'));
  };

  return (
    <div className="space-y-4 text-slate-800">
      <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <h3 className="text-base font-bold text-slate-900">
          {uiT('เครื่องคิดเลข Defective vs Defect & เส้นบันได UCL (Attribute Staircase)')}
        </h3>
        <div className="mt-1 text-xs text-slate-600">
          pooled p̄ = {pBar.toFixed(4)} | pooled ū = {uBar.toFixed(4)}
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <label className="text-xs">
            <div className="font-semibold">Sample Size n: {sampleN}</div>
            <input
              type="range"
              min={100}
              max={180}
              step={10}
              value={sampleN}
              aria-label={`Sample Size n (${sampleN})`}
              onChange={(e) => updateValues(Number(e.target.value), defective, defects)}
              className="mt-1 w-full"
            />
          </label>
          <label className="text-xs">
            <div className="font-semibold">Defective parts: {defective}</div>
            <input
              type="range"
              min={0}
              max={30}
              step={1}
              value={defective}
              aria-label={`Defective parts (${defective})`}
              onChange={(e) => updateValues(sampleN, Number(e.target.value), defects)}
              className="mt-1 w-full"
            />
          </label>
          <label className="text-xs">
            <div className="font-semibold">Defects: {defects}</div>
            <input
              type="range"
              min={0}
              max={30}
              step={1}
              value={defects}
              aria-label={`Defects (${defects})`}
              onChange={(e) => updateValues(sampleN, defective, Number(e.target.value))}
              className="mt-1 w-full"
            />
          </label>
        </div>

        {!valid && (
          <div className="mt-2 rounded bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700">
            {uiT('จำนวนตำหนิ (Defects) ต้องมากกว่าหรือเท่ากับจำนวนชิ้นเสีย (Defective)')}
          </div>
        )}

        <div className="mt-3 grid gap-3 sm:grid-cols-2 text-xs">
          <div className={`rounded border p-2.5 ${pOoc ? 'border-rose-400 bg-rose-50' : 'border-slate-200 bg-slate-50'}`}>
            <div className="font-bold">p = {p.toFixed(4)} | UCL_p = {uclP.toFixed(4)} | LCL = 0</div>
            <div className="mt-1 font-semibold">{pOoc ? uiT('เกิน UCL_p') : uiT('อยู่ในควบคุม')}</div>
          </div>
          <div className={`rounded border p-2.5 ${uOoc ? 'border-rose-400 bg-rose-50' : 'border-slate-200 bg-slate-50'}`}>
            <div className="font-bold">u = {u.toFixed(4)} | UCL_u = {uclU.toFixed(4)} | LCL = 0</div>
            <div className="mt-1 font-semibold">{uOoc ? uiT('เกิน UCL_u') : uiT('อยู่ในควบคุม')}</div>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          <span className={`rounded px-2 py-0.5 ${goalP ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'}`}>
            {goalP ? '✓ ' : ''}{uiT('(ก) p เกิน UCL_p')}
          </span>
          <span className={`rounded px-2 py-0.5 ${goalU ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'}`}>
            {goalU ? '✓ ' : ''}{uiT('(ข) u เกิน UCL_u โดย p ปกติ')}
          </span>
        </div>

        <div className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse text-center text-[11px]">
            <thead>
              <tr className="bg-slate-100">
                <th className="border px-1.5 py-1">n</th>
                {STAIRCASE_NS.map((nVal) => (
                  <th key={nVal} className={`border px-1.5 py-1 ${nVal === sampleN ? 'bg-blue-100 font-bold' : ''}`}>
                    {nVal}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border px-1.5 py-1 font-semibold">UCL_p</td>
                {STAIRCASE_NS.map((nVal) => {
                  const val = pBar + 3 * Math.sqrt((pBar * (1 - pBar)) / nVal);
                  return (
                    <td key={nVal} className={`border px-1.5 py-1 ${nVal === sampleN ? 'bg-blue-50 font-bold' : ''}`}>
                      {val.toFixed(4)}
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <div className="text-xs font-bold text-slate-900">
          {uiT('LOT ที่จำนวนชิ้นเสียปกติแต่จำนวนตำหนิสูง บอกอะไร')}
        </div>
        <div className="mt-2 space-y-1.5">
          {options.map((opt, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={opt}
              aria-pressed={mcqIdx === idx}
              onClick={() => { setMcqIdx(idx); setFeedback(null); }}
              className={`block w-full rounded-md border px-3 py-2 text-left text-xs ${
                mcqIdx === idx
                  ? 'border-blue-600 bg-blue-50 font-semibold text-blue-900'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {opt}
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
          {passed && <span className="text-xs font-bold text-emerald-700">+15</span>}
        </div>
        {feedback && <p className="mt-2 text-xs font-medium text-slate-700">{feedback}</p>}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// 3. M6L3-S04 — Control Chart Selection Wizard (L3)
// ---------------------------------------------------------------------------
const WIZARD_TARGET_IDS = ['SCEN-01', 'SCEN-05', 'SCEN-06'];

export const ChartSelectionWizard: React.FC<WorkshopProps> = ({ rows }) => {
  const scenarios = useMemo(
    () => WIZARD_TARGET_IDS.map((id) => rows.find((r) => r.Scenario_ID === id)).filter((r): r is Record<string, string> => Boolean(r)),
    [rows],
  );

  const [stepIdx, setStepIdx] = useState(0);
  const [dataKind, setDataKind] = useState<'Variable' | 'Attribute' | null>(null);
  const [varSize, setVarSize] = useState<'1' | '2-10' | '>10' | null>(null);
  const [attrCount, setAttrCount] = useState<'defective' | 'defect' | null>(null);
  const [attrN, setAttrN] = useState<'constant' | 'varying' | null>(null);
  const [solved, setSolved] = useState<Set<string>>(() => new Set());
  const [feedback, setFeedback] = useState<string | null>(null);

  const current = scenarios[stepIdx];

  const derivedChart = useMemo(() => {
    if (dataKind === 'Variable') {
      if (varSize === '1') return 'I-MR';
      if (varSize === '2-10') return 'Xbar-R';
      if (varSize === '>10') return 'Xbar-S';
      return null;
    }
    if (dataKind === 'Attribute') {
      if (attrCount === 'defective' && attrN === 'constant') return 'np';
      if (attrCount === 'defective' && attrN === 'varying') return 'p';
      if (attrCount === 'defect' && attrN === 'constant') return 'c';
      if (attrCount === 'defect' && attrN === 'varying') return 'u';
      return null;
    }
    return null;
  }, [dataKind, varSize, attrCount, attrN]);

  const resetWizard = () => {
    setDataKind(null);
    setVarSize(null);
    setAttrCount(null);
    setAttrN(null);
  };

  const handleConfirm = () => {
    if (!current || !derivedChart) {
      setFeedback(uiT('กรุณาตอบคำถามในตัวช่วยเลือกกราฟให้ครบก่อนยืนยัน'));
      return;
    }
    if (derivedChart !== current.Correct_Chart) {
      setFeedback(uiT('กราฟที่เลือก ({0}) ยังไม่ตรงกับสถานการณ์นี้ ลองทบทวนชนิดข้อมูลและขนาดตัวอย่างอีกครั้ง', derivedChart));
      return;
    }
    const nextSolved = new Set(solved).add(current.Scenario_ID);
    setSolved(nextSolved);
    if (nextSolved.size === scenarios.length) {
      awardM6Score('L3');
      setFeedback(uiT('ถูกต้องครบทั้ง 3 ข้อ! (+15 คะแนน)'));
    } else {
      setFeedback(uiT('ถูกต้อง! ไปยังข้อถัดไป'));
      setStepIdx((prev) => (prev + 1 < scenarios.length ? prev + 1 : prev));
      resetWizard();
    }
  };

  if (!current) return null;

  return (
    <div className="space-y-4 text-slate-800">
      <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900">
            {uiT('ตัวช่วยเลือกกราฟควบคุมทีละขั้น (Control Chart Selection Wizard)')}
          </h3>
          <span className="text-xs font-semibold text-blue-700">
            {solved.size} / {scenarios.length}
          </span>
        </div>

        <div className="mt-3 rounded-md border border-slate-200 bg-slate-50 p-3 text-xs">
          <div className="font-bold text-slate-900">{current.Scenario_ID}</div>
          <div className="mt-1 text-slate-700">{current.Process_Description}</div>
          <div className="mt-1 text-slate-500">
            {current.Data_Type} | {current.Subgroup_or_Sample_Size}
          </div>
        </div>

        <div className="mt-3 space-y-3 text-xs">
          <div>
            <div className="font-semibold">{uiT('1. ชนิดข้อมูลเป็นแบบใด')}</div>
            <div className="mt-1 flex gap-2">
              {(['Attribute', 'Variable'] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  aria-label={k}
                  aria-pressed={dataKind === k}
                  onClick={() => { setDataKind(k); setVarSize(null); setAttrCount(null); setAttrN(null); setFeedback(null); }}
                  className={`rounded border px-3 py-1.5 font-semibold ${
                    dataKind === k ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  {k}
                </button>
              ))}
            </div>
          </div>

          {dataKind === 'Variable' && (
            <div>
              <div className="font-semibold">{uiT('2. ขนาดกลุ่มย่อย (Subgroup size n)')}</div>
              <div className="mt-1 flex gap-2">
                {(['2-10', '1', '>10'] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    aria-label={`n ${sz}`}
                    aria-pressed={varSize === sz}
                    onClick={() => { setVarSize(sz); setFeedback(null); }}
                    className={`rounded border px-3 py-1.5 font-semibold ${
                      varSize === sz ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300 bg-white text-slate-700'
                    }`}
                  >
                    {`n = ${sz}`}
                  </button>
                ))}
              </div>
            </div>
          )}

          {dataKind === 'Attribute' && (
            <div className="space-y-2">
              <div>
                <div className="font-semibold">{uiT('2. นับอะไร')}</div>
                <div className="mt-1 flex gap-2">
                  <button
                    type="button"
                    aria-label={uiT('นับจำนวนตำหนิ (Defect)')}
                    aria-pressed={attrCount === 'defect'}
                    onClick={() => { setAttrCount('defect'); setFeedback(null); }}
                    className={`rounded border px-3 py-1.5 font-semibold ${
                      attrCount === 'defect' ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300 bg-white text-slate-700'
                    }`}
                  >
                    {uiT('นับจำนวนตำหนิ (Defect)')}
                  </button>
                  <button
                    type="button"
                    aria-label={uiT('นับชิ้นเสีย (Defective)')}
                    aria-pressed={attrCount === 'defective'}
                    onClick={() => { setAttrCount('defective'); setFeedback(null); }}
                    className={`rounded border px-3 py-1.5 font-semibold ${
                      attrCount === 'defective' ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300 bg-white text-slate-700'
                    }`}
                  >
                    {uiT('นับชิ้นเสีย (Defective)')}
                  </button>
                </div>
              </div>
              <div>
                <div className="font-semibold">{uiT('3. ขนาดตัวอย่าง (n) คงที่หรือเปลี่ยน')}</div>
                <div className="mt-1 flex gap-2">
                  <button
                    type="button"
                    aria-label={uiT('n เปลี่ยน')}
                    aria-pressed={attrN === 'varying'}
                    onClick={() => { setAttrN('varying'); setFeedback(null); }}
                    className={`rounded border px-3 py-1.5 font-semibold ${
                      attrN === 'varying' ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300 bg-white text-slate-700'
                    }`}
                  >
                    {uiT('n เปลี่ยน')}
                  </button>
                  <button
                    type="button"
                    aria-label={uiT('n คงที่')}
                    aria-pressed={attrN === 'constant'}
                    onClick={() => { setAttrN('constant'); setFeedback(null); }}
                    className={`rounded border px-3 py-1.5 font-semibold ${
                      attrN === 'constant' ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300 bg-white text-slate-700'
                    }`}
                  >
                    {uiT('n คงที่')}
                  </button>
                </div>
              </div>
            </div>
          )}

          {derivedChart && (
            <div className="rounded border border-blue-200 bg-blue-50 p-2.5 text-xs">
              <div className="font-bold text-blue-900">{uiT('กราฟที่แนะนำ')}: {derivedChart}</div>
              <div className="mt-0.5 text-blue-800">{getChartEnSummary(derivedChart)}</div>
            </div>
          )}

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleConfirm}
              className="rounded-md bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
            >
              {uiT('ยืนยันคำตอบ')}
            </button>
            {solved.size === scenarios.length && <span className="text-xs font-bold text-emerald-700">+15</span>}
          </div>
          {feedback && <p className="text-xs font-medium text-slate-700">{feedback}</p>}
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// 4. M6L4-S01 — Workshop Part A: 10 Scenarios (L4)
// ---------------------------------------------------------------------------
export const Scenarios10Workshop: React.FC<WorkshopProps> = ({ rows }) => {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [passed, setPassed] = useState(false);

  const isEn = typeof window !== 'undefined' && document.documentElement.lang === 'en';

  const handleSelect = (id: string, chart: string) => {
    setAnswers((prev) => ({ ...prev, [id]: chart }));
    setChecked(false);
  };

  const handleCheck = () => {
    let correct = 0;
    for (const r of rows) {
      if (answers[r.Scenario_ID] === r.Correct_Chart) {
        correct += 1;
      }
    }
    setScore(correct);
    setChecked(true);
    if (correct >= 8) {
      awardM6Score('L4');
      setPassed(true);
    }
  };

  return (
    <div className="space-y-4 text-slate-800">
      <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <h3 className="text-base font-bold text-slate-900">
          {uiT('Workshop Part A: เลือกกราฟควบคุม 10 สถานการณ์ (ผ่าน ≥ 8/10)')}
        </h3>

        <div className="mt-3 space-y-3">
          {rows.map((r) => {
            const picked = answers[r.Scenario_ID];
            const isCorrect = checked && picked === r.Correct_Chart;
            const isWrong = checked && picked !== r.Correct_Chart;
            return (
              <div
                key={r.Scenario_ID}
                className={`rounded-md border p-3 text-xs ${
                  isCorrect ? 'border-emerald-400 bg-emerald-50/50' : isWrong ? 'border-rose-400 bg-rose-50/50' : 'border-slate-200 bg-slate-50'
                }`}
              >
                <div className="font-bold text-slate-900">{r.Scenario_ID}</div>
                <div className="mt-0.5 text-slate-700">{r.Process_Description}</div>
                <div className="mt-0.5 text-[11px] text-slate-500">
                  {r.Data_Type} | {r.Subgroup_or_Sample_Size} | {r.Sample_Size_Condition}
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {CHART_TYPES.map((c) => (
                    <button
                      key={c}
                      type="button"
                      aria-label={`${r.Scenario_ID} ${c}`}
                      aria-pressed={picked === c}
                      onClick={() => handleSelect(r.Scenario_ID, c)}
                      className={`rounded border px-2.5 py-1 text-[11px] font-semibold ${
                        picked === c
                          ? 'border-blue-600 bg-blue-600 text-white'
                          : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
                {isWrong && (
                  <div className="mt-2 text-[11px] font-medium text-rose-700">
                    {uiT('เฉลย')}: {r.Correct_Chart} — {isEn ? getChartEnSummary(r.Correct_Chart) : r.Engineering_Rationale}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex items-center gap-3">
          <button
            type="button"
            onClick={handleCheck}
            className="rounded-md bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
          >
            {uiT('ตรวจคำตอบ')}
          </button>
          {checked && (
            <span className={`text-xs font-bold ${passed ? 'text-emerald-700' : 'text-rose-700'}`}>
              {score} / {rows.length} {passed ? '(+15)' : uiT('(ต้องได้อย่างน้อย 8/10 ลองใหม่อีกครั้ง)')}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// 5. M6L4-S04 — Workshop Part B: p Chart & u Chart (20 Lots) (L4)
// ---------------------------------------------------------------------------
export const Attribute20LotsWorkshop: React.FC<WorkshopProps> = ({ rows }) => {
  const { pBar, uBar, lots } = useMemo(() => {
    let sumN = 0;
    let sumDefective = 0;
    let sumDefects = 0;
    for (const r of rows) {
      sumN += num(r.Sample_Size_n);
      sumDefective += num(r.Defective_Parts);
      sumDefects += num(r.Total_Defects);
    }
    const pb = sumN > 0 ? sumDefective / sumN : 0;
    const ub = sumN > 0 ? sumDefects / sumN : 0;
    const computed = rows.map((r) => {
      const n = num(r.Sample_Size_n);
      const def = num(r.Defective_Parts);
      const defs = num(r.Total_Defects);
      const p = n > 0 ? def / n : 0;
      const u = n > 0 ? defs / n : 0;
      const uclP = n > 0 ? pb + 3 * Math.sqrt((pb * (1 - pb)) / n) : 0;
      const uclU = n > 0 ? ub + 3 * Math.sqrt(ub / n) : 0;
      return {
        lotId: r.Lot_ID,
        n,
        def,
        defs,
        p,
        u,
        uclP,
        uclU,
      };
    });
    return { pBar: pb, uBar: ub, lots: computed };
  }, [rows]);

  const [chart, setChart] = useState<'p' | 'u'>('p');
  const [pickedP, setPickedP] = useState<string | null>(null);
  const [pickedU, setPickedU] = useState<string | null>(null);
  const [mcqIdx, setMcqIdx] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [passed, setPassed] = useState(false);

  const handleLotClick = (lotId: string) => {
    if (chart === 'p') {
      setPickedP(lotId);
      if (lotId !== 'LOT-12') {
        setFeedback(uiT('{0} ยังอยู่ในควบคุมบน p Chart ลองหาจุดที่เกิน UCL_p', lotId));
      } else {
        setFeedback(uiT('พบ LOT-12 บน p Chart แล้ว! อย่าลืมสลับไปตรวจ u Chart ด้วย'));
      }
    } else {
      setPickedU(lotId);
      if (lotId !== 'LOT-17') {
        setFeedback(uiT('{0} ยังอยู่ในควบคุมบน u Chart ลองหาจุดที่เกิน UCL_u', lotId));
      } else {
        setFeedback(uiT('พบ LOT-17 บน u Chart แล้ว!'));
      }
    }
  };

  const options = [
    uiT('LOT-12 และ LOT-17 มีปัญหาเดียวกันคือขนาดตัวอย่างน้อยเกินไป'),
    uiT('LOT-12 ชิ้นเสียมาก (p) · LOT-17 ตำหนิต่อชิ้นมาก (u) ทั้งที่จำนวนชิ้นเสียปกติ'),
    uiT('LOT-17 มีชิ้นเสียมากที่สุดใน 20 ล็อต'),
  ];

  const handleCheck = () => {
    if (pickedP !== 'LOT-12' || pickedU !== 'LOT-17') {
      setFeedback(uiT('กรุณาคลิกจุด OOC ให้ครบทั้ง 2 กราฟ (p Chart และ u Chart)'));
      return;
    }
    if (mcqIdx !== 1) {
      setFeedback(uiT('คำตอบยังไม่ถูกต้อง: เปรียบเทียบค่า p และ u ของ LOT-12 กับ LOT-17'));
      return;
    }
    awardM6Score('L4');
    setPassed(true);
    setFeedback(uiT('ถูกต้องครบถ้วน! (+15 คะแนน)'));
  };

  return (
    <div className="space-y-4 text-slate-800">
      <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-bold text-slate-900">
            {uiT('Workshop Part B: ตรวจจับ LOT ที่หลุดบน p Chart และ u Chart (20 Lots)')}
          </h3>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="p Chart"
              aria-pressed={chart === 'p'}
              onClick={() => setChart('p')}
              className={`rounded border px-3 py-1 text-xs font-semibold ${
                chart === 'p' ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300 bg-white text-slate-700'
              }`}
            >
              p Chart {pickedP === 'LOT-12' ? '✓' : ''}
            </button>
            <button
              type="button"
              aria-label="u Chart"
              aria-pressed={chart === 'u'}
              onClick={() => setChart('u')}
              className={`rounded border px-3 py-1 text-xs font-semibold ${
                chart === 'u' ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300 bg-white text-slate-700'
              }`}
            >
              u Chart {pickedU === 'LOT-17' ? '✓' : ''}
            </button>
          </div>
        </div>

        <div className="mt-1 text-xs text-slate-600">
          pooled p̄ = {pBar.toFixed(4)} | pooled ū = {uBar.toFixed(4)}
        </div>

        <div className="mt-3 grid grid-cols-4 gap-1.5 sm:grid-cols-5">
          {lots.map((l) => {
            const val = chart === 'p' ? l.p : l.u;
            const ucl = chart === 'p' ? l.uclP : l.uclU;
            const isSelected = (chart === 'p' ? pickedP : pickedU) === l.lotId;
            return (
              <button
                key={l.lotId}
                type="button"
                aria-label={`${uiT('เลือกจุด')} ${l.lotId} ${uiT('ค่า')} ${val.toFixed(4)} (UCL ${ucl.toFixed(4)})`}
                aria-pressed={isSelected}
                onClick={() => handleLotClick(l.lotId)}
                className={`rounded border p-2 text-left text-[11px] ${
                  isSelected
                    ? 'border-blue-600 bg-blue-50 font-bold text-blue-900'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <div className="font-semibold">{l.lotId}</div>
                <div>{val.toFixed(4)}</div>
                <div className="text-[10px] text-slate-500">UCL {ucl.toFixed(4)}</div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <div className="text-xs font-bold text-slate-900">
          {uiT('LOT-12 กับ LOT-17 ต่างกันอย่างไร')}
        </div>
        <div className="mt-2 space-y-1.5">
          {options.map((opt, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={opt}
              aria-pressed={mcqIdx === idx}
              onClick={() => { setMcqIdx(idx); setFeedback(null); }}
              className={`block w-full rounded-md border px-3 py-2 text-left text-xs ${
                mcqIdx === idx
                  ? 'border-blue-600 bg-blue-50 font-semibold text-blue-900'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {opt}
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
          {passed && <span className="text-xs font-bold text-emerald-700">+15</span>}
        </div>
        {feedback && <p className="mt-2 text-xs font-medium text-slate-700">{feedback}</p>}
      </div>
    </div>
  );
};
