import React, { useId, useState } from 'react';
import { uiT } from '../../lib/uiI18n';

/* shared normal-curve helpers (no external chart library) */
const erf = (x: number) => {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t) * Math.exp(-ax * ax);
  return sign * y;
};
const phi = (z: number) => 0.5 * (1 + erf(z / Math.SQRT2));
const fmtPpm = (v: number) => (v >= 100 ? Math.round(v).toLocaleString('en-US') : v >= 1 ? v.toFixed(1) : v.toFixed(2));

/* 1. M4L2-S04: Interactive VOP-Inside-VOC Explorer (REVIEW-2026-12-06 batch 2 #17: Normal graph + results on one page) */
export const VopInsideVocExplorer: React.FC = () => {
  const [sigma, setSigma] = useState(0.05);
  const [mean, setMean] = useState(10.0);
  const uid = useId().replace(/:/g, '');
  const lsl = 9.7;
  const usl = 10.3;
  const vopWidth = 6 * sigma;
  const vocWidth = usl - lsl;
  const cpk = Math.min((usl - mean) / (3 * sigma), (mean - lsl) / (3 * sigma));
  const fits = mean - 3 * sigma >= lsl - 1e-9 && mean + 3 * sigma <= usl + 1e-9;
  const toleranceUsed = (vopWidth / vocWidth) * 100;
  const below = phi((lsl - mean) / sigma);
  const above = 1 - phi((usl - mean) / sigma);
  const outPpm = (below + above) * 1e6;
  const within = (1 - below - above) * 100;

  // graph geometry (viewBox 360 × 200, shape scaled so the peak always fills the frame; areas keep their proportion)
  const W = 360;
  const x0 = 9.3;
  const x1 = 10.7;
  const X = (v: number) => 10 + ((v - x0) / (x1 - x0)) * (W - 20);
  const base = 150;
  const top = 44;
  const pdf = (v: number) => Math.exp(-0.5 * ((v - mean) / sigma) ** 2);
  const pts = Array.from({ length: 141 }, (_, i) => {
    const v = x0 + ((x1 - x0) * i) / 140;
    return `${X(v).toFixed(1)},${(base - (base - top) * pdf(v)).toFixed(1)}`;
  });
  const areaPath = `M ${X(x0)},${base} L ${pts.join(' L ')} L ${X(x1)},${base} Z`;
  const verdict = fits ? uiT('VOP อยู่ใน VOC (Cpk(AIAG) = {0})', cpk.toFixed(2)) : uiT('VOP ล้น VOC! (Cpk(AIAG) = {0})', cpk.toFixed(2));
  const verdictTone = fits && cpk >= 1.67 ? 'bg-emerald-100 text-emerald-800' : fits ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800';

  return (
    <div className="space-y-3 rounded-xl border border-sky-500/40 bg-slate-50 p-3 sm:p-4" data-explorer="vop-voc">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-sm font-bold text-sky-700">VOP-Inside-VOC Explorer (LSL = 9.70, USL = 10.30)</h4>
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${verdictTone}`} data-verdict>{verdict}</span>
      </div>
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        <div className="min-w-0 rounded-lg border border-slate-200 bg-white p-2 lg:col-span-7">
          <svg viewBox={`0 0 ${W} 216`} className="mx-auto block h-auto w-full max-w-md" role="img" data-normal-graph>
            <title>{uiT('กราฟ Normal Distribution ของกระบวนการเทียบกับขอบเขต LSL และ USL แสดงพื้นที่ที่หลุดสเปกเป็นสีแดง')}</title>
            <defs>
              <clipPath id={`${uid}-lo`}><rect x="0" y="0" width={X(lsl)} height="216" /></clipPath>
              <clipPath id={`${uid}-mid`}><rect x={X(lsl)} y="0" width={X(usl) - X(lsl)} height="216" /></clipPath>
              <clipPath id={`${uid}-hi`}><rect x={X(usl)} y="0" width={W - X(usl)} height="216" /></clipPath>
            </defs>
            <path d={areaPath} fill="rgba(14,165,233,0.30)" clipPath={`url(#${uid}-mid)`} />
            <path d={areaPath} fill="rgba(225,29,72,0.55)" clipPath={`url(#${uid}-lo)`} />
            <path d={areaPath} fill="rgba(225,29,72,0.55)" clipPath={`url(#${uid}-hi)`} />
            <polyline points={pts.join(' ')} fill="none" stroke="#0f172a" strokeWidth="2" />
            <line x1="6" x2={W - 6} y1={base} y2={base} stroke="#94a3b8" />
            {[
              { v: lsl, label: 'LSL', anchor: 'end' as const },
              { v: usl, label: 'USL', anchor: 'start' as const },
            ].map((l) => (
              <g key={l.label}>
                <line x1={X(l.v)} x2={X(l.v)} y1="24" y2={base} stroke="#e11d48" strokeWidth="2" />
                <text x={X(l.v) + (l.anchor === 'end' ? -4 : 4)} y="34" textAnchor={l.anchor} fontSize="14" fontWeight="700" fill="#be123c">{l.label} {l.v.toFixed(2)}</text>
              </g>
            ))}
            <line x1={X(mean)} x2={X(mean)} y1={top - 6} y2={base} stroke="#047857" strokeDasharray="4 3" strokeWidth="1.5" />
            <text x={X(mean)} y={top - 10} textAnchor="middle" fontSize="14" fontWeight="700" fill="#047857">μ = {mean.toFixed(2)}</text>
            {/* VOC bracket and VOP bracket */}
            <line x1={X(lsl)} x2={X(usl)} y1={base + 16} y2={base + 16} stroke="#be123c" strokeWidth="3" />
            <text x={(X(lsl) + X(usl)) / 2} y={base + 32} textAnchor="middle" fontSize="14" fontWeight="700" fill="#be123c">VOC = USL − LSL = {vocWidth.toFixed(2)}</text>
            <line x1={X(mean - 3 * sigma)} x2={X(mean + 3 * sigma)} y1={base + 40} y2={base + 40} stroke="#0369a1" strokeWidth="3" />
            <text x={X(mean)} y={base + 56} textAnchor="middle" fontSize="14" fontWeight="700" fill="#0369a1">VOP = 6σ = {vopWidth.toFixed(3)}</text>
          </svg>
          <p className="px-1 text-[11px] leading-relaxed text-slate-600 sm:text-xs">{uiT('พื้นที่สีแดง = ชิ้นงานที่หลุด LSL/USL · สีฟ้า = อยู่ในสเปก (ปรับสเกลแนวตั้งให้เห็นรูปร่าง พื้นที่รวมใต้กราฟเท่ากับ 100% เสมอ)')}</p>
        </div>
        <div className="min-w-0 space-y-3 lg:col-span-5">
          <div className="space-y-2.5 text-xs">
            <label className="block">
              <span className="font-medium text-slate-700">{uiT('ค่าเฉลี่ย X̄ = {0}', mean.toFixed(2))}</span>
              <input type="range" min="9.75" max="10.25" step="0.01" value={mean} aria-label={uiT('ปรับค่าเฉลี่ย X̄ ของกระบวนการ')} onChange={(e) => setMean(parseFloat(e.target.value))} className="w-full accent-sky-600" />
            </label>
            <label className="block">
              <span className="font-medium text-slate-700">{uiT('ความแปรปรวน σ = {0} (6σ = {1})', sigma.toFixed(3), vopWidth.toFixed(3))}</span>
              <input type="range" min="0.02" max="0.14" step="0.005" value={sigma} aria-label={uiT('ปรับค่าเบี่ยงเบนมาตรฐาน σ ของกระบวนการ')} onChange={(e) => setSigma(parseFloat(e.target.value))} className="w-full accent-indigo-600" />
            </label>
          </div>
          <div className="grid grid-cols-2 gap-2 text-center text-xs" data-results>
            <div className="rounded-lg border border-slate-200 bg-white p-2">
              <div className="text-slate-500">% Tolerance Used</div>
              <div className="text-lg font-extrabold text-sky-700">{toleranceUsed.toFixed(1)}%</div>
              <div className="text-[11px] text-slate-500">= 6σ / (USL − LSL) × 100%</div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2">
              <div className="text-slate-500">Cpk(AIAG)</div>
              <div className="text-lg font-extrabold text-indigo-700">{cpk.toFixed(2)}</div>
              <div className="text-[11px] text-slate-500">{uiT('เกณฑ์โรงงาน 1.67 / 1.50')}</div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2">
              <div className="text-slate-500">{uiT('อยู่ในสเปก')}</div>
              <div className="text-lg font-extrabold text-emerald-700">{within.toFixed(2)}%</div>
            </div>
            <div className="rounded-lg border border-rose-200 bg-rose-50 p-2">
              <div className="text-rose-700">{uiT('หลุดสเปก (PPM)')}</div>
              <div className="text-lg font-extrabold text-rose-700">{fmtPpm(outPpm)}</div>
              <div className="text-[11px] text-rose-700">{uiT('ต่ำกว่า LSL {0} · เกิน USL {1}', fmtPpm(below * 1e6), fmtPpm(above * 1e6))}</div>
            </div>
          </div>
        </div>
      </div>
      <div className="rounded-lg border border-slate-200 bg-white p-2.5 text-xs text-slate-600">
        VOC Width = <strong>{vocWidth.toFixed(2)}</strong> | VOP Width (6σ) = <strong>{vopWidth.toFixed(3)}</strong> | {uiT('ช่วงกระบวนการ')}: [{(mean - 3 * sigma).toFixed(2)}, {(mean + 3 * sigma).toFixed(2)}]
      </div>
    </div>
  );
};

/* 2. M4L3-S07: Interactive Cp vs Cpk Live Playground (REVIEW-2026-12-06 batch 2 #23: presentation only — formulas unchanged) */
export const CpVsCpkPlayground: React.FC = () => {
  const [usl, setUsl] = useState(10.3);
  const [lsl, setLsl] = useState(9.7);
  const [mean, setMean] = useState(10.05);
  const [sigma, setSigma] = useState(0.05);

  const cp = (usl - lsl) / (6 * sigma);
  const cpk = Math.min((usl - mean) / (3 * sigma), (mean - lsl) / (3 * sigma));
  // the same two terms that make up Cpk, shown separately
  const cpu = (usl - mean) / (3 * sigma);
  const cpl = (mean - lsl) / (3 * sigma);
  const cpkRounded = Math.round(cpk * 100) / 100;
  const aiag = cpkRounded >= 1.67;
  const jedec = cpkRounded >= 1.5;
  const gap = cp - cpk;
  const needCenter = cp >= 1.5 && cpkRounded < 1.5;
  const reading = uiT(
    cpkRounded < 1.5
      ? needCenter
        ? 'Cp สูงแต่ Cpk(AIAG) ต่ำ — ความกว้างผ่าน แต่ค่าเฉลี่ยเบี่ยงจากกึ่งกลาง ต้องจัด Center'
        : 'ทั้ง Cp และ Cpk(AIAG) ต่ำ — ต้องลดความแปรปรวน (σ) ก่อน'
      : gap > 0.005
        ? 'Cpk(AIAG) ผ่านเกณฑ์ แต่ยังต่ำกว่า Cp — จัด Center ให้ใกล้กึ่งกลางจะได้ค่าเพิ่ม'
        : 'Cp = Cpk(AIAG) — ค่าเฉลี่ยอยู่กึ่งกลางพอดี'
  );
  const side = uiT(cpu < cpl ? 'ฝั่ง USL (Cpu)' : cpl < cpu ? 'ฝั่ง LSL (Cpl)' : 'สมดุลทั้งสองฝั่ง');

  // sketch of the curve between the limits (viewBox 360 × 120)
  const W = 360;
  const span = Math.max(usl - lsl, 0.01);
  const x0 = lsl - span * 0.3;
  const x1 = usl + span * 0.3;
  const X = (v: number) => 8 + ((v - x0) / (x1 - x0)) * (W - 16);
  const pdf = (v: number) => Math.exp(-0.5 * ((v - mean) / sigma) ** 2);
  const pts = Array.from({ length: 121 }, (_, i) => {
    const v = x0 + ((x1 - x0) * i) / 120;
    return `${X(v).toFixed(1)},${(98 - 70 * pdf(v)).toFixed(1)}`;
  }).join(' ');

  const tile = (label: string, v: number, tone: string, hint: string) => (
    <div className={`rounded-lg border p-2.5 text-center ${tone}`} data-metric={label}>
      <div className="text-[11px] font-semibold text-slate-500">{label}</div>
      <div className="text-xl font-extrabold">{v.toFixed(2)}</div>
      <div className="text-[11px] text-slate-500">{hint}</div>
    </div>
  );

  return (
    <div className="space-y-3 rounded-xl border border-indigo-500/40 bg-slate-50 p-3 sm:p-4" data-playground="cp-cpk">
      <h4 className="text-sm font-bold text-indigo-700">Cp vs Cpk(AIAG) Live Playground</h4>
      <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
        <label className="block">
          <span className="text-slate-600">LSL</span>
          <input type="number" step="0.05" value={lsl} aria-label={uiT('ขอบล่างของสเปก LSL')} onChange={(e) => setLsl(parseFloat(e.target.value) || 0)} className="mt-1 w-full rounded border bg-white px-2 py-1" />
        </label>
        <label className="block">
          <span className="text-slate-600">USL</span>
          <input type="number" step="0.05" value={usl} aria-label={uiT('ขอบบนของสเปก USL')} onChange={(e) => setUsl(parseFloat(e.target.value) || 0)} className="mt-1 w-full rounded border bg-white px-2 py-1" />
        </label>
        <label className="block">
          <span className="text-slate-600">Mean (X̄)</span>
          <input type="number" step="0.01" value={mean} aria-label={uiT('ค่าเฉลี่ยของกระบวนการ X̄')} onChange={(e) => setMean(parseFloat(e.target.value) || 0)} className="mt-1 w-full rounded border bg-white px-2 py-1" />
        </label>
        <label className="block">
          <span className="text-slate-600">σ̂_within</span>
          <input type="number" step="0.005" min="0.005" value={sigma} aria-label={uiT('ค่าเบี่ยงเบนมาตรฐานภายในกลุ่ม σ̂ within')} onChange={(e) => setSigma(Math.max(0.005, parseFloat(e.target.value) || 0.01))} className="mt-1 w-full rounded border bg-white px-2 py-1" />
        </label>
      </div>
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        <div className="min-w-0 rounded-lg border border-slate-200 bg-white p-2 lg:col-span-6">
          <svg viewBox={`0 0 ${W} 128`} className="mx-auto block h-auto w-full max-w-md" role="img" data-normal-graph>
            <title>{uiT('ภาพร่างโค้ง Normal ของกระบวนการระหว่างเส้น LSL และ USL')}</title>
            <line x1="6" x2={W - 6} y1="98" y2="98" stroke="#94a3b8" />
            <polyline points={pts} fill="rgba(99,102,241,0.18)" stroke="#4338ca" strokeWidth="2" />
            {[{ v: lsl, t: 'LSL' }, { v: usl, t: 'USL' }].map((l) => (
              <g key={l.t}>
                <line x1={X(l.v)} x2={X(l.v)} y1="14" y2="98" stroke="#e11d48" strokeWidth="2" />
                <text x={X(l.v)} y="112" textAnchor="middle" fontSize="14" fontWeight="700" fill="#be123c">{l.t} {l.v.toFixed(2)}</text>
              </g>
            ))}
            <line x1={X(mean)} x2={X(mean)} y1="22" y2="98" stroke="#047857" strokeDasharray="4 3" />
            <text x={X(mean)} y="16" textAnchor="middle" fontSize="14" fontWeight="700" fill="#047857">X̄ = {mean.toFixed(2)}</text>
          </svg>
          <p className="px-1 text-[11px] text-slate-600 sm:text-xs" data-looking>
            {uiT('กำลังดู: Cp วัดความกว้างสเปกเทียบ 6σ̂ (ไม่สนตำแหน่ง Mean) · Cpk(AIAG) = min(Cpu, Cpl) วัดฝั่งที่ใกล้ขอบสเปกที่สุด — ตอนนี้ฝั่งที่จำกัดคือ')} <strong>{side}</strong>
          </p>
        </div>
        <div className="min-w-0 space-y-2 lg:col-span-6">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" data-metrics>
            {tile('Cp', cp, 'border-indigo-300 bg-white text-indigo-700', uiT('ศักยภาพ (ไม่ดู Mean)'))}
            {tile('Cpk(AIAG)', cpk, 'border-sky-400 bg-sky-50 text-sky-700', '= min(Cpu, Cpl)')}
            {tile('Cpu', cpu, 'border-slate-200 bg-white text-slate-800', '(USL − X̄) / 3σ')}
            {tile('Cpl', cpl, 'border-slate-200 bg-white text-slate-800', '(X̄ − LSL) / 3σ')}
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2" data-badges>
            <div className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold ${aiag ? 'border-emerald-400 bg-emerald-50 text-emerald-800' : 'border-rose-400 bg-rose-50 text-rose-800'}`} data-badge="aiag">
              {uiT('AIAG ≥ 1.67 (ยานยนต์/ทั่วไป): {0}', uiT(aiag ? 'ใช้ได้' : 'ต้องจัด Center / ลด σ'))}
            </div>
            <div className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold ${jedec ? 'border-emerald-400 bg-emerald-50 text-emerald-800' : 'border-rose-400 bg-rose-50 text-rose-800'}`} data-badge="jedec">
              {uiT('JEDEC ≥ 1.50 (เซมิฯ/อิเล็กทรอนิกส์): {0}', uiT(jedec ? 'ใช้ได้' : 'ต้องจัด Center / ลด σ'))}
            </div>
          </div>
          <p className="rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1.5 text-xs text-amber-900" data-reading>{reading}</p>
          <p className="text-[11px] text-slate-500">{uiT('เทียบ Cpk(AIAG) ที่ปัด 2 ตำแหน่ง ({0}) กับเกณฑ์ของโรงงาน · ตัวเลขทั้งหมดคำนวณด้วยสูตรเดิมของหน้านี้', cpkRounded.toFixed(2))}</p>
        </div>
      </div>
    </div>
  );
};

