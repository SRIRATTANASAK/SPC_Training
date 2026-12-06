import React, { useState, useEffect } from 'react';
import { FONT, SvgShell } from './kit/ResponsiveSvg';
import { withBars } from './kit/SvgFigure';

/* 1. M4L1-S01: Stable ≠ Capable */
export const AstM4001StableVsCapable: React.FC = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    <div className="rounded-xl border border-amber-500/40 bg-amber-50/60 dark:bg-amber-950/20 p-4">
      <div className="text-xs font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-300 mb-2">
        Stable แต่ Not Capable
      </div>
      <svg viewBox="0 0 280 140" className="w-full h-36">
        <line x1="20" y1="20" x2="260" y2="20" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="24" y="15" fontSize="9" fill="#ef4444">USL</text>
        <line x1="20" y1="120" x2="260" y2="120" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="24" y="132" fontSize="9" fill="#ef4444">LSL</text>
        <path d="M 30 70 Q 80 5 140 5 T 250 70" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
        <path d="M 30 70 Q 80 135 140 135 T 250 70" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
        <text x="140" y="74" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#b45309">VOP กว้างเกิน VOC</text>
      </svg>
      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
        กระบวนการนิ่ง (In Control) แต่ความแปรปรวนกว้างเกินสเปก จึงยังมีของเสียหลุดออกนอก USL/LSL
      </p>
    </div>
    <div className="rounded-xl border border-emerald-500/40 bg-emerald-50/60 dark:bg-emerald-950/20 p-4">
      <div className="text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-300 mb-2">
        Stable และ Capable
      </div>
      <svg viewBox="0 0 280 140" className="w-full h-36">
        <line x1="20" y1="20" x2="260" y2="20" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="24" y="15" fontSize="9" fill="#ef4444">USL</text>
        <line x1="20" y1="120" x2="260" y2="120" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="24" y="132" fontSize="9" fill="#ef4444">LSL</text>
        <path d="M 70 70 Q 105 32 140 32 T 210 70" fill="none" stroke="#10b981" strokeWidth="2.5" />
        <path d="M 70 70 Q 105 108 140 108 T 210 70" fill="none" stroke="#10b981" strokeWidth="2.5" />
        <text x="140" y="74" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#047857">VOP อยู่สบายใน VOC</text>
      </svg>
      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
        กระบวนการนิ่งและแคบพอ ชิ้นงานทั้งหมดอยู่ภายในขอบเขตสเปกอย่างปลอดภัย
      </p>
    </div>
  </div>
);

/* 2. M4L1-S02: Voice of Process (VOP) */
export const AstM4003VopCurve: React.FC = () => (
  <div className="rounded-xl border border-sky-500/30 bg-slate-50 dark:bg-slate-900/60 p-4">
    <div className="text-sm font-semibold text-sky-700 dark:text-sky-300 mb-2">
      Voice of Process (VOP): เสียงจากกระบวนการจริง (±3σ = 6σ)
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
      <text x="180" y="85" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0369a1">ความกว้างธรรมชาติ = 6σ (99.73%)</text>
    </svg>
  </div>
);

/* 3. M4L1-S03: Voice of Customer (VOC) */
export const AstM4004VocSpec: React.FC = () => (
  <div className="rounded-xl border border-rose-500/30 bg-slate-50 dark:bg-slate-900/60 p-4">
    <div className="text-sm font-semibold text-rose-700 dark:text-rose-300 mb-2">
      Voice of Customer (VOC): ขอบเขตที่ลูกค้ายอมรับได้ (LSL – Target – USL)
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
      <div className="font-bold text-emerald-700 dark:text-emerald-300 text-sm">1. Stable + Capable (เป้าหมาย)</div>
      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">นิ่งและเข้าสเปก — คุมด้วย SPC ปกติ</p>
    </div>
    <div className="rounded-xl border border-amber-500/40 bg-amber-50/70 dark:bg-amber-950/30 p-3">
      <div className="font-bold text-amber-700 dark:text-amber-300 text-sm">2. Stable + Incapable</div>
      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">นิ่งแต่สเปกแคบกว่า 6σ — ต้องลด Variation หรือปรับ Center</p>
    </div>
    <div className="rounded-xl border border-orange-500/40 bg-orange-50/70 dark:bg-orange-950/30 p-3">
      <div className="font-bold text-orange-700 dark:text-orange-300 text-sm">3. Unstable + Capable</div>
      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">ยังเข้าสเปกแต่แกว่งไม่นิ่ง — ต้องกำจัด Special Cause ก่อน</p>
    </div>
    <div className="rounded-xl border border-rose-500/40 bg-rose-50/70 dark:bg-rose-950/30 p-3">
      <div className="font-bold text-rose-700 dark:text-rose-300 text-sm">4. Unstable + Incapable (วิกฤต)</div>
      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">ทั้งไม่นิ่งและหลุดสเปก — หยุดและ Containment ทันที</p>
    </div>
  </div>
);

