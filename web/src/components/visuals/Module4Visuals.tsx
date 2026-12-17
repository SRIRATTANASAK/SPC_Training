import React, { useState, useEffect, useId } from 'react';
import { uiT } from '../../lib/uiI18n';
import { FONT, SvgShell } from './kit/ResponsiveSvg';
import { withBars } from './kit/SvgFigure';
import { WorkshopAnimation, type WorkshopRow } from './WorkshopAnimation';

/* 1. M4L1-S01: Stable ≠ Capable */
export const AstM4001StableVsCapable: React.FC = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    <div className="rounded-xl border border-amber-500/40 bg-amber-50/60 dark:bg-amber-950/20 p-4">
      <div className="text-xs font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-700 mb-2">
        {uiT('Stable แต่ Not Capable')}
      </div>
      <svg viewBox="0 0 280 140" className="w-full h-36">
        <line x1="20" y1="20" x2="260" y2="20" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="24" y="15" fontSize="9" fill="#ef4444">USL</text>
        <line x1="20" y1="120" x2="260" y2="120" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="24" y="132" fontSize="9" fill="#ef4444">LSL</text>
        <path d="M 30 70 Q 80 5 140 5 T 250 70" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
        <path d="M 30 70 Q 80 135 140 135 T 250 70" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
        <text x="140" y="74" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#b45309">{uiT('VOP กว้างเกิน VOC')}</text>
      </svg>
      <p className="text-xs text-slate-600 dark:text-slate-700 mt-1">
        {uiT('กระบวนการนิ่ง (In Control) แต่ความแปรปรวนกว้างเกินสเปก จึงยังมีของเสียหลุดออกนอก USL/LSL')}
      </p>
    </div>
    <div className="rounded-xl border border-emerald-500/40 bg-emerald-50/60 dark:bg-emerald-950/20 p-4">
      <div className="text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-700 mb-2">
        {uiT('Stable และ Capable')}
      </div>
      <svg viewBox="0 0 280 140" className="w-full h-36">
        <line x1="20" y1="20" x2="260" y2="20" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="24" y="15" fontSize="9" fill="#ef4444">USL</text>
        <line x1="20" y1="120" x2="260" y2="120" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="24" y="132" fontSize="9" fill="#ef4444">LSL</text>
        <path d="M 70 70 Q 105 32 140 32 T 210 70" fill="none" stroke="#10b981" strokeWidth="2.5" />
        <path d="M 70 70 Q 105 108 140 108 T 210 70" fill="none" stroke="#10b981" strokeWidth="2.5" />
        <text x="140" y="74" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#047857">{uiT('VOP อยู่สบายใน VOC')}</text>
      </svg>
      <p className="text-xs text-slate-600 dark:text-slate-700 mt-1">
        {uiT('กระบวนการนิ่งและแคบพอ ชิ้นงานทั้งหมดอยู่ภายในขอบเขตสเปกอย่างปลอดภัย')}
      </p>
    </div>
  </div>
);

/* 2. M4L1-S02: Voice of Process (VOP) */
export const AstM4003VopCurve: React.FC = () => (
  <div className="rounded-xl border border-sky-500/30 bg-slate-50 dark:bg-slate-900/60 p-4">
    <div className="text-sm font-semibold text-sky-700 dark:text-sky-700 mb-2">
      {uiT('Voice of Process (VOP): เสียงจากกระบวนการจริง (±3σ = 6σ)')}
    </div>
    <svg viewBox="0 0 360 130" className="w-full h-36">
      <line x1="30" y1="105" x2="330" y2="105" stroke="#64748b" strokeWidth="1.5" />
      <path d="M 50 105 C 100 105, 130 20, 180 20 C 230 20, 260 105, 310 105" fill="rgba(14,165,233,0.18)" stroke="#0284c7" strokeWidth="2.5" />
      <line x1="180" y1="15" x2="180" y2="105" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="3 3" />
      <text x="180" y="120" textAnchor="middle" fontSize="10" fill="#0284c7" fontWeight="bold">X̄ (Mean)</text>
      <line x1="65" y1="100" x2="65" y2="110" stroke="#0f172a" strokeWidth="1.5" />
      <text x="65" y="122" textAnchor="middle" fontSize="9" fill="#475569">-3σ</text>
      <line x1="295" y1="100" x2="295" y2="110" stroke="#0f172a" strokeWidth="1.5" />
      <text x="295" y="122" textAnchor="middle" fontSize="9" fill="#475569">+3σ</text>
      <line x1="65" y1="90" x2="295" y2="90" stroke="#0369a1" strokeWidth="1.5" />
      <text x="180" y="85" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0369a1">{uiT('ความกว้างธรรมชาติ = 6σ (99.73%)')}</text>
    </svg>
  </div>
);

/* 3. M4L1-S03: Voice of Customer (VOC) */
export const AstM4004VocSpec: React.FC = () => (
  <div className="rounded-xl border border-rose-500/30 bg-slate-50 dark:bg-slate-900/60 p-4">
    <div className="text-sm font-semibold text-rose-700 dark:text-rose-700 mb-2">
      {uiT('Voice of Customer (VOC): ขอบเขตที่ลูกค้ายอมรับได้ (LSL – Target – USL)')}
    </div>
    <svg viewBox="0 0 360 110" className="w-full h-28">
      <rect x="70" y="25" width="220" height="50" rx="6" fill="rgba(16,185,129,0.12)" stroke="#10b981" strokeWidth="1.5" />
      <line x1="70" y1="15" x2="70" y2="85" stroke="#ef4444" strokeWidth="2.5" />
      <text x="70" y="100" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#ef4444">LSL</text>
      <line x1="180" y1="15" x2="180" y2="85" stroke="#0ea5e9" strokeWidth="2" strokeDasharray="4 3" />
      <text x="180" y="100" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0ea5e9">Target (Nominal)</text>
      <line x1="290" y1="15" x2="290" y2="85" stroke="#ef4444" strokeWidth="2.5" />
      <text x="290" y="100" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#ef4444">USL</text>
      <text x="180" y="54" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#047857">Tolerance = USL − LSL</text>
    </svg>
  </div>
);

/* 4. M4L1-S04: VOP vs VOC 4-Quadrant Matrix */
export const AstM4005QuadrantMatrix: React.FC = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
    <div className="rounded-xl border border-emerald-500/40 bg-emerald-50/70 dark:bg-emerald-950/30 p-3">
      <div className="font-bold text-emerald-700 dark:text-emerald-700 text-sm">{uiT('1. Stable + Capable (เป้าหมาย)')}</div>
      <p className="text-xs text-slate-600 dark:text-slate-700 mt-1">{uiT('นิ่งและเข้าสเปก — คุมด้วย SPC ปกติ')}</p>
    </div>
    <div className="rounded-xl border border-amber-500/40 bg-amber-50/70 dark:bg-amber-950/30 p-3">
      <div className="font-bold text-amber-700 dark:text-amber-700 text-sm">2. Stable + Incapable</div>
      <p className="text-xs text-slate-600 dark:text-slate-700 mt-1">{uiT('นิ่งแต่สเปกแคบกว่า 6σ — ต้องลด Variation หรือปรับ Center')}</p>
    </div>
    <div className="rounded-xl border border-orange-500/40 bg-orange-50/70 dark:bg-orange-950/30 p-3">
      <div className="font-bold text-orange-700 dark:text-orange-700 text-sm">3. Unstable + Capable</div>
      <p className="text-xs text-slate-600 dark:text-slate-700 mt-1">{uiT('ยังเข้าสเปกแต่แกว่งไม่นิ่ง — ต้องกำจัด Special Cause ก่อน')}</p>
    </div>
    <div className="rounded-xl border border-rose-500/40 bg-rose-50/70 dark:bg-rose-950/30 p-3">
      <div className="font-bold text-rose-700 dark:text-rose-700 text-sm">{uiT('4. Unstable + Incapable (วิกฤต)')}</div>
      <p className="text-xs text-slate-600 dark:text-slate-700 mt-1">{uiT('ทั้งไม่นิ่งและหลุดสเปก — หยุดและ Containment ทันที')}</p>
    </div>
  </div>
);

