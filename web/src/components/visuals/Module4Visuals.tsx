import React, { useState, useEffect } from 'react';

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
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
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
    </div>
  </div>
);

/* 9. M4L3-S06: Animation ประกอบการคำนวณ Step-by-Step */
export const AstM4013WorkedAnimation: React.FC = () => {
  const [step, setStep] = useState(0);
  const steps = [
    { title: 'ขั้นที่ 1: ข้อมูลตั้งต้น', detail: 'n = 5, d₂ = 2.326, USL = 10.20, LSL = 9.80, X̄̄ = 10.02, R̄ = 0.116' },
    { title: 'ขั้นที่ 2: หา σ̂_within', detail: 'σ̂_within = R̄ / d₂ = 0.116 / 2.326 = 0.0499' },
    { title: 'ขั้นที่ 3: คำนวณ Cp', detail: 'Cp = (10.20 − 9.80) / (6 × 0.0499) = 0.40 / 0.2994 = 1.34' },
    { title: 'ขั้นที่ 4: คำนวณ Cpk', detail: 'Cpu = (10.20 − 10.02) / (3 × 0.0499) = 1.20 | Cpl = 1.47 → Cpk = min(1.20, 1.47) = 1.20' },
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
          Workshop & Solution: ข้อมูล 14 กลุ่มย่อย (SG-01..14)
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setPhase('raw')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold ${phase === 'raw' ? 'bg-rose-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200'}`}
          >
            1. ข้อมูลดิบ (รวม SG-07)
          </button>
          <button
            type="button"
            onClick={() => setPhase('cleaned')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold ${phase === 'cleaned' ? 'bg-emerald-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200'}`}
          >
            2. หลังตัด SG-07 (เฉลย)
          </button>
        </div>
      </div>
      {phase === 'raw' ? (
        <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/30 border border-rose-300 text-xs space-y-1">
          <div className="font-bold text-rose-700 dark:text-rose-300">พบจุดนอกเส้นควบคุมที่ SG-07!</div>
          <p className="text-slate-600 dark:text-slate-300">
            ไม่สามารถใช้ค่า Cpk/Ppk สรุปผลถาวรได้ทันที ต้องสืบหา Special Cause ที่ SG-07 ก่อน
          </p>
        </div>
      ) : (
        <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-300 text-xs space-y-1">
          <div className="font-bold text-emerald-700 dark:text-emerald-300">ผลคำนวณหลังตัด SG-07: Cpk = 1.83 | Ppk = 1.93</div>
          <p className="text-slate-600 dark:text-slate-300">
            หมายเหตุ: เหลือ 13–14 กลุ่ม (น้อยกว่า 25 กลุ่ม) จึงต้องรายงานเป็น <strong>ค่าเบื้องต้น (Preliminary)</strong> เท่านั้น
          </p>
        </div>
      )}
    </div>
  );
};