/* 5. M4L3-S01: Cp (Potential Capability) */
export const AstM4008CpGraphic: React.FC = () => (
  <div className="rounded-xl border border-indigo-500/30 bg-slate-50 dark:bg-slate-900/60 p-4">
    <div className="text-sm font-semibold text-indigo-700 dark:text-indigo-300 mb-2">
      Cp = (USL − LSL) / 6σ̂ — วัดเฉพาะ "ความกว้าง" (ไม่สนจุดกึ่งกลาง)
    </div>
    <svg viewBox="0 0 360 120" className="w-full h-32">
      <line x1="40" y1="20" x2="40" y2="95" stroke="#ef4444" strokeWidth="2" />
      <text x="40" y="108" textAnchor="middle" fontSize="10" fill="#ef4444">LSL</text>
      <line x1="320" y1="20" x2="320" y2="95" stroke="#ef4444" strokeWidth="2" />
      <text x="320" y="108" textAnchor="middle" fontSize="10" fill="#ef4444">USL</text>
      <path d="M 90 95 C 125 95, 145 25, 180 25 C 215 25, 235 95, 270 95" fill="rgba(99,102,241,0.18)" stroke="#4f46e5" strokeWidth="2.5" />
      <line x1="40" y1="15" x2="320" y2="15" stroke="#ef4444" strokeWidth="1.5" />
      <text x="180" y="11" textAnchor="middle" fontSize="9" fill="#ef4444">VOC = USL − LSL</text>
      <line x1="90" y1="85" x2="270" y2="85" stroke="#4f46e5" strokeWidth="1.5" />
      <text x="180" y="80" textAnchor="middle" fontSize="9" fill="#4f46e5">VOP = 6σ̂</text>
    </svg>
  </div>
);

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
        <div className="text-sm font-bold text-sky-700 dark:text-sky-300">
          จำลองผลของการเลื่อนจุดกึ่งกลาง (Off-Center) ต่อค่า Cpk
        </div>
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${cpk >= 1.67 ? 'bg-emerald-100 text-emerald-800' : cpk >= 1.0 ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'}`}>
          Cpk = {cpk.toFixed(2)}
        </span>
      </div>
      <svg viewBox="0 0 360 120" className="w-full h-32 bg-white dark:bg-slate-950 rounded-lg border border-slate-200 dark:border-slate-800">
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
        <label className="text-xs font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap">
          ค่าเฉลี่ย X̄ = {mean.toFixed(2)}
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
        <div className="p-2 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <div className="text-slate-500">Cpl (ฝั่งซ้าย)</div>
          <div className="font-bold text-slate-800 dark:text-slate-100">{cpl.toFixed(2)}</div>
        </div>
        <div className="p-2 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <div className="text-slate-500">Cpu (ฝั่งขวา)</div>
          <div className="font-bold text-slate-800 dark:text-slate-100">{cpu.toFixed(2)}</div>
        </div>
        <div className="p-2 rounded bg-sky-50 dark:bg-sky-950/50 border border-sky-300 dark:border-sky-700">
          <div className="text-sky-600 dark:text-sky-300">Cpk = min(Cpl, Cpu)</div>
          <div className="font-bold text-sky-700 dark:text-sky-200">{cpk.toFixed(2)}</div>
        </div>
      </div>
    </div>
  );
};

/* 7. M4L3-S03: sigma_within vs s_overall (เน้นสำคัญมาก) */
export const AstM4010SigmaWithinVsOverall: React.FC = () => {
  const [hasShift, setHasShift] = useState(true);
  return (
    <div className="rounded-xl border-2 border-amber-500/60 bg-amber-50/40 dark:bg-amber-950/20 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-sm font-bold text-amber-800 dark:text-amber-300">
          จุดที่ Engineer มักงง: σ̂_within (R̄/d2) vs s_overall (รวมทุกจุด)
        </div>
        <button
          type="button"
          onClick={() => setHasShift(!hasShift)}
          className="px-3 py-1 rounded-lg text-xs font-semibold bg-amber-600 text-white hover:bg-amber-700 transition"
        >
          {hasShift ? 'จำลอง: มี Shift ระหว่างกลุ่ม' : 'จำลอง: ไม่มี Shift (นิ่ง)'}
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-sky-300 dark:border-sky-800">
          <div className="font-bold text-sky-700 dark:text-sky-300 mb-1">1. σ̂_within = R̄ / d₂ (ใช้คำนวณ Cp, Cpk)</div>
          <p className="text-slate-600 dark:text-slate-300">
            วัดความแปรปรวน <strong>"ภายในแต่ละกลุ่มย่อย"</strong> เท่านั้น จึงสะท้อนศักยภาพที่ดีที่สุดของเครื่องจักร
          </p>
          <div className="mt-2 font-mono font-bold text-sky-700 dark:text-sky-300">
            σ̂_within ≈ 0.050 (คงที่แม้กลุ่มย่อยจะเลื่อน)
          </div>
        </div>
        <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-rose-300 dark:border-rose-800">
          <div className="font-bold text-rose-700 dark:text-rose-300 mb-1">2. s_overall = SD ของข้อมูลดิบทั้งหมด (ใช้คำนวณ Pp, Ppk)</div>
          <p className="text-slate-600 dark:text-slate-300">
            รวมความแปรปรวน <strong>"ภายในกลุ่ม + ระหว่างกลุ่ม (Shift/Drift)"</strong> ที่ลูกค้าได้รับจริง
          </p>
          <div className="mt-2 font-mono font-bold text-rose-700 dark:text-rose-300">
            {hasShift ? 's_overall ≈ 0.095 (ใหญ่ขึ้นเพราะมี Shift!)' : 's_overall ≈ 0.052 (ใกล้เคียง σ̂_within)'}
          </div>
        </div>
      </div>
    </div>
  );
};