/* 5. M4L3-S01: Cp (Potential Capability) */
export const AstM4008CpGraphic: React.FC = () => {
  const uid = useId().replace(/[:]/g, '');
  return (
    <div className="rounded-xl border border-indigo-500/30 bg-slate-50 dark:bg-slate-900/60 p-4">
      <div className="text-sm font-semibold text-indigo-700 dark:text-indigo-700 mb-2">
        {uiT('Cp = (USL − LSL) / 6σ̂ — วัดเฉพาะ "ความกว้าง" (ไม่สนจุดกึ่งกลาง)')}
      </div>
      <svg
        viewBox="0 0 360 160"
        className="w-full h-auto"
        role="img"
        aria-label={uiT('กราฟ Cp: ความกว้างสเปก VOC (USL − LSL) เทียบความกว้างกระบวนการ VOP (6σ̂)')}
      >
        <title>{uiT('กราฟ Cp: ความกว้างสเปก VOC (USL − LSL) เทียบความกว้างกระบวนการ VOP (6σ̂)')}</title>
        <defs>
          <marker id={`arrowRed-${uid}`} markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
            <path d="M 0 0 L 6 3 L 0 6 z" fill="#ef4444" />
          </marker>
          <marker id={`arrowPurple-${uid}`} markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
            <path d="M 0 0 L 6 3 L 0 6 z" fill="#4f46e5" />
          </marker>
        </defs>
        <line x1="40" y1="44" x2="40" y2="110" stroke="#ef4444" strokeWidth="2" />
        <text x="40" y="126" textAnchor="middle" fontSize="15" fill="#ef4444">LSL</text>
        <line x1="320" y1="44" x2="320" y2="110" stroke="#ef4444" strokeWidth="2" />
        <text x="320" y="126" textAnchor="middle" fontSize="15" fill="#ef4444">USL</text>
        <path d="M 70 110 C 110 110, 135 50, 180 50 C 225 50, 250 110, 290 110" fill="rgba(99,102,241,0.18)" stroke="#4f46e5" strokeWidth="2.5" />
        <line
          x1="40"
          y1="34"
          x2="320"
          y2="34"
          stroke="#ef4444"
          strokeWidth="1.8"
          markerStart={`url(#arrowRed-${uid})`}
          markerEnd={`url(#arrowRed-${uid})`}
        />
        <text x="180" y="22" textAnchor="middle" fontSize="15" fill="#ef4444">{uiT('VOC = USL − LSL (ความกว้างสเปก · ตัวตั้ง)')}</text>
        <line
          x1="70"
          y1="100"
          x2="290"
          y2="100"
          stroke="#4f46e5"
          strokeWidth="1.8"
          markerStart={`url(#arrowPurple-${uid})`}
          markerEnd={`url(#arrowPurple-${uid})`}
        />
        <text x="180" y="118" textAnchor="middle" fontSize="15" fill="#4f46e5">VOP = 6σ̂</text>
        <text x="180" y="145" textAnchor="middle" fontSize="15" fill="#4f46e5">{uiT('(ความกว้างกระบวนการ · ตัวหาร)')}</text>
      </svg>
      <ul className="mt-3 space-y-1.5 text-[13px] leading-snug text-slate-700 dark:text-slate-700">
        <li>
          <span className="inline-block h-0.5 w-5 align-middle bg-[#ef4444] mr-1.5" aria-hidden="true" /> {uiT('เส้นแดงตั้ง = ขอบสเปก LSL / USL (ขอบเขตที่ลูกค้ายอมรับ)')}
        </li>
        <li>
          <span className="inline-block h-0.5 w-5 align-middle bg-[#ef4444] mr-1.5" aria-hidden="true" /> {uiT('เส้นแดงนอน = VOC = USL − LSL → ความกว้างสเปก (ตัวตั้ง)')}
        </li>
        <li>
          <span className="inline-block h-0.5 w-5 align-middle bg-[#4f46e5] mr-1.5" aria-hidden="true" /> {uiT('เส้นโค้งม่วง = การกระจายตัวจริงของข้อมูลจากกระบวนการ')}
        </li>
        <li>
          <span className="inline-block h-0.5 w-5 align-middle bg-[#4f46e5] mr-1.5" aria-hidden="true" /> {uiT('เส้นม่วงนอน = VOP = 6σ̂ → ความกว้างกระบวนการ (ตัวหาร)')}
        </li>
        <li className="pt-0.5 font-semibold text-indigo-700 dark:text-indigo-700">{uiT('Cp = แดง ÷ ม่วง — ถ้าสเปกกว้างกว่ากระบวนการ Cp จะมากกว่า 1')}</li>
      </ul>
    </div>
  );
};

/* 6. M4L3-S02: Cpk Interactive (แทนเนื้อหาเดิม) */
export const AstM4009CpkInteractive: React.FC = () => {
  const [mean, setMean] = useState(10.0);
  const lsl = 9.7;
  const usl = 10.3;
  const sigma = 0.06;
  const cpu = (usl - mean) / (3 * sigma);
  const cpl = (mean - lsl) / (3 * sigma);
  const cpk = Math.min(cpu, cpl);
  const shiftPx = ((mean - 10.0) / 0.3) * 110;

  return (
    <div className="rounded-xl border border-sky-500/40 bg-slate-50 dark:bg-slate-900/70 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-sm font-bold text-sky-700 dark:text-sky-700">
          {uiT('จำลองผลของการเลื่อนจุดกึ่งกลาง (Off-Center) ต่อค่า Cpk(AIAG)')}
        </div>
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${cpk >= 1.67 ? 'bg-emerald-100 text-emerald-800' : cpk >= 1.0 ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'}`}>
          Cpk(AIAG) = {cpk.toFixed(2)}
        </span>
      </div>
      <svg viewBox="0 0 360 120" className="w-full h-32 bg-white dark:bg-slate-50 rounded-lg border border-slate-200 dark:border-slate-200">
        <line x1="40" y1="15" x2="40" y2="100" stroke="#ef4444" strokeWidth="2" />
        <text x="40" y="112" textAnchor="middle" fontSize="9" fill="#ef4444">LSL (9.70)</text>
        <line x1="320" y1="15" x2="320" y2="100" stroke="#ef4444" strokeWidth="2" />
        <text x="320" y="112" textAnchor="middle" fontSize="9" fill="#ef4444">USL (10.30)</text>
        <line x1="180" y1="15" x2="180" y2="100" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" />
        <g transform={`translate(${shiftPx}, 0)`}>
          <path d="M 110 100 C 135 100, 155 25, 180 25 C 205 25, 225 100, 250 100" fill="rgba(14,165,233,0.2)" stroke="#0284c7" strokeWidth="2.5" />
          <line x1="180" y1="25" x2="180" y2="100" stroke="#0284c7" strokeWidth="1.5" />
        </g>
      </svg>
      <div className="flex items-center gap-3">
        <label className="text-xs font-medium text-slate-700 dark:text-slate-700 whitespace-nowrap">
          {uiT('ค่าเฉลี่ย X̄ = {0}', mean.toFixed(2))}
        </label>
        <input
          type="range"
          min="9.75"
          max="10.25"
          step="0.01"
          value={mean}
          onChange={(e) => setMean(parseFloat(e.target.value))}
          className="w-full accent-sky-600"
        />
      </div>
      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        <div className="p-2 rounded bg-white dark:bg-slate-100 border border-slate-200 dark:border-slate-300">
          <div className="text-slate-500">{uiT('Cpl (ฝั่งซ้าย)')}</div>
          <div className="font-bold text-slate-800 dark:text-slate-900">{cpl.toFixed(2)}</div>
        </div>
        <div className="p-2 rounded bg-white dark:bg-slate-100 border border-slate-200 dark:border-slate-300">
          <div className="text-slate-500">{uiT('Cpu (ฝั่งขวา)')}</div>
          <div className="font-bold text-slate-800 dark:text-slate-900">{cpu.toFixed(2)}</div>
        </div>
        <div className="p-2 rounded bg-sky-50 dark:bg-sky-950/50 border border-sky-300 dark:border-sky-300">
          <div className="text-sky-600 dark:text-sky-700">Cpk(AIAG) = min(Cpl, Cpu)</div>
          <div className="font-bold text-sky-700 dark:text-sky-700">{cpk.toFixed(2)}</div>
        </div>
      </div>
    </div>
  );
};

/* 7. M4L3-S03: sigma_within vs s_overall — with a labelled example picture for each part (REVIEW-2026-12-06 batch 2 #20) */
const GROUP_OFFSETS = [-0.5, -0.2, 0, 0.25, 0.45];
const SigmaExample: React.FC<{ kind: 'within' | 'overall'; shift: boolean }> = ({ kind, shift }) => {
  const centers = shift ? [-34, -14, 4, 24, 40] : [-3, 2, -2, 3, 0];
  const unit = 22; // px of spread inside a subgroup
  const mid = 74;
  const xs = [38, 83, 128, 173, 218];
  const dots = centers.flatMap((c, gi) => GROUP_OFFSETS.map((o) => ({ x: xs[gi] + o * 12, y: mid - c - o * unit })));
  const ys = dots.map((d) => d.y);
  const top = Math.min(...ys);
  const bottom = Math.max(...ys);
  return (
    <svg viewBox="0 0 300 158" className="block h-auto w-full" role="img" data-example={kind}>
      <title>{uiT(kind === 'within' ? 'ตัวอย่าง σ within: วัดความกว้างภายในแต่ละกลุ่มย่อย แล้วเฉลี่ย' : 'ตัวอย่าง s overall: วัดความกว้างของข้อมูลทุกจุดรวมกัน รวมการเลื่อนระหว่างกลุ่ม')}</title>
      <line x1="14" y1="132" x2="286" y2="132" stroke="#94a3b8" />
      {xs.map((x, i) => (
        <text key={x} x={x} y="146" textAnchor="middle" fontSize="12" fill="#475569">{uiT('กลุ่ม {0}', i + 1)}</text>
      ))}
      {kind === 'within'
        ? xs.map((x, gi) => {
            const g = dots.slice(gi * 5, gi * 5 + 5).map((d) => d.y);
            return (
              <g key={x}>
                <line x1={x + 14} x2={x + 14} y1={Math.min(...g)} y2={Math.max(...g)} stroke="#0284c7" strokeWidth="3" />
                <line x1={x + 10} x2={x + 18} y1={Math.min(...g)} y2={Math.min(...g)} stroke="#0284c7" strokeWidth="3" />
                <line x1={x + 10} x2={x + 18} y1={Math.max(...g)} y2={Math.max(...g)} stroke="#0284c7" strokeWidth="3" />
                {gi === 0 && <text x={x + 22} y={(Math.min(...g) + Math.max(...g)) / 2 + 4} fontSize="12" fontWeight="700" fill="#0369a1">R</text>}
              </g>
            );
          })
        : (
          <g>
            <line x1="14" x2="286" y1={top} y2={top} stroke="#e11d48" strokeDasharray="4 3" />
            <line x1="14" x2="286" y1={bottom} y2={bottom} stroke="#e11d48" strokeDasharray="4 3" />
            <line x1="270" x2="270" y1={top} y2={bottom} stroke="#e11d48" strokeWidth="3" />
            <line x1="265" x2="275" y1={top} y2={top} stroke="#e11d48" strokeWidth="3" />
            <line x1="265" x2="275" y1={bottom} y2={bottom} stroke="#e11d48" strokeWidth="3" />
            <text x="262" y={(top + bottom) / 2 + 4} textAnchor="end" fontSize="12" fontWeight="700" fill="#be123c">s_overall</text>
          </g>
        )}
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r="4" fill={kind === 'within' ? '#0ea5e9' : '#f43f5e'} stroke="#fff" strokeWidth="1" />
      ))}
      <text x="150" y="14" textAnchor="middle" fontSize="12" fontWeight="700" fill={kind === 'within' ? '#0369a1' : '#be123c'}>
        {uiT(kind === 'within' ? 'วัดความกว้างภายในแต่ละกลุ่ม แล้วเฉลี่ย' : 'วัดความกว้างของทุกจุดรวมกัน')}
      </text>
    </svg>
  );
};

