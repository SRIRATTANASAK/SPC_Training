import React, { useMemo, useState } from 'react';
import type { CtqBoreRow } from '../../lib/types';
import { getProgressStore } from '../../lib/storage';
import { normalCdf } from './ZScoreCalculator';
import { uiT } from '../../lib/uiI18n';

interface Props {
  rows: CtqBoreRow[];
}

const DIAGNOSTIC_QUESTIONS = [
  {
    q: 'Q1: เมื่อวิเคราะห์ข้อมูลทั้งหมด 50 ชิ้น (Mean = 20.0102, SD = 0.0356) ค่า Z_USL (USL = 20.10) และโอกาสหลุด Spec รวมอยู่ที่ประมาณเท่าใด? (ตัวเลข OOS ที่คำนวณได้จากข้อมูลชุดนี้เป็นค่าเบื้องต้น ยังใช้ตัดสิน Capability ไม่ได้)',
    options: [
      'A) Z = +4.50, OOS < 0.01%',
      'B) Z = +2.52, OOS ≈ 0.68%',
      'C) Z = +1.00, OOS ≈ 15.87%',
      'D) Z = +3.10, OOS ≈ 0.10%',
    ],
    correct: 1,
    exp: 'Z_USL = (20.10 - 20.0102) / 0.0356 = +2.52 (0.59%) รวมกับฝั่ง LSL (-3.10 = 0.10%) ได้ OOS ≈ 0.68% (≈ 6,808 PPM) · ตัวเลขนี้เป็น "ตัวอย่างว่าใช้ไม่ได้" จากข้อมูล 50 ชิ้นที่ยังมี Special Cause (SG-09) จึงห้ามใช้ตัดสิน Capability ต้องแยก SG-09 และทำให้กระบวนการเสถียรก่อน',
  },
  {
    q: 'Q2: เมื่อพล็อตค่าเฉลี่ยราย Subgroup (SG-01 ถึง SG-10) Subgroup ใดแสดงสัญญาณ Special Cause ชัดเจนที่สุด?',
    options: [
      'A) SG-03 (20.004 mm)',
      'B) SG-08 (19.994 mm)',
      'C) SG-09 (20.094 mm — พุ่งสูงผิดปกติและมีชิ้นเกิน 20.10 mm)',
      'D) SG-10 (20.000 mm)',
    ],
    correct: 2,
    exp: 'SG-09 เวลา 16:00 น. มีค่าเฉลี่ยพุ่งไปที่ 20.094 mm และมีชิ้นงานจริงทะลุ USL (20.11, 20.12 mm)',
  },
  {
    q: 'Q3: เมื่อแยก SG-09 ออก (Baseline n=45) ได้ SD รายชิ้น = 0.0220 mm ตามกฎ CLT ค่า Standard Error (σ_x̄) ของ Subgroup ละ n = 5 ชิ้นจะเท่ากับเท่าใด?',
    options: [
      'A) 0.0220 mm (เท่าเดิม)',
      'B) 0.0220 / 5 = 0.0044 mm',
      'C) 0.022035 / √5 = 0.0099 mm',
      'D) 0.0220 × √5 = 0.0492 mm',
    ],
    correct: 2,
    exp: 'ตามกฎ CLT: σ_x̄ = s / √n = 0.022035 / √5 ≈ 0.0099 mm',
  },
  {
    q: 'Q4: จากข้อมูลทั้งหมด 50 ชิ้น หากวัดในมุม Attribute จะได้ค่าประมาณ Binomial Fail Rate (p̂) และ Poisson Defect Rate (λ̂) เท่าใด?',
    options: [
      'A) p̂ = 8.0% (4/50), λ̂ = 0.18 (9/50)',
      'B) p̂ = 4.0%, λ̂ = 0.08',
      'C) p̂ = 18.0%, λ̂ = 0.50',
      'D) p̂ = 2.0%, λ̂ = 0.09',
    ],
    correct: 0,
    exp: 'มีชิ้นงาน Visual Fail 4 ชิ้นจาก 50 ชิ้น (p̂ = 8.0%) และรวมจำนวนรอยตำหนิทั้งหมด 9 จุดจาก 50 ชิ้น (λ̂ = 0.18 defects/part)',
  },
];