/* 8. M4L3-S04: Pp & Ppk + นิยามโรงงาน (แทนเนื้อหาเดิม) */
export const AstM4011PpPpkDiagnosis: React.FC = () => (
  <div className="rounded-xl border border-indigo-500/40 bg-slate-50 dark:bg-slate-900/70 p-4 space-y-3">
    <div className="rounded-lg bg-indigo-600 text-white px-3 py-2 text-xs font-semibold">
      ข้อกำหนดโรงงาน: Cpk หมายถึง Cpk(AIAG) [ใช้ σ̂_within] ส่วน Ppk หมายถึง Cpk(JEDEC) [ใช้ s_overall]
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
      <div className="p-3 rounded-lg bg-white dark:bg-slate-800 border border-emerald-400">
        <div className="font-bold text-emerald-700 dark:text-emerald-300">กรณี Cpk ≈ Ppk</div>
        <p className="text-slate-600 dark:text-slate-300 mt-1">
          กระบวนการเสถียร ไม่มี Shift/Drift ระหว่างกลุ่มย่อย — ใช้ Cpk(AIAG) รายงานได้มั่นใจ
        </p>
      </div>
      <div className="p-3 rounded-lg bg-white dark:bg-slate-800 border border-rose-400">
        <div className="font-bold text-rose-700 dark:text-rose-300">กรณี Cpk &gt;&gt; Ppk</div>
        <p className="text-slate-600 dark:text-slate-300 mt-1">
          เครื่องจักรดี (Cpk สูง) แต่มี Shift/Drift ระหว่างล็อตหรือกะ (Ppk ต่ำ) — ต้องแก้ Special Cause ก่อน!
        </p>
      </div>
      <div className="p-3 rounded-lg bg-white dark:bg-slate-800 border border-amber-400">
        <div className="font-bold text-amber-700 dark:text-amber-300">กรณี Cp &gt;&gt; Cpk</div>
        <p className="text-slate-600 dark:text-slate-300 mt-1">
          Cp 2.00 แต่ Cpk 0.67 — ความกว้างผ่าน แต่จุดกึ่งกลางเบี้ยว ต้องจัด Center กระบวนการก่อน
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
      title: 'ขั้นที่ 4: คำนวณ Cpk',
      detail: 'Cpu = (10.15 − 10.0182) / (3 × 0.0268) = 1.64 | Cpl = (10.0182 − 9.85) / (3 × 0.0268) = 2.09 → Cpk = 1.64',
    },
    { title: 'ขั้นที่ 5: คำนวณ Pp', detail: 'Pp = (USL − LSL) / (6 × s_overall) = 0.30 / (6 × 0.0383) = 1.31' },
    {
      title: 'ขั้นที่ 6: คำนวณ Ppk และวินิจฉัย',
      detail:
        'Ppk = (10.15 − 10.0182) / (3 × 0.0383) = 1.15 | 20 กลุ่ม < 25 กลุ่มที่แนะนำ → รายงานเป็นค่าเบื้องต้น (Preliminary) · Ppk ต่ำกว่า Cpk แปลว่ามี Drift',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => setStep((s) => (s + 1) % steps.length), 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="rounded-xl border border-emerald-500/40 bg-slate-50 dark:bg-slate-900/70 p-4 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-emerald-700 dark:text-emerald-300">
          แอนิเมชันการคำนวณทีละขั้นตอน (n = 5, d₂ = 2.326)
        </span>
        <div className="flex gap-1">
          {steps.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setStep(i)}
              className={`w-6 h-6 rounded-full text-xs font-bold ${step === i ? 'bg-emerald-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'}`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>
      <div className="p-3 rounded-lg bg-white dark:bg-slate-800 border border-emerald-300 dark:border-emerald-700 transition-all">
        <div className="font-bold text-sm text-emerald-700 dark:text-emerald-300">{steps[step].title}</div>
        <div className="font-mono text-xs text-slate-700 dark:text-slate-200 mt-1">{steps[step].detail}</div>
      </div>
    </div>
  );
};

