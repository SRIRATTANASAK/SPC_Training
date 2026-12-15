import React, { useMemo, useState } from 'react';
import { getProgressStore } from '../../lib/storage';
import { uiT } from '../../lib/uiI18n';

export interface WorkshopProps {
  rows: Record<string, string>[];
}

function awardM7Score(lesson: 'L1' | 'L2' | 'L3' | 'L4', pts: number) {
  const store = getProgressStore('M7');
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

function normStr(v: string | undefined): string {
  return String(v ?? '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

function findStation(rows: Record<string, string>[], stationId: string): Record<string, string> | undefined {
  const target = stationId.trim().toUpperCase();
  return rows.find((r) => String(r.Station_ID ?? '').trim().toUpperCase() === target);
}

function computeContainment(row: Record<string, string> | undefined, intervalOverride?: number): number {
  if (!row) return 0;
  const rate = num(row.Line_Rate_pcs_per_hr);
  const interval = intervalOverride !== undefined ? intervalOverride : num(row.Sampling_Interval_min);
  if (!Number.isFinite(rate) || !Number.isFinite(interval)) return 0;
  return Math.round((rate * interval) / 60);
}

const SUBGROUP_KEY_BY_STATION: Record<string, string> = {
  'STN-10': 'consecutive_5',
  'STN-20': 'consecutive_5',
  'STN-30': 'stratified_cavity',
  'STN-40': 'fixed_100',
  'STN-50': 'single_plc',
  'STN-60': 'varying_board',
};

// ---------------------------------------------------------------------------
// 1. M7L1-S04 — Rational Subgrouping & Risk-Based Sampling Plan Design (+10)
// ---------------------------------------------------------------------------
export const RationalSubgroupingPlan: React.FC<WorkshopProps> = ({ rows }) => {
  const stn40 = useMemo(() => findStation(rows, 'STN-40'), [rows]);
  const stn40Rate = num(stn40?.Line_Rate_pcs_per_hr) || 600;

  const [method, setMethod] = useState<'consecutive' | 'scattered' | null>(null);
  const [interval, setInterval] = useState<120 | 60 | 30 | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [passed, setPassed] = useState(false);

  const partsAtRisk = interval !== null ? Math.round((stn40Rate * interval) / 60) : null;

  const handleCheck = () => {
    if (method === null || interval === null) {
      setPassed(false);
      setFeedback(uiT('กรุณาเลือกวิธีหยิบตัวอย่างและช่วงเวลาสุ่มให้ครบก่อนตรวจ'));
      return;
    }
    if (method === 'consecutive' && interval === 30) {
      awardM7Score('L1', 10);
      setPassed(true);
      setFeedback(uiT('ถูกต้อง! หยิบ 5 ชิ้นต่อเนื่อง ณ เวลาเดียวกัน และสุ่มทุก 30 นาที (กักกันไม่เกิน 300 ชิ้น) (+10 คะแนน)'));
    } else {
      setPassed(false);
      if (method === 'scattered') {
        setFeedback(uiT('ถ้าเลือกกระจายข้ามชั่วโมง ค่า R จะปนความแปรปรวนข้ามเวลา ทำให้เส้นควบคุมกว้างจนมองไม่เห็นปัญหา'));
      } else {
        setFeedback(uiT('ต้องกักกันไม่เกิน 300 ชิ้น'));
      }
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-sm text-[11px] leading-tight space-y-1">
      <div className="flex items-center justify-between gap-2">
        <div className="font-bold text-slate-800">{uiT('ออกแบบแผน Rational Subgrouping และความถี่สุ่ม (STN-40)')}</div>
        <span className="shrink-0 rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700">{uiT('+10 คะแนน')}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-1.5 items-start">
        <div className="space-y-1">
          <div className="font-semibold text-slate-700 text-[10.5px]">{uiT('1. เลือกวิธีหยิบตัวอย่าง (5 ชิ้นต่อกลุ่ม):')}</div>
          <div className="space-y-1">
            {[
              { id: 'consecutive' as const, label: uiT('Consecutive 5 pcs (ต่อเนื่อง ณ เวลาเดียวกัน)') },
              { id: 'scattered' as const, label: uiT('1 pc per 10 min (กระจายข้ามชั่วโมง)') },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-label={opt.label}
                aria-pressed={method === opt.id}
                onClick={() => {
                  setMethod(opt.id);
                  setFeedback(null);
                }}
                className={`block w-full rounded-lg border px-2 py-1 text-left text-[10.5px] font-medium leading-tight transition ${
                  method === opt.id
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-900'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1">
          <div className="font-semibold text-slate-700 text-[10.5px]">
            {uiT('2. เลือกช่วงเวลาสุ่มสำหรับ STN-40 ({0} pcs/hr):').replace('{0}', String(stn40Rate))}
          </div>
          <div className="grid grid-cols-3 gap-1">
            {([120, 60, 30] as const).map((minVal) => {
              const risk = Math.round((stn40Rate * minVal) / 60);
              const lbl = uiT('{0} min ({1} ชิ้น)')
                .replace('{0}', String(minVal))
                .replace('{1}', risk.toLocaleString());
              return (
                <button
                  key={minVal}
                  type="button"
                  aria-label={lbl}
                  aria-pressed={interval === minVal}
                  onClick={() => {
                    setInterval(minVal);
                    setFeedback(null);
                  }}
                  className={`rounded-lg border px-1 py-1 text-center text-[10px] font-medium leading-tight transition ${
                    interval === minVal
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-900'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {lbl}
                </button>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-1.5 rounded-lg bg-slate-50 px-2 py-1 border border-slate-200">
            <div className="text-[10.5px]">
              <span className="text-slate-600">{uiT('Parts at Risk:')} </span>
              <span className={`font-bold ${partsAtRisk !== null && partsAtRisk <= 300 ? 'text-emerald-700' : 'text-rose-700'}`}>
                {partsAtRisk !== null ? uiT('{0} ชิ้น').replace('{0}', partsAtRisk.toLocaleString()) : uiT('ยังไม่ได้เลือก')}
              </span>
            </div>
            <button
              type="button"
              aria-label={uiT('ตรวจคำตอบ')}
              onClick={handleCheck}
              className="rounded-lg bg-indigo-600 px-2.5 py-0.5 text-[10.5px] font-semibold text-white hover:bg-indigo-700"
            >
              {uiT('ตรวจคำตอบ')}
            </button>
          </div>
        </div>
      </div>

      {feedback && (
        <div
          className={`rounded-lg px-2 py-0.5 text-[10.5px] font-medium leading-tight ${
            passed ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-amber-50 text-amber-800 border border-amber-200'
          }`}
        >
          {feedback}
        </div>
      )}
    </div>
  );
};

// ---------------------------------------------------------------------------
// 2. M7L1-S05 — Interactive Sampling Frequency & Risk Calculator (+10, L1)
// ---------------------------------------------------------------------------
export const SamplingRiskCalculator: React.FC<WorkshopProps> = () => {
  const [rate, setRate] = useState(600);
  const [interval, setInterval] = useState(120);
  const [method, setMethod] = useState<'consecutive' | 'mixed'>('consecutive');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [passed, setPassed] = useState(false);

  const partsAtRisk = Math.round((rate * interval) / 60);
  const riskBand =
    partsAtRisk <= 300
      ? { label: uiT('เสี่ยงต่ำ (≤ 300 ชิ้น)'), cls: 'bg-emerald-100 text-emerald-800 border-emerald-300' }
      : partsAtRisk <= 900
        ? { label: uiT('เสี่ยงปานกลาง (301–900 ชิ้น)'), cls: 'bg-amber-100 text-amber-800 border-amber-300' }
        : { label: uiT('เสี่ยงสูง (> 900 ชิ้น)'), cls: 'bg-rose-100 text-rose-800 border-rose-300' };

  const widthFactor = method === 'consecutive' ? 1.0 : 1.8;
  const barWidthPct = method === 'consecutive' ? 45 : 81;

  const handleConfirm = () => {
    if (method === 'consecutive' && partsAtRisk <= 300) {
      awardM7Score('L1', 10);
      setPassed(true);
      setFeedback(uiT('ยืนยันแผนสุ่มสำเร็จ! หยิบต่อเนื่องและคุม Parts at Risk ≤ 300 ชิ้น (+10 คะแนน)'));
    } else {
      setPassed(false);
      if (method !== 'consecutive') {
        setFeedback(uiT('วิธีหยิบแบบผสมเวลา/คาวิตีทำให้เส้นควบคุมกว้างขึ้น 1.80 เท่า กรุณาเลือก Consecutive 5 pcs'));
      } else {
        setFeedback(uiT('Parts at Risk เกิน 300 ชิ้น กรุณาลดช่วงเวลาสุ่มหรือปรับแผนให้ไม่เกิน 300 ชิ้น'));
      }
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm text-xs space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <div className="font-bold text-slate-800">{uiT('เครื่องคำนวณความถี่สุ่มและความเสี่ยงกักกัน')}</div>
        <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700">{uiT('+10 คะแนน')}</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <label className="block space-y-1">
          <div className="flex justify-between font-medium text-slate-700">
            <span>{uiT('ความเร็วไลน์ (pcs/hr)')}</span>
            <span className="font-bold text-indigo-700">{rate}</span>
          </div>
          <input
            type="range"
            min={30}
            max={900}
            step={10}
            value={rate}
            aria-label={uiT('ความเร็วไลน์ {0} pcs/hr').replace('{0}', String(rate))}
            onChange={(e) => {
              setRate(Number(e.target.value));
              setFeedback(null);
            }}
            className="w-full accent-indigo-600"
          />
        </label>

        <label className="block space-y-1">
          <div className="flex justify-between font-medium text-slate-700">
            <span>{uiT('ช่วงเวลาสุ่ม (นาที)')}</span>
            <span className="font-bold text-indigo-700">{interval}</span>
          </div>
          <input
            type="range"
            min={5}
            max={240}
            step={5}
            value={interval}
            aria-label={uiT('ช่วงเวลาสุ่ม {0} นาที').replace('{0}', String(interval))}
            onChange={(e) => {
              setInterval(Number(e.target.value));
              setFeedback(null);
            }}
            className="w-full accent-indigo-600"
          />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <span className="font-medium text-slate-700 mr-1">{uiT('วิธีหยิบ:')}</span>
        {[
          { id: 'consecutive' as const, label: uiT('Consecutive 5 pcs') },
          { id: 'mixed' as const, label: uiT('Mixed-time / Mixed-cavity') },
        ].map((opt) => (
          <button
            key={opt.id}
            type="button"
            aria-label={opt.label}
            aria-pressed={method === opt.id}
            onClick={() => {
              setMethod(opt.id);
              setFeedback(null);
            }}
            className={`rounded-lg border px-2.5 py-1 font-medium transition ${
              method === opt.id
                ? 'border-indigo-600 bg-indigo-50 text-indigo-900'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 rounded-lg bg-slate-50 p-2 border border-slate-200">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-slate-500">{uiT('Parts at Risk')}</div>
            <div className="text-base font-bold text-slate-900">{uiT('{0} ชิ้น').replace('{0}', partsAtRisk.toLocaleString())}</div>
          </div>
          <span className={`rounded-md border px-2 py-0.5 font-semibold ${riskBand.cls}`}>{riskBand.label}</span>
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-medium text-slate-700">
              {uiT('ความกว้างเส้นควบคุม: {0}×').replace('{0}', widthFactor.toFixed(2))}
            </span>
            <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">
              {uiT('ค่าสมมติเพื่อการสอน')}
            </span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
            <div
              className={`h-full transition-all ${method === 'consecutive' ? 'bg-emerald-500' : 'bg-rose-500'}`}
              style={{ width: `${barWidthPct}%` }}
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          aria-label={uiT('ยืนยันแผนสุ่ม')}
          onClick={handleConfirm}
          className="rounded-lg bg-indigo-600 px-3 py-1.5 font-semibold text-white hover:bg-indigo-700"
        >
          {uiT('ยืนยันแผนสุ่ม')}
        </button>
      </div>

      {feedback && (
        <div
          className={`rounded-lg px-2.5 py-1.5 font-medium ${
            passed ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-amber-50 text-amber-800 border border-amber-200'
          }`}
        >
          {feedback}
        </div>
      )}
    </div>
  );
};

// ---------------------------------------------------------------------------
// 3. M7L2-S05 — Interactive Production Line CTQ & Subgroup Planner (+10, L2)
// ---------------------------------------------------------------------------
const L2_STATIONS = [
  { id: 'STN-10', lineLabel: 'Machining (STN-10)' },
  { id: 'STN-50', lineLabel: 'Assembly (STN-50)' },
  { id: 'STN-30', lineLabel: 'Injection (STN-30)' },
  { id: 'STN-40', lineLabel: 'Stamping (STN-40)' },
];

export const CtqSubgroupPlanner: React.FC<WorkshopProps> = ({ rows }) => {
  const stationRows = useMemo(
    () => L2_STATIONS.map((s) => ({ ...s, row: findStation(rows, s.id) })),
    [rows]
  );

  const [charts, setCharts] = useState<Record<string, string>>({});
  const [subgroups, setSubgroups] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<string | null>(null);
  const [passed, setPassed] = useState(false);

  const chartOptions = [
    'Xbar-R',
    'I-MR (Auto PLC)',
    'Xbar-R (Stratified Per Cavity)',
    'np Chart',
  ];

  const subgroupOptions = [
    { key: 'consecutive_5', label: uiT('5 ชิ้นต่อเนื่อง ณ เวลาเดียวกัน') },
    { key: 'single_plc', label: uiT('1 ชิ้น (100% PLC read)') },
    { key: 'stratified_cavity', label: uiT('แยก Cavity 1–4 ไม่รวมกลุ่มกัน') },
    { key: 'fixed_100', label: uiT('n คงที่ 100 ชิ้นต่อรอบ') },
  ];

  const handleCheck = () => {
    const wrongStations: string[] = [];
    for (const s of stationRows) {
      const expectedChart = normStr(s.row?.Recommended_Chart);
      const expectedSub = SUBGROUP_KEY_BY_STATION[s.id] ?? '';
      const pickedChart = normStr(charts[s.id]);
      const pickedSub = subgroups[s.id] ?? '';
      if (!expectedChart || pickedChart !== expectedChart || pickedSub !== expectedSub) {
        wrongStations.push(s.id);
      }
    }

    if (wrongStations.length === 0) {
      awardM7Score('L2', 10);
      setPassed(true);
      setFeedback(uiT('ถูกต้องครบทั้ง 4 สายการผลิต! (+10 คะแนน)'));
    } else {
      setPassed(false);
      setFeedback(
        uiT('ยังไม่ถูก {0} แถว: {1} — กรุณาตรวจสอบชนิดกราฟและกลยุทธ์ Subgroup')
          .replace('{0}', String(wrongStations.length))
          .replace('{1}', wrongStations.join(', '))
      );
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm text-xs space-y-2">
      <div className="flex items-center justify-between gap-2">
        <div className="font-bold text-slate-800">{uiT('จับคู่ชนิด Control Chart และ Subgroup ทั้ง 4 สายการผลิต')}</div>
        <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700">{uiT('+10 คะแนน')}</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
              <th className="py-1 px-2">{uiT('สายการผลิต')}</th>
              <th className="py-1 px-2">CTQ</th>
              <th className="py-1 px-2">{uiT('Control Chart')}</th>
              <th className="py-1 px-2">{uiT('Subgroup Strategy')}</th>
            </tr>
          </thead>
          <tbody>
            {stationRows.map((s) => (
              <tr key={s.id} className="border-b border-slate-100">
                <td className="py-1 px-2 font-semibold text-slate-800">{s.lineLabel}</td>
                <td className="py-1 px-2 text-slate-600">{s.row?.CTQ ?? '-'}</td>
                <td className="py-1 px-2">
                  <select
                    aria-label={uiT('เลือก Chart สำหรับ {0}').replace('{0}', s.id)}
                    value={charts[s.id] ?? ''}
                    onChange={(e) => {
                      setCharts((prev) => ({ ...prev, [s.id]: e.target.value }));
                      setFeedback(null);
                    }}
                    className="w-full rounded border border-slate-300 bg-white px-1.5 py-1 text-xs"
                  >
                    <option value="">{uiT('-- เลือก Chart --')}</option>
                    {chartOptions.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="py-1 px-2">
                  <select
                    aria-label={uiT('เลือก Subgroup สำหรับ {0}').replace('{0}', s.id)}
                    value={subgroups[s.id] ?? ''}
                    onChange={(e) => {
                      setSubgroups((prev) => ({ ...prev, [s.id]: e.target.value }));
                      setFeedback(null);
                    }}
                    className="w-full rounded border border-slate-300 bg-white px-1.5 py-1 text-xs"
                  >
                    <option value="">{uiT('-- เลือก Subgroup --')}</option>
                    {subgroupOptions.map((sub) => (
                      <option key={sub.key} value={sub.key}>
                        {sub.label}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          aria-label={uiT('ตรวจคำตอบ')}
          onClick={handleCheck}
          className="rounded-lg bg-indigo-600 px-3 py-1 font-semibold text-white hover:bg-indigo-700"
        >
          {uiT('ตรวจคำตอบ')}
        </button>
      </div>

      {feedback && (
        <div
          className={`rounded-lg px-2.5 py-1.5 font-medium ${
            passed ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-amber-50 text-amber-800 border border-amber-200'
          }`}
        >
          {feedback}
        </div>
      )}
    </div>
  );
};

// ---------------------------------------------------------------------------
// 4. M7L3-S04 — Interactive Reaction & Escalation Flowchart Simulator (+10, L3)
// ---------------------------------------------------------------------------
export const EscalationFlowchartSim: React.FC<WorkshopProps> = ({ rows }) => {
  const stn10 = useMemo(() => findStation(rows, 'STN-10'), [rows]);
  const stn10Contain = computeContainment(stn10) || 60;

  const events = useMemo(
    () => [
      {
        id: 'e1',
        title: uiT('1. Single Measurement Typo'),
        correctTier: 1 as const,
        correctAction: 0,
        actions: [
          uiT('ตรวจทานค่าที่บันทึก/วัดซ้ำ ก่อนสรุปว่าหลุดควบคุม'),
          uiT('ปรับค่าในระบบให้อยู่ในเส้นควบคุม'),
          uiT('กักล็อตทั้งหมดและหยุดสายทันที'),
        ],
      },
      {
        id: 'e2',
        title: uiT('2. Tool Wear Resolved at Tier 1'),
        correctTier: 1 as const,
        correctAction: 0,
        actions: [
          uiT('หยุด ตรวจสอบ/เปลี่ยน inserts แล้วกันของย้อนหลัง {0} ชิ้น (ตาม STN-10)').replace('{0}', String(stn10Contain)),
          uiT('เดินเครื่องต่อจนจบกะแล้วค่อยตรวจ'),
          uiT('ยกระดับให้วิศวกรรมเข้ามาสอบสวนทั้งสาย'),
        ],
      },
      {
        id: 'e3',
        title: uiT('3. Unresolved Parameter Drift → Tier 2'),
        correctTier: 2 as const,
        correctAction: 0,
        actions: [
          uiT('ยกระดับให้วิศวกรรมกระบวนการสอบสวนสาเหตุและปรับพารามิเตอร์'),
          uiT('ให้พนักงานหน้างานปรับเครื่องเองแล้วเดินต่อ'),
          uiT('ปิดสายการผลิตและกักล็อตทั้งหมด'),
        ],
      },
      {
        id: 'e4',
        title: uiT('4. Repeated Raw Data > USL → Lot Hold (แนวปฏิบัติ)'),
        correctTier: 3 as const,
        correctAction: 0,
        actions: [
          uiT('กักล็อตทั้งหมด + เรียก Material Review Board / ระงับการผลิต'),
          uiT('คัดเฉพาะชิ้นที่หลุดออกแล้วส่งที่เหลือ'),
          uiT('ขออนุมัติ Special Accept จากลูกค้าแล้วเดินต่อทันที'),
        ],
      },
    ],
    [stn10Contain]
  );

  const [tiers, setTiers] = useState<Record<string, number>>({});
  const [actions, setActions] = useState<Record<string, number>>({});
  const [feedback, setFeedback] = useState<string | null>(null);
  const [passed, setPassed] = useState(false);

  const handleCheck = () => {
    const wrong = events.filter((ev) => tiers[ev.id] !== ev.correctTier || actions[ev.id] !== ev.correctAction);
    if (wrong.length === 0) {
      awardM7Score('L3', 10);
      setPassed(true);
      setFeedback(uiT('ถูกต้องครบทั้ง 4 เหตุการณ์! (+10 คะแนน)'));
    } else {
      setPassed(false);
      setFeedback(uiT('ยังไม่ถูก {0} เหตุการณ์ กรุณาตรวจสอบ Tier และการกระทำให้ครบทุกข้อ').replace('{0}', String(wrong.length)));
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-sm text-[11px] leading-tight space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="font-bold text-slate-800">{uiT('จำลองการตัดสินใจตาม Escalation Flowchart (4 เหตุการณ์)')}</div>
        <div className="flex items-center gap-1.5">
          <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700">{uiT('+10 คะแนน')}</span>
          <button
            type="button"
            aria-label={uiT('ตรวจคำตอบ')}
            onClick={handleCheck}
            className="rounded-lg bg-indigo-600 px-2.5 py-0.5 text-[11px] font-semibold text-white hover:bg-indigo-700"
          >
            {uiT('ตรวจคำตอบ')}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1.5">
        {events.map((ev) => (
          <div key={ev.id} className="rounded-lg border border-slate-200 bg-slate-50 p-1.5 space-y-1 flex flex-col">
            <div className="font-semibold text-slate-800 text-[10.5px] leading-tight">{ev.title}</div>
            <div className="flex items-center gap-1">
              <span className="text-slate-600 text-[10px]">{uiT('Tier:')}</span>
              {[1, 2, 3].map((t) => (
                <button
                  key={t}
                  type="button"
                  aria-label={uiT('{0} Tier {1}').replace('{0}', ev.id).replace('{1}', String(t))}
                  aria-pressed={tiers[ev.id] === t}
                  onClick={() => {
                    setTiers((prev) => ({ ...prev, [ev.id]: t }));
                    setFeedback(null);
                  }}
                  className={`rounded border px-1.5 py-0.5 text-[10px] font-semibold ${
                    tiers[ev.id] === t ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  {uiT('Tier {0}').replace('{0}', String(t))}
                </button>
              ))}
            </div>
            <div className="space-y-1 flex-1">
              {ev.actions.map((act, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`${ev.id}: ${act}`}
                  aria-pressed={actions[ev.id] === idx}
                  onClick={() => {
                    setActions((prev) => ({ ...prev, [ev.id]: idx }));
                    setFeedback(null);
                  }}
                  className={`block w-full rounded border px-1.5 py-0.5 text-left text-[10.5px] leading-tight transition ${
                    actions[ev.id] === idx
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-900 font-medium'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {act}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {feedback && (
        <div
          className={`rounded-lg px-2 py-1 text-[10.5px] font-medium ${
            passed ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-amber-50 text-amber-800 border border-amber-200'
          }`}
        >
          {feedback}
        </div>
      )}
    </div>
  );
};

// ---------------------------------------------------------------------------
// 5. M7L4-S04 — Workshop Part A: Monitoring Plan ↔ Control Plan (+15, L4)
// ---------------------------------------------------------------------------
const ALL_STATIONS = ['STN-10', 'STN-20', 'STN-30', 'STN-40', 'STN-50', 'STN-60'];

export const ControlPlanWorkshopPartA: React.FC<WorkshopProps> = ({ rows }) => {
  const stationData = useMemo(
    () =>
      ALL_STATIONS.map((id) => {
        const row = findStation(rows, id);
        const computed = computeContainment(row);
        const csvVal = num(row?.Containment_Max_Pcs ?? row?.Containment_Max_pcs);
        const rawN = String(row?.Subgroup_n ?? '').trim();
        const isStn60 = id === 'STN-60';
        return {
          id,
          row,
          computed,
          csvVal,
          matchesCsv: row !== undefined && computed === csvVal,
          displayN: rawN || '-',
          displayContainment: isStn60 ? uiT('{0} boards').replace('{0}', String(computed)) : String(computed),
        };
      }),
    [rows]
  );

  const matchCount = stationData.filter((s) => s.matchesCsv).length;

  const [charts, setCharts] = useState<Record<string, string>>({});
  const [subgroups, setSubgroups] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<string | null>(null);
  const [passed, setPassed] = useState(false);

  const chartOptions = [
    'Xbar-R',
    'Xbar-R (Stratified Per Cavity)',
    'np Chart',
    'I-MR (Auto PLC)',
    'u Chart',
  ];

  const subgroupOptions = [
    { key: 'consecutive_5', label: uiT('5 ชิ้นต่อเนื่อง ณ เวลาเดียวกัน') },
    { key: 'stratified_cavity', label: uiT('แยกตาม Cavity (Cavity 1–4 ไม่รวมกลุ่ม)') },
    { key: 'fixed_100', label: uiT('n คงที่ 100 ชิ้นต่อรอบตรวจ') },
    { key: 'single_plc', label: uiT('1 ชิ้น (ตรวจ 100% ด้วย PLC)') },
    { key: 'varying_board', label: uiT('n แปรผันต่อล็อต (บันทึก n_i ทุกครั้ง) — หน่วยเป็น board') },
  ];

  const handleCheck = () => {
    let wrongCount = 0;
    for (const s of stationData) {
      const expectedChart = normStr(s.row?.Recommended_Chart);
      const expectedSub = SUBGROUP_KEY_BY_STATION[s.id] ?? '';
      if (!expectedChart || normStr(charts[s.id]) !== expectedChart || (subgroups[s.id] ?? '') !== expectedSub) {
        wrongCount += 1;
      }
    }
    if (wrongCount === 0) {
      awardM7Score('L4', 15);
      setPassed(true);
      setFeedback(uiT('ผ่าน! แผน SPC Monitoring Plan ตรงตาม Control Plan ครบทั้ง 6 สถานี (+15 คะแนน)'));
    } else {
      setPassed(false);
      setFeedback(uiT('ยังมี {0} สถานีที่ยังไม่ตรงตาม Control Plan กรุณาตรวจสอบอีกครั้ง').replace('{0}', String(wrongCount)));
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-sm text-[11px] leading-tight space-y-1">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="font-bold text-slate-800">{uiT('Workshop Part A: ออกแบบ SPC Monitoring Plan 6 สถานี')}</div>
        <div className="flex items-center gap-2">
          <span className="text-[10.5px] font-medium text-slate-600">
            {uiT('Containment ที่คำนวณได้ = ค่าในไฟล์: ตรงกัน {0}/6').replace('{0}', String(matchCount))}
          </span>
          <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700">{uiT('+15 คะแนน')}</span>
          <button
            type="button"
            aria-label={uiT('ตรวจคำตอบ')}
            onClick={handleCheck}
            className="rounded-lg bg-indigo-600 px-2.5 py-0.5 text-[11px] font-semibold text-white hover:bg-indigo-700"
          >
            {uiT('ตรวจคำตอบ')}
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-[10.5px] leading-tight">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
              <th className="py-0.5 px-1">Station</th>
              <th className="py-0.5 px-1">CTQ</th>
              <th className="py-0.5 px-1">Rate</th>
              <th className="py-0.5 px-1">n</th>
              <th className="py-0.5 px-1">Int</th>
              <th className="py-0.5 px-1">{uiT('Containment')}</th>
              <th className="py-0.5 px-1">{uiT('Chart')}</th>
              <th className="py-0.5 px-1">{uiT('Subgroup Strategy')}</th>
            </tr>
          </thead>
          <tbody>
            {stationData.map((s) => (
              <tr key={s.id} className="border-b border-slate-100">
                <td className="py-0.5 px-1 font-semibold text-slate-800 whitespace-nowrap">{s.id}</td>
                <td className="py-0.5 px-1 text-slate-600">{s.row?.CTQ ?? '-'}</td>
                <td className="py-0.5 px-1 text-slate-700 whitespace-nowrap">{s.row?.Line_Rate_pcs_per_hr ?? '-'}</td>
                <td className="py-0.5 px-1 font-medium text-slate-800 whitespace-nowrap">{s.displayN}</td>
                <td className="py-0.5 px-1 text-slate-700 whitespace-nowrap">{s.row?.Sampling_Interval_min ?? '-'}</td>
                <td className="py-0.5 px-1 font-semibold text-indigo-700 whitespace-nowrap">{s.displayContainment}</td>
                <td className="py-0.5 px-1">
                  <select
                    aria-label={uiT('เลือก Chart สำหรับ {0}').replace('{0}', s.id)}
                    value={charts[s.id] ?? ''}
                    onChange={(e) => {
                      setCharts((prev) => ({ ...prev, [s.id]: e.target.value }));
                      setFeedback(null);
                    }}
                    className="w-full h-6 rounded border border-slate-300 bg-white px-1 py-0 text-[10.5px]"
                  >
                    <option value="">{uiT('-- Chart --')}</option>
                    {chartOptions.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="py-0.5 px-1">
                  <select
                    aria-label={uiT('เลือก Subgroup สำหรับ {0}').replace('{0}', s.id)}
                    value={subgroups[s.id] ?? ''}
                    onChange={(e) => {
                      setSubgroups((prev) => ({ ...prev, [s.id]: e.target.value }));
                      setFeedback(null);
                    }}
                    className="w-full h-6 rounded border border-slate-300 bg-white px-1 py-0 text-[10.5px]"
                  >
                    <option value="">{uiT('-- Subgroup --')}</option>
                    {subgroupOptions.map((sub) => (
                      <option key={sub.key} value={sub.key}>
                        {sub.label}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {feedback && (
        <div
          className={`rounded-lg px-2 py-1 text-[10.5px] font-medium ${
            passed ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-amber-50 text-amber-800 border border-amber-200'
          }`}
        >
          {feedback}
        </div>
      )}
    </div>
  );
};

// ---------------------------------------------------------------------------
// 6. M7L4-S06 — Workshop Part B Lab: Containment & Reaction Plan (+15, L4)
// ---------------------------------------------------------------------------
export const ContainmentReactionWorkshopPartB: React.FC<WorkshopProps> = ({ rows }) => {
  const stn40 = useMemo(() => findStation(rows, 'STN-40'), [rows]);
  const stn40Rate = num(stn40?.Line_Rate_pcs_per_hr) || 600;

  const [interval, setInterval] = useState<120 | 60 | 30 | null>(null);
  const [planSet, setPlanSet] = useState<'A' | 'B' | 'C' | null>(null);
  const [tier, setTier] = useState<1 | 2 | 3 | null>(null);
  const [lpaPicks, setLpaPicks] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [passed, setPassed] = useState(false);

  const partsAtRisk = interval !== null ? Math.round((stn40Rate * interval) / 60) : null;

  const toggleLpa = (idx: number) => {
    setLpaPicks((prev) => (prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]));
    setFeedback(null);
  };

  const lpaItems = [
    uiT('Wallpaper SPC — ติดกราฟไว้บนบอร์ดแต่ไม่มีใครใช้ตัดสินใจ'),
    uiT('Mixed Cavity Subgroup — เอา Cavity 1–4 รวมเป็นกลุ่มเดียว'),
    uiT('บันทึกค่า n_i ทุกครั้งที่ขนาดล็อตเปลี่ยน (STN-60)'),
    uiT('ทวนสอบว่าหยิบ 5 ชิ้นต่อเนื่องจริง ไม่ใช่เลือกชิ้นสวย (STN-10)'),
  ];

  const planSets = [
    {
      id: 'A' as const,
      text: uiT('ชุด A: หยุดเครื่อง → กันของย้อนหลังถึงจุดตรวจดีครั้งล่าสุด → ตรวจ Punch Clearance/ซ่อม → บันทึกผลและแจ้ง Tier 2 ถ้าเกิดซ้ำ'),
    },
    {
      id: 'B' as const,
      text: uiT('ชุด B: กันของย้อนหลัง → หยุดเครื่อง → แจ้ง Tier 2 → ตรวจ Punch Clearance'),
    },
    {
      id: 'C' as const,
      text: uiT('ชุด C: ตรวจ Punch Clearance → หยุดเครื่อง → กันของย้อนหลัง → บันทึกผล'),
    },
  ];

  const handleCheck = () => {
    const lpaSorted = [...lpaPicks].sort((a, b) => a - b);
    const ok1 = interval === 30 && partsAtRisk !== null && partsAtRisk <= 300;
    const ok2 = planSet === 'A' && tier === 1;
    const ok3 = lpaSorted.length === 2 && lpaSorted[0] === 0 && lpaSorted[1] === 1;

    if (ok1 && ok2 && ok3) {
      awardM7Score('L4', 15);
      setPassed(true);
      setFeedback(uiT('ผ่านครบทั้ง 3 โจทย์! ลดความเสี่ยง STN-40 เหลือ 300 ชิ้น พร้อม Reaction Plan และจับผิด LPA ถูกต้อง (+15 คะแนน)'));
    } else {
      setPassed(false);
      setFeedback(uiT('ยังมีบางข้อไม่ถูกต้อง กรุณาตรวจสอบช่วงสุ่ม (≤300 ชิ้น), ชุดลำดับ Reaction Plan + Tier 1 และข้อผิด LPA 2 ข้อ'));
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-sm text-[11px] leading-tight space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="font-bold text-slate-800">{uiT('Workshop Part B: ลดความเสี่ยงกักกันและแก้ Reaction Plan')}</div>
        <div className="flex items-center gap-1.5">
          <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700">{uiT('+15 คะแนน')}</span>
          <button
            type="button"
            aria-label={uiT('ตรวจคำตอบ')}
            onClick={handleCheck}
            className="rounded-lg bg-indigo-600 px-2.5 py-0.5 text-[11px] font-semibold text-white hover:bg-indigo-700"
          >
            {uiT('ตรวจคำตอบ')}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 items-start">
        {/* Left column: Items 1 & 2 */}
        <div className="lg:col-span-7 space-y-1.5">
          {/* Item 1 */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-semibold text-slate-700 text-[10.5px]">
              {uiT('1. ลดความเสี่ยง STN-40 ({0} pcs/hr) ให้ Parts at Risk ≤ 300 ชิ้น:').replace('{0}', String(stn40Rate))}
            </span>
            <div className="flex flex-wrap items-center gap-1">
              {([120, 60, 30] as const).map((m) => {
                const r = Math.round((stn40Rate * m) / 60);
                const lbl = uiT('{0} นาที ({1} ชิ้น)').replace('{0}', String(m)).replace('{1}', r.toLocaleString());
                return (
                  <button
                    key={m}
                    type="button"
                    aria-label={lbl}
                    aria-pressed={interval === m}
                    onClick={() => {
                      setInterval(m);
                      setFeedback(null);
                    }}
                    className={`rounded-lg border px-2 py-0.5 text-[10.5px] font-medium ${
                      interval === m ? 'border-indigo-600 bg-indigo-50 text-indigo-900' : 'border-slate-200 bg-slate-50 text-slate-700'
                    }`}
                  >
                    {lbl}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Item 2 */}
          <div className="space-y-1">
            <div className="flex flex-wrap items-center justify-between gap-1">
              <span className="font-semibold text-slate-700 text-[10.5px]">{uiT('2. เลือกชุดลำดับ Reaction Plan ที่ถูกต้อง (1 จาก 3) และ Tier:')}</span>
              <span className="rounded bg-amber-50 border border-amber-200 px-1.5 py-0.5 text-[10px] font-medium text-amber-800">
                {uiT('ขั้นที่ 4 เป็นแนวปฏิบัติเพิ่มเติม (ไม่อยู่ใน Control Plan)')}
              </span>
            </div>
            <div className="space-y-1">
              {planSets.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  aria-label={p.text}
                  aria-pressed={planSet === p.id}
                  onClick={() => {
                    setPlanSet(p.id);
                    setFeedback(null);
                  }}
                  className={`block w-full rounded-lg border px-2 py-0.5 text-left text-[10.5px] leading-tight ${
                    planSet === p.id ? 'border-indigo-600 bg-indigo-50 text-indigo-900 font-medium' : 'border-slate-200 bg-slate-50 text-slate-700'
                  }`}
                >
                  {p.text}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1">
              <span className="text-slate-600 text-[10.5px]">{uiT('เลือก Tier:')}</span>
              {([1, 2, 3] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  aria-label={uiT('Tier {0}').replace('{0}', String(t))}
                  aria-pressed={tier === t}
                  onClick={() => {
                    setTier(t);
                    setFeedback(null);
                  }}
                  className={`rounded border px-2 py-0.5 text-[10.5px] font-semibold ${
                    tier === t ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  {uiT('Tier {0}').replace('{0}', String(t))}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: Item 3 */}
        <div className="lg:col-span-5 space-y-1">
          <div className="font-semibold text-slate-700 text-[10.5px]">{uiT('3. จับผิด LPA เลือกเฉพาะข้อที่ผิด 2 ข้อ:')}</div>
          <div className="space-y-1">
            {lpaItems.map((item, idx) => {
              const selected = lpaPicks.includes(idx);
              return (
                <button
                  key={idx}
                  type="button"
                  aria-label={item}
                  aria-pressed={selected}
                  onClick={() => toggleLpa(idx)}
                  className={`block w-full rounded-lg border px-2 py-0.5 text-left text-[10.5px] leading-tight ${
                    selected ? 'border-indigo-600 bg-indigo-50 text-indigo-900 font-medium' : 'border-slate-200 bg-slate-50 text-slate-700'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {feedback && (
        <div
          className={`rounded-lg px-2 py-1 text-[10.5px] font-medium ${
            passed ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-amber-50 text-amber-800 border border-amber-200'
          }`}
        >
          {feedback}
        </div>
      )}
    </div>
  );
};
