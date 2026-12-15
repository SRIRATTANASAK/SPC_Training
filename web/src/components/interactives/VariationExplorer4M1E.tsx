import { uiT } from '../../lib/uiI18n';
import { useLang } from '../../lib/langContext';
import React, { useMemo, useState } from 'react';
import { progressStore } from '../../lib/storage';

// Abramowitz & Stegun erf approximation for normal tail defect rate
function erfApprox(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const y =
    1 -
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t) *
      Math.exp(-ax * ax);
  return sign * y;
}

function normalCdf(x: number, mean: number, sd: number): number {
  return 0.5 * (1 + erfApprox((x - mean) / (sd * Math.SQRT2)));
}

export const VariationExplorer4M1E: React.FC = () => {
  const lang = useLang();
  const L = (th: string, en: string) => (lang === 'en' ? en : th);

  const [material, setMaterial] = useState<'Lot-1' | 'Lot-2'>('Lot-1');
  const [machine, setMachine] = useState<'MC-A' | 'MC-B'>('MC-A');
  const [method, setMethod] = useState<'Std' | 'NonStd'>('Std');
  const [man, setMan] = useState<'Trained' | 'New'>('Trained');
  const [measurement, setMeasurement] = useState<'Cal' | 'Drift'>('Cal');
  const [environment, setEnvironment] = useState<'Day' | 'Hot'>('Day');
  const [changes, setChanges] = useState(0);

  const stats = useMemo(() => {
    let mean = 50.0;
    let sd = 0.015;
    const causes: Array<{ th: string; en: string }> = [];

    if (material === 'Lot-2') {
      sd += 0.012;
      causes.push({
        th: 'Material (วัตถุดิบ Lot-2): ความแข็งวัตถุดิบไม่สม่ำเสมอ เพิ่ม SD +0.012 mm',
        en: 'Material (Lot-2): Inconsistent material hardness adds SD +0.012 mm',
      });
    }
    if (machine === 'MC-B') {
      mean += 0.03;
      sd += 0.015;
      causes.push({
        th: 'Machine (เครื่องจักร MC-B): มีดกลึง/แกนหมุนสึกหรอ ทำให้ Mean เลื่อน +0.030 mm และ SD เพิ่ม +0.015 mm',
        en: 'Machine (MC-B): Tool/spindle wear shifts Mean +0.030 mm and adds SD +0.015 mm',
      });
    }
    if (method === 'NonStd') {
      mean += 0.012;
      sd += 0.008;
      causes.push({
        th: 'Method (วิธีการทำงาน): ปรับ Feed/Speed ไม่ตรงมาตรฐาน ขยับ Mean +0.012 mm และเพิ่ม SD +0.008 mm',
        en: 'Method (Non-Std): Off-standard Feed/Speed shifts Mean +0.012 mm and adds SD +0.008 mm',
      });
    }
    if (man === 'New') {
      sd += 0.01;
      causes.push({
        th: 'Man (พนักงาน): ความชำนาญในการจับยึดชิ้นงานยังไม่สม่ำเสมอ เพิ่ม SD +0.010 mm',
        en: 'Man (New Operator): Inconsistent clamping technique adds SD +0.010 mm',
      });
    }
    if (measurement === 'Drift') {
      mean -= 0.015;
      sd += 0.006;
      causes.push({
        th: 'Measurement (ระบบการวัด): เกจวัดขาดการสอบเทียบ เกิดค่า Bias −0.015 mm และเพิ่มความคลาดเคลื่อน +0.006 mm',
        en: 'Measurement (Uncalibrated): Uncalibrated gage adds −0.015 mm bias and +0.006 mm error',
      });
    }
    if (environment === 'Hot') {
      mean += 0.015;
      causes.push({
        th: 'Environment (สภาพแวดล้อม): อุณหภูมิโรงงานสูงทำให้โลหะขยายตัว Mean เลื่อน +0.015 mm',
        en: 'Environment (High Temp): Shop-floor heat expands metal, shifting Mean +0.015 mm',
      });
    }
    if (causes.length === 0) {
      causes.push({
        th: 'สภาวะมาตรฐาน (Baseline): ทั้ง 6 ปัจจัย 5M1E อยู่ในเกณฑ์ปกติ มีเพียงความแปรปรวนตามธรรมชาติอยู่กลาง Target',
        en: 'Baseline: All 6 5M1E factors are at standard settings with only natural variation centered on Target',
      });
    }

    const pLow = normalCdf(49.95, mean, sd);
    const pHigh = 1 - normalCdf(50.05, mean, sd);
    const defectRate = Math.max(0, Math.min(100, (pLow + pHigh) * 100));
    return { mean, sd, defectRate, causes };
  }, [material, machine, method, man, measurement, environment]);

  const updateFactor = (fn: () => void) => {
    fn();
    setChanges((c) => {
      const next = c + 1;
      if (next >= 2) {
        const cur = progressStore.load();
        progressStore.save({
          var_lesson_scores: { ...cur.var_lesson_scores, L1: Math.max(cur.var_lesson_scores.L1, 5) },
        });
      }
      return next;
    });
  };

  // SVG normal curve mapping [49.88..50.16]
  const pathD = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 60; i++) {
      const xVal = 49.88 + (i / 60) * 0.28;
      const z = (xVal - stats.mean) / stats.sd;
      const pdf = Math.exp(-0.5 * z * z) / (stats.sd * Math.sqrt(2 * Math.PI));
      const px = 20 + (i / 60) * 440;
      const py = 140 - Math.min(pdf * 3.8, 118);
      pts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [stats]);

  const factors = [
    {
      key: 'material',
      label: L('1. วัตถุดิบ (Material)', '1. Material'),
      options: [
        { id: 'Lot-1', active: material === 'Lot-1', text: L('Lot-1 ปกติ', 'Lot-1 Normal'), onSelect: () => updateFactor(() => setMaterial('Lot-1')) },
        { id: 'Lot-2', active: material === 'Lot-2', text: L('Lot-2 แข็งต่างกัน', 'Lot-2 Hard'), onSelect: () => updateFactor(() => setMaterial('Lot-2')) },
      ],
    },
    {
      key: 'machine',
      label: L('2. เครื่องจักร (Machine)', '2. Machine'),
      options: [
        { id: 'MC-A', active: machine === 'MC-A', text: L('MC-A ปกติ', 'MC-A New'), onSelect: () => updateFactor(() => setMachine('MC-A')) },
        { id: 'MC-B', active: machine === 'MC-B', text: L('MC-B สึกหรอ', 'MC-B Worn'), onSelect: () => updateFactor(() => setMachine('MC-B')) },
      ],
    },
    {
      key: 'method',
      label: L('3. วิธีการทำงาน (Method)', '3. Method'),
      options: [
        { id: 'Std', active: method === 'Std', text: L('ตามมาตรฐาน SOP', 'Standard SOP'), onSelect: () => updateFactor(() => setMethod('Std')) },
        { id: 'NonStd', active: method === 'NonStd', text: L('ปรับ Feed/Speed เอง', 'Off-Std Feed'), onSelect: () => updateFactor(() => setMethod('NonStd')) },
      ],
    },
    {
      key: 'man',
      label: L('4. พนักงาน (Man)', '4. Man'),
      options: [
        { id: 'Trained', active: man === 'Trained', text: L('ชำนาญงาน', 'Trained'), onSelect: () => updateFactor(() => setMan('Trained')) },
        { id: 'New', active: man === 'New', text: L('พนักงานใหม่', 'New Operator'), onSelect: () => updateFactor(() => setMan('New')) },
      ],
    },
    {
      key: 'measurement',
      label: L('5. ระบบการวัด (Measurement)', '5. Measurement'),
      options: [
        { id: 'Cal', active: measurement === 'Cal', text: L('สอบเทียบแล้ว', 'Calibrated'), onSelect: () => updateFactor(() => setMeasurement('Cal')) },
        { id: 'Drift', active: measurement === 'Drift', text: L('เกจเพี้ยน (Bias)', 'Drifted Gage'), onSelect: () => updateFactor(() => setMeasurement('Drift')) },
      ],
    },
    {
      key: 'environment',
      label: L('6. สภาพแวดล้อม (Environment)', '6. Environment'),
      options: [
        { id: 'Day', active: environment === 'Day', text: L('อุณหภูมิคงที่ 25°C', 'Controlled 25°C'), onSelect: () => updateFactor(() => setEnvironment('Day')) },
        { id: 'Hot', active: environment === 'Hot', text: L('ร้อน/เปลี่ยนกะ 35°C', 'Hot Shift 35°C'), onSelect: () => updateFactor(() => setEnvironment('Hot')) },
      ],
    },
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            {L('5M1E Variation Explorer (จำลองผลกระทบ 6 ปัจจัยต่ออัตราของเสีย)', '5M1E Variation Explorer (6-Factor Impact on Defect Rate)')}
          </h3>
          <span className="rounded bg-amber-100 border border-amber-200 px-2 py-0.5 text-[11px] font-semibold text-amber-800 whitespace-nowrap">
            {L('ตัวเลขสมมติเพื่อการสอน', 'Illustrative teaching data')}
          </span>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
          {uiT('ทดลองเปลี่ยนปัจจัย: {0}/2', changes)}{changes >= 2 ? uiT(' ✓ ผ่านเกณฑ์ (+5 pts)') : ''}
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-3">
        {factors.map((f) => (
          <div key={f.key} className="rounded-lg bg-slate-50 p-2 border border-slate-200">
            <div className="text-[11px] font-bold text-slate-700 mb-1">{f.label}</div>
            <div className="flex gap-1.5">
              {f.options.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={opt.active}
                  onClick={opt.onSelect}
                  className={`flex-1 rounded-md px-1.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                    opt.active
                      ? 'bg-sky-700 text-white shadow-2xs'
                      : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {opt.text}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 items-center">
        <svg viewBox="0 0 480 165" className="w-full max-h-[195px] rounded-lg border border-slate-200 bg-slate-50">
          <line x1="20" y1="140" x2="460" y2="140" stroke="#94a3b8" strokeWidth="1.5" />
          {/* LSL=49.95, Target=50.00, USL=50.05 */}
          <line x1="130" y1="15" x2="130" y2="140" stroke="#dc2626" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="208" y1="15" x2="208" y2="140" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="287" y1="15" x2="287" y2="140" stroke="#dc2626" strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="130" y="155" textAnchor="middle" className="fill-rose-700 text-[10px] font-bold">LSL 49.95</text>
          <text x="208" y="155" textAnchor="middle" className="fill-sky-700 text-[10px] font-bold">50.00</text>
          <text x="287" y="155" textAnchor="middle" className="fill-rose-700 text-[10px] font-bold">USL 50.05</text>
          <path d={pathD} fill="none" stroke="#1e40af" strokeWidth="3" />
        </svg>

        <div className="space-y-2">
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg bg-sky-50 p-2 border border-sky-200">
              <div className="text-[11px] text-slate-600">Mean</div>
              <div className="text-sm sm:text-base font-bold text-slate-900">{stats.mean.toFixed(3)} mm</div>
            </div>
            <div className="rounded-lg bg-sky-50 p-2 border border-sky-200">
              <div className="text-[11px] text-slate-600">SD (σ)</div>
              <div className="text-sm sm:text-base font-bold text-slate-900">{stats.sd.toFixed(3)} mm</div>
            </div>
            <div
              className={`rounded-lg p-2 border ${
                stats.defectRate > 3 ? 'bg-rose-50 border-rose-300' : 'bg-emerald-50 border-emerald-200'
              }`}
            >
              <div className="text-[11px] text-slate-600">{L('อัตราของเสีย', 'Defect Rate')}</div>
              <div className={`text-sm sm:text-base font-bold ${stats.defectRate > 3 ? 'text-rose-700' : 'text-emerald-700'}`}>
                {stats.defectRate.toFixed(1)}%
              </div>
            </div>
          </div>
          <ul className="space-y-1 text-xs text-slate-700 bg-slate-50 rounded-lg p-2 border border-slate-200 max-h-[120px] overflow-y-auto">
            {stats.causes.map((c, idx) => (
              <li key={idx}>• {L(c.th, c.en)}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