/* 10. M4L4-S03: JEDEC JESD557C Key Points (ไม่มีเลขหน้า) */
export const AstM4016JedecKeyPoints: React.FC = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
    <div className="p-3 rounded-xl border border-sky-400/50 bg-sky-50/60 dark:bg-sky-950/20">
      <div className="font-bold text-sky-700 dark:text-sky-300">1. Cpk Target</div>
      <p className="text-slate-600 dark:text-slate-300 mt-1">ผู้ผลิตกำหนด Target เองตามระดับความสำคัญ (โรงงานกำหนด ≥ 1.50)</p>
    </div>
    <div className="p-3 rounded-xl border border-indigo-400/50 bg-indigo-50/60 dark:bg-indigo-950/20">
      <div className="font-bold text-indigo-700 dark:text-indigo-300">2. Mean Chart</div>
      <p className="text-slate-600 dark:text-slate-300 mt-1">คำนวณเส้นควบคุมจาก SD ของค่าเฉลี่ยกลุ่มย่อย</p>
    </div>
    <div className="p-3 rounded-xl border border-amber-400/50 bg-amber-50/60 dark:bg-amber-950/20">
      <div className="font-bold text-amber-700 dark:text-amber-300">3. นิยาม σ ของ Cp/Cpk</div>
      <p className="text-slate-600 dark:text-slate-300 mt-1">ใช้ ST = SD ของข้อมูลดิบทั้งหมด (ในโรงงานนี้เรียกว่า Ppk)</p>
    </div>
    <div className="p-3 rounded-xl border border-rose-400/50 bg-rose-50/60 dark:bg-rose-950/20">
      <div className="font-bold text-rose-700 dark:text-rose-300">4. OCAP เมื่อออกนอกควบคุม</div>
      <p className="text-slate-600 dark:text-slate-300 mt-1">ต้องมี Out-of-Control Action Plan สืบสาเหตุและแก้ไขทันที</p>
    </div>
  </div>
);

/* 11. M4L4-S06: Workshop & Solution Animation */
export const AstM4018WorkshopAnimation: React.FC = () => {
  const [phase, setPhase] = useState<'raw' | 'cleaned'>('raw');
  return (
    <div className="rounded-xl border border-teal-500/40 bg-slate-50 dark:bg-slate-900/70 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-sm font-bold text-teal-700 dark:text-teal-300">
          Workshop & Solution: ข้อมูล 20 กลุ่มย่อย (SG-01..20)
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setPhase('raw')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold ${phase === 'raw' ? 'bg-rose-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200'}`}
          >
            1. ข้อมูลดิบ (20 กลุ่ม)
          </button>
          <button
            type="button"
            onClick={() => setPhase('cleaned')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold ${phase === 'cleaned' ? 'bg-emerald-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200'}`}
          >
            2. หลังตัด 6 กลุ่มที่หลุดเส้น (เหลือ 14)
          </button>
        </div>
      </div>
      {phase === 'raw' ? (
        <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/30 border border-rose-300 text-xs space-y-1">
          <div className="font-bold text-rose-700 dark:text-rose-300">พบจุดนอกเส้นควบคุม 6 กลุ่ม: SG-07, SG-15, SG-16, SG-18, SG-19, SG-20</div>
          <p className="text-slate-600 dark:text-slate-300">
            ไม่สามารถใช้ค่า Cpk/Ppk สรุปผลถาวรได้ทันที (Gate 2 ไม่ผ่าน) ต้องสืบหา Special Cause ของทั้ง 6 กลุ่มก่อน
          </p>
        </div>
      ) : (
        <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-300 text-xs space-y-1">
          <div className="font-bold text-emerald-700 dark:text-emerald-300">ผลคำนวณหลังตัดทั้ง 6 กลุ่ม: Cp = 1.94 | Cpk = 1.89 | Pp = 2.06 | Ppk = 2.01</div>
          <p className="text-slate-600 dark:text-slate-300">
            หมายเหตุ: เหลือ 14 กลุ่ม (น้อยกว่า 25 กลุ่ม) จึงต้องรายงานเป็น <strong>ค่าเบื้องต้น (Preliminary)</strong> เท่านั้น
          </p>
        </div>
      )}
    </div>
  );
};