export const CtqBoreAnalyzer: React.FC<Props> = ({ rows }) => {
  const [excludeSg09, setExcludeSg09] = useState(false);
  const [showAllCols, setShowAllCols] = useState(false);
  const [kpiUnlocked, setKpiUnlocked] = useState(false);
  const [helperStage, setHelperStage] = useState<'mean_sd' | 'z_oos' | 'se_attr'>('mean_sd');
  const [ans, setAns] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [showStepSolution, setShowStepSolution] = useState(false);

  const analysis = useMemo(() => {
    const activeRows = excludeSg09 ? rows.filter((r) => r.Subgroup_ID !== 'SG-09') : rows;
    const vals = activeRows.map((r) => parseFloat(r.Bore_Diameter_mm));
    const n = vals.length || 1;
    const mean = vals.reduce((a, b) => a + b, 0) / n;
    const variance = vals.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) / Math.max(1, n - 1);
    const sd = Math.sqrt(variance);
    const se = sd / Math.sqrt(5);

    // Full-precision Z used for tail area & PPM before rounding for display
    const zUsl = (20.10 - mean) / sd;
    const zLsl = (19.90 - mean) / sd;
    const pUpper = Math.max(0, 1 - normalCdf(zUsl));
    const pLower = Math.max(0, normalCdf(zLsl));
    const totalOosProb = pUpper + pLower;
    const oosPct = totalOosProb * 100;
    const oosPpm = totalOosProb * 1_000_000;

    // Subgroup means across all 10 subgroups
    const sgMap = new Map<string, number[]>();
    for (const r of rows) {
      const list = sgMap.get(r.Subgroup_ID) ?? [];
      list.push(parseFloat(r.Bore_Diameter_mm));
      sgMap.set(r.Subgroup_ID, list);
    }
    const subgroups = Array.from(sgMap.entries()).map(([sgId, list]) => ({
      sgId,
      mean: list.reduce((a, b) => a + b, 0) / list.length,
    }));

    const totalFails = rows.filter((r) => r.Visual_Pass_Fail === 'Fail').length;
    const totalDefects = rows.reduce((acc, r) => acc + (parseInt(r.Surface_Defect_Count, 10) || 0), 0);

    return {
      n: activeRows.length,
      mean,
      sd,
      se,
      zUsl,
      zLsl,
      pUpperPct: pUpper * 100,
      pLowerPct: pLower * 100,
      oosPct,
      oosPpm,
      subgroups,
      totalFails,
      totalDefects,
      pHat: (totalFails / Math.max(1, rows.length)) * 100,
      lambdaHat: totalDefects / Math.max(1, rows.length),
    };
  }, [rows, excludeSg09]);

  const quizScore = useMemo(
    () => DIAGNOSTIC_QUESTIONS.filter((q, idx) => ans[idx] === q.correct).length,
    [ans]
  );

  const handleSubmit = () => {
    setSubmitted(true);
    if (quizScore >= 3) {
      const store = getProgressStore('M2');
      const cur = store.load();
      store.save({
        var_lesson_scores: {
          ...cur.var_lesson_scores,
          L4: Math.max(cur.var_lesson_scores.L4 ?? 0, 10),
        },
      });
    }
  };

  return (
    <div className="space-y-4">
      {/* Main Workshop Control & Table Section */}
      <div className="rounded-xl border border-slate-300 bg-white p-4 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
          <div>
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
              Workshop: CTQ Bore Diameter Analyzer (50 Parts • Spec 20.00 ± 0.10 mm)
            </h3>
            <p className="text-xs text-slate-600">
              {uiT('สลับโหมดเพื่อเปรียบเทียบข้อมูลทั้งหมด (n=50) กับข้อมูล Baseline หลังตัด Special Cause SG-09 (n=45)')}
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setExcludeSg09(false)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                !excludeSg09
                  ? 'bg-sky-700 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              All Data (n = 50)
            </button>
            <button
              type="button"
              onClick={() => setExcludeSg09(true)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                excludeSg09
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Exclude SG-09 Baseline (n = 45)
            </button>
          </div>
        </div>

        {/* 1. Primary 50-Row Data Table with 5 <-> 9 Columns Toggle */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-extrabold text-slate-900">
              {uiT('ตารางข้อมูลชิ้นงานจริง ({0} แถว • 10 Subgroups × 5 ชิ้น)', rows.length)}{' '}
              {excludeSg09 && (
                <span className="ml-1 rounded bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-900 border border-emerald-300">
                  {uiT('โหมดตัด SG-09 (เหลือ n = 45 ชิ้นในการคำนวณ)')}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => setShowAllCols((v) => !v)}
              className="rounded-lg border border-sky-300 bg-white px-2.5 py-1 text-xs font-bold text-sky-900 hover:bg-sky-50 transition cursor-pointer"
            >
              {showAllCols ? uiT('ย่อเหลือ 5 คอลัมน์หลัก') : uiT('แสดงครบ 9 คอลัมน์')}
            </button>
          </div>

          <div className="max-h-52 overflow-y-auto overflow-x-auto rounded-lg border border-slate-300 bg-white">
            <table className="w-full border-collapse text-left text-xs">
              <thead className="sticky top-0 bg-white text-slate-900 z-10">
                <tr>
                  <th className="px-2.5 py-1.5 border-r border-slate-300 font-bold">Part_ID</th>
                  <th className="px-2.5 py-1.5 border-r border-slate-300 font-bold">Subgroup_ID</th>
                  {showAllCols && (
                    <>
                      <th className="px-2.5 py-1.5 border-r border-slate-300 font-bold">Sample_In_Subgroup</th>
                      <th className="px-2.5 py-1.5 border-r border-slate-300 font-bold">Timestamp</th>
                      <th className="px-2.5 py-1.5 border-r border-slate-300 font-bold">Shift</th>
                      <th className="px-2.5 py-1.5 border-r border-slate-300 font-bold">Operator</th>
                    </>
                  )}
                  <th className="px-2.5 py-1.5 border-r border-slate-300 font-bold text-sky-700">
                    Bore_Diameter_mm
                  </th>
                  <th className="px-2.5 py-1.5 border-r border-slate-300 font-bold text-amber-700">
                    Surface_Defect_Count
                  </th>
                  <th className="px-2.5 py-1.5 font-bold text-emerald-700">Visual_Pass_Fail</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-mono text-[11px]">
                {rows.map((r) => {
                  const isSg09 = r.Subgroup_ID === 'SG-09';
                  const boreVal = parseFloat(r.Bore_Diameter_mm);
                  const isOos = boreVal > 20.10 || boreVal < 19.90;
                  const isFail = r.Visual_Pass_Fail === 'Fail';
                  return (
                    <tr
                      key={r.Part_ID}
                      className={`${
                        isSg09
                          ? excludeSg09
                            ? 'bg-slate-100 text-slate-500 line-through'
                            : 'bg-rose-50/70 text-rose-950 font-semibold'
                          : 'hover:bg-slate-50'
                      }`}
                    >
                      <td className="px-2.5 py-1 border-r border-slate-200 font-bold">{r.Part_ID}</td>
                      <td className="px-2.5 py-1 border-r border-slate-200">
                        {r.Subgroup_ID}
                        {isSg09 && !excludeSg09 && (
                          <span className="ml-1 rounded bg-rose-200 px-1 text-[9px] font-bold text-rose-900">
                            SG-09
                          </span>
                        )}
                      </td>
                      {showAllCols && (
                        <>
                          <td className="px-2.5 py-1 border-r border-slate-200">{r.Sample_In_Subgroup}</td>
                          <td className="px-2.5 py-1 border-r border-slate-200">{r.Timestamp}</td>
                          <td className="px-2.5 py-1 border-r border-slate-200">{r.Shift}</td>
                          <td className="px-2.5 py-1 border-r border-slate-200">{r.Operator}</td>
                        </>
                      )}
                      <td
                        className={`px-2.5 py-1 border-r border-slate-200 font-bold ${
                          isOos ? 'text-rose-700 underline' : ''
                        }`}
                      >
                        {r.Bore_Diameter_mm}
                      </td>
                      <td className="px-2.5 py-1 border-r border-slate-200">{r.Surface_Defect_Count}</td>
                      <td className="px-2.5 py-1">
                        <span
                          className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                            isFail
                              ? 'bg-rose-100 text-rose-800 border border-rose-300'
                              : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          }`}
                        >
                          {r.Visual_Pass_Fail}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* 2. Calculation Helper Bar (ดึงค่าจากตาราง + ส่งต่อค่า + ปลดล็อกการ์ด KPI) */}
        <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-3 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-extrabold text-sky-950">
                {uiT('แผงเครื่องมือช่วยคำนวณสถิติ (Calculation Helper Bar)')}
              </div>
              <div className="text-[11px] text-slate-600">
                {uiT('กดดึงค่าจากตารางเพื่อคำนวณ Mean, SD, Z, %OOS, SE (σ/√n), p̂ และ λ̂ แล้วส่งต่อไปยังขั้นถัดไป')}
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setKpiUnlocked(true);
                  setHelperStage('mean_sd');
                }}
                className="rounded-lg bg-sky-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-sky-700 shadow-2xs transition cursor-pointer"
              >
                {uiT('1. ดึงค่าจากตารางเข้าเครื่องคิดเลข (คำนวณ Mean & SD)')}
              </button>
              <button
                type="button"
                disabled={!kpiUnlocked}
                onClick={() => {
                  if (!kpiUnlocked) return;
                  setHelperStage((prev) => (prev === 'mean_sd' ? 'z_oos' : 'se_attr'));
                }}
                className={`rounded-lg border px-3 py-1.5 text-xs font-bold shadow-2xs transition ${
                  kpiUnlocked
                    ? 'border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer'
                    : 'border-slate-300 bg-slate-200 text-slate-500 cursor-not-allowed'
                }`}
              >
                {uiT('2. นำค่าไปใช้ต่อ (คำนวณ Z / OOS / SE / p̂, λ̂)')}
              </button>
            </div>
          </div>

          {!kpiUnlocked ? (
            <div className="rounded-lg border border-dashed border-sky-300 bg-white/80 px-3 py-2.5 text-center text-xs text-slate-600">
              {uiT('🔒 แผงสรุปผล KPI ด้านล่างจะแสดงผลเมื่อกดปุ่ม')} <strong>{uiT('“1. ดึงค่าจากตารางเข้าเครื่องคิดเลข”')}</strong> {uiT('ก่อน แล้วจึงกดปุ่ม')}{' '}
              <strong>{uiT('“2. นำค่าไปใช้ต่อ”')}</strong>
            </div>
          ) : (
            <div className="space-y-2.5">
              {/* Stepper indicator inside helper */}
              <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                {(
                  [
                    { id: 'mean_sd', label: 'ขั้นที่ 1: Mean (x̄) & SD (s)' },
                    { id: 'z_oos', label: 'ขั้นที่ 2: Z-Score & Predicted OOS (PPM)' },
                    { id: 'se_attr', label: 'ขั้นที่ 3: CLT Standard Error (s/√5) & Attribute (p̂, λ̂)' },
                  ] as const
                ).map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setHelperStage(st.id)}
                    className={`rounded-md px-2.5 py-1 font-bold transition cursor-pointer ${
                      helperStage === st.id
                        ? 'bg-sky-50 text-white'
                        : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    {uiT(st.label)}
                  </button>
                ))}
              </div>

              {/* Live Formula Chain Readout */}
              <div className="rounded-lg border border-sky-200 bg-white p-2.5 text-xs font-mono text-slate-800">
                {helperStage === 'mean_sd' && (
                  <div>
                    <strong>{uiT('ผลดึงข้อมูล ({0}):', excludeSg09 ? 'Baseline n=45' : 'All Data n=50')}</strong> x̄ ={' '}
                    <span className="font-bold text-sky-900">{analysis.mean.toFixed(4)} mm</span>, s ={' '}
                    <span className="font-bold text-sky-900">{analysis.sd.toFixed(4)} mm</span> {uiT('→ กดปุ่ม')}{' '}
                    <strong>{uiT('“นำค่าไปใช้ต่อ”')}</strong> {uiT('เพื่อส่งค่า x̄ และ s เข้าสูตร Z-Score')}
                  </div>
                )}
                {helperStage === 'z_oos' && (
                  <div className="space-y-1">
                    <div>
                      <strong>{uiT('ส่งต่อค่า x̄ = {0}, s = {1} เข้าสูตร Z:', analysis.mean.toFixed(4), analysis.sd.toFixed(4))}</strong>{' '}
                      Z_USL = (20.10 − {analysis.mean.toFixed(4)}) / {analysis.sd.toFixed(4)} ={' '}
                      <span className="font-bold text-emerald-800">+{analysis.zUsl.toFixed(2)}</span> • Z_LSL = (19.90 −{' '}
                      {analysis.mean.toFixed(4)}) / {analysis.sd.toFixed(4)} ={' '}
                      <span className="font-bold text-emerald-800">{analysis.zLsl.toFixed(2)}</span>
                    </div>
                    <div>
                      <strong>{uiT('พื้นที่หางนอกสเปก (คำนวณจาก Z ค่าเต็มไม่ปัดก่อน):')}</strong>{' '}
                      {excludeSg09 ? (
                        <span className="font-bold text-emerald-800">
                          {uiT('≈ 5.8 PPM (0.0006%) (ค่าประมาณจากแบบจำลอง Normal, n=45)')}
                        </span>
                      ) : (
                        <span className="font-bold text-rose-800">
                          {uiT('{0}% (≈ {1} PPM) — ❌ ตัวอย่างว่าใช้ไม่ได้ (ข้อมูลมี Special Cause SG-09)', analysis.oosPct.toFixed(2), Math.round(analysis.oosPpm).toLocaleString())}
                        </span>
                      )}
                    </div>
                  </div>
                )}
                {helperStage === 'se_attr' && (
                  <div>
                    <strong>{uiT('ส่งต่อค่า s = {0} เข้าสูตร CLT & Attribute (ชุดรวม n=50):', analysis.sd.toFixed(4))}</strong> σ_x̄ ={' '}
                    {analysis.sd.toFixed(4)} / √5 ={' '}
                    <span className="font-bold text-sky-900">{analysis.se.toFixed(4)} mm</span> {uiT('• Binomial p̂ (รวม n=50) =')}{' '}
                    {analysis.totalFails}/50 = <span className="font-bold text-amber-900">{analysis.pHat.toFixed(1)}%</span> •
                    {uiT('Poisson λ̂ (รวม n=50) = {0}/50 =', analysis.totalDefects)}{' '}
                    <span className="font-bold text-amber-900">{analysis.lambdaHat.toFixed(2)} defects/part</span>
                  </div>
                )}
              </div>

              {/* Summary KPI Cards (Unlocked after calculation) */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-center">
                <div className="rounded-lg border border-slate-200 bg-white p-2">
                  <div className="text-[10px] text-slate-500">Mean (x̄)</div>
                  <div className="font-mono text-xs sm:text-sm font-extrabold text-slate-900">
                    {analysis.mean.toFixed(4)}
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-2">
                  <div className="text-[10px] text-slate-500">Sample SD (s)</div>
                  <div className="font-mono text-xs sm:text-sm font-extrabold text-slate-900">
                    {analysis.sd.toFixed(4)}
                  </div>
                </div>
                <div className="rounded-lg border border-sky-200 bg-white p-2">
                  <div className="text-[10px] text-sky-800">SE (σ_x̄ = s/√5)</div>
                  <div className="font-mono text-xs sm:text-sm font-extrabold text-sky-950">
                    {analysis.se.toFixed(4)}
                  </div>
                </div>
                <div className="rounded-lg border border-emerald-200 bg-white p-2">
                  <div className="text-[10px] text-emerald-800">Z_USL / Z_LSL</div>
                  <div className="font-mono text-xs sm:text-sm font-extrabold text-emerald-950">
                    +{analysis.zUsl.toFixed(2)} / {analysis.zLsl.toFixed(2)}
                  </div>
                </div>
                <div className="rounded-lg border border-rose-200 bg-rose-50 p-2">
                  <div className="text-[10px] text-rose-800">
                    Predicted OOS {!excludeSg09 && uiT('(ตัวอย่างว่าใช้ไม่ได้)')}
                  </div>
                  <div className="font-mono text-xs font-extrabold text-rose-900">
                    {excludeSg09
                      ? '≈ 5.8 PPM (0.0006%)'
                      : `${analysis.oosPct.toFixed(2)}% (≈ ${Math.round(analysis.oosPpm).toLocaleString()} PPM)`}
                  </div>
                  <div className="text-[9px] font-semibold text-rose-700 mt-0.5">
                    {excludeSg09
                      ? uiT('(ค่าประมาณจากแบบจำลอง Normal, n=45)')
                      : uiT('❌ มี Special Cause SG-09')}
                  </div>
                </div>
                <div className="rounded-lg border border-amber-200 bg-amber-50 p-2">
                  <div className="text-[10px] text-amber-900">{uiT('Attribute p̂ / λ̂ (รวม n=50)')}</div>
                  <div className="font-mono text-xs sm:text-sm font-extrabold text-amber-950">
                    {analysis.pHat.toFixed(1)}% / {analysis.lambdaHat.toFixed(2)}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Subgroup Xbar Trend Plot */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-slate-900">
          <div className="flex justify-between text-[11px] text-slate-700 mb-1">
            <span>{uiT('กราฟค่าเฉลี่ยรายกลุ่มย่อย (Subgroup Mean X̄: SG-01 ถึง SG-10, กลุ่มละ n=5)')}</span>
            <span className="font-mono text-rose-600">🚨 SG-09 (16:00) = 20.094 mm (Special Cause!)</span>
          </div>
          <svg viewBox="0 0 540 155" className="w-full">
            {/* Target = 20.00 at y=110 (No USL line on Xbar chart per M2L4-S03 rule) */}
            <line x1="40" y1="110" x2="500" y2="110" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3 3" />
            <text x="500" y="102" textAnchor="end" className="fill-emerald-400 text-[9px] font-bold">Target 20.00</text>

            <polyline
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.2"
              points={analysis.subgroups
                .map((sg, i) => {
                  const x = 55 + i * 48;
                  const y = 110 - (sg.mean - 20.0) * 900;
                  return `${x},${y.toFixed(1)}`;
                })
                .join(' ')}
            />
            {analysis.subgroups.map((sg, i) => {
              const x = 55 + i * 48;
              const y = 110 - (sg.mean - 20.0) * 900;
              const isSg09 = sg.sgId === 'SG-09';
              return (
                <g key={sg.sgId}>
                  <circle
                    cx={x}
                    cy={y}
                    r={isSg09 ? 6 : 4}
                    fill={isSg09 ? '#f43f5e' : '#38bdf8'}
                    stroke="#ffffff"
                    strokeWidth="1.2"
                  />
                  <text x={x} y="142" textAnchor="middle" className="fill-slate-300 text-[9px]">
                    {sg.sgId}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Diagnostic 4 Questions & Step-by-Step Solution */}
      <div className="rounded-xl border border-slate-300 bg-white p-4 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-extrabold text-slate-900">
            {uiT('คำถามวินิจฉัยผลจากข้อมูล CTQ 50 ชิ้น (เกณฑ์ผ่าน ≥ 3 / 4 ข้อ)')}
          </h4>
          <span className="rounded-full bg-sky-100 px-3 py-0.5 text-xs font-bold text-sky-900 border border-sky-300">
            {uiT('ตอบถูก {0} / 4', quizScore)}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {DIAGNOSTIC_QUESTIONS.map((item, qi) => (
            <div key={qi} className="rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-2 text-xs">
              <div className="font-bold text-slate-900 leading-snug">{uiT(item.q)}</div>
              <div className="space-y-1">
                {item.options.map((opt, oi) => {
                  const picked = ans[qi] === oi;
                  const isRight = oi === item.correct;
                  return (
                    <button
                      key={oi}
                      type="button"
                      onClick={() => {
                        setAns((prev) => ({ ...prev, [qi]: oi }));
                        setSubmitted(false);
                      }}
                      className={`w-full rounded border px-2.5 py-1.5 text-left text-[11px] font-semibold transition cursor-pointer ${
                        submitted
                          ? isRight
                            ? 'border-emerald-500 bg-emerald-50 font-bold text-emerald-950'
                            : picked
                              ? 'border-rose-500 bg-rose-50 text-rose-900'
                              : 'border-slate-200 bg-white text-slate-500'
                          : picked
                            ? 'border-sky-600 bg-sky-700 text-white'
                            : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
                      }`}
                    >
                      {uiT(opt)}
                    </button>
                  );
                })}
              </div>
              {submitted && (
                <div className="rounded bg-white p-2 text-[11px] text-slate-700 border border-slate-200">
                  <strong>{uiT('เฉลย:')}</strong> {uiT(item.exp)}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleSubmit}
              className="rounded-lg bg-sky-700 px-4 py-2 text-xs sm:text-sm font-bold text-white hover:bg-sky-700 shadow-xs cursor-pointer"
            >
              {uiT('ตรวจคำตอบ Workshop Module 2')}
            </button>
            {submitted && (
              <button
                type="button"
                onClick={() => setShowStepSolution((v) => !v)}
                className="rounded-lg border border-amber-400 bg-amber-50 px-3.5 py-2 text-xs sm:text-sm font-extrabold text-amber-950 hover:bg-amber-100 transition cursor-pointer"
              >
                {showStepSolution ? uiT('ซ่อนเฉลยวิธีคิดทีละขั้น') : uiT('ดูเฉลยวิธีคิดทีละขั้น')}
              </button>
            )}
          </div>
          {submitted && (
            <span className={`text-xs font-bold ${quizScore >= 3 ? 'text-emerald-700' : 'text-amber-700'}`}>
              {quizScore >= 3 ? uiT('✓ ผ่านเกณฑ์ Workshop (≥ 3/4 ข้อ)!') : uiT('ลองทบทวนตัวเลขบน Dashboard อีกครั้งนะคะ')}
            </span>
          )}
        </div>

        {/* Step-by-Step Solution Panel */}
        {submitted && showStepSolution && (
          <div className="rounded-xl border border-amber-300 bg-amber-50/70 p-4 space-y-3 text-xs text-slate-800">
            <div className="font-extrabold text-sm text-amber-950 border-b border-amber-200 pb-1.5">
              {uiT('เฉลยวิธีคิดทีละขั้น (Step-by-step Engineering Solution)')}
            </div>

            <div className="space-y-1">
              <div className="font-bold text-slate-900">
                {uiT('ขั้นที่ 1: คำนวณภาพรวมทั้งหมด (n = 50 ชิ้น) — ตัวอย่างว่าใช้ไม่ได้เพราะมี Special Cause')}
              </div>
              <div className="font-mono bg-white rounded border border-amber-200 p-2">
                {uiT('x̄ = 20.0102 mm, s = 0.0356 mm → Z_USL = (20.10 − 20.0102)/0.0356 = +2.52 (หางบน 0.59%), Z_LSL = (19.90 − 20.0102)/0.0356 = −3.10 (หางล่าง 0.10%) → รวมหางบน 0.59% + หางล่าง 0.10% ≈ 0.68% (เมื่อคำนวณจากค่า Z เต็มไม่ปัดก่อนจะได้ ≈ 6,808 PPM)')}
              </div>
              <div className="text-rose-800 font-semibold">
                {uiT('*หมายเหตุวิศวกรรม: ค่า 0.68% นี้เป็น “ตัวอย่างว่าใช้ไม่ได้” เนื่องจากชุดข้อมูล n=50 มี Special Cause (SG-09) และไม่เป็น Normal (Shapiro-Wilk p = 0.0005)')}
              </div>
            </div>

            <div className="space-y-1">
              <div className="font-bold text-slate-900">
                {uiT('ขั้นที่ 2: ชี้เป้า Special Cause ราย Subgroup (SG-01 ถึง SG-10)')}
              </div>
              <div className="bg-white rounded border border-amber-200 p-2">
                {uiT('กลุ่ม SG-01 ถึง SG-08 และ SG-10 มีค่าเฉลี่ย X̄ เกาะอยู่ที่')} <span className="font-mono font-bold">19.994–20.004 mm</span> {uiT('แต่ที่เวลา 16:00 น. (')}<span className="font-mono font-bold text-rose-700">SG-09</span>{uiT(') ค่าเฉลี่ยพุ่งขึ้นไปถึง')} <span className="font-mono font-bold text-rose-700">20.094 mm</span> {uiT('และพบชิ้นงานจริงทะลุ USL 2 ชิ้น (20.11, 20.12 mm)')}
              </div>
            </div>

            <div className="space-y-1">
              <div className="font-bold text-slate-900">
                {uiT('ขั้นที่ 3: วิเคราะห์ Baseline ช่วงเสถียร (ตัด SG-09 ออก เหลือ n = 45 ชิ้น) & กฎ CLT')}
              </div>
              <div className="font-mono bg-white rounded border border-amber-200 p-2">
                {uiT('x̄ = 20.0009 mm, s = 0.0220 mm → Z_USL = +4.50, Z_LSL = −4.58 → คาดการณ์ของเสียสองด้าน ≈ 5.8 PPM (0.0006%) (ค่าประมาณจากแบบจำลอง Normal, n=45, คำนวณจากค่า Z ไม่ปัดก่อน: หางบน 3.4 PPM + หางล่าง 2.3 PPM) • Standard Error: σ_x̄ = s / √5 = 0.0220 / 2.2361 = 0.0099 mm')}
              </div>
            </div>

            <div className="space-y-1">
              <div className="font-bold text-slate-900">
                {uiT('ขั้นที่ 4: คำนวณพารามิเตอร์ Attribute (Binomial & Poisson จาก n = 50 ชิ้น)')}
              </div>
              <div className="font-mono bg-white rounded border border-amber-200 p-2">
                Binomial Defective Rate: p̂ = 4 / 50 = 0.08 (8.0%) • Poisson Defect Rate: λ̂ = 9 / 50 = 0.18 defects/part
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