/* 3. M4L3-S08: Interactive Cp/Cpk/Pp/Ppk Diagnostic Match */
const DIAG_CASES = [
  {
    id: 1,
    clue: 'Cp = 1.90, Cpk(AIAG) = 1.85, Pp = 1.86, Cpk(JEDEC) = 1.82',
    options: ['เสถียรและอยู่กึ่งกลางสเปก', 'เครื่องดีแต่ Off-Center', 'มี Shift/Drift ระหว่างกลุ่ม'],
    answer: 0,
    explain: 'ทั้ง Cp, Cpk(AIAG), Pp, Cpk(JEDEC) ใกล้เคียงกันและสูง แปลว่านิ่งและอยู่กึ่งกลางดีมาก',
  },
  {
    id: 2,
    clue: 'Cp = 2.00, Cpk(AIAG) = 0.95, Pp = 1.95, Cpk(JEDEC) = 0.92',
    options: ['เสถียรและอยู่กึ่งกลางสเปก', 'เครื่องดีแต่ Off-Center', 'มี Shift/Drift ระหว่างกลุ่ม'],
    answer: 1,
    explain: 'Cp สูงแต่ Cpk(AIAG) ต่ำ แปลว่าความแปรปรวนแคบแต่ค่าเฉลี่ยหลุดจากจุดกึ่งกลาง (Off-Center)',
  },
  {
    id: 3,
    clue: 'Cp = 1.85, Cpk(AIAG) = 1.80, Pp = 1.10, Cpk(JEDEC) = 1.05',
    options: ['เสถียรและอยู่กึ่งกลางสเปก', 'เครื่องดีแต่ Off-Center', 'มี Shift/Drift ระหว่างกลุ่ม'],
    answer: 2,
    explain: 'Cpk(AIAG) สูงกว่า Cpk(JEDEC) มาก แปลว่าภายในกลุ่มนิ่ง แต่ระหว่างกลุ่มมี Shift/Drift',
  },
];


