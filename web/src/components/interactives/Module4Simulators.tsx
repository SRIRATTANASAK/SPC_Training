import React, { useState } from 'react';

/* 1. M4L2-S04: Interactive VOP-Inside-VOC Explorer */
export const VopInsideVocExplorer: React.FC = () => {
  const [sigma, setSigma] = useState(0.05);
  const [mean, setMean] = useState(10.0);
  const lsl = 9.7;
  const usl = 10.3;
  const vopWidth = 6 * sigma;
  const vocWidth = usl - lsl;
  const cpk = Math.min((usl - mean) / (3 * sigma), (mean - lsl) / (3 * sigma));
  const fits = mean - 3 * sigma >= lsl && mean + 3 * sigma <= usl;

  return (
    <div className="rounded-xl border border-sky-500/40 bg-slate-50 dark:bg-slate-900/70 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-sm font-bold text-sky-700 dark:text-sky-300">
          VOP-Inside-VOC Explorer (LSL = 9.70, USL = 10.30)
        </h4>
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${fits && cpk >= 1.67 ? 'bg-emerald-100 text-emerald-800' : fits ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'}`}>
          {fits ? `VOP อยู่ใน VOC (Cpk = ${cpk.toFixed(2)})` : `VOP ล้น VOC! (Cpk = ${cpk.toFixed(2)})`}
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div>
          <label className="font-medium text-slate-700 dark:text-slate-300">
            ค่าเฉลี่ย X̄ = {mean.toFixed(2)}
          </label>
          <input type="range" min="9.75" max="10.25" step="0.01" value={mean} onChange={(e) => setMean(parseFloat(e.target.value))} className="w-full accent-sky-600" />
        </div>
        <div>
          <label className="font-medium text-slate-700 dark:text-slate-300">
            ความแปรปรวน σ = {sigma.toFixed(3)} (6σ = {vopWidth.toFixed(3)})
          </label>
          <input type="range" min="0.02" max="0.14" step="0.005" value={sigma} onChange={(e) => setSigma(parseFloat(e.target.value))} className="w-full accent-indigo-600" />
        </div>
      </div>
      <div className="text-xs text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 p-2.5 rounded-lg border border-slate-200 dark:border-slate-700">
        VOC Width = <strong>{vocWidth.toFixed(2)}</strong> | VOP Width (6σ) = <strong>{vopWidth.toFixed(3)}</strong> | ช่วงกระบวนการ: [{(mean - 3 * sigma).toFixed(2)}, {(mean + 3 * sigma).toFixed(2)}]
      </div>
    </div>
  );
};

/* 2. M4L3-S07: Interactive Cp vs Cpk Live Playground */
export const CpVsCpkPlayground: React.FC = () => {
  const [usl, setUsl] = useState(10.3);
  const [lsl, setLsl] = useState(9.7);
  const [mean, setMean] = useState(10.05);
  const [sigma, setSigma] = useState(0.05);

  const cp = (usl - lsl) / (6 * sigma);
  const cpk = Math.min((usl - mean) / (3 * sigma), (mean - lsl) / (3 * sigma));

  return (
    <div className="rounded-xl border border-indigo-500/40 bg-slate-50 dark:bg-slate-900/70 p-4 space-y-3">
      <h4 className="text-sm font-bold text-indigo-700 dark:text-indigo-300">
        Cp vs Cpk Live Playground
      </h4>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
        <label className="block">
          <span className="text-slate-600 dark:text-slate-300">LSL</span>
          <input type="number" step="0.05" value={lsl} onChange={(e) => setLsl(parseFloat(e.target.value) || 0)} className="mt-1 w-full rounded border px-2 py-1 bg-white dark:bg-slate-800" />
        </label>
        <label className="block">
          <span className="text-slate-600 dark:text-slate-300">USL</span>
          <input type="number" step="0.05" value={usl} onChange={(e) => setUsl(parseFloat(e.target.value) || 0)} className="mt-1 w-full rounded border px-2 py-1 bg-white dark:bg-slate-800" />
        </label>
        <label className="block">
          <span className="text-slate-600 dark:text-slate-300">Mean (X̄)</span>
          <input type="number" step="0.01" value={mean} onChange={(e) => setMean(parseFloat(e.target.value) || 0)} className="mt-1 w-full rounded border px-2 py-1 bg-white dark:bg-slate-800" />
        </label>
        <label className="block">
          <span className="text-slate-600 dark:text-slate-300">σ̂_within</span>
          <input type="number" step="0.005" min="0.005" value={sigma} onChange={(e) => setSigma(Math.max(0.005, parseFloat(e.target.value) || 0.01))} className="mt-1 w-full rounded border px-2 py-1 bg-white dark:bg-slate-800" />
        </label>
      </div>
      <div className="grid grid-cols-2 gap-3 text-center text-xs">
        <div className="p-3 rounded-lg bg-white dark:bg-slate-800 border">
          <div className="text-slate-500">Cp (Potential)</div>
          <div className="text-lg font-bold text-indigo-600">{cp.toFixed(2)}</div>
        </div>
        <div className="p-3 rounded-lg bg-white dark:bg-slate-800 border">
          <div className="text-slate-500">Cpk (Actual)</div>
          <div className="text-lg font-bold text-sky-600">{cpk.toFixed(2)}</div>
        </div>
      </div>
    </div>
  );
};

/* 3. M4L3-S08: Interactive Cp/Cpk/Pp/Ppk Diagnostic Match */
const DIAG_CASES = [
  {
    id: 1,
    clue: 'Cp = 1.90, Cpk = 1.85, Pp = 1.86, Ppk = 1.82',
    options: ['เสถียรและอยู่กึ่งกลางสเปก', 'เครื่องดีแต่ Off-Center', 'มี Shift/Drift ระหว่างกลุ่ม'],
    answer: 0,
    explain: 'ทั้ง Cp, Cpk, Pp, Ppk ใกล้เคียงกันและสูง แปลว่านิ่งและอยู่กึ่งกลางดีมาก',
  },
  {
    id: 2,
    clue: 'Cp = 2.00, Cpk = 0.95, Pp = 1.95, Ppk = 0.92',
    options: ['เสถียรและอยู่กึ่งกลางสเปก', 'เครื่องดีแต่ Off-Center', 'มี Shift/Drift ระหว่างกลุ่ม'],
    answer: 1,
    explain: 'Cp สูงแต่ Cpk ต่ำ แปลว่าความแปรปรวนแคบแต่ค่าเฉลี่ยหลุดจากจุดกึ่งกลาง (Off-Center)',
  },
  {
    id: 3,
    clue: 'Cp = 1.85, Cpk = 1.80, Pp = 1.10, Ppk = 1.05',
    options: ['เสถียรและอยู่กึ่งกลางสเปก', 'เครื่องดีแต่ Off-Center', 'มี Shift/Drift ระหว่างกลุ่ม'],
    answer: 2,
    explain: 'Cpk สูงกว่า Ppk มาก แปลว่าภายในกลุ่มนิ่ง แต่ระหว่างกลุ่มมี Shift/Drift',
  },
];

export const CapabilityDiagnosticMatch: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const item = DIAG_CASES[idx];

  return (
    <div className="rounded-xl border border-amber-500/40 bg-slate-50 dark:bg-slate-900/70 p-4 space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-bold text-amber-700 dark:text-amber-300">
          วินิจฉัยอาการกระบวนการจาก Cp / Cpk / Pp / Ppk (ข้อ {idx + 1}/{DIAG_CASES.length})
        </h4>
        <button
          type="button"
          onClick={() => {
            setIdx((idx + 1) % DIAG_CASES.length);
            setSelected(null);
          }}
          className="px-2.5 py-1 rounded bg-amber-600 text-white text-xs font-semibold"
        >
          ข้อถัดไป
        </button>
      </div>
      <div className="p-3 rounded-lg bg-white dark:bg-slate-800 border font-mono text-xs font-bold text-slate-800 dark:text-slate-100">
        {item.clue}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {item.options.map((opt, i) => (
          <button
            key={opt}
            type="button"
            onClick={() => setSelected(i)}
            className={`p-2 rounded-lg border text-xs font-medium text-left transition ${
              selected === i
                ? i === item.answer
                  ? 'bg-emerald-100 border-emerald-500 text-emerald-900'
                  : 'bg-rose-100 border-rose-500 text-rose-900'
                : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
      {selected !== null && (
        <div className="text-xs p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
          {selected === item.answer ? 'ถูกต้องค่ะ! ' : 'ยังไม่ตรงค่ะ — '}
          {item.explain}
        </div>
      )}
    </div>
  );
};

/* 4. M4L4-S05: Interactive Release Gate Decision Simulator */
export const ReleaseGateSimulator: React.FC = () => {
  const [industry, setIndustry] = useState<'AIAG' | 'JEDEC'>('AIAG');
  const [stable, setStable] = useState(true);
  const [subgroups, setSubgroups] = useState(25);
  const [cpk, setCpk] = useState(1.72);

  const target = industry === 'AIAG' ? 1.67 : 1.50;
  const cpkRounded = Math.round(cpk * 100) / 100;
  let decision = 'ผ่าน (Approve Release)';
  let color = 'bg-emerald-100 text-emerald-800 border-emerald-400';

  if (!stable) {
    decision = 'ไม่ผ่าน — Control Chart ยังไม่เสถียร ต้องแก้ Special Cause ก่อน';
    color = 'bg-rose-100 text-rose-800 border-rose-400';
  } else if (cpkRounded < target) {
    decision = `ไม่ผ่าน — ค่า ${cpkRounded.toFixed(2)} ต่ำกว่าเกณฑ์โรงงาน (${target.toFixed(2)}) ต้องทำ Containment`;
    color = 'bg-rose-100 text-rose-800 border-rose-400';
  } else if (subgroups < 25) {
    decision = `ผ่านชั่วคราว (Preliminary) — ค่า ${cpkRounded.toFixed(2)} ≥ ${target.toFixed(2)} แต่กลุ่มย่อย < 25`;
    color = 'bg-amber-100 text-amber-800 border-amber-400';
  }

  return (
    <div className="rounded-xl border border-teal-500/40 bg-slate-50 dark:bg-slate-900/70 p-4 space-y-3">
      <h4 className="text-sm font-bold text-teal-700 dark:text-teal-300">
        Release Gate Decision Simulator (เกณฑ์โรงงาน)
      </h4>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
        <label className="block">
          <span>อุตสาหกรรม</span>
          <select value={industry} onChange={(e) => setIndustry(e.target.value as 'AIAG' | 'JEDEC')} className="mt-1 w-full rounded border px-2 py-1 bg-white dark:bg-slate-800">
            <option value="AIAG">AIAG (≥ 1.67)</option>
            <option value="JEDEC">JEDEC (≥ 1.50)</option>
          </select>
        </label>
        <label className="block">
          <span>Control Chart</span>
          <select value={stable ? 'yes' : 'no'} onChange={(e) => setStable(e.target.value === 'yes')} className="mt-1 w-full rounded border px-2 py-1 bg-white dark:bg-slate-800">
            <option value="yes">Stable (นิ่ง)</option>
            <option value="no">Unstable (หลุด)</option>
          </select>
        </label>
        <label className="block">
          <span>จำนวนกลุ่มย่อย</span>
          <input type="number" min="1" max="100" value={subgroups} onChange={(e) => setSubgroups(parseInt(e.target.value, 10) || 1)} className="mt-1 w-full rounded border px-2 py-1 bg-white dark:bg-slate-800" />
        </label>
        <label className="block">
          <span>ค่า {industry === 'AIAG' ? 'Cpk' : 'Ppk'}</span>
          <input type="number" step="0.01" value={cpk} onChange={(e) => setCpk(parseFloat(e.target.value) || 0)} className="mt-1 w-full rounded border px-2 py-1 bg-white dark:bg-slate-800" />
        </label>
      </div>
      <div className={`p-3 rounded-lg border text-xs font-bold ${color}`}>
        ผลการตัดสิน: {decision}
      </div>
    </div>
  );
};