export const AstM4010SigmaWithinVsOverall: React.FC<{ notes?: [React.ReactNode, React.ReactNode] }> = ({ notes }) => {
  const [hasShift, setHasShift] = useState(true);
  return (
    <div className="space-y-3 rounded-xl border-2 border-amber-500/60 bg-amber-50/40 p-3 dark:bg-amber-950/20" data-asset-m4-010>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-sm font-bold text-amber-800 dark:text-amber-700">
          {uiT('จุดที่ Engineer มักงง: σ̂_within (R̄/d2) vs s_overall (รวมทุกจุด)')}
        </div>
        <button
          type="button"
          aria-label={uiT('สลับตัวอย่างข้อมูล: มีหรือไม่มี Shift ระหว่างกลุ่มย่อย')}
          onClick={() => setHasShift(!hasShift)}
          className="rounded-lg bg-amber-600 px-3 py-1 text-xs font-semibold text-white transition hover:bg-amber-700"
        >
          {uiT(hasShift ? 'จำลอง: มี Shift ระหว่างกลุ่ม' : 'จำลอง: ไม่มี Shift (นิ่ง)')}
        </button>
      </div>
      <div className="grid grid-cols-1 gap-3 text-xs md:grid-cols-2 sm:text-sm">
        <div className="min-w-0 rounded-lg border border-sky-300 bg-white p-3 dark:border-sky-300 dark:bg-white">
          <div className="mb-1 font-bold text-sky-700 dark:text-sky-700">{uiT('1. σ̂_within = R̄ / d₂ (ใช้คำนวณ Cp, Cpk(AIAG))')}</div>
          <div className="mx-auto max-w-sm"><SigmaExample kind="within" shift={hasShift} /></div>
          <p className="text-slate-600 dark:text-slate-700">
            {uiT('วัดความแปรปรวน')} <strong>{uiT('"ภายในแต่ละกลุ่มย่อย"')}</strong> {uiT('เท่านั้น จึงสะท้อนศักยภาพที่ดีที่สุดของเครื่องจักร')}
          </p>
          <div className="mt-2 font-mono font-bold text-sky-700 dark:text-sky-700">{uiT('σ̂_within ≈ 0.050 (คงที่แม้กลุ่มย่อยจะเลื่อน)')}</div>
          {notes?.[0] && <div className="mt-2 rounded-md border border-sky-200 bg-sky-50 p-2 text-slate-700" data-note="within">{notes[0]}</div>}
        </div>
        <div className="min-w-0 rounded-lg border border-rose-300 bg-white p-3 dark:border-rose-300 dark:bg-white">
          <div className="mb-1 font-bold text-rose-700 dark:text-rose-700">{uiT('2. s_overall = SD ของข้อมูลดิบทั้งหมด (ใช้คำนวณ Pp, Cpk(JEDEC))')}</div>
          <div className="mx-auto max-w-sm"><SigmaExample kind="overall" shift={hasShift} /></div>
          <p className="text-slate-600 dark:text-slate-700">
            {uiT('รวมความแปรปรวน')} <strong>{uiT('"ภายในกลุ่ม + ระหว่างกลุ่ม (Shift/Drift)"')}</strong> {uiT('ที่ลูกค้าได้รับจริง')}
          </p>
          <div className="mt-2 font-mono font-bold text-rose-700 dark:text-rose-700">
            {uiT(hasShift ? 's_overall ≈ 0.095 (ใหญ่ขึ้นเพราะมี Shift!)' : 's_overall ≈ 0.052 (ใกล้เคียง σ̂_within)')}
          </div>
          {notes?.[1] && <div className="mt-2 rounded-md border border-rose-200 bg-rose-50 p-2 text-slate-700" data-note="overall">{notes[1]}</div>}
        </div>
      </div>
    </div>
  );
};

/* 8. M4L3-S04: Pp & Ppk + นิยามโรงงาน — each case has a labelled example picture (REVIEW-2026-12-06 batch 2 #21) */
const bell = (cx: number, sd: number, h: number, base: number, x0 = 6, x1 = 294) =>
  Array.from({ length: 97 }, (_, i) => {
    const x = x0 + ((x1 - x0) * i) / 96;
    return `${x.toFixed(1)},${(base - h * Math.exp(-0.5 * ((x - cx) / sd) ** 2)).toFixed(1)}`;
  }).join(' ');