/* REVIEW batch 3 #24: Normal curve + LSL/USL graph drawn from the case's own Cp/Cpk/Pp numbers.
   Spec is normalised to LSL = −1, USL = +1: σ̂ = 1/(3·Cp), σ_overall = 1/(3·Pp), mean = 1 − Cpk/Cp. */
const DiagGraph: React.FC<{ clue: string }> = ({ clue }) => {
  const v = (clue.match(/[0-9.]+/g) ?? []).map(Number); // Cp, Cpk, Pp, Ppk
  const [cp, cpk, pp, ppk] = v;
  const m = 1 - cpk / cp;
  const sw = 1 / (3 * cp);
  const so = 1 / (3 * pp);
  const X = (u: number) => 180 + u * 100;
  const path = (sd: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 90; i++) {
      const u = -1.6 + (3.2 * i) / 90;
      const y = Math.exp(-0.5 * ((u - m) / sd) ** 2) * (sd ? 1 : 0);
      pts.push(`${i === 0 ? 'M' : 'L'}${X(u).toFixed(1)} ${(118 - 78 * (sw / sd) * y).toFixed(1)}`);
    }
    return pts.join(' ');
  };
  return (
    <svg viewBox="0 0 360 158" className="block h-auto w-full rounded-lg border bg-white" role="img" aria-label={uiT('กราฟ Normal และเส้นสเปก LSL USL ของเคส {0}', clue)}>
      <title>{uiT('กราฟ Normal เทียบสเปก: {0}', clue)}</title>
      <line x1="10" y1="118" x2="350" y2="118" stroke="#94a3b8" />
      <line x1={X(-1)} y1="20" x2={X(-1)} y2="118" stroke="#dc2626" strokeWidth="2" />
      <line x1={X(1)} y1="20" x2={X(1)} y2="118" stroke="#dc2626" strokeWidth="2" />
      <line x1={X(0)} y1="30" x2={X(0)} y2="118" stroke="#0ea5e9" strokeDasharray="3 3" />
      <text x={X(-1)} y="14" textAnchor="middle" fontSize="14" fontWeight="700" fill="#dc2626">LSL</text>
      <text x={X(1)} y="14" textAnchor="middle" fontSize="14" fontWeight="700" fill="#dc2626">USL</text>
      <text x={X(0)} y="132" textAnchor="middle" fontSize="14" fill="#0284c7">Target</text>
      {pp < cp * 0.9 && <path d={path(so)} fill="none" stroke="#d97706" strokeWidth="2.5" strokeDasharray="5 3" />}
      <path d={path(sw)} fill="none" stroke="#0d9488" strokeWidth="2.5" />
      <text x="8" y="152" fontSize="14" fill="#0f766e">{uiT('— σ ภายในกลุ่ม')}</text>
      {pp < cp * 0.9 && <text x="160" y="152" fontSize="14" fill="#b45309">{uiT('- - σ รวมทุกกลุ่ม (กว้างกว่า)')}</text>}
    </svg>
  );
};

