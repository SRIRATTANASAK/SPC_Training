import React, { useMemo, useState } from 'react';
import { getProgressStore } from '../../lib/storage';
import { uiT } from '../../lib/uiI18n';

export interface OocWorkshopProps {
  oocRows: Record<string, string>[];
  paretoRows?: Record<string, string>[];
}

function awardM8Score(lesson: 'L1' | 'L2' | 'L3' | 'L4', pts: number) {
  const store = getProgressStore('M8');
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

function normStatus(v: string | undefined): string {
  return String(v ?? '')
    .trim()
    .toLowerCase()
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ');
}

function isInControl(status: string | undefined): boolean {
  return normStatus(status) === 'in control';
}

function pearsonR(xs: number[], ys: number[]): number {
  const n = Math.min(xs.length, ys.length);
  if (n < 2) return 0;
  const mx = xs.reduce((a, b) => a + b, 0) / n;
  const my = ys.reduce((a, b) => a + b, 0) / n;
  let numSum = 0;
  let dx2 = 0;
  let dy2 = 0;
  for (let i = 0; i < n; i++) {
    const dx = xs[i] - mx;
    const dy = ys[i] - my;
    numSum += dx * dy;
    dx2 += dx * dx;
    dy2 += dy * dy;
  }
  const den = Math.sqrt(dx2 * dy2);
  return den > 0 ? numSum / den : 0;
}

function sampleSd(vals: number[]): number {
  if (vals.length < 2) return 0;
  const mean = vals.reduce((a, b) => a + b, 0) / vals.length;
  const ss = vals.reduce((acc, v) => acc + (v - mean) ** 2, 0);
  return Math.sqrt(ss / (vals.length - 1));
}

// ---------------------------------------------------------------------------
// 1. M8L1-S05 — OCAP Gate & Containment Router (+10, L1)
// ---------------------------------------------------------------------------
const OCAP_CASES = [
  {
    id: 'c1',
    title: '1. Spike จากคีย์เลขผิด',
    g1: 'g1_verify_data',
    g2: 'g2_hold_sample',
    g3: 'g3_recheck',
    g4: 'g4_data',
  },
  {
    id: 'c2',
    title: '2. Trend มีดกลึง',
    g1: 'g1_tool',
    g2: 'g2_hold_plan',
    g3: 'g3_trend',
    g4: 'g4_tool',
  },
  {
    id: 'c3',
    title: '3. R พุ่งจาก Fixture หลวม',
    g1: 'g1_fixture',
    g2: 'g2_hold_plan',
    g3: 'g3_fixture',
    g4: 'g4_fixture',
  },
  {
    id: 'c4',
    title: '4. Raw Data > USL ซ้ำ',
    g1: 'g1_stop',
    g2: 'g2_lot_hold',
    g3: 'g3_100',
    g4: 'g4_mrb',
  },
] as const;

const G1_OPTS = [
  { key: 'g1_verify_data', label: 'ตรวจ/ทวนข้อมูลก่อน' },
  { key: 'g1_tool', label: 'หยุดตรวจเครื่องมือ' },
  { key: 'g1_fixture', label: 'ตรวจการยึดจับ/แรง Clamp' },
  { key: 'g1_stop', label: 'หยุดไลน์ทันที' },
];
const G2_OPTS = [
  { key: 'g2_hold_sample', label: 'ไม่กักล็อต เก็บหลักฐาน 1 ชิ้น' },
  { key: 'g2_hold_plan', label: 'กักกันตาม Containment ในแผน' },
  { key: 'g2_lot_hold', label: 'กักล็อตย้อนถึงจุดตรวจดีครั้งล่าสุด' },
];
const G3_OPTS = [
  { key: 'g3_recheck', label: 'ทวนค่ากับใบวัด' },
  { key: 'g3_trend', label: 'ดู R/แนวโน้มยืนยัน' },
  { key: 'g3_fixture', label: 'ตรวจ Fixture ซ้ำ' },
  { key: 'g3_100', label: 'ตรวจ 100%' },
];
const G4_OPTS = [
  { key: 'g4_data', label: 'ข้อมูล/บันทึก' },
  { key: 'g4_tool', label: 'เครื่องมือสึก' },
  { key: 'g4_fixture', label: 'Fixture/ยึดจับ' },
  { key: 'g4_mrb', label: 'วัสดุ/กระบวนการ + Material Review' },
];

export const OcapGateRouter: React.FC = () => {
  const [activeCase, setActiveCase] = useState(0);
  const [picks, setPicks] = useState<Record<string, { g1?: string; g2?: string; g3?: string; g4?: string }>>({});
  const [feedback, setFeedback] = useState<string | null>(null);
  const [passed, setPassed] = useState(false);

  const cur = OCAP_CASES[activeCase];
  const curPick = picks[cur.id] ?? {};

  const setGate = (gate: 'g1' | 'g2' | 'g3' | 'g4', val: string) => {
    setPicks((prev) => ({ ...prev, [cur.id]: { ...(prev[cur.id] ?? {}), [gate]: val } }));
    setFeedback(null);
  };

  const handleCheck = () => {
    let wrongCount = 0;
    for (const c of OCAP_CASES) {
      const p = picks[c.id] ?? {};
      if (p.g1 !== c.g1 || p.g2 !== c.g2 || p.g3 !== c.g3 || p.g4 !== c.g4) {
        wrongCount += 1;
      }
    }
    if (wrongCount === 0) {
      awardM8Score('L1', 10);
      setPassed(true);
      setFeedback(uiT('ถูกต้องครบทั้ง 4 เคส! นำทาง OCAP ตั้งแต่ Gate 1 ถึง Gate 4 สำเร็จ (+10 คะแนน)'));
    } else {
      setPassed(false);
      setFeedback(uiT('ยังมี {0} เคสที่ยังไม่ครบหรือยังไม่ถูก กรุณาตรวจสอบ Gate 1–4 ทั้ง 4 เคส').replace('{0}', String(wrongCount)));
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm text-xs space-y-2">
      <div className="flex items-center justify-between gap-2">
        <div className="font-bold text-slate-800">{uiT('นำทาง OCAP Gate 1–4 และ Containment (4 เคส)')}</div>
        <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700">{uiT('+10 คะแนน')}</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
        {OCAP_CASES.map((c, idx) => {
          const t = uiT(c.title);
          return (
            <button
              key={c.id}
              type="button"
              aria-label={t}
              aria-pressed={activeCase === idx}
              onClick={() => setActiveCase(idx)}
              className={`rounded-lg border px-2 py-1 text-left font-medium transition ${
                activeCase === idx
                  ? 'border-indigo-600 bg-indigo-600 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {t}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 rounded-lg bg-slate-50 p-2 border border-slate-200">
        {[
          { gate: 'g1' as const, title: uiT('Gate 1: ตอบสนองทันที'), opts: G1_OPTS },
          { gate: 'g2' as const, title: uiT('Gate 2: Containment'), opts: G2_OPTS },
          { gate: 'g3' as const, title: uiT('Gate 3: Verify'), opts: G3_OPTS },
          { gate: 'g4' as const, title: uiT('Gate 4: ทิศทางสาเหตุ'), opts: G4_OPTS },
        ].map((g) => (
          <div key={g.gate} className="space-y-1">
            <div className="font-semibold text-slate-700">{g.title}</div>
            <div className="flex flex-wrap gap-1">
              {g.opts.map((opt) => {
                const lbl = uiT(opt.label);
                const selected = curPick[g.gate] === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    aria-label={`${cur.id} ${g.gate}: ${lbl}`}
                    aria-pressed={selected}
                    onClick={() => setGate(g.gate, opt.key)}
                    className={`rounded border px-2 py-1 text-left transition ${
                      selected
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-900 font-semibold'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {lbl}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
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
// 2. M8L2-S05 — 7 QC Tools Drill-Down Explorer (+10, L2)
// ---------------------------------------------------------------------------
export const SevenQcToolsExplorer: React.FC<OocWorkshopProps> = ({ oocRows, paretoRows = [] }) => {
  const [tab, setTab] = useState<'stratify' | 'pareto' | 'histogram' | 'scatter'>('stratify');
  const [ans1, setAns1] = useState<string | null>(null);
  const [ans2, setAns2] = useState<string | null>(null);
  const [ans3, setAns3] = useState<string | null>(null);
  const [ans4, setAns4] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [passed, setPassed] = useState(false);

  const stats = useMemo(() => {
    const fixA = oocRows.filter((r) => String(r.Fixture_ID ?? '').trim() === 'FIX-A');
    const fixB = oocRows.filter((r) => String(r.Fixture_ID ?? '').trim() === 'FIX-B');
    const oocA = fixA.filter((r) => !isInControl(r.SPC_Status)).length;
    const oocB = fixB.filter((r) => !isInControl(r.SPC_Status)).length;

    const pressures = oocRows.map((r) => num(r.Clamp_Pressure_Bar));
    const maxRaws = oocRows.map((r) => num(r.Max_Raw_mm));
    const rVal = pearsonR(pressures, maxRaws);

    const xbars = oocRows.map((r) => ({
      val: num(r.Xbar_mm),
      ooc: !isInControl(r.SPC_Status),
    }));

    return { oocA, oocB, nA: fixA.length, nB: fixB.length, rVal, xbars, pressures, maxRaws };
  }, [oocRows]);

  const handleCheck = () => {
    const ok = ans1 === 'FIX-B' && ans2 === 'DEF-01' && ans3 === 'fix_b_wide' && ans4 === 'neg';
    if (ok) {
      awardM8Score('L2', 10);
      setPassed(true);
      setFeedback(uiT('ถูกต้องครบทั้ง 4 เครื่องมือ! (+10 คะแนน)'));
    } else {
      setPassed(false);
      setFeedback(uiT('ยังมีบางคำตอบไม่ถูกต้อง กรุณาตรวจสอบทั้ง 4 แท็บ (Stratify, Pareto, Histogram, Scatter)'));
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm text-xs space-y-2">
      <div className="flex items-center justify-between gap-2">
        <div className="font-bold text-slate-800">{uiT('เจาะหลักฐานด้วย 7 QC Tools (24 Subgroups + Pareto)')}</div>
        <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700">{uiT('+10 คะแนน')}</span>
      </div>

      <div className="grid grid-cols-4 gap-1.5">
        {[
          { id: 'stratify' as const, label: '1. Stratify' },
          { id: 'pareto' as const, label: '2. Pareto' },
          { id: 'histogram' as const, label: '3. Histogram' },
          { id: 'scatter' as const, label: '4. Scatter' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            aria-label={t.label}
            aria-pressed={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`rounded-lg border px-2 py-1 font-semibold transition ${
              tab === t.id ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-200 bg-slate-50 text-slate-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'stratify' && (
        <div className="space-y-2 rounded-lg bg-slate-50 p-2 border border-slate-200">
          <div className="font-semibold text-slate-700">{uiT('จำนวน OOC แยกตาม Fixture จากข้อมูลจริง 24 แถว:')}</div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded border border-slate-200 bg-white p-2">
              <div className="font-bold text-slate-800">FIX-A ({stats.nA} rows)</div>
              <div className="text-emerald-700 font-semibold">OOC: {stats.oocA}</div>
            </div>
            <div className="rounded border border-rose-200 bg-white p-2">
              <div className="font-bold text-slate-800">FIX-B ({stats.nB} rows)</div>
              <div className="text-rose-700 font-semibold">OOC: {stats.oocB}</div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-medium text-slate-700">{uiT('Fixture ใดมีปัญหา:')}</span>
            {['FIX-A', 'FIX-B'].map((f) => (
              <button
                key={f}
                type="button"
                aria-label={f}
                aria-pressed={ans1 === f}
                onClick={() => {
                  setAns1(f);
                  setFeedback(null);
                }}
                className={`rounded border px-2.5 py-1 font-semibold ${
                  ans1 === f ? 'border-indigo-600 bg-indigo-50 text-indigo-900' : 'border-slate-200 bg-white text-slate-700'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      )}

      {tab === 'pareto' && (
        <div className="space-y-2 rounded-lg bg-slate-50 p-2 border border-slate-200">
          <div className="space-y-1">
            {(() => {
              const totalCount = paretoRows.reduce((acc, r) => acc + num(r.Defect_Count), 0);
              const totalCost = paretoRows.reduce((acc, r) => acc + num(r.Total_Cost_THB), 0);
              return paretoRows.map((p) => {
                const code = String(p.Defect_Code ?? '').trim();
                const rawPctCost = p.Pct_of_Cost ?? p.Cost_Pct ?? p.Pct_Cost;
                const rawPctCount = p.Pct_of_Defects ?? p.Count_Pct ?? p.Pct_Count;
                const pctCost =
                  rawPctCost !== undefined && String(rawPctCost).trim() !== ''
                    ? num(rawPctCost)
                    : totalCost > 0
                      ? (num(p.Total_Cost_THB) / totalCost) * 100
                      : 0;
                const pctCount =
                  rawPctCount !== undefined && String(rawPctCount).trim() !== ''
                    ? num(rawPctCount)
                    : totalCount > 0
                      ? (num(p.Defect_Count) / totalCount) * 100
                      : 0;
                return (
                  <div key={code} className="flex items-center gap-2 text-[11px]">
                    <span className="w-14 font-semibold text-slate-800">{code}</span>
                    <div className="flex-1 h-2.5 bg-slate-200 rounded overflow-hidden">
                      <div className="h-full bg-rose-500" style={{ width: `${Math.min(100, pctCost)}%` }} />
                    </div>
                    <span className="w-32 text-right text-slate-700">
                      {pctCount.toFixed(1)}% cnt / {pctCost.toFixed(1)}% cost
                    </span>
                  </div>
                );
              });
            })()}
          </div>
          <div className="space-y-1">
            <div className="font-medium text-slate-700">{uiT('ควรเลือกแก้ข้อใดก่อน:')}</div>
            {[
              { id: 'DEF-01', lbl: uiT('DEF-01 — กิน 56.0% ของจำนวนเสีย แต่เป็น 81.6% ของต้นทุน') },
              { id: 'DEF-03', lbl: uiT('DEF-03 — 12.0% ของจำนวนเสีย') },
              { id: 'DEF-05', lbl: uiT('DEF-05 — ต้นทุนต่ำสุด (0.5%) จึงควรแก้ก่อน') },
            ].map((o) => (
              <button
                key={o.id}
                type="button"
                aria-label={o.lbl}
                aria-pressed={ans2 === o.id}
                onClick={() => {
                  setAns2(o.id);
                  setFeedback(null);
                }}
                className={`block w-full rounded border px-2 py-1 text-left ${
                  ans2 === o.id ? 'border-indigo-600 bg-indigo-50 text-indigo-900 font-semibold' : 'border-slate-200 bg-white text-slate-700'
                }`}
              >
                {o.lbl}
              </button>
            ))}
          </div>
        </div>
      )}

      {tab === 'histogram' && (
        <div className="space-y-2 rounded-lg bg-slate-50 p-2 border border-slate-200">
          <div className="font-semibold text-slate-700">{uiT('Histogram ของ Xbar_mm (24 Subgroups จริง):')}</div>
          <svg viewBox="0 0 300 70" className="w-full h-16 bg-white rounded border border-slate-200">
            {stats.xbars.map((pt, i) => {
              const h = Math.max(8, Math.min(55, (pt.val - 39.99) * 1000));
              return (
                <rect
                  key={i}
                  x={6 + i * 12}
                  y={64 - h}
                  width={9}
                  height={h}
                  fill={pt.ooc ? '#e11d48' : '#10b981'}
                  rx={1}
                />
              );
            })}
          </svg>
          <div className="space-y-1">
            {[
              { id: 'fix_b_wide', lbl: uiT('FIX-A เกาะกลุ่มแคบ (SD = 0) · FIX-B กระจายกว้าง (SD 0.0138) และค่าดิบสูงถึง 40.059 mm') },
              { id: 'equal', lbl: uiT('ทั้งสอง Fixture กระจายเท่ากัน') },
              { id: 'fix_a_wide', lbl: uiT('FIX-A กระจายกว้างกว่า FIX-B') },
            ].map((o) => (
              <button
                key={o.id}
                type="button"
                aria-label={o.lbl}
                aria-pressed={ans3 === o.id}
                onClick={() => {
                  setAns3(o.id);
                  setFeedback(null);
                }}
                className={`block w-full rounded border px-2 py-1 text-left ${
                  ans3 === o.id ? 'border-indigo-600 bg-indigo-50 text-indigo-900 font-semibold' : 'border-slate-200 bg-white text-slate-700'
                }`}
              >
                {o.lbl}
              </button>
            ))}
          </div>
        </div>
      )}

      {tab === 'scatter' && (
        <div className="space-y-2 rounded-lg bg-slate-50 p-2 border border-slate-200">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-slate-700">{uiT('Scatter: Clamp_Pressure_Bar vs Max_Raw_mm (24 จุดจริง)')}</span>
            <span className="font-bold text-indigo-700">r = {stats.rVal.toFixed(4)}</span>
          </div>
          <svg viewBox="0 0 300 70" className="w-full h-16 bg-white rounded border border-slate-200">
            {stats.pressures.map((p, i) => {
              const x = 15 + ((p - 40) / 30) * 270;
              const y = 62 - ((stats.maxRaws[i] - 40.0) / 0.065) * 52;
              return <circle key={i} cx={Math.max(8, Math.min(292, x))} cy={Math.max(8, Math.min(62, y))} r={3} fill="#4f46e5" />;
            })}
          </svg>
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'neg', lbl: uiT('แรง Clamp ต่ำ → ค่าที่วัดได้เกินพิกัด') },
              { id: 'pos', lbl: uiT('แรง Clamp สูง → ค่าที่วัดได้เกินพิกัด') },
              { id: 'none', lbl: uiT('ไม่มีความสัมพันธ์กัน') },
            ].map((o) => (
              <button
                key={o.id}
                type="button"
                aria-label={o.lbl}
                aria-pressed={ans4 === o.id}
                onClick={() => {
                  setAns4(o.id);
                  setFeedback(null);
                }}
                className={`rounded border px-2 py-1 text-left ${
                  ans4 === o.id ? 'border-indigo-600 bg-indigo-50 text-indigo-900 font-semibold' : 'border-slate-200 bg-white text-slate-700'
                }`}
              >
                {o.lbl}
              </button>
            ))}
          </div>
        </div>
      )}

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
// 3. M8L2-S06 — Fishbone 4M1E+M Builder (+10, L2, Math.max)
// ---------------------------------------------------------------------------
const FISHBONE_ITEMS = [
  { id: 'f1', label: 'ซีลไฮดรอลิกแคลมป์รั่ว', cat: 'Machine' },
  { id: 'f2', label: 'เกจเทียบไม่ตรง (calibration หมดอายุ)', cat: 'Measurement' },
  { id: 'f3', label: 'พนักงานกะดึกปรับ Offset มั่ว', cat: 'Man' },
  { id: 'f4', label: 'ความชื้นห้องสูง', cat: 'Environment' },
  { id: 'f5', label: 'ขั้นตอนขัน Clamp ไม่ระบุแรงกด', cat: 'Method' },
  { id: 'f6', label: 'วัสดุซีลต่างล็อต (ยี่ห้อเปลี่ยน)', cat: 'Material' },
  { id: 'f7', label: 'แผ่น Shim บางกว่าสเปก', cat: 'Material' },
  { id: 'f8', label: 'ไม่มีอุปกรณ์วัดแรงกดที่จุดติดตั้ง', cat: 'Measurement' },
];
const FISHBONE_CATS = ['Man', 'Machine', 'Method', 'Material', 'Measurement', 'Environment'];

export const Fishbone4M1EMBuilder: React.FC = () => {
  const [picks, setPicks] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<string | null>(null);
  const [passed, setPassed] = useState(false);

  const handleCheck = () => {
    const correctCount = FISHBONE_ITEMS.filter((it) => picks[it.id] === it.cat).length;
    if (correctCount >= 7) {
      awardM8Score('L2', 10);
      setPassed(true);
      setFeedback(uiT('ผ่าน! จัดกลุ่มสาเหตุถูกต้อง {0}/8 รายการ (+10 คะแนน)').replace('{0}', String(correctCount)));
    } else {
      setPassed(false);
      setFeedback(uiT('จัดกลุ่มถูก {0}/8 รายการ (ต้องถูกอย่างน้อย 7/8)').replace('{0}', String(correctCount)));
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm text-xs space-y-2">
      <div className="flex items-center justify-between gap-2">
        <div className="font-bold text-slate-800">{uiT('จัดกลุ่มสาเหตุ 8 รายการลงก้างปลา 6 หมวด (4M1E+M)')}</div>
        <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700">{uiT('+10 คะแนน')}</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
        {FISHBONE_ITEMS.map((it) => {
          const lbl = uiT(it.label);
          return (
            <div key={it.id} className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1">
              <span className="font-medium text-slate-800 truncate">{lbl}</span>
              <select
                aria-label={uiT('เลือกหมวดสำหรับ {0}').replace('{0}', lbl)}
                value={picks[it.id] ?? ''}
                onChange={(e) => {
                  setPicks((prev) => ({ ...prev, [it.id]: e.target.value }));
                  setFeedback(null);
                }}
                className="rounded border border-slate-300 bg-white px-1.5 py-0.5 text-xs"
              >
                <option value="">{uiT('-- หมวด --')}</option>
                {FISHBONE_CATS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          );
        })}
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
// 4. M8L3-S05 — 5 Why Chain & Fault Tree Builder (+10, L3)
// ---------------------------------------------------------------------------
export const FiveWhyFaultTreeBuilder: React.FC = () => {
  const [whySet, setWhySet] = useState<'A' | 'B' | 'C' | null>(null);
  const [thereforePick, setThereforePick] = useState<'therefore' | 'however' | 'meanwhile' | null>(null);
  const [gatePick, setGatePick] = useState<'AND' | 'OR' | 'NOT' | null>(null);
  const [pokaPick, setPokaPick] = useState<'interlock' | 'sign' | 'train' | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [passed, setPassed] = useState(false);

  const handleCheck = () => {
    if (whySet === 'A' && thereforePick === 'therefore' && gatePick === 'AND' && pokaPick === 'interlock') {
      awardM8Score('L3', 10);
      setPassed(true);
      setFeedback(uiT('ถูกต้องครบทั้ง 3 ส่วน! 5 Why, Therefore Test และ Fault Tree AND + Poka-Yoke (+10 คะแนน)'));
    } else {
      setPassed(false);
      setFeedback(uiT('ยังมีบางส่วนไม่ถูกต้อง กรุณาตรวจสอบห่วงโซ่ 5 Why, Therefore Test, เกต AND และ Poka-Yoke'));
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm text-xs space-y-2">
      <div className="flex items-center justify-between gap-2">
        <div className="font-bold text-slate-800">{uiT('ต่อห่วงโซ่ 5 Why, ตรวจ Therefore Test และ Fault Tree')}</div>
        <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700">{uiT('+10 คะแนน')}</span>
      </div>

      <div className="space-y-1">
        <div className="font-semibold text-slate-700">{uiT('1. เลือกห่วงโซ่ 5 Why ที่ถูกต้อง (3-Legged):')}</div>
        {[
          {
            id: 'A' as const,
            lbl: uiT('ชุด A: แรงดัน Clamp ตก → ซีลไฮดรอลิกรั่ว → ซีลเสื่อมจากความร้อนสะสม → ไม่มีระบบแรงดันสำรอง/ไม่มี Interlock → ระบบไม่บังคับหยุดเมื่อแรงดัน < 55 bar'),
          },
          {
            id: 'B' as const,
            lbl: uiT('ชุด B: แรงดัน Clamp ตก → พนักงานกะดึกไม่ตรวจ → ขาดการอบรม → ต้องอบรมใหม่ → ติดป้ายเตือนให้ตรวจทุกชั่วโมง'),
          },
          {
            id: 'C' as const,
            lbl: uiT('ชุด C: แรงดัน Clamp ตก → เกจวัดไม่ตรง → ต้องสอบเทียบเกจ → ซื้อเกจใหม่ → บันทึกผลทุกกะ'),
          },
        ].map((o) => (
          <button
            key={o.id}
            type="button"
            aria-label={o.lbl}
            aria-pressed={whySet === o.id}
            onClick={() => {
              setWhySet(o.id);
              setFeedback(null);
            }}
            className={`block w-full rounded border px-2 py-1 text-left ${
              whySet === o.id ? 'border-indigo-600 bg-indigo-50 text-indigo-900 font-semibold' : 'border-slate-200 bg-slate-50 text-slate-700'
            }`}
          >
            {o.lbl}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <div className="space-y-1">
          <div className="font-semibold text-slate-700">{uiT('2. ตรวจด้วย Therefore Test:')}</div>
          {[
            { id: 'therefore' as const, lbl: uiT('Therefore — เพราะเหตุต้องนำไปสู่ผลจริง ถ้าเหตุเกิดผลต้องเกิด') },
            { id: 'however' as const, lbl: uiT('However — เหตุกับผลเกิดพร้อมกันก็พอ') },
            { id: 'meanwhile' as const, lbl: uiT('Meanwhile — เหตุและผลเกิดต่างเวลา ไม่ต้องสัมพันธ์กัน') },
          ].map((o) => (
            <button
              key={o.id}
              type="button"
              aria-label={o.lbl}
              aria-pressed={thereforePick === o.id}
              onClick={() => {
                setThereforePick(o.id);
                setFeedback(null);
              }}
              className={`block w-full rounded border px-2 py-1 text-left ${
                thereforePick === o.id ? 'border-indigo-600 bg-indigo-50 text-indigo-900 font-semibold' : 'border-slate-200 bg-slate-50 text-slate-700'
              }`}
            >
              {o.lbl}
            </button>
          ))}
        </div>

        <div className="space-y-1">
          <div className="font-semibold text-slate-700">
            {uiT('3. เหตุการณ์หลุดเกิดขึ้นเมื่อ แรงดัน Clamp ตก และ ตัววัดอ่านผิด เกิดพร้อมกัน:')}
          </div>
          <div className="flex flex-wrap gap-1">
            {[
              { id: 'AND' as const, lbl: uiT('AND (ต้องเกิดทั้งสองพร้อมกัน)') },
              { id: 'OR' as const, lbl: uiT('OR (เกิดอย่างใดอย่างหนึ่งก็หลุด)') },
              { id: 'NOT' as const, lbl: uiT('NOT (ไม่ต้องเกิดทั้งสอง)') },
            ].map((o) => (
              <button
                key={o.id}
                type="button"
                aria-label={o.lbl}
                aria-pressed={gatePick === o.id}
                onClick={() => {
                  setGatePick(o.id);
                  setFeedback(null);
                }}
                className={`rounded border px-2 py-1 ${
                  gatePick === o.id ? 'border-indigo-600 bg-indigo-50 text-indigo-900 font-semibold' : 'border-slate-200 bg-slate-50 text-slate-700'
                }`}
              >
                {o.lbl}
              </button>
            ))}
          </div>
          <div className="font-semibold text-slate-700 pt-0.5">{uiT('เลือก Poka-Yoke:')}</div>
          <div className="flex flex-wrap gap-1">
            {[
              { id: 'interlock' as const, lbl: uiT('Hydraulic Pressure Interlock < 55 bar (หยุดอัตโนมัติ)') },
              { id: 'sign' as const, lbl: uiT('ติดป้ายเตือนให้ตรวจแรงดันทุกชั่วโมง') },
              { id: 'train' as const, lbl: uiT('อบรมพนักงานใหม่') },
            ].map((o) => (
              <button
                key={o.id}
                type="button"
                aria-label={o.lbl}
                aria-pressed={pokaPick === o.id}
                onClick={() => {
                  setPokaPick(o.id);
                  setFeedback(null);
                }}
                className={`rounded border px-2 py-1 ${
                  pokaPick === o.id ? 'border-indigo-600 bg-indigo-50 text-indigo-900 font-semibold' : 'border-slate-200 bg-slate-50 text-slate-700'
                }`}
              >
                {o.lbl}
              </button>
            ))}
          </div>
        </div>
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
// 5. M8L4-S04 — Workshop A: OCAP & 7 QC Tools Investigation (+15, L4)
// ---------------------------------------------------------------------------
export const Ocap7QcWorkshopPartA: React.FC<OocWorkshopProps> = ({ oocRows }) => {
  const computed = useMemo(() => {
    const oocIds = oocRows.filter((r) => !isInControl(r.SPC_Status)).map((r) => String(r.Subgroup_ID ?? '').trim());
    const pressures = oocRows.map((r) => num(r.Clamp_Pressure_Bar));
    const maxRaws = oocRows.map((r) => num(r.Max_Raw_mm));
    const rVal = pearsonR(pressures, maxRaws);
    return { oocIds, rVal };
  }, [oocRows]);

  const [sgSet, setSgSet] = useState<'A' | 'B' | 'C' | null>(null);
  const [contain, setContain] = useState<'SG-05' | 'SG-08' | 'SG-16' | null>(null);
  const [fixPick, setFixPick] = useState<'B' | 'AB' | 'A' | null>(null);
  const [paretoPick, setParetoPick] = useState<'DEF-01' | 'DEF-03' | 'DEF-05' | null>(null);
  const [rPick, setRPick] = useState<'neg' | 'pos' | 'zero' | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [passed, setPassed] = useState(false);

  const handleCheck = () => {
    const ok =
      sgSet === 'A' &&
      contain === 'SG-05' &&
      fixPick === 'B' &&
      paretoPick === 'DEF-01' &&
      rPick === 'neg';
    if (ok) {
      awardM8Score('L4', 15);
      setPassed(true);
      setFeedback(uiT('ผ่านครบทั้ง 5 ขั้น! สืบสวน OOC, กักกันย้อนถึง SG-05, แยกชั้น FIX-B, Pareto DEF-01 และ r ≈ −0.98 (+15 คะแนน)'));
    } else {
      setPassed(false);
      setFeedback(uiT('ยังมีบางขั้นไม่ถูกต้อง กรุณาตรวจสอบชุด OOC, จุดกักกัน SG-05, Fixture, Pareto และค่า r'));
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm text-xs space-y-2">
      <div className="flex items-center justify-between gap-2">
        <div className="font-bold text-slate-800">{uiT('Workshop A: สืบสวน OCAP & 7 QC Tools (5 ขั้น)')}</div>
        <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700">{uiT('+15 คะแนน')}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        <div className="space-y-1">
          <div className="font-semibold text-slate-700">
            {uiT('1. ระบุ Subgroup ที่ OOC (จาก {0} ตัวจริง):').replace('{0}', String(computed.oocIds.length))}
          </div>
          {[
            { id: 'A' as const, lbl: uiT('ชุด A: SG-08, SG-10, SG-12, SG-14, SG-15, SG-16') },
            { id: 'B' as const, lbl: uiT('ชุด B: SG-06, SG-08, SG-10, SG-12, SG-14, SG-15, SG-16') },
            { id: 'C' as const, lbl: uiT('ชุด C: SG-08, SG-10, SG-12, SG-16') },
          ].map((o) => (
            <button
              key={o.id}
              type="button"
              aria-label={o.lbl}
              aria-pressed={sgSet === o.id}
              onClick={() => {
                setSgSet(o.id);
                setFeedback(null);
              }}
              className={`block w-full rounded border px-2 py-1 text-left ${
                sgSet === o.id ? 'border-indigo-600 bg-indigo-50 text-indigo-900 font-semibold' : 'border-slate-200 bg-slate-50 text-slate-700'
              }`}
            >
              {o.lbl}
            </button>
          ))}

          <div className="font-semibold text-slate-700 pt-1">{uiT('2. Backtrack Containment:')}</div>
          <div className="text-[11px] text-slate-600">
            {uiT('กักกันย้อนถึง จุดตรวจดีครั้งล่าสุด = SG-05 และรวม SG-06 เป็นตัวสงสัยตัวแรก (กักกันแบบรวม SG-06 ด้วย)')}
          </div>
          {[
            { id: 'SG-05' as const, lbl: uiT('กักกันย้อนถึง SG-05 (จุดตรวจดีครั้งล่าสุด) และรวม SG-06 เป็นตัวสงสัยตัวแรก') },
            { id: 'SG-08' as const, lbl: uiT('เริ่มกักกันที่ SG-08 (Subgroup แรกที่หลุด)') },
            { id: 'SG-16' as const, lbl: uiT('เริ่มกักกันที่ SG-16 (จุดที่หยุดไลน์)') },
          ].map((o) => (
            <button
              key={o.id}
              type="button"
              aria-label={o.lbl}
              aria-pressed={contain === o.id}
              onClick={() => {
                setContain(o.id);
                setFeedback(null);
              }}
              className={`block w-full rounded border px-2 py-1 text-left ${
                contain === o.id ? 'border-indigo-600 bg-indigo-50 text-indigo-900 font-semibold' : 'border-slate-200 bg-slate-50 text-slate-700'
              }`}
            >
              {o.lbl}
            </button>
          ))}
        </div>

        <div className="space-y-1">
          <div className="font-semibold text-slate-700">{uiT('3. Stratify ตาม Fixture:')}</div>
          {[
            { id: 'B' as const, lbl: uiT('100% ของ OOC อยู่ที่ FIX-B (6/6)') },
            { id: 'AB' as const, lbl: uiT('FIX-A กับ FIX-B พอ ๆ กัน') },
            { id: 'A' as const, lbl: uiT('100% อยู่ที่ FIX-A') },
          ].map((o) => (
            <button
              key={o.id}
              type="button"
              aria-label={o.lbl}
              aria-pressed={fixPick === o.id}
              onClick={() => {
                setFixPick(o.id);
                setFeedback(null);
              }}
              className={`block w-full rounded border px-2 py-1 text-left ${
                fixPick === o.id ? 'border-indigo-600 bg-indigo-50 text-indigo-900 font-semibold' : 'border-slate-200 bg-slate-50 text-slate-700'
              }`}
            >
              {o.lbl}
            </button>
          ))}

          <div className="font-semibold text-slate-700 pt-1">{uiT('4. Pareto COPQ:')}</div>
          {[
            { id: 'DEF-01' as const, lbl: uiT('DEF-01 — 56.0% ของจำนวนเสีย แต่ 81.6% ของต้นทุน') },
            { id: 'DEF-03' as const, lbl: uiT('DEF-03 — 12.0% ของจำนวนเสีย') },
            { id: 'DEF-05' as const, lbl: uiT('DEF-05 — ต้นทุนต่ำสุด จึงควรแก้ก่อน') },
          ].map((o) => (
            <button
              key={o.id}
              type="button"
              aria-label={o.lbl}
              aria-pressed={paretoPick === o.id}
              onClick={() => {
                setParetoPick(o.id);
                setFeedback(null);
              }}
              className={`block w-full rounded border px-2 py-1 text-left ${
                paretoPick === o.id ? 'border-indigo-600 bg-indigo-50 text-indigo-900 font-semibold' : 'border-slate-200 bg-slate-50 text-slate-700'
              }`}
            >
              {o.lbl}
            </button>
          ))}

          <div className="font-semibold text-slate-700 pt-1">{uiT('5. Scatter r:')}</div>
          <div className="flex flex-wrap gap-1">
            {[
              { id: 'neg' as const, lbl: 'r ≈ −0.98' },
              { id: 'pos' as const, lbl: 'r ≈ +0.98' },
              { id: 'zero' as const, lbl: 'r ≈ 0' },
            ].map((o) => (
              <button
                key={o.id}
                type="button"
                aria-label={o.lbl}
                aria-pressed={rPick === o.id}
                onClick={() => {
                  setRPick(o.id);
                  setFeedback(null);
                }}
                className={`rounded border px-2.5 py-1 font-semibold ${
                  rPick === o.id ? 'border-indigo-600 bg-indigo-50 text-indigo-900' : 'border-slate-200 bg-slate-50 text-slate-700'
                }`}
              >
                {o.lbl}
              </button>
            ))}
          </div>
          <div className="text-[11px] text-slate-500">
            {uiT('ค่าจริง {0} (คำนวณจากข้อมูล 24 แถว)').replace('{0}', computed.rVal.toFixed(4))}
          </div>
        </div>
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
// 6. M8L4-S06 — Workshop B: 5 Why, Poka-Yoke & PDCA Closure (+15, L4, Math.max)
// ---------------------------------------------------------------------------
export const FiveWhyPokaYokePdcaPartB: React.FC<OocWorkshopProps> = ({ oocRows }) => {
  const confirmStats = useMemo(() => {
    const after = oocRows.filter((r) => String(r.Phase ?? '').trim() === 'After_PDCA');
    const inCtrlCount = after.filter((r) => isInControl(r.SPC_Status)).length;
    const xbars = after.map((r) => num(r.Xbar_mm));
    const mean = xbars.length > 0 ? xbars.reduce((a, b) => a + b, 0) / xbars.length : 0;
    const sd = sampleSd(xbars);
    return { total: after.length, inCtrlCount, mean, sd };
  }, [oocRows]);

  const [whySet, setWhySet] = useState<'A' | 'B' | 'C' | null>(null);
  const [pokaPick, setPokaPick] = useState<'interlock' | 'sign' | 'train' | null>(null);
  const [cpPick, setCpPick] = useState<'stratify' | 'merge' | 'same' | null>(null);
  const [confPick, setConfPick] = useState<'pass' | 'fail' | 'insufficient' | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [passed, setPassed] = useState(false);

  const handleCheck = () => {
    if (whySet === 'A' && pokaPick === 'interlock' && cpPick === 'stratify' && confPick === 'pass') {
      awardM8Score('L4', 15);
      setPassed(true);
      setFeedback(uiT('ผ่านครบทั้ง 4 ส่วน! ปิดวงจร PDCA พร้อม Poka-Yoke และ Confirmation Run 8/8 (+15 คะแนน)'));
    } else {
      setPassed(false);
      setFeedback(uiT('ยังมีบางส่วนไม่ถูกต้อง กรุณาตรวจสอบ 5 Why, Poka-Yoke, Control Plan และ Confirmation Run'));
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm text-xs space-y-2">
      <div className="flex items-center justify-between gap-2">
        <div className="font-bold text-slate-800">{uiT('Workshop B: 5 Why, Poka-Yoke, Control Plan & Confirmation Run')}</div>
        <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700">{uiT('+15 คะแนน')}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        <div className="space-y-1">
          <div className="font-semibold text-slate-700">{uiT('1. ต่อ 5 Why ของเคส FIX-B Clamp Leak:')}</div>
          {[
            {
              id: 'A' as const,
              lbl: uiT('ชุด A: แรงดัน Clamp ตก → ซีลไฮดรอลิกรั่ว → ซีลเสื่อมจากความร้อนสะสม → ไม่มีระบบแรงดันสำรอง/ไม่มี Interlock → ระบบไม่บังคับหยุดเมื่อแรงดัน < 55 bar'),
            },
            {
              id: 'B' as const,
              lbl: uiT('ชุด B: แรงดัน Clamp ตก → พนักงานกะดึกไม่ตรวจ → ขาดการอบรม → ต้องอบรมใหม่ → ติดป้ายเตือนให้ตรวจทุกชั่วโมง'),
            },
            {
              id: 'C' as const,
              lbl: uiT('ชุด C: แรงดัน Clamp ตก → เกจวัดไม่ตรง → ต้องสอบเทียบเกจ → ซื้อเกจใหม่ → บันทึกผลทุกกะ'),
            },
          ].map((o) => (
            <button
              key={o.id}
              type="button"
              aria-label={o.lbl}
              aria-pressed={whySet === o.id}
              onClick={() => {
                setWhySet(o.id);
                setFeedback(null);
              }}
              className={`block w-full rounded border px-2 py-1 text-left ${
                whySet === o.id ? 'border-indigo-600 bg-indigo-50 text-indigo-900 font-semibold' : 'border-slate-200 bg-slate-50 text-slate-700'
              }`}
            >
              {o.lbl}
            </button>
          ))}

          <div className="font-semibold text-slate-700 pt-1">{uiT('2. เลือก Poka-Yoke ที่ถูกต้อง:')}</div>
          {[
            { id: 'interlock' as const, lbl: uiT('Hydraulic Pressure Interlock < 55 bar') },
            { id: 'sign' as const, lbl: uiT('ติดป้ายเตือนให้ตรวจแรงดันทุกชั่วโมง') },
            { id: 'train' as const, lbl: uiT('อบรมพนักงานใหม่') },
          ].map((o) => (
            <button
              key={o.id}
              type="button"
              aria-label={o.lbl}
              aria-pressed={pokaPick === o.id}
              onClick={() => {
                setPokaPick(o.id);
                setFeedback(null);
              }}
              className={`block w-full rounded border px-2 py-1 text-left ${
                pokaPick === o.id ? 'border-indigo-600 bg-indigo-50 text-indigo-900 font-semibold' : 'border-slate-200 bg-slate-50 text-slate-700'
              }`}
            >
              {o.lbl}
            </button>
          ))}
        </div>

        <div className="space-y-1">
          <div className="font-semibold text-slate-700">{uiT('3. อัปเดต Control Plan:')}</div>
          {[
            { id: 'stratify' as const, lbl: uiT('Stratify FIX-A / FIX-B (แยก subgroup ตาม Fixture)') },
            { id: 'merge' as const, lbl: uiT('รวมทุก Fixture เป็น subgroup เดียว') },
            { id: 'same' as const, lbl: uiT('ใช้ subgroup 5 ชิ้นต่อเนื่องแบบเดิมไม่ต้องแยก') },
          ].map((o) => (
            <button
              key={o.id}
              type="button"
              aria-label={o.lbl}
              aria-pressed={cpPick === o.id}
              onClick={() => {
                setCpPick(o.id);
                setFeedback(null);
              }}
              className={`block w-full rounded border px-2 py-1 text-left ${
                cpPick === o.id ? 'border-indigo-600 bg-indigo-50 text-indigo-900 font-semibold' : 'border-slate-200 bg-slate-50 text-slate-700'
              }`}
            >
              {o.lbl}
            </button>
          ))}

          <div className="font-semibold text-slate-700 pt-1">{uiT('4. ตรวจ Confirmation Run SG-17..24:')}</div>
          <div className="rounded border border-emerald-200 bg-emerald-50 px-2 py-1 text-emerald-900 font-medium">
            {uiT('อยู่ในควบคุม {0}/{1} · ค่าเฉลี่ย {2} mm · SD {3}')
              .replace('{0}', String(confirmStats.inCtrlCount))
              .replace('{1}', String(confirmStats.total))
              .replace('{2}', confirmStats.mean.toFixed(5))
              .replace('{3}', confirmStats.sd.toFixed(6))}
          </div>
          {[
            { id: 'pass' as const, lbl: uiT('ยืนยันได้ — อยู่ในควบคุมครบ 8 กลุ่ม') },
            { id: 'fail' as const, lbl: uiT('ยืนยันไม่ได้ — ยังมีจุดหลุด') },
            { id: 'insufficient' as const, lbl: uiT('ข้อมูลไม่พอสรุป') },
          ].map((o) => (
            <button
              key={o.id}
              type="button"
              aria-label={o.lbl}
              aria-pressed={confPick === o.id}
              onClick={() => {
                setConfPick(o.id);
                setFeedback(null);
              }}
              className={`block w-full rounded border px-2 py-1 text-left ${
                confPick === o.id ? 'border-indigo-600 bg-indigo-50 text-indigo-900 font-semibold' : 'border-slate-200 bg-slate-50 text-slate-700'
              }`}
            >
              {o.lbl}
            </button>
          ))}
        </div>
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