/* 12. M4L2-S01: Goalpost vs Taguchi Loss */
export const AstM4005GoalpostTaguchi: React.FC = () => {
  const [mode, setMode] = useState<'goalpost' | 'taguchi'>('goalpost');
  return (
    <div className="rounded-xl border border-amber-500/40 bg-slate-50 dark:bg-slate-900/60 p-3 space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs font-bold text-amber-800 dark:text-amber-300">
          Goalpost vs Taguchi Loss Function
        </div>
        <button
          type="button"
          onClick={() => setMode(mode === 'goalpost' ? 'taguchi' : 'goalpost')}
          className="rounded-lg bg-amber-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-amber-700 transition"
        >
          {mode === 'goalpost' ? 'สลับไปดู Taguchi Loss' : 'สลับไปดูแบบ Goalpost'}
        </button>
      </div>
      <svg viewBox="0 0 360 160" className="w-full h-40">
        <line x1="20" y1="120" x2="345" y2="120" stroke="#94a3b8" strokeWidth="1" />
        <line x1="70" y1="15" x2="70" y2="120" stroke="#ef4444" strokeWidth="1.2" strokeDasharray="4 3" />
        <text x="70" y="134" textAnchor="middle" fontSize="9" fill="#ef4444">LSL</text>
        <line x1="290" y1="15" x2="290" y2="120" stroke="#ef4444" strokeWidth="1.2" strokeDasharray="4 3" />
        <text x="290" y="134" textAnchor="middle" fontSize="9" fill="#ef4444">USL</text>
        <line x1="180" y1="15" x2="180" y2="120" stroke="#0ea5e9" strokeWidth="1" strokeDasharray="2 3" />
        <text x="180" y="134" textAnchor="middle" fontSize="9" fill="#0ea5e9">Target</text>
        <text x="14" y="20" fontSize="8" fill="#64748b">Loss</text>
        {mode === 'goalpost' ? (
          <path
            d="M 25 25 L 70 25 L 70 112 L 290 112 L 290 25 L 335 25"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="2.5"
          />
        ) : (
          <path d="M 25 25 Q 180 185 335 25" fill="none" stroke="#0284c7" strokeWidth="2.5" />
        )}
        {mode === 'goalpost' ? (
          <text x="180" y="104" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#b45309">
            ในสเปก = ดีเท่ากันหมด (0 Loss)
          </text>
        ) : (
          <text x="180" y="152" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0284c7">
            ยิ่งห่าง Target ยิ่งสูญเสีย (โค้งพาราโบลา)
          </text>
        )}
      </svg>
      <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
        {mode === 'goalpost'
          ? 'แบบ Goalpost: ขอแค่ไม่หลุด LSL/USL ถือว่าเท่ากันทั้งหมด แต่ไม่สะท้อนคุณภาพจริงเมื่อเข้าใกล้ขอบสเปก'
          : 'แบบ Taguchi: ความสูญเสียเพิ่มขึ้นแบบกำลังสองเมื่อห่างจาก Target เป้าหมายจึงคือ On-Target with Minimum Variance'}
      </p>
    </div>
  );
};