const CaseSvg: React.FC<{ kind: 'same' | 'drift' | 'offcenter' }> = ({ kind }) => (
  <svg viewBox="0 0 300 150" className="block h-auto w-full" role="img" data-case={kind}>
    <title>
      {uiT(kind === 'same' ? 'ตัวอย่าง Cpk(AIAG) ใกล้เคียง Cpk(JEDEC): เส้นโค้งภายในกลุ่มและรวมทุกจุดกว้างเท่ากัน' : kind === 'drift' ? 'ตัวอย่าง Cpk(AIAG) มากกว่า Cpk(JEDEC): ค่าเฉลี่ยของกลุ่มเลื่อนไปมา ทำให้โค้งรวมกว้างกว่าโค้งภายในกลุ่ม' : 'ตัวอย่าง Cp มากกว่า Cpk(AIAG): โค้งแคบแต่ค่าเฉลี่ยเบี้ยวเข้าใกล้ USL')}
    </title>
    <line x1="6" y1="104" x2="294" y2="104" stroke="#94a3b8" />
    <line x1="30" y1="14" x2="30" y2="104" stroke="#ef4444" strokeWidth="2" />
    <line x1="270" y1="14" x2="270" y2="104" stroke="#ef4444" strokeWidth="2" />
    <text x="30" y="120" textAnchor="middle" fontSize="12" fontWeight="700" fill="#dc2626">LSL</text>
    <text x="270" y="120" textAnchor="middle" fontSize="12" fontWeight="700" fill="#dc2626">USL</text>
    {kind === 'same' && (
      <>
        <polyline points={bell(150, 34, 70, 104)} fill="rgba(16,185,129,0.20)" stroke="#059669" strokeWidth="2.5" />
        <line x1="116" x2="184" y1="60" y2="60" stroke="#047857" strokeWidth="2" />
        <text x="150" y="26" textAnchor="middle" fontSize="12" fontWeight="700" fill="#047857">within = overall</text>
        <text x="150" y="136" textAnchor="middle" fontSize="11" fill="#334155">Cpk(AIAG) ≈ Cpk(JEDEC)</text>
      </>
    )}
    {kind === 'drift' && (
      <>
        {[110, 150, 190].map((c) => (
          <polyline key={c} points={bell(c, 22, 66, 104)} fill="none" stroke="#0284c7" strokeWidth="2" opacity="0.75" />
        ))}
        <polyline points={bell(150, 52, 54, 104)} fill="rgba(244,63,94,0.12)" stroke="#e11d48" strokeWidth="2.5" strokeDasharray="5 3" />
        <text x="150" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0369a1">{uiT('within แคบ (กลุ่มเลื่อน)')}</text>
        <text x="150" y="136" textAnchor="middle" fontSize="11" fill="#be123c">{uiT('overall กว้าง → Cpk(JEDEC) ต่ำ')}</text>
      </>
    )}
    {kind === 'offcenter' && (
      <>
        <polyline points={bell(228, 18, 72, 104)} fill="rgba(245,158,11,0.22)" stroke="#d97706" strokeWidth="2.5" />
        <line x1="150" x2="150" y1="22" y2="104" stroke="#64748b" strokeDasharray="3 3" />
        <text x="150" y="18" textAnchor="middle" fontSize="12" fill="#475569">{uiT('กึ่งกลางสเปก')}</text>
        <line x1="150" x2="228" y1="86" y2="86" stroke="#d97706" strokeWidth="2" />
        <text x="172" y="78" textAnchor="middle" fontSize="12" fontWeight="700" fill="#b45309">{uiT('เบี้ยว')}</text>
        <text x="150" y="136" textAnchor="middle" fontSize="11" fill="#b45309">{uiT('Cp 2.00 แต่ Cpk(AIAG) 0.67')}</text>
      </>
    )}
  </svg>
);
export const AstM4011PpPpkDiagnosis: React.FC = () => (
  <div className="space-y-3 rounded-xl border border-indigo-500/40 bg-slate-50 p-3 dark:bg-slate-900/70" data-asset-m4-011>
    <div className="rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white sm:text-sm">
      {uiT('ข้อกำหนดโรงงาน: Cpk(AIAG) ใช้ σ̂_within ส่วน Cpk(JEDEC) ใช้ s_overall')}
    </div>
    <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2 lg:grid-cols-3 sm:text-sm">
      <div className="min-w-0 rounded-lg border-2 border-emerald-400 bg-white p-3 dark:bg-slate-100">
        <div className="font-bold text-emerald-700 dark:text-emerald-700">{uiT('กรณี Cpk(AIAG) ≈ Cpk(JEDEC)')}</div>
        <CaseSvg kind="same" />
        <p className="mt-1 text-slate-600 dark:text-slate-700">
          {uiT('กระบวนการเสถียร ไม่มี Shift/Drift ระหว่างกลุ่มย่อย — ใช้ Cpk(AIAG) รายงานได้มั่นใจ')}
        </p>
      </div>
      <div className="min-w-0 rounded-lg border-2 border-rose-400 bg-white p-3 dark:bg-slate-100">
        <div className="font-bold text-rose-700 dark:text-rose-700">{uiT('กรณี Cpk(AIAG) >> Cpk(JEDEC)')}</div>
        <CaseSvg kind="drift" />
        <p className="mt-1 text-slate-600 dark:text-slate-700">
          {uiT('เครื่องจักรดี (Cpk(AIAG) สูง) แต่มี Shift/Drift ระหว่างล็อตหรือกะ (Cpk(JEDEC) ต่ำ) — ต้องแก้ Special Cause ก่อน!')}
        </p>
      </div>
      <div className="min-w-0 rounded-lg border-2 border-amber-400 bg-white p-3 sm:col-span-2 lg:col-span-1 dark:bg-slate-100">
        <div className="font-bold text-amber-700 dark:text-amber-700">{uiT('กรณี Cp >> Cpk(AIAG)')}</div>
        <CaseSvg kind="offcenter" />
        <p className="mt-1 text-slate-600 dark:text-slate-700">
          {uiT('Cp 2.00 แต่ Cpk(AIAG) 0.67 — ความกว้างผ่าน แต่จุดกึ่งกลางเบี้ยว ต้องจัด Center กระบวนการก่อน')}
        </p>
      </div>
    </div>
  </div>
);