export const CapabilityDiagnosticMatch: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const item = DIAG_CASES[idx];

  return (
    <div className="rounded-xl border border-amber-500/40 bg-slate-50 dark:bg-slate-900/70 p-4 space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-bold text-amber-700 dark:text-amber-700">
          {uiT('วินิจฉัยอาการกระบวนการจาก Cp / Cpk(AIAG) / Pp / Cpk(JEDEC) (ข้อ {0}/{1})', idx + 1, DIAG_CASES.length)}
        </h4>
        <button
          type="button"
          onClick={() => {
            setIdx((idx + 1) % DIAG_CASES.length);
            setSelected(null);
          }}
          className="px-2.5 py-1 rounded bg-amber-600 text-white text-xs font-semibold"
        >
          {uiT('ข้อถัดไป')}
        </button>
      </div>
      <div className="p-3 rounded-lg bg-white dark:bg-slate-100 border font-mono text-xs font-bold text-slate-800 dark:text-slate-900">
        {item.clue}
      </div>
      <div className="mx-auto w-full max-w-[520px]">
        <DiagGraph clue={item.clue} />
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
                : 'bg-white dark:bg-slate-100 border-slate-200 dark:border-slate-300'
            }`}
          >
            {uiT(opt)}
          </button>
        ))}
      </div>
      {selected !== null && (
        <div className="text-xs p-2.5 rounded-lg bg-slate-100 dark:bg-slate-100 text-slate-700 dark:text-slate-800">
          {uiT(selected === item.answer ? 'ถูกต้องค่ะ! ' : 'ยังไม่ตรงค่ะ — ')}
          {uiT(item.explain)}
        </div>
      )}
    </div>
  );
};

/* 4. M4L4-S05: Interactive Release Gate Decision Simulator (REVIEW-2026-12-06 batch 3 #29)
   Rules unchanged: target AIAG 1.67 / JEDEC 1.50, value rounded to 2 decimals, 25 subgroups.
   Verdicts: ผ่าน (release) · กัก (hold: cannot conclude yet) · ปฏิเสธ (reject: stable but below target). */
export const ReleaseGateSimulator: React.FC = () => {
  const [industry, setIndustry] = useState<'AIAG' | 'JEDEC'>('AIAG');
  const [stable, setStable] = useState(true);
  const [subgroups, setSubgroups] = useState(25);
  const [cpk, setCpk] = useState(1.72);

  const target = industry === 'AIAG' ? 1.67 : 1.5;
  const idx = industry === 'AIAG' ? 'Cpk(AIAG)' : 'Cpk(JEDEC)';
  const cpkRounded = Math.round(cpk * 100) / 100;
  const okCap = cpkRounded >= target;
  const okN = subgroups >= 25;
  const margin = cpkRounded - target;

  let verdict: 'pass' | 'hold' | 'reject' = 'pass';
  const reasons: string[] = [];
  if (!stable) {
    verdict = 'hold';
    reasons.push(uiT('Control Chart ยังไม่เสถียร (มีจุดหลุดเส้น) จึงยังสรุปความสามารถไม่ได้ ต้องหา Special Cause ก่อน'));
  } else if (!okCap) {
    verdict = 'reject';
  } else if (!okN) {
    verdict = 'hold';
  }
  reasons.push(
    okCap
      ? uiT('{0} = {1} ≥ เกณฑ์ {2} {3} (เกินเกณฑ์ {4})', idx, cpkRounded.toFixed(2), industry, target.toFixed(2), margin.toFixed(2))
      : uiT('{0} = {1} < เกณฑ์ {2} {3} (ขาดอีก {4})', idx, cpkRounded.toFixed(2), industry, target.toFixed(2), Math.abs(margin).toFixed(2))
  );
  reasons.push(
    okN
      ? uiT('กลุ่มย่อย {0} ≥ 25 เพียงพอสำหรับสรุปผลถาวร', subgroups)
      : uiT('กลุ่มย่อย {0} < 25 เป็นได้เพียงค่าเบื้องต้น (Preliminary) ต้องเก็บข้อมูลเพิ่ม', subgroups)
  );
  const next = uiT(
    verdict === 'pass'
      ? 'ลงนามปล่อยงานได้'
      : verdict === 'hold'
        ? 'กักล็อตไว้ก่อน: แก้สาเหตุ/เก็บข้อมูลเพิ่มแล้วตัดสินใหม่'
        : 'ไม่ปล่อยงาน: ทำ Containment และปรับปรุงกระบวนการก่อนศึกษาใหม่'
  );
  const tone = {
    pass: ['ผ่าน', 'border-emerald-500 bg-emerald-50 text-emerald-900', '✅'],
    hold: ['กัก', 'border-amber-500 bg-amber-50 text-amber-900', '⏸'],
    reject: ['ปฏิเสธ', 'border-rose-500 bg-rose-50 text-rose-900', '⛔'],
  }[verdict];

  return (
    <div className="min-w-0 space-y-3 rounded-xl border border-teal-500/40 bg-slate-50 p-3 sm:p-4 dark:bg-slate-900/70" data-release-gate>
      <div className="flex flex-wrap items-center gap-2 text-xs" data-release-nav>
        <span className="rounded-full border border-slate-300 bg-white px-2.5 py-1 text-slate-700">
          {uiT('← ต่อจากหน้า M4L4-S04: Cpk(JEDEC) เทียบ Cpk(AIAG)')}
        </span>
        <span className="rounded-full border border-slate-300 bg-white px-2.5 py-1 text-slate-700">
          {uiT('หน้าถัดไป → M4L4-S06: Workshop คำนวณจากข้อมูลจริง')}
        </span>
      </div>
      <h4 className="text-sm font-bold text-teal-700 dark:text-teal-700">{uiT('Release Gate: ตัดสินใจปล่อยงานจริงตามเกณฑ์โรงงาน')}</h4>
      <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-800">
        {uiT('สถานการณ์: คุณเป็นวิศวกรปล่อยงาน ล็อตรอ sign-off อยู่ ใช้ผล Process Study ที่ได้ตัดสินว่าจะ')} <strong>{uiT('ผ่าน')}</strong> {uiT('ปล่อยงาน,')} <strong>{uiT('กัก')}</strong> {uiT('ไว้ก่อน หรือ')} <strong>{uiT('ปฏิเสธ')}</strong> {uiT('ปรับค่าด้านล่างแล้วดูเหตุผลที่คำนวณได้')}
      </p>
      <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
        <label className="block">
          <span>{uiT('อุตสาหกรรม')}</span>
          <select aria-label={uiT('เลือกเกณฑ์อุตสาหกรรม')} value={industry} onChange={(e) => setIndustry(e.target.value as 'AIAG' | 'JEDEC')} className="mt-1 w-full rounded border bg-white px-2 py-1.5 dark:bg-slate-100">
            <option value="AIAG">AIAG (≥ 1.67)</option>
            <option value="JEDEC">JEDEC (≥ 1.50)</option>
          </select>
        </label>
        <label className="block">
          <span>Control Chart</span>
          <select aria-label={uiT('สถานะ Control Chart')} value={stable ? 'yes' : 'no'} onChange={(e) => setStable(e.target.value === 'yes')} className="mt-1 w-full rounded border bg-white px-2 py-1.5 dark:bg-slate-100">
            <option value="yes">{uiT('Stable (นิ่ง)')}</option>
            <option value="no">{uiT('Unstable (หลุด)')}</option>
          </select>
        </label>
        <label className="block">
          <span>{uiT('จำนวนกลุ่มย่อย')}</span>
          <input aria-label={uiT('จำนวนกลุ่มย่อย')} type="number" min="1" max="100" value={subgroups} onChange={(e) => setSubgroups(parseInt(e.target.value, 10) || 1)} className="mt-1 w-full rounded border bg-white px-2 py-1.5 dark:bg-slate-100" />
        </label>
        <label className="block">
          <span>{uiT('ค่า {0}', idx)}</span>
          <input aria-label={uiT('ค่า {0}', idx)} type="number" step="0.01" value={cpk} onChange={(e) => setCpk(parseFloat(e.target.value) || 0)} className="mt-1 w-full rounded border bg-white px-2 py-1.5 dark:bg-slate-100" />
        </label>
      </div>
      <div className={`rounded-lg border-2 p-3 ${tone[1]}`} data-verdict={verdict} aria-live="polite">
        <div className="text-base font-extrabold">
          {tone[2]} {uiT('ผลการตัดสิน: {0}', uiT(tone[0]))}
        </div>
        <ul className="mt-1.5 list-disc space-y-0.5 pl-5 text-xs leading-relaxed sm:text-sm">
          {reasons.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
        <div className="mt-1.5 text-xs font-bold sm:text-sm">{uiT('ขั้นต่อไป: {0}', next)}</div>
      </div>
    </div>
  );
};