/* 13. M4L2-S02: Bilateral vs Unilateral */
export const AstM4006BilateralUnilateral: React.FC = () => {
  const cards = [
    {
      title: '2 ด้าน (Bilateral)',
      example: 'ความยาวพิน 10.00 ± 0.15 mm',
      limits: 'มีทั้ง LSL และ USL',
      use: 'ใช้ Cp + Cpk',
      cpDim: false,
    },
    {
      title: '1 ด้าน ล่าง (LSL only)',
      example: 'Wire Bond Pull Force ≥ 5.0 gf',
      limits: 'มีเฉพาะ LSL (ยิ่งมากยิ่งดี)',
      use: 'ใช้ Cpl เท่านั้น (Cpk = Cpl)',
      cpDim: true,
    },
    {
      title: '1 ด้าน บน (USL only)',
      example: 'Flatness ≤ 0.05 mm / Leakage',
      limits: 'มีเฉพาะ USL (ยิ่งน้อยยิ่งดี)',
      use: 'ใช้ Cpu เท่านั้น (Cpk = Cpu)',
      cpDim: true,
    },
  ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
      {cards.map((c) => (
        <div
          key={c.title}
          className="rounded-xl border border-sky-400/40 bg-white dark:bg-slate-900/70 p-3 space-y-1.5"
        >
          <div className="font-bold text-sky-700 dark:text-sky-300">{c.title}</div>
          <div className="font-mono text-[11px] text-slate-700 dark:text-slate-200">{c.example}</div>
          <div className="text-slate-600 dark:text-slate-300">{c.limits}</div>
          <div className={`font-semibold ${c.cpDim ? 'text-slate-400 dark:text-slate-500' : 'text-emerald-700 dark:text-emerald-300'}`}>
            {c.use}
          </div>
          <div
            className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-bold ${
              c.cpDim
                ? 'border-slate-200 text-slate-300 line-through dark:border-slate-700 dark:text-slate-600'
                : 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200'
            }`}
          >
            Cp {c.cpDim ? 'ใช้ไม่ได้ (ไม่มีขอบ 2 ด้าน)' : 'คำนวณได้'}
          </div>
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
    <SvgShell w={w} h={h} title="กราฟ Normal เส้นเดียว: VOC คือ USL/LSL, VOP คือ μ±3σ, เส้น ±6σ และ UCL/LCL ของค่าเฉลี่ยกลุ่มที่แคบกว่า √n เท่า" data={{ voc: 1, vop: 1, six: 1 }}>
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
      <text x={cx} y={base + 48} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#047857">UCL/LCL ของค่าเฉลี่ยกลุ่ม x̄ (n = {n})</text>
      <text x={cx} y={base + 64} textAnchor="middle" fontSize={FONT} fill="#047857">= ±3σ/√n = ±{lim}σ (แคบกว่า √n เท่า)</text>
      <text x={cx} y={base + 80} textAnchor="middle" fontSize={FONT} fill="#334155">ใช้กับ x̄ เท่านั้น ไม่ใช่ชิ้นงานเดี่ยว</text>
    </SvgShell>
  );
};

export const AstM4007ThreeLimitsStack: React.FC = () => (
  <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-3 space-y-2" data-asset-m4-007>
    <div className="text-xs font-bold text-slate-800 dark:text-slate-100">Normal Distribution เส้นเดียว: VOC · VOP · ±6σ</div>
    <div className="mx-auto w-full max-w-xl">
      <div className="sm:hidden"><VocVopSvg w={260} /></div>
      <div className="hidden sm:block"><VocVopSvg w={360} /></div>
    </div>
    <ul className="space-y-0.5 text-[12px] text-slate-700 dark:text-slate-200">
      <li><b className="text-rose-600">VOC (เสียงลูกค้า)</b> = USL/LSL ใช้ตัดสินชิ้นงานรายชิ้น · ตำแหน่งในภาพเป็นตัวอย่าง</li>
      <li><b className="text-sky-700">VOP (เสียงกระบวนการ)</b> = μ ± 3σ ช่วงธรรมชาติของชิ้นงานเดี่ยว</li>
      <li><b className="text-violet-700">±6σ</b> = ถ้า USL/LSL อยู่ที่ ±6σ จะได้ Cp = (USL−LSL)/6σ = 2.00</li>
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
      <div className="text-xs font-bold text-indigo-700 dark:text-indigo-300">
        บันได Capability → PPM (กดดูทีละขั้น)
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
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            {s.cpk}
          </button>
        ))}
      </div>
      <div className="rounded-lg border border-indigo-300 bg-white p-2.5 text-center dark:border-indigo-700 dark:bg-slate-950/60">
        <div className="text-[11px] text-slate-500 dark:text-slate-400">
          Cpk {steps[active].cpk} ({steps[active].width})
        </div>
        <div className="text-lg font-extrabold text-indigo-700 dark:text-indigo-300">
          {steps[active].ppm} PPM
        </div>
      </div>
      <div className="space-y-0.5 text-[11px] text-slate-600 dark:text-slate-300">
        <div>1.50 (6.8 PPM) = เกณฑ์ของโรงงาน เซมิคอนดักเตอร์/อิเล็กทรอนิกส์</div>
        <div>1.67 (0.57 PPM) = เกณฑ์ของโรงงาน ยานยนต์/งานทั่วไป</div>
      </div>
    </div>
  );
};

/* 16. M4L4-S01: 3 Prerequisite Gates */
export const AstM4014PrerequisiteGates: React.FC = () => {
  const [unlocked, setUnlocked] = useState(0);
  const gates = [
    { title: '1) MSA Ready', detail: '%GRR < 10% ระบบวัดผ่าน' },
    { title: '2) Stability', detail: 'Control Chart เสถียร ไม่มี Special Cause' },
    { title: '3) Normality', detail: 'ข้อมูลปกติ p ≥ 0.05' },
  ];
  return (
    <div className="rounded-xl border border-emerald-500/40 bg-slate-50 dark:bg-slate-900/60 p-3 space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
          3 ด่านก่อนอ้าง Capability
        </div>
        <button
          type="button"
          onClick={() => setUnlocked((u) => (u + 1) % 4)}
          className="rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-emerald-700 transition"
        >
          {unlocked === 3 ? 'เริ่มปลดล็อกใหม่' : 'ปลดล็อกด่านถัดไป'}
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]">
        {gates.map((g, i) => {
          const open = i < unlocked;
          return (
            <div
              key={g.title}
              className={`rounded-lg border p-2 transition ${
                open
                  ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-950/40'
                  : 'border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-800/60'
              }`}
            >
              <div className={`font-bold ${open ? 'text-emerald-700 dark:text-emerald-300' : 'text-slate-600 dark:text-slate-300'}`}>
                {open ? '✓ ' : '🔒 '}
                {g.title}
              </div>
              <div className="mt-1 text-slate-600 dark:text-slate-300">{g.detail}</div>
            </div>
          );
        })}
      </div>
      <p className="text-[11px] text-slate-600 dark:text-slate-300">
        {unlocked < 3 ? 'ยังไม่ครบทุกด่าน — ห้ามรายงาน Cp/Cpk' : 'ครบทั้ง 3 ด่าน — รายงาน Capability ได้'}
      </p>
    </div>
  );
};

/* 17. M4L4-S02: Factory Cpk Criteria */
export const AstM4015FactoryCriteria: React.FC = () => (
  <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-3 space-y-2 text-[11px]">
    <div className="text-xs font-bold text-slate-800 dark:text-slate-100">เกณฑ์ของโรงงานตามอุตสาหกรรม</div>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
      <div className="rounded-lg border border-sky-400 bg-white p-2.5 dark:border-sky-700 dark:bg-slate-800/70">
        <div className="font-bold text-sky-700 dark:text-sky-300">ยานยนต์ / งานทั่วไป · AIAG</div>
        <div className="mt-1 font-mono text-slate-700 dark:text-slate-200">σ = R̄/d₂ (ภายในกลุ่ม)</div>
        <div className="mt-1 text-base font-extrabold text-sky-700 dark:text-sky-300">Cpk ≥ 1.67</div>
      </div>
      <div className="rounded-lg border border-indigo-400 bg-white p-2.5 dark:border-indigo-700 dark:bg-slate-800/70">
        <div className="font-bold text-indigo-700 dark:text-indigo-300">เซมิคอนดักเตอร์ · JEDEC</div>
        <div className="mt-1 font-mono text-slate-700 dark:text-slate-200">σ = SD ข้อมูลดิบทั้งชุด</div>
        <div className="mt-1 text-base font-extrabold text-indigo-700 dark:text-indigo-300">Cpk ≥ 1.50</div>
      </div>
    </div>
    <div className="space-y-0.5 text-slate-600 dark:text-slate-300">
      <div>ปัด Cpk เป็นทศนิยม 2 ตำแหน่งก่อนเทียบเกณฑ์</div>
      <div>ต่ำกว่าเกณฑ์ = ไม่ผ่าน → Containment + แผนแก้ไข (Corrective Action Plan)</div>
    </div>
    <div className="rounded-lg bg-slate-900 px-2.5 py-1.5 text-slate-200">
      ในโรงงานนี้ Cpk = Cpk(AIAG) และ Ppk = Cpk(JEDEC)
    </div>
  </div>
);

/* 18. M4L4-S04: AIAG vs JEDEC σ Definitions + 3-tier Decision */
export const AstM4017AiagVsJedec: React.FC = () => (
  <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-3 space-y-2 text-[11px]">
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
      <div className="rounded-lg border border-sky-400 bg-white p-2.5 dark:border-sky-700 dark:bg-slate-800/70">
        <div className="font-bold text-sky-700 dark:text-sky-300">AIAG</div>
        <div className="mt-1 font-mono text-slate-700 dark:text-slate-200">Cp/Cpk ใช้ σ̂_within = R̄/d₂</div>
        <div className="mt-1 text-slate-600 dark:text-slate-300">วัดความแปรปรวนภายในกลุ่มย่อย</div>
      </div>
      <div className="rounded-lg border border-indigo-400 bg-white p-2.5 dark:border-indigo-700 dark:bg-slate-800/70">
        <div className="font-bold text-indigo-700 dark:text-indigo-300">JEDEC JESD557C</div>
        <div className="mt-1 font-mono text-slate-700 dark:text-slate-200">Cp/Cpk ใช้ ST = SD ข้อมูลดิบ</div>
        <div className="mt-1 text-slate-600 dark:text-slate-300">ใกล้ Pp/Ppk ของ AIAG — ต้องระบุนิยาม</div>
      </div>
    </div>
    <div className="grid grid-cols-2 gap-1 text-center">
      <div className="rounded-lg border border-emerald-400 bg-emerald-50 px-1.5 py-2 dark:bg-emerald-950/40">
        <div className="font-bold text-emerald-700 dark:text-emerald-300">1. ผ่าน</div>
        <div className="text-slate-600 dark:text-slate-300">≥ 1.67 (AIAG) / ≥ 1.50 (JEDEC)</div>
      </div>
      <div className="rounded-lg border border-rose-400 bg-rose-50 px-1.5 py-2 dark:bg-rose-950/40">
        <div className="font-bold text-rose-700 dark:text-rose-300">2. ไม่ผ่าน</div>
        <div className="text-slate-600 dark:text-slate-300">Containment + แผนแก้ไข</div>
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
interface IdxRow { id: string; name: string; basis: string; formula: React.ReactNode; sigma: React.ReactNode; avg: React.ReactNode }
const IDX_ROWS: IdxRow[] = [
  {
    id: 'Cpk', name: 'Process Capability', basis: 'ใช้ within-sample variation · ข้อมูลระยะสั้น',
    formula: <>min[(USL − X̄)/3<SigX />, (X̄ − LSL)/3<SigX />]</>,
    sigma: <><SigX /> = R̄/d2 หรือ s̄/c4</>,
    avg: <><SigX bar /> = R̄/(d2√n) หรือ s̄/(c4√n)</>,
  },
  {
    id: 'Ppk', name: 'Process Performance', basis: 'ใช้ total variation · ข้อมูลระยะยาว',
    formula: <>min[(USL − X̄)/3<SigX />, (X̄ − LSL)/3<SigX />]</>,
    sigma: <><SigX /> = s (SD ของข้อมูลดิบทั้งหมด)</>,
    avg: <><SigX bar /> = s<sub>x̄</sub></>,
  },
  {
    id: 'Cp', name: 'Potential Capability', basis: 'ใช้ within-sample variation',
    formula: <>(USL − LSL)/6<SigX /></>,
    sigma: <><SigX /> = R̄/d2 หรือ s̄/c4 (within)</>,
    avg: <><SigX bar /> = R̄/(d2√n) หรือ s̄/(c4√n)</>,
  },
  {
    id: 'Pp', name: 'Potential Performance', basis: 'ใช้ total variation',
    formula: <>(USL − LSL)/6<SigX /></>,
    sigma: <><SigX /> = s (SD ของข้อมูลดิบทั้งหมด)</>,
    avg: <><SigX bar /> = s<sub>x̄</sub></>,
  },
];
export const AstM4019CapabilityIndices: React.FC = () => (
  <div className="space-y-2 rounded-xl border border-slate-300 bg-slate-50 p-3 text-slate-900 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-100" data-asset-m4-019>
    <div className="text-xs font-bold sm:text-sm">นิยามดัชนีความสามารถ Cp / Cpk / Pp / Ppk</div>
    {/* phone: one card per index */}
    <div className="space-y-2 md:hidden">
      {IDX_ROWS.map((r) => (
        <div key={r.id} className="rounded-lg border border-slate-300 bg-white p-2 text-xs leading-6 text-slate-900" data-idx={r.id}>
          <div className="font-bold text-sky-800">{r.id} <span className="font-normal text-slate-600">— {r.name}</span></div>
          <div className="text-slate-600">{r.basis}</div>
          <div className="mt-1"><b>สูตร (raw data):</b> {r.id} = {withBars(r.formula)}</div>
          <div><b>Sigma ที่ใช้:</b> {withBars(r.sigma)}</div>
          <div><b>เมื่อใช้ sample averages:</b> {withBars(r.avg)}</div>
        </div>
      ))}
    </div>
    {/* tablet/desktop: table */}
    <div className="hidden overflow-x-auto md:block">
      <table className="w-full border-collapse bg-white text-sm leading-7 text-slate-900" data-table="indices">
        <thead>
          <tr className="bg-slate-800 text-white">
            {['Index', 'Definition', 'สูตร (raw data)', 'Sigma ที่ใช้', 'สูตรเมื่อใช้ sample averages'].map((h) => (
              <th key={h} className="border border-slate-300 px-2 py-1 text-left">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {IDX_ROWS.map((r) => (
            <tr key={r.id} data-idx={r.id}>
              <td className="border border-slate-300 px-2 py-1 font-bold text-sky-800">{r.id}</td>
              <td className="border border-slate-300 px-2 py-1"><b>{r.name}</b><br />{r.basis}</td>
              <td className="border border-slate-300 px-2 py-1">{r.id} = {withBars(r.formula)}</td>
              <td className="border border-slate-300 px-2 py-1">{withBars(r.sigma)}</td>
              <td className="border border-slate-300 px-2 py-1">{withBars(r.avg)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <div className="rounded-lg border border-violet-300 bg-violet-50 p-2 text-xs text-violet-950 sm:text-sm" data-nonnormal>
      <b>Ppk / Pp สำหรับข้อมูลไม่ปกติ (ใช้เปอร์เซ็นไทล์):</b>
      <div>Ppk% = min[(USL − P50)/(P99.865 − P50), (P50 − LSL)/(P50 − P0.135)]</div>
      <div>Pp% = (USL − LSL)/(P99.865 − P0.135)</div>
    </div>
    <div className="text-[11px] text-slate-700 dark:text-slate-300 sm:text-xs">
      n = ขนาดตัวอย่าง · {withBars('X̄')} = ค่าเฉลี่ย · {withBars('X̿')} = grand average · {withBars('R̄')} = ค่าเฉลี่ยพิสัย · {withBars('s̄')} = ค่าเฉลี่ย SD · <Hat c="σ" /><sub>x</sub> = sigma ประมาณของกระบวนการ · <Hat c="σ" /><sub>x̄</sub> = sigma ประมาณของค่าเฉลี่ยตัวอย่าง
    </div>
    <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 sm:text-sm" data-source>ที่มา: Capability Metrics.pdf p.48 (Cypress Statistical Analysis Guidelines, Appendix D)</p>
  </div>
);