/* 9. M4L3-S06: Animation ประกอบการคำนวณ Step-by-Step */
export const AstM4013WorkedAnimation: React.FC = () => {
  const [step, setStep] = useState(0);
  const steps = [
    {
      title: 'ขั้นที่ 1: ข้อมูลตั้งต้น',
      detail:
        'n = 5, d₂ = 2.326, USL = 10.15, LSL = 9.85, X̄̄ = 10.0182, R̄ = 0.0623, s_overall = 0.0383 (20 กลุ่มย่อย × 5 ชิ้น)',
    },
    { title: 'ขั้นที่ 2: หา σ̂_within', detail: 'σ̂_within = R̄ / d₂ = 0.0623 / 2.326 = 0.0268' },
    { title: 'ขั้นที่ 3: คำนวณ Cp', detail: 'Cp = (USL − LSL) / (6 × σ̂_within) = 0.30 / (6 × 0.0268) = 1.87' },
    {
      title: 'ขั้นที่ 4: คำนวณ Cpk(AIAG)',
      detail: 'Cpu = (10.15 − 10.0182) / (3 × 0.0268) = 1.64 | Cpl = (10.0182 − 9.85) / (3 × 0.0268) = 2.09 → Cpk(AIAG) = 1.64',
    },
    { title: 'ขั้นที่ 5: คำนวณ Pp', detail: 'Pp = (USL − LSL) / (6 × s_overall) = 0.30 / (6 × 0.0383) = 1.31' },
    {
      title: 'ขั้นที่ 6: คำนวณ Cpk(JEDEC) และวินิจฉัย',
      detail:
        'Cpk(JEDEC) = (10.15 − 10.0182) / (3 × 0.0383) = 1.15 | 20 กลุ่ม < 25 กลุ่มที่แนะนำ → รายงานเป็นค่าเบื้องต้น (Preliminary) · Cpk(JEDEC) ต่ำกว่า Cpk(AIAG) แปลว่ามี Drift',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => setStep((s) => (s + 1) % steps.length), 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="rounded-xl border border-emerald-500/40 bg-slate-50 dark:bg-slate-900/70 p-4 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-emerald-700 dark:text-emerald-700">
          {uiT('แอนิเมชันการคำนวณทีละขั้นตอน (n = 5, d₂ = 2.326)')}
        </span>
        <div className="flex gap-1">
          {steps.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setStep(i)}
              className={`w-6 h-6 rounded-full text-xs font-bold ${step === i ? 'bg-emerald-600 text-white' : 'bg-slate-200 dark:bg-slate-200 text-slate-600 dark:text-slate-700'}`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>
      <div className="p-3 rounded-lg bg-white dark:bg-slate-100 border border-emerald-300 dark:border-emerald-300 transition-all">
        <div className="font-bold text-sm text-emerald-700 dark:text-emerald-700">{uiT(steps[step].title)}</div>
        <div className="font-mono text-xs text-slate-700 dark:text-slate-800 mt-1">{uiT(steps[step].detail)}</div>
      </div>
    </div>
  );
};

/* 10. JEDEC JESD557C Key Points (AST-M4-016) — ไม่มีหน้าใช้งานแล้ว (หน้าถูกลบตามรีวิว #27) */
export const AstM4016JedecKeyPoints: React.FC = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
    <div className="p-3 rounded-xl border border-sky-400/50 bg-sky-50/60 dark:bg-sky-950/20">
      <div className="font-bold text-sky-700 dark:text-sky-700">1. Cpk(JEDEC) Target</div>
      <p className="text-slate-600 dark:text-slate-700 mt-1">{uiT('ผู้ผลิตกำหนด Target เองตามระดับความสำคัญ (โรงงานกำหนด ≥ 1.50)')}</p>
    </div>
    <div className="p-3 rounded-xl border border-indigo-400/50 bg-indigo-50/60 dark:bg-indigo-950/20">
      <div className="font-bold text-indigo-700 dark:text-indigo-700">2. Mean Chart</div>
      <p className="text-slate-600 dark:text-slate-700 mt-1">{uiT('คำนวณเส้นควบคุมจาก SD ของค่าเฉลี่ยกลุ่มย่อย')}</p>
    </div>
    <div className="p-3 rounded-xl border border-amber-400/50 bg-amber-50/60 dark:bg-amber-950/20">
      <div className="font-bold text-amber-700 dark:text-amber-700">{uiT('3. นิยาม σ ของ Cp/Cpk(JEDEC)')}</div>
      <p className="text-slate-600 dark:text-slate-700 mt-1">{uiT('ใช้ ST = SD ของข้อมูลดิบทั้งหมด')}</p>
    </div>
    <div className="p-3 rounded-xl border border-rose-400/50 bg-rose-50/60 dark:bg-rose-950/20">
      <div className="font-bold text-rose-700 dark:text-rose-700">{uiT('4. OCAP เมื่อออกนอกควบคุม')}</div>
      <p className="text-slate-600 dark:text-slate-700 mt-1">{uiT('ต้องมี Out-of-Control Action Plan สืบสาเหตุและแก้ไขทันที')}</p>
    </div>
  </div>
);

/* 11. M4L4-S06: Workshop & Solution Animation — 7-step walkthrough, see WorkshopAnimation.tsx (REVIEW batch 3 #30) */
export const AstM4018WorkshopAnimation: React.FC<{ rows?: WorkshopRow[] }> = ({ rows }) => <WorkshopAnimation rows={rows} />;

/* 12. M4L2-S01: Goalpost vs Taguchi Loss — both views side by side (REVIEW-2026-12-06 batch 2 #14) */
const LossAxis: React.FC = () => (
  <>
    <line x1="14" y1="120" x2="348" y2="120" stroke="#94a3b8" strokeWidth="1" />
    <line x1="70" y1="22" x2="70" y2="120" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4 3" />
    <text x="70" y="138" textAnchor="middle" fontSize="14" fontWeight="700" fill="#dc2626">LSL</text>
    <line x1="290" y1="22" x2="290" y2="120" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4 3" />
    <text x="290" y="138" textAnchor="middle" fontSize="14" fontWeight="700" fill="#dc2626">USL</text>
    <line x1="180" y1="22" x2="180" y2="120" stroke="#0ea5e9" strokeWidth="1.5" strokeDasharray="2 3" />
    <text x="180" y="138" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0284c7">Target</text>
    <text x="8" y="16" fontSize="14" fill="#475569">Loss</text>
  </>
);
export const AstM4005GoalpostTaguchi: React.FC = () => (
  <div className="space-y-3 rounded-xl border border-amber-500/40 bg-slate-50 p-3 dark:bg-slate-900/60" data-asset-m4-005>
    <div className="text-sm font-bold text-amber-800 dark:text-amber-700">Goalpost vs Taguchi Loss Function</div>
    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
      <section className="min-w-0 rounded-lg border border-amber-300 bg-white p-2.5" data-panel="goalpost">
        <h4 className="text-xs font-bold text-amber-800 sm:text-sm">{uiT('แบบ Goalpost (ขั้นบันได 0/1)')}</h4>
        <svg viewBox="0 0 360 150" className="block h-auto w-full" role="img">
          <title>{uiT('กราฟ Goalpost: ในสเปกไม่มีความสูญเสีย นอกสเปกสูญเสียเต็มที่')}</title>
          <LossAxis />
          <path d="M 14 28 L 70 28 L 70 112 L 290 112 L 290 28 L 348 28" fill="none" stroke="#f59e0b" strokeWidth="3" />
          <text x="180" y="98" textAnchor="middle" fontSize="14" fontWeight="700" fill="#b45309" stroke="#fff" strokeWidth="4" paintOrder="stroke">{uiT('ในสเปก = ดีเท่ากันหมด (0 Loss)')}</text>
        </svg>
        <p className="text-xs leading-relaxed text-slate-600">{uiT('แบบ Goalpost: ขอแค่ไม่หลุด LSL/USL ถือว่าเท่ากันทั้งหมด แต่ไม่สะท้อนคุณภาพจริงเมื่อเข้าใกล้ขอบสเปก')}</p>
      </section>
      <section className="min-w-0 rounded-lg border border-sky-300 bg-white p-2.5" data-panel="taguchi">
        <h4 className="text-xs font-bold text-sky-800 sm:text-sm">{uiT('แบบ Taguchi (พาราโบลาขาดทุน)')}</h4>
        <svg viewBox="0 0 360 150" className="block h-auto w-full" role="img">
          <title>{uiT('กราฟ Taguchi: ความสูญเสียเพิ่มขึ้นแบบกำลังสองเมื่อห่างจาก Target')}</title>
          <LossAxis />
          <path d="M 14 28 Q 180 196 348 28" fill="none" stroke="#0284c7" strokeWidth="3" />
          <text x="180" y="56" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0369a1" stroke="#fff" strokeWidth="4" paintOrder="stroke">{uiT('ยิ่งห่าง Target ยิ่งสูญเสีย')}</text>
        </svg>
        <p className="text-xs leading-relaxed text-slate-600">{uiT('แบบ Taguchi: ความสูญเสียเพิ่มขึ้นแบบกำลังสองเมื่อห่างจาก Target เป้าหมายจึงคือ On-Target with Minimum Variance')}</p>
      </section>
    </div>
  </div>
);

/* 13. M4L2-S02: Bilateral vs Unilateral — right-hand explanations merged into each card (REVIEW-2026-12-06 batch 2 #15) */
export const AstM4006BilateralUnilateral: React.FC<{ notes?: React.ReactNode[] }> = ({ notes }) => {
  const cards = [
    {
      title: '2 ด้าน (Bilateral)',
      example: 'ความยาวพิน 10.00 ± 0.15 mm',
      limits: 'มีทั้ง LSL และ USL',
      use: 'ใช้ Cp + Cpk(AIAG)',
      cpDim: false,
      tone: 'border-emerald-400 bg-emerald-50/50',
    },
    {
      title: '1 ด้าน ล่าง (LSL only)',
      example: 'Wire Bond Pull Force ≥ 5.0 gf',
      limits: 'มีเฉพาะ LSL (ยิ่งมากยิ่งดี)',
      use: 'ใช้ Cpl เท่านั้น (Cpk(AIAG) = Cpl)',
      cpDim: true,
      tone: 'border-sky-400 bg-sky-50/50',
    },
    {
      title: '1 ด้าน บน (USL only)',
      example: 'Flatness ≤ 0.05 mm / Leakage',
      limits: 'มีเฉพาะ USL (ยิ่งน้อยยิ่งดี)',
      use: 'ใช้ Cpu เท่านั้น (Cpk(AIAG) = Cpu)',
      cpDim: true,
      tone: 'border-indigo-400 bg-indigo-50/50',
    },
  ];
  return (
    <div className="grid grid-cols-1 gap-3 text-xs sm:text-sm md:grid-cols-3" data-asset-m4-006>
      {cards.map((c, i) => (
        <div key={c.title} className={`flex min-w-0 flex-col gap-2 rounded-xl border-2 p-3 ${c.tone}`} data-card={i}>
          <div className="text-sm font-extrabold text-slate-900 sm:text-base">{uiT(c.title)}</div>
          <svg viewBox="0 0 200 60" className="block h-auto w-full" role="img">
            <title>{uiT('ภาพสเปก {0}', uiT(c.title))}</title>
            <line x1="10" y1="40" x2="190" y2="40" stroke="#94a3b8" />
            {(i === 0 || i === 1) && <line x1="45" y1="10" x2="45" y2="40" stroke="#ef4444" strokeWidth="3" />}
            {(i === 0 || i === 2) && <line x1="155" y1="10" x2="155" y2="40" stroke="#ef4444" strokeWidth="3" />}
            {i === 0 && <rect x="45" y="18" width="110" height="22" fill="rgba(16,185,129,0.18)" />}
            {i === 1 && <rect x="45" y="18" width="145" height="22" fill="rgba(14,165,233,0.18)" />}
            {i === 2 && <rect x="10" y="18" width="145" height="22" fill="rgba(99,102,241,0.18)" />}
            {(i === 0 || i === 1) && <text x="45" y="52" textAnchor="middle" fontSize="12" fontWeight="700" fill="#b91c1c">LSL</text>}
            {(i === 0 || i === 2) && <text x="155" y="52" textAnchor="middle" fontSize="12" fontWeight="700" fill="#b91c1c">USL</text>}
          </svg>
          <div className="font-mono text-xs font-bold text-slate-800">{uiT(c.example)}</div>
          <div className="text-slate-600">{uiT(c.limits)}</div>
          <div className={`font-semibold ${c.cpDim ? 'text-slate-500' : 'text-emerald-700'}`}>{uiT(c.use)}</div>
          <div
            className={`inline-flex w-fit items-center rounded-md border px-2 py-0.5 text-xs font-bold ${
              c.cpDim ? 'border-slate-300 text-slate-500 line-through' : 'border-emerald-300 bg-emerald-50 text-emerald-800'
            }`}
          >
            Cp {uiT(c.cpDim ? 'ใช้ไม่ได้ (ไม่มีขอบ 2 ด้าน)' : 'คำนวณได้')}
          </div>
          {notes?.[i] && (
            <div className="mt-auto rounded-lg border border-slate-200 bg-white p-2 text-xs leading-relaxed text-slate-700 sm:text-sm" data-note={i}>
              {notes[i]}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

/* 14. M4L2-S03: ONE Normal graph — VOC (USL/LSL) · VOP (μ±3σ) · ±6σ · subgroup-mean limits (REVIEW-2026-12-06) */
export const M4007 = { spec: 4, vop: 3, six: 6, n: 4 }; // σ units; spec position is illustrative, n = 4 only for the √n note
const VocVopSvg: React.FC<{ w: number }> = ({ w }) => {
  const cx = w / 2;
  const u = (w - 20) / 13; // px per σ, axis ±6.5σ
  const base = 138;
  const peak = 62;
  const X = (z: number) => cx + z * u;
  const pts = Array.from({ length: 131 }, (_, i) => {
    const z = -6.5 + (13 * i) / 130;
    return `${X(z).toFixed(1)},${(base - peak * Math.exp(-0.5 * z * z)).toFixed(1)}`;
  }).join(' ');
  const { spec, vop, six, n } = M4007;
  const lim = vop / Math.sqrt(n);
  const lines = [
    { z: spec, y: 30, color: '#e11d48', label: 'USL', left: 'LSL', dash: undefined as string | undefined, k: 'voc' },
    { z: vop, y: 44, color: '#0369a1', label: '+3σ', left: '−3σ', dash: '5 3', k: 'vop' },
    { z: six, y: 58, color: '#7c3aed', label: '+6σ', left: '−6σ', dash: '2 3', k: 'six' },
  ];
  const h = 236;
  return (
    <SvgShell w={w} h={h} title={uiT('กราฟ Normal เส้นเดียว: VOC คือ USL/LSL, VOP คือ μ±3σ, เส้น ±6σ และ UCL/LCL ของค่าเฉลี่ยกลุ่มที่แคบกว่า √n เท่า')} data={{ voc: 1, vop: 1, six: 1 }}>
      <polyline points={pts} fill="none" stroke="#0f172a" strokeWidth="2" />
      <line x1="4" y1={base} x2={w - 4} y2={base} stroke="#94a3b8" />
      <line x1={cx} y1="24" x2={cx} y2={base} stroke="#047857" strokeWidth="1.2" strokeDasharray="3 3" />
      <text x={cx} y="14" textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#047857">μ</text>
      {lines.map((l) =>
        [-1, 1].map((sg) => (
          <g key={`${l.k}${sg}`} data-line={l.k}>
            <line x1={X(sg * l.z)} x2={X(sg * l.z)} y1={l.y} y2={base} stroke={l.color} strokeWidth="2" strokeDasharray={l.dash} />
            <text x={X(sg * l.z) + (sg < 0 ? 3 : -3)} y={l.y - 3} textAnchor={sg < 0 ? 'start' : 'end'} fontSize={FONT} fontWeight={700} fill={l.color}>{sg < 0 ? l.left : l.label}</text>
          </g>
        )),
      )}
      {[-6, -3, 0, 3, 6].map((z) => (
        <text key={z} x={X(z)} y={base + 14} textAnchor="middle" fontSize={11} fill="#334155">{z === 0 ? 'μ' : `${z > 0 ? '+' : '−'}${Math.abs(z)}σ`}</text>
      ))}
      <line x1={X(-lim)} x2={X(lim)} y1={base + 28} y2={base + 28} stroke="#059669" strokeWidth="5" strokeLinecap="round" data-line="control-limits-mean" />
      <text x={cx} y={base + 48} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#047857">{uiT('UCL/LCL ของค่าเฉลี่ยกลุ่ม x̄ (n = {0})', n)}</text>
      <text x={cx} y={base + 64} textAnchor="middle" fontSize={FONT} fill="#047857">{uiT('= ±3σ/√n = ±{0}σ (แคบกว่า √n เท่า)', lim)}</text>
      <text x={cx} y={base + 80} textAnchor="middle" fontSize={FONT} fill="#334155">{uiT('ใช้กับ x̄ เท่านั้น ไม่ใช่ชิ้นงานเดี่ยว')}</text>
    </SvgShell>
  );
};

export const AstM4007ThreeLimitsStack: React.FC = () => (
  <div className="rounded-xl border border-slate-300 dark:border-slate-300 bg-slate-50 dark:bg-slate-900/60 p-3 space-y-2" data-asset-m4-007>
    <div className="text-xs font-bold text-slate-800 dark:text-slate-900">{uiT('Normal Distribution เส้นเดียว: VOC · VOP · ±6σ')}</div>
    <div className="mx-auto w-full max-w-xl">
      <div className="sm:hidden"><VocVopSvg w={260} /></div>
      <div className="hidden sm:block"><VocVopSvg w={360} /></div>
    </div>
    <ul className="space-y-0.5 text-[12px] text-slate-700 dark:text-slate-800">
      <li><b className="text-rose-600">{uiT('VOC (เสียงลูกค้า)')}</b> {uiT('= USL/LSL ใช้ตัดสินชิ้นงานรายชิ้น · ตำแหน่งในภาพเป็นตัวอย่าง')}</li>
      <li><b className="text-sky-700">{uiT('VOP (เสียงกระบวนการ)')}</b> {uiT('= μ ± 3σ ช่วงธรรมชาติของชิ้นงานเดี่ยว')}</li>
      <li><b className="text-violet-700">±6σ</b> {uiT('= ถ้า USL/LSL อยู่ที่ ±6σ จะได้ Cp = (USL−LSL)/6σ = 2.00')}</li>
    </ul>
  </div>
);

/* 15. M4L3-S05: Capability → PPM Ladder (6 ขั้น) */
export const AstM4012PpmLadder: React.FC = () => {
  const steps = [
    { cpk: '0.67', width: '±2σ', ppm: '45,500' },
    { cpk: '1.00', width: '±3σ', ppm: '2,700' },
    { cpk: '1.33', width: '±4σ', ppm: '63' },
    { cpk: '1.50', width: '±4.5σ', ppm: '6.8' },
    { cpk: '1.67', width: '±5σ', ppm: '0.57' },
    { cpk: '2.00', width: '±6σ', ppm: '0.002' },
  ];
  const [active, setActive] = useState(0);
  return (
    <div className="rounded-xl border border-indigo-500/40 bg-slate-50 dark:bg-slate-900/60 p-3 space-y-2">
      <div className="text-xs font-bold text-indigo-700 dark:text-indigo-700">
        {uiT('บันได Capability → PPM (กดดูทีละขั้น)')}
      </div>
      <div className="grid grid-cols-6 gap-1">
        {steps.map((s, i) => (
          <button
            key={s.cpk}
            type="button"
            onClick={() => setActive(i)}
            className={`rounded-md border px-1 py-1 text-[11px] font-bold transition ${
              active === i
                ? 'border-indigo-500 bg-indigo-600 text-white'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-300 dark:bg-slate-100 dark:text-slate-700'
            }`}
          >
            {s.cpk}
          </button>
        ))}
      </div>
      <div className="rounded-lg border border-indigo-300 bg-white p-2.5 text-center dark:border-indigo-300 dark:bg-slate-950/60">
        <div className="text-[11px] text-slate-500 dark:text-slate-500">
          Cpk(AIAG) {steps[active].cpk} ({steps[active].width})
        </div>
        <div className="text-lg font-extrabold text-indigo-700 dark:text-indigo-700">
          {steps[active].ppm} PPM
        </div>
      </div>
      <div className="space-y-0.5 text-[11px] text-slate-600 dark:text-slate-700">
        <div>{uiT('1.50 (6.8 PPM) = เกณฑ์ของโรงงาน เซมิคอนดักเตอร์/อิเล็กทรอนิกส์')}</div>
        <div>{uiT('1.67 (0.57 PPM) = เกณฑ์ของโรงงาน ยานยนต์/งานทั่วไป')}</div>
      </div>
    </div>
  );
};

/* 16. M4L4-S01: 3 Prerequisite Gates — larger cards with an example picture each (REVIEW-2026-12-06 batch 2 #25) */
const GateIcon: React.FC<{ kind: 'msa' | 'stable' | 'normal' }> = ({ kind }) => (
  <svg viewBox="0 0 200 120" className="block h-auto w-full" role="img" data-gate-icon={kind}>
    <title>{uiT(kind === 'msa' ? 'ภาพตัวอย่างระบบวัด: ความคลาดเคลื่อนจากการวัดต้องต่ำกว่า 10 เปอร์เซ็นต์' : kind === 'stable' ? 'ภาพตัวอย่าง Control Chart ที่เสถียร จุดอยู่ภายในเส้น UCL และ LCL' : 'ภาพตัวอย่างข้อมูลปกติ รูประฆังสมมาตร')}</title>
    {kind === 'msa' && (
      <>
        <path d="M 30 86 A 70 70 0 0 1 170 86" fill="none" stroke="#cbd5e1" strokeWidth="14" />
        <path d="M 30 86 A 70 70 0 0 1 72 28" fill="none" stroke="#10b981" strokeWidth="14" />
        <line x1="100" y1="86" x2="64" y2="40" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
        <circle cx="100" cy="86" r="6" fill="#0f172a" />
        <text x="100" y="106" textAnchor="middle" fontSize="12" fontWeight="700" fill="#047857">%GRR &lt; 10%</text>
      </>
    )}
    {kind === 'stable' && (
      <>
        <line x1="10" x2="190" y1="24" y2="24" stroke="#ef4444" strokeDasharray="4 3" />
        <line x1="10" x2="190" y1="86" y2="86" stroke="#ef4444" strokeDasharray="4 3" />
        <line x1="10" x2="190" y1="55" y2="55" stroke="#64748b" />
        <text x="12" y="19" fontSize="12" fontWeight="700" fill="#dc2626">UCL</text>
        <text x="12" y="102" fontSize="12" fontWeight="700" fill="#dc2626">LCL</text>
        <polyline points="20,58 42,48 64,62 86,50 108,60 130,46 152,58 174,52" fill="none" stroke="#0284c7" strokeWidth="2.5" />
        {[[20, 58], [42, 48], [64, 62], [86, 50], [108, 60], [130, 46], [152, 58], [174, 52]].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="3.5" fill="#0284c7" />
        ))}
      </>
    )}
    {kind === 'normal' && (
      <>
        <line x1="10" x2="190" y1="86" y2="86" stroke="#94a3b8" />
        <polyline
          points={Array.from({ length: 61 }, (_, i) => {
            const x = 14 + (172 * i) / 60;
            return `${x.toFixed(1)},${(86 - 58 * Math.exp(-0.5 * ((x - 100) / 28) ** 2)).toFixed(1)}`;
          }).join(' ')}
          fill="rgba(99,102,241,0.18)"
          stroke="#4f46e5"
          strokeWidth="2.5"
        />
        <text x="100" y="104" textAnchor="middle" fontSize="12" fontWeight="700" fill="#4338ca">p ≥ 0.05</text>
      </>
    )}
  </svg>
);
export const AstM4014PrerequisiteGates: React.FC = () => {
  const [unlocked, setUnlocked] = useState(3);
  const gates = [
    { title: '1) MSA Ready', detail: '%GRR < 10% ระบบวัดผ่าน', kind: 'msa' as const, tone: 'border-emerald-400' },
    { title: '2) Stability', detail: 'Control Chart เสถียร ไม่มี Special Cause', kind: 'stable' as const, tone: 'border-sky-400' },
    { title: '3) Normality', detail: 'ข้อมูลปกติ p ≥ 0.05', kind: 'normal' as const, tone: 'border-indigo-400' },
  ];
  return (
    <div className="space-y-3 rounded-xl border-2 border-emerald-500/50 bg-slate-50 p-3 sm:p-4 dark:bg-slate-900/60" data-asset-m4-014>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-sm font-bold text-emerald-700 dark:text-emerald-700 sm:text-base">{uiT('3 ด่านก่อนอ้าง Capability')}</div>
        <button
          type="button"
          aria-label={uiT('ปลดล็อกด่านถัดไป หรือเริ่มปลดล็อกใหม่')}
          onClick={() => setUnlocked((u) => (u + 1) % 4)}
          className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
        >
          {uiT(unlocked === 3 ? 'เริ่มปลดล็อกใหม่' : 'ปลดล็อกด่านถัดไป')}
        </button>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {gates.map((g, i) => {
          const open = i < unlocked;
          return (
            <div
              key={g.title}
              data-gate={i}
              className={`min-w-0 rounded-xl border-2 p-3 transition ${
                open ? `${g.tone} bg-white shadow-sm` : 'border-slate-300 bg-slate-100 opacity-70'
              }`}
            >
              <div className={`text-sm font-extrabold sm:text-base ${open ? 'text-emerald-700 dark:text-emerald-700' : 'text-slate-600'}`}>
                {open ? '✓ ' : '🔒 '}
                {g.title}
              </div>
              <div className={open ? '' : 'grayscale'}><GateIcon kind={g.kind} /></div>
              <div className="text-xs text-slate-700 sm:text-sm">{uiT(g.detail)}</div>
            </div>
          );
        })}
      </div>
      <p className={`rounded-lg px-3 py-1.5 text-xs font-semibold sm:text-sm ${unlocked < 3 ? 'bg-amber-100 text-amber-900' : 'bg-emerald-100 text-emerald-900'}`}>
        {uiT(unlocked < 3 ? 'ยังไม่ครบทุกด่าน — ห้ามรายงาน Cp/Cpk(AIAG)' : 'ครบทั้ง 3 ด่าน — รายงาน Capability ได้')}
      </p>
    </div>
  );
};

/* 17. M4L4-S02: Factory Cpk Criteria (REVIEW-2026-12-06 batch 2 #26: notes under the cards moved to the narration) */
export const AstM4015FactoryCriteria: React.FC = () => (
  <div className="space-y-2 rounded-xl border border-slate-300 bg-slate-50 p-3 sm:p-4 dark:border-slate-300 dark:bg-slate-900/60" data-asset-m4-015>
    <div className="text-sm font-bold text-slate-800 dark:text-slate-900 sm:text-base">{uiT('เกณฑ์ของโรงงานตามอุตสาหกรรม')}</div>
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <div className="rounded-xl border-2 border-sky-400 bg-white p-4 dark:border-sky-300 dark:bg-slate-800/70">
        <div className="text-sm font-bold text-sky-700 dark:text-sky-700 sm:text-base">{uiT('ยานยนต์ / งานทั่วไป · AIAG')}</div>
        <div className="mt-2 font-mono text-xs text-slate-700 dark:text-slate-800 sm:text-sm">{uiT('σ = R̄/d₂ (ภายในกลุ่ม)')}</div>
        <div className="mt-3 text-3xl sm:text-4xl font-extrabold text-sky-700 dark:text-sky-700">Cpk(AIAG) ≥ 1.67</div>
      </div>
      <div className="rounded-xl border-2 border-indigo-400 bg-white p-4 dark:border-indigo-300 dark:bg-slate-800/70">
        <div className="text-sm font-bold text-indigo-700 dark:text-indigo-700 sm:text-base">{uiT('เซมิคอนดักเตอร์ · JEDEC')}</div>
        <div className="mt-2 font-mono text-xs text-slate-700 dark:text-slate-800 sm:text-sm">{uiT('σ = SD ข้อมูลดิบทั้งชุด')}</div>
        <div className="mt-3 text-3xl sm:text-4xl font-extrabold text-indigo-700 dark:text-indigo-700">Cpk(JEDEC) ≥ 1.50</div>
      </div>
    </div>
  </div>
);

/* 18. M4L4-S04: AIAG vs JEDEC σ Definitions (REVIEW-2026-12-06 batch 2 #28: pass/fail tiles under the cards moved to the narration) */
export const AstM4017AiagVsJedec: React.FC = () => (
  <div className="space-y-2 rounded-xl border border-slate-300 bg-slate-50 p-3 sm:p-4 dark:border-slate-300 dark:bg-slate-900/60" data-asset-m4-017>
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <div className="rounded-xl border-2 border-sky-400 bg-white p-4 dark:border-sky-300 dark:bg-slate-800/70">
        <div className="text-base font-bold text-sky-700 dark:text-sky-700">AIAG</div>
        <div className="mt-2 font-mono text-xs text-slate-700 dark:text-slate-800 sm:text-sm">{uiT('Cp/Cpk(AIAG) ใช้ σ̂_within = R̄/d₂')}</div>
        <div className="mt-2 text-xs text-slate-600 dark:text-slate-700 sm:text-sm">{uiT('วัดความแปรปรวนภายในกลุ่มย่อย')}</div>
      </div>
      <div className="rounded-xl border-2 border-indigo-400 bg-white p-4 dark:border-indigo-300 dark:bg-slate-800/70">
        <div className="text-base font-bold text-indigo-700 dark:text-indigo-700">JEDEC JESD557C</div>
        <div className="mt-2 font-mono text-xs text-slate-700 dark:text-slate-800 sm:text-sm">{uiT('Cp/Cpk(JEDEC) ใช้ ST = SD ข้อมูลดิบ')}</div>
        <div className="mt-2 text-xs text-slate-600 dark:text-slate-700 sm:text-sm">{uiT('ต้องระบุนิยาม σ ที่ใช้')}</div>
      </div>
    </div>
  </div>
);

/* REVIEW-2026-12-06 add.1 · M4L3-S02 · AST-M4-019 — Cp / Cpk / Pp / Ppk definitions (Capability Metrics.pdf p.48) */
const Hat: React.FC<{ c: string }> = ({ c }) => (
  <span className="relative inline-block">
    {c}
    <span aria-hidden="true" className="absolute inset-x-0 -top-1 text-center text-[10px] leading-none">^</span>
  </span>
);
const SigX: React.FC<{ bar?: boolean }> = ({ bar }) => (
  <span>
    <Hat c="σ" />
    <sub>{bar ? 'x̄' : 'x'}</sub>
  </span>
);
interface IdxRow { id: string; name: string; basis: string; formula: React.ReactNode; sigma: (t: typeof uiT) => React.ReactNode; avg: (t: typeof uiT) => React.ReactNode }
const IDX_ROWS: IdxRow[] = [
  {
    id: 'Cpk(AIAG)', name: 'Process Capability', basis: 'ใช้ within-sample variation · ข้อมูลระยะสั้น',
    formula: <>min[(USL − X̄)/3<SigX />, (X̄ − LSL)/3<SigX />]</>,
    sigma: (t) => <><SigX /> = R̄/d2 {t('หรือ')} s̄/c4</>,
    avg: (t) => <><SigX bar /> = R̄/(d2√n) {t('หรือ')} s̄/(c4√n)</>,
  },
  {
    id: 'Cpk(JEDEC)', name: 'Process Performance', basis: 'ใช้ total variation · ข้อมูลระยะยาว',
    formula: <>min[(USL − X̄)/3<SigX />, (X̄ − LSL)/3<SigX />]</>,
    sigma: (t) => <><SigX /> = s ({t('SD ของข้อมูลดิบทั้งหมด')})</>,
    avg: () => <><SigX bar /> = s<sub>x̄</sub></>,
  },
  {
    id: 'Cp', name: 'Potential Capability', basis: 'ใช้ within-sample variation',
    formula: <>(USL − LSL)/6<SigX /></>,
    sigma: (t) => <><SigX /> = R̄/d2 {t('หรือ')} s̄/c4 (within)</>,
    avg: (t) => <><SigX bar /> = R̄/(d2√n) {t('หรือ')} s̄/(c4√n)</>,
  },
  {
    id: 'Pp', name: 'Potential Performance', basis: 'ใช้ total variation',
    formula: <>(USL − LSL)/6<SigX /></>,
    sigma: (t) => <><SigX /> = s ({t('SD ของข้อมูลดิบทั้งหมด')})</>,
    avg: () => <><SigX bar /> = s<sub>x̄</sub></>,
  },
];
export const AstM4019CapabilityIndices: React.FC = () => (
  <div className="space-y-2 rounded-xl border border-slate-300 bg-slate-50 p-3 text-slate-900 dark:border-slate-300 dark:bg-slate-900/60 dark:text-slate-900" data-asset-m4-019>
    <div className="text-xs font-bold sm:text-sm">{uiT('นิยามดัชนีความสามารถ Cp / Cpk(AIAG) / Pp / Cpk(JEDEC)')}</div>
    {/* phone: one card per index */}
    <div className="space-y-2 md:hidden">
      {IDX_ROWS.map((r) => (
        <div key={r.id} className="rounded-lg border border-slate-300 bg-white p-2 text-xs leading-6 text-slate-900" data-idx={r.id}>
          <div className="font-bold text-sky-800">{r.id} <span className="font-normal text-slate-600">— {r.name}</span></div>
          <div className="text-slate-600">{uiT(r.basis)}</div>
          <div className="mt-1"><b>{uiT('สูตร (raw data):')}</b> {r.id} = {withBars(r.formula)}</div>
          <div><b>{uiT('Sigma ที่ใช้:')}</b> {withBars(r.sigma(uiT))}</div>
          <div><b>{uiT('เมื่อใช้ sample averages:')}</b> {withBars(r.avg(uiT))}</div>
        </div>
      ))}
    </div>
    {/* tablet/desktop: table */}
    <div className="hidden overflow-x-auto md:block">
      <table className="w-full border-collapse bg-white text-sm leading-7 text-slate-900" data-table="indices">
        <thead>
          <tr className="bg-slate-100 text-slate-900">
            {['Index', 'Definition', uiT('สูตร (raw data)'), uiT('Sigma ที่ใช้'), uiT('สูตรเมื่อใช้ sample averages')].map((h) => (
              <th key={h} className="border border-slate-300 px-2 py-1 text-left">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {IDX_ROWS.map((r) => (
            <tr key={r.id} data-idx={r.id}>
              <td className="border border-slate-300 px-2 py-1 font-bold text-sky-800">{r.id}</td>
              <td className="border border-slate-300 px-2 py-1"><b>{r.name}</b><br />{uiT(r.basis)}</td>
              <td className="border border-slate-300 px-2 py-1">{r.id} = {withBars(r.formula)}</td>
              <td className="border border-slate-300 px-2 py-1">{withBars(r.sigma(uiT))}</td>
              <td className="border border-slate-300 px-2 py-1">{withBars(r.avg(uiT))}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <div className="rounded-lg border border-violet-300 bg-violet-50 p-2 text-xs text-violet-950 sm:text-sm" data-nonnormal>
      <b>{uiT('Cpk(JEDEC) / Pp สำหรับข้อมูลไม่ปกติ (ใช้เปอร์เซ็นไทล์):')}</b>
      <div>Cpk(JEDEC)% = min[(USL − P50)/(P99.865 − P50), (P50 − LSL)/(P50 − P0.135)]</div>
      <div>Pp% = (USL − LSL)/(P99.865 − P0.135)</div>
    </div>
    <div className="text-[11px] text-slate-700 dark:text-slate-700 sm:text-xs">
      n = {uiT('ขนาดตัวอย่าง')} · {withBars('X̄')} = {uiT('ค่าเฉลี่ย')} · {withBars('X̿')} = grand average · {withBars('R̄')} = {uiT('ค่าเฉลี่ยพิสัย')} · {withBars('s̄')} = {uiT('ค่าเฉลี่ย SD')} · <Hat c="σ" /><sub>x</sub> = {uiT('sigma ประมาณของกระบวนการ')} · <Hat c="σ" /><sub>x̄</sub> = {uiT('sigma ประมาณของค่าเฉลี่ยตัวอย่าง')}
    </div>
  </div>
);
