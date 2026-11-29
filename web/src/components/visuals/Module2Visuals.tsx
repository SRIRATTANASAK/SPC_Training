import React, { useState } from 'react';

// ---------------------------------------------------------------------------
// AST-M2-001: Variation to Probability Hero (M2L1-S01)
// CNC bore inspection histogram bars morphing into probability density curve
// ---------------------------------------------------------------------------
export const AstM2001VariationHero: React.FC = () => {
  const [showCurve, setShowCurve] = useState(true);
  const bars = [
    { x: 52, h: 16, val: '19.94' },
    { x: 96, h: 36, val: '19.96' },
    { x: 140, h: 72, val: '19.98' },
    { x: 184, h: 112, val: '20.00' },
    { x: 228, h: 76, val: '20.02' },
    { x: 272, h: 38, val: '20.04' },
    { x: 316, h: 18, val: '20.06' },
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-950 p-3.5 text-white shadow-sm space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-400">
            AST-M2-001 • Variation → Probability → SPC
          </span>
          <div className="text-xs font-bold text-slate-200">
            รู้ระดับความแปรปรวน = ทำนายความเสี่ยงของเสียได้ล่วงหน้า
          </div>
        </div>
        <button
          type="button"
          onClick={() => setShowCurve((v) => !v)}
          className="rounded-lg border border-sky-500/50 bg-sky-900/60 px-2.5 py-1 text-[11px] font-bold text-sky-200 hover:bg-sky-800/80 transition cursor-pointer"
        >
          {showCurve ? 'แสดงเฉพาะ Histogram ชิ้นงาน' : 'แปลงสู่โค้งความน่าจะเป็น P(X)'}
        </button>
      </div>

      <svg viewBox="0 0 420 185" className="w-full mx-auto">
        {/* Spec limits */}
        <line x1="36" y1="18" x2="36" y2="148" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="36" y="13" textAnchor="middle" className="fill-rose-400 text-[9px] font-bold">
          LSL 19.90
        </text>
        <line x1="368" y1="18" x2="368" y2="148" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="368" y="13" textAnchor="middle" className="fill-rose-400 text-[9px] font-bold">
          USL 20.10
        </text>

        {/* Target centerline */}
        <line x1="202" y1="18" x2="202" y2="148" stroke="#10b981" strokeWidth="1.2" strokeDasharray="3 3" />
        <text x="202" y="13" textAnchor="middle" className="fill-emerald-400 text-[9px] font-bold">
          Target μ = 20.00 mm
        </text>

        {/* Histogram Bars */}
        {bars.map((b, i) => (
          <g key={i}>
            <rect
              x={b.x}
              y={148 - b.h}
              width="36"
              height={b.h}
              rx="3"
              fill="#0284c7"
              fillOpacity={showCurve ? 0.45 : 0.85}
              stroke="#38bdf8"
              strokeWidth="1.2"
            />
            <text
              x={b.x + 18}
              y="162"
              textAnchor="middle"
              className="fill-slate-400 text-[9px] font-mono"
            >
              {b.val}
            </text>
          </g>
        ))}

        {/* Shaded Probability Tail */}
        {showCurve && (
          <>
            <polygon
              points="335,148 335,134 352,141 368,145 385,147 385,148"
              fill="#f43f5e"
              opacity="0.65"
            />
            <path
              d="M 28 147 C 75 146, 115 130, 148 80 C 172 42, 188 26, 202 26 C 216 26, 232 42, 256 80 C 289 130, 329 146, 376 147"
              fill="none"
              stroke="#fbbf24"
              strokeWidth="3"
            />
            <text x="315" y="52" className="fill-amber-300 text-[10px] font-bold">
              PDF f(x)
            </text>
            <text x="355" y="125" textAnchor="middle" className="fill-rose-300 text-[9px] font-bold">
              P(X &gt; USL)
            </text>
          </>
        )}

        <line x1="20" y1="148" x2="395" y2="148" stroke="#475569" strokeWidth="1.5" />
        <text x="202" y="178" textAnchor="middle" className="fill-slate-300 text-[10px] font-semibold">
          ขนาดรูเจาะ CNC Bore Diameter (mm) → พื้นที่ใต้โค้ง = โอกาสเกิดของเสีย
        </text>
      </svg>
    </div>
  );
};

// ---------------------------------------------------------------------------
// AST-M2-002: Common Cause Wave (M2L1-S02)
// Stable run chart oscillating uniformly inside Common Cause band + micro sources
// Note per Q5: Do NOT label frame as 5M1E or 4M1E
// ---------------------------------------------------------------------------
export const AstM2002CommonCauseWave: React.FC = () => {
  const pts = [
    20.002, 19.997, 20.005, 19.995, 20.001, 20.006, 19.994, 20.003, 19.998, 20.004, 19.996, 20.001,
  ];
  const microSources = [
    { title: 'แรงสั่นสะเทือนตามธรรมชาติ', desc: 'Spindle / Bearing ปกติ' },
    { title: 'อุณหภูมิห้องแกว่งเล็กน้อย', desc: '±0.5 °C ตลอดกะทำงาน' },
    { title: 'ความแข็งวัตถุดิบใน Spec', desc: 'ความต่างระดับจุลภาคใน Lot' },
    { title: 'ความละเอียดการอ่านค่า', desc: 'Gauge Repeatability ปกติ' },
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-950 p-3.5 text-white shadow-sm space-y-2.5">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-400">
          AST-M2-002 • Common Cause Variation (System Noise)
        </span>
        <span className="rounded-full bg-emerald-900/70 border border-emerald-500/40 px-2.5 py-0.5 text-[10px] font-bold text-emerald-200">
          Stable / In Statistical Control
        </span>
      </div>

      <svg viewBox="0 0 440 155" className="w-full">
        {/* Control zone band */}
        <rect x="42" y="28" width="375" height="94" fill="#064e3b" opacity="0.28" rx="4" />
        <line x1="42" y1="28" x2="417" y2="28" stroke="#34d399" strokeWidth="1.2" strokeDasharray="4 3" />
        <text x="38" y="31" textAnchor="end" className="fill-emerald-400 text-[9px] font-mono">
          +3σ
        </text>

        <line x1="42" y1="75" x2="417" y2="75" stroke="#38bdf8" strokeWidth="1.5" />
        <text x="38" y="78" textAnchor="end" className="fill-sky-300 text-[9px] font-mono">
          CL (μ)
        </text>

        <line x1="42" y1="122" x2="417" y2="122" stroke="#34d399" strokeWidth="1.2" strokeDasharray="4 3" />
        <text x="38" y="125" textAnchor="end" className="fill-emerald-400 text-[9px] font-mono">
          -3σ
        </text>

        {/* Connected wave */}
        <polyline
          fill="none"
          stroke="#38bdf8"
          strokeWidth="2.2"
          points={pts
            .map((v, i) => {
              const x = 58 + i * 31;
              const y = 75 - (v - 20.0) * 4500;
              return `${x},${y.toFixed(1)}`;
            })
            .join(' ')}
        />
        {pts.map((v, i) => {
          const x = 58 + i * 31;
          const y = 75 - (v - 20.0) * 4500;
          return (
            <circle key={i} cx={x} cy={y} r="3.8" fill="#38bdf8" stroke="#0f172a" strokeWidth="1.2" />
          );
        })}
        <text x="230" y="145" textAnchor="middle" className="fill-slate-300 text-[10px]">
          แกว่งตัวสม่ำเสมอในกรอบธรรมชาติ — คาดเดาขอบเขตผลลัพธ์ได้ (Predictable)
        </text>
      </svg>

      {/* Micro-source badges (without 5M1E/4M1E label per Q5) */}
      <div className="grid grid-cols-2 gap-1.5 pt-1">
        {microSources.map((s, idx) => (
          <div key={idx} className="rounded-lg border border-slate-800 bg-slate-900/90 px-2.5 py-1.5 text-[11px]">
            <div className="font-bold text-sky-300">{s.title}</div>
            <div className="text-[10px] text-slate-400">{s.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// AST-M2-003: Special Cause vs Tampering (M2L1-S03)
// Split chart: Assignable Spike/Shift signal vs Erratic Over-adjustment (Tampering)
// ---------------------------------------------------------------------------
export const AstM2003SpecialVsTampering: React.FC = () => {
  const [mode, setMode] = useState<'both' | 'special' | 'tampering'>('both');
  const specialPts = [75, 72, 77, 74, 76, 73, 22, 34, 30, 28]; // Spike + shift out of control
  const tamperPts = [75, 58, 96, 44, 112, 30, 124, 24, 126, 28]; // Widening oscillation (SD ~ 1.41x)

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-950 p-3.5 text-white shadow-sm space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-rose-400">
          AST-M2-003 • Special Cause Signal vs Tampering Chaos
        </span>
        <div className="flex gap-1">
          {(
            [
              { id: 'both', label: 'เทียบ 2 กราฟ' },
              { id: 'special', label: 'Special Cause' },
              { id: 'tampering', label: 'Tampering (ปรับมั่ว)' },
            ] as const
          ).map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setMode(b.id)}
              className={`rounded px-2 py-0.5 text-[10px] font-bold transition cursor-pointer ${
                mode === b.id ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 440 165" className="w-full">
        {/* UCL / CL / LCL */}
        <line x1="36" y1="36" x2="420" y2="36" stroke="#f43f5e" strokeWidth="1.2" strokeDasharray="4 3" />
        <text x="32" y="39" textAnchor="end" className="fill-rose-400 text-[9px] font-mono">
          UCL
        </text>
        <line x1="36" y1="75" x2="420" y2="75" stroke="#64748b" strokeWidth="1.2" />
        <text x="32" y="78" textAnchor="end" className="fill-slate-400 text-[9px] font-mono">
          CL
        </text>
        <line x1="36" y1="114" x2="420" y2="114" stroke="#f43f5e" strokeWidth="1.2" strokeDasharray="4 3" />
        <text x="32" y="117" textAnchor="end" className="fill-rose-400 text-[9px] font-mono">
          LCL
        </text>

        {/* Special Cause Curve */}
        {(mode === 'both' || mode === 'special') && (
          <g>
            <polyline
              fill="none"
              stroke="#fb7185"
              strokeWidth="2.4"
              points={specialPts.map((y, i) => `${52 + i * 38},${y}`).join(' ')}
            />
            {specialPts.map((y, i) => {
              const x = 52 + i * 38;
              const isOoc = y < 36;
              return (
                <g key={i}>
                  <circle
                    cx={x}
                    cy={y}
                    r={isOoc ? 5 : 3.5}
                    fill={isOoc ? '#f43f5e' : '#38bdf8'}
                    stroke="#fff"
                    strokeWidth="1"
                  />
                </g>
              );
            })}
            <text x="280" y="16" className="fill-rose-400 text-[10px] font-bold">
              🚨 Special Cause Spike/Shift (มีดบิ่น/ตั้ง Offset ผิด)
            </text>
          </g>
        )}

        {/* Tampering Curve */}
        {(mode === 'both' || mode === 'tampering') && (
          <g>
            <polyline
              fill="none"
              stroke="#fbbf24"
              strokeWidth="2"
              strokeDasharray="4 2"
              points={tamperPts.map((y, i) => `${52 + i * 38},${y}`).join(' ')}
            />
            {tamperPts.map((y, i) => (
              <rect
                key={i}
                x={52 + i * 38 - 3}
                y={y - 3}
                width="6"
                height="6"
                fill="#fbbf24"
                stroke="#0f172a"
              />
            ))}
            <text x="220" y="148" textAnchor="middle" className="fill-amber-300 text-[10px] font-bold">
              ⚠️ Tampering (ปรับชดเชยทุกชิ้น): ความแปรปรวนพุ่ง 2 เท่า (SD ≈ 1.41×)
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};

// ---------------------------------------------------------------------------
// AST-M2-005: Series Line FPY Flow (M2L2-S01)
// 3 assembly stations showing green good yield shrinking: 95% x 95% x 95% = 85.74%
// ---------------------------------------------------------------------------
export const AstM2005SeriesFpyFlow: React.FC = () => {
  const stations = [
    { id: 'Station 1: CNC Boring', yieldPct: 95.0, cumPct: 95.0, scrapPct: 5.0 },
    { id: 'Station 2: Honing', yieldPct: 95.0, cumPct: 90.25, scrapPct: 4.75 },
    { id: 'Station 3: Final Assembly', yieldPct: 95.0, cumPct: 85.74, scrapPct: 4.51 },
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-950 p-3.5 text-white shadow-sm space-y-3">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-400">
          AST-M2-005 • Rolled First Pass Yield (Series FPY)
        </span>
        <span className="rounded-md bg-amber-500/20 border border-amber-400/40 px-2 py-0.5 font-mono text-xs font-extrabold text-amber-300">
          0.95 × 0.95 × 0.95 = 85.74%
        </span>
      </div>

      <div className="space-y-2.5">
        {stations.map((st, idx) => (
          <div key={st.id} className="rounded-lg border border-slate-800 bg-slate-900 p-2.5 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-100">
                {idx + 1}. {st.id} <span className="text-sky-400 font-mono">(Y{idx + 1} = {st.yieldPct}%)</span>
              </span>
              <span className="font-mono font-extrabold text-emerald-400">
                สะสมคงเหลือ {st.cumPct.toFixed(2)}%
              </span>
            </div>
            <div className="h-4 w-full rounded-full bg-slate-800 overflow-hidden flex">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-sky-500 transition-all"
                style={{ width: `${st.cumPct}%` }}
              />
              <div
                className="h-full bg-rose-500/80"
                style={{ width: `${100 - st.cumPct}%` }}
                title={`สูญเสียสะสม ${(100 - st.cumPct).toFixed(2)}%`}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-rose-500/40 bg-rose-950/40 px-3 py-2 text-xs flex items-center justify-between">
        <span className="text-rose-200 font-semibold">
          แม้แต่ละสถานีผ่าน 95% แต่เมื่อต่ออนุกรม 3 สถานี:
        </span>
        <span className="font-mono font-extrabold text-amber-300">
          FPY = 85.74% (เสีย/ซ่อมรวม 14.26%)
        </span>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// AST-M2-006: Inspection Risk 2x2 Matrix (M2L2-S02)
// Quadrant diagram: True Good/Defect vs Call Pass/Fail highlighting False Alarm & Escape
// ---------------------------------------------------------------------------
export const AstM2006InspectionRiskMatrix: React.FC = () => {
  const [selected, setSelected] = useState<'alpha' | 'beta' | 'ok1' | 'ok2'>('alpha');

  const details: Record<'alpha' | 'beta' | 'ok1' | 'ok2', { title: string; desc: string }> = {
    alpha: {
      title: 'Type I Error (α) — False Alarm (Producer’s Risk)',
      desc: 'ชิ้นงานจริงดี (In Spec / In Control) แต่ระบบตรวจวัดหรือกราฟเตือนว่า "ไม่ผ่าน" ทำให้เสียต้นทุนคัดแยกหรือหยุดเครื่องโดยไม่จำเป็น',
    },
    beta: {
      title: 'Type II Error (β) — Escape / Miss (Consumer’s Risk)',
      desc: 'ชิ้นงานจริงเสียหรือกระบวนการเลื่อน (Out of Spec / Shift) แต่ตรวจว่า "ผ่าน" ทำให้ของเสียหลุดไปหาลูกค้า อันตรายที่สุด!',
    },
    ok1: {
      title: 'Correct Acceptance (1 − α)',
      desc: 'ชิ้นงานจริงดี และผลการตรวจตัดสินว่า "ผ่าน" อย่างถูกต้อง',
    },
    ok2: {
      title: 'Correct Detection / Power (1 − β)',
      desc: 'ชิ้นงานจริงเสีย และระบบตรวจจับได้ว่า "ไม่ผ่าน" ทันท่วงที',
    },
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-950 p-3.5 text-white shadow-sm space-y-2.5">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-400">
          AST-M2-006 • ตารางความเสี่ยงการตรวจสอบ 2×2 (Inspection Risk Matrix)
        </span>
        <span className="text-[10px] text-slate-400">คลิกช่องเพื่อดูคำอธิบาย</span>
      </div>

      <div className="grid grid-cols-3 gap-1.5 text-xs text-center">
        <div className="rounded bg-slate-900 p-2 font-bold text-slate-400 flex items-center justify-center">
          สภาพจริง \ ผลตรวจ
        </div>
        <div className="rounded bg-slate-900 p-2 font-extrabold text-emerald-300 border border-slate-800">
          ตัดสินว่า &ldquo;ผ่าน (Pass)&rdquo;
        </div>
        <div className="rounded bg-slate-900 p-2 font-extrabold text-rose-300 border border-slate-800">
          ตัดสินว่า &ldquo;ตก (Fail)&rdquo;
        </div>

        {/* Row 1: True Good */}
        <div className="rounded bg-slate-900 p-2 font-extrabold text-sky-300 border border-slate-800 flex items-center justify-center">
          ของจริง &ldquo;ดี&rdquo; (True Good)
        </div>
        <button
          type="button"
          onClick={() => setSelected('ok1')}
          className={`rounded-lg p-2.5 border text-left transition cursor-pointer ${
            selected === 'ok1'
              ? 'border-emerald-400 bg-emerald-950/80 ring-1 ring-emerald-400'
              : 'border-slate-800 bg-slate-900/70 hover:bg-slate-900'
          }`}
        >
          <div className="font-extrabold text-emerald-300">✓ Correct Pass</div>
          <div className="text-[10px] text-slate-300 mt-0.5">ความเชื่อมั่น (1 − α)</div>
        </button>
        <button
          type="button"
          onClick={() => setSelected('alpha')}
          className={`rounded-lg p-2.5 border text-left transition cursor-pointer ${
            selected === 'alpha'
              ? 'border-amber-400 bg-amber-950/80 ring-1 ring-amber-400'
              : 'border-amber-500/40 bg-amber-950/30 hover:bg-amber-950/50'
          }`}
        >
          <div className="font-extrabold text-amber-300">⚠️ False Alarm (α)</div>
          <div className="text-[10px] text-amber-100 mt-0.5">Type I: ทิ้งของดี / หยุดเครื่องฟรี</div>
        </button>

        {/* Row 2: True Defect */}
        <div className="rounded bg-slate-900 p-2 font-extrabold text-rose-300 border border-slate-800 flex items-center justify-center">
          ของจริง &ldquo;เสีย&rdquo; (True Defect)
        </div>
        <button
          type="button"
          onClick={() => setSelected('beta')}
          className={`rounded-lg p-2.5 border text-left transition cursor-pointer ${
            selected === 'beta'
              ? 'border-rose-400 bg-rose-950/90 ring-1 ring-rose-400'
              : 'border-rose-500/40 bg-rose-950/35 hover:bg-rose-950/60'
          }`}
        >
          <div className="font-extrabold text-rose-300">🚨 Escape / Miss (β)</div>
          <div className="text-[10px] text-rose-100 mt-0.5">Type II: ของเสียหลุดไปลูกค้า!</div>
        </button>
        <button
          type="button"
          onClick={() => setSelected('ok2')}
          className={`rounded-lg p-2.5 border text-left transition cursor-pointer ${
            selected === 'ok2'
              ? 'border-emerald-400 bg-emerald-950/80 ring-1 ring-emerald-400'
              : 'border-slate-800 bg-slate-900/70 hover:bg-slate-900'
          }`}
        >
          <div className="font-extrabold text-emerald-300">✓ Correct Catch</div>
          <div className="text-[10px] text-slate-300 mt-0.5">อำนาจตรวจจับ (1 − β)</div>
        </button>
      </div>

      <div className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs">
        <div className="font-bold text-amber-300">{details[selected].title}</div>
        <div className="text-slate-300 mt-0.5 leading-relaxed">{details[selected].desc}</div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// AST-M2-007: Why Sampling Cards (M2L2-S03)
// 3 cards: Destructive testing, Speed/Cost, Visual 100% Inspection Fatigue (~80-85%)
// ---------------------------------------------------------------------------
export const AstM2007WhySamplingCards: React.FC = () => {
  const cards = [
    {
      num: '01',
      title: 'Destructive Testing (การทดสอบทำลายชิ้นงาน)',
      badge: 'ตรวจ 100% ไม่ได้เด็ดขาด',
      desc: 'เช่น ทดสอบดึงขาด (Tensile Pull Test), ผ่าเช็ครอยเชื่อมเชื่อมทะลุ, หรือกระแทกแตกหัก หากตรวจทุกชิ้นจะไม่มีสินค้าส่งลูกค้า',
      color: 'border-rose-500/40 bg-rose-950/30 text-rose-300',
    },
    {
      num: '02',
      title: 'High Speed & Cost (ความเร็วและต้นทุนการวัด)',
      badge: '10,000 ชิ้น/ชม.',
      desc: 'สายการผลิตความเร็วสูงไม่สามารถใช้ CMM หรือ Micrometer วัดละเอียดทุกชิ้นได้ทันเวลาและคุ้มต้นทุน',
      color: 'border-sky-500/40 bg-sky-950/30 text-sky-300',
    },
    {
      num: '03',
      title: '100% Inspection Fatigue (ความล้าจากการตรวจ 100%)',
      badge: 'จับได้เพียง ~80–85%*',
      desc: 'พนักงานตรวจด้วยสายตาซ้ำๆ เกิดความล้า ทำให้ของเสียยังหลุดรอด (*ค่าประมาณเพื่อการสอน ไม่ใช่ค่ามาตรฐานจากงานวิจัย)',
      color: 'border-amber-500/40 bg-amber-950/30 text-amber-300',
    },
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-950 p-3.5 text-white shadow-sm space-y-2.5">
      <div className="border-b border-slate-800 pb-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-400">
          AST-M2-007 • 3 เหตุผลหลักที่วิศวกรต้องใช้การสุ่มตัวอย่าง (Why Sampling?)
        </span>
      </div>
      <div className="space-y-2">
        {cards.map((c) => (
          <div key={c.num} className={`rounded-xl border p-3 ${c.color}`}>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-white">
                {c.num}. {c.title}
              </span>
              <span className="rounded bg-slate-900/90 px-2 py-0.5 text-[10px] font-bold border border-slate-700">
                {c.badge}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-200 leading-relaxed">{c.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// AST-M2-008: Population vs Sample (M2L2-S04)
// Lot bin N (mu, sigma) extracting random sample n (xbar, s) vs biased top-layer grab
// ---------------------------------------------------------------------------
export const AstM2008PopulationVsSample: React.FC = () => {
  const [biased, setBiased] = useState(false);

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-950 p-3.5 text-white shadow-sm space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-400">
          AST-M2-008 • Population (N, μ, σ, p) vs Sample (n, x̄, s, p̂)
        </span>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => setBiased(false)}
            className={`rounded px-2.5 py-1 text-[10px] font-bold transition cursor-pointer ${
              !biased ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-300'
            }`}
          >
            ✓ สุ่มแบบตัวแทนที่ดี (Random)
          </button>
          <button
            type="button"
            onClick={() => setBiased(true)}
            className={`rounded px-2.5 py-1 text-[10px] font-bold transition cursor-pointer ${
              biased ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-300'
            }`}
          >
            ⚠️ สุ่มเฉพาะผิวบน (Biased)
          </button>
        </div>
      </div>

      <svg viewBox="0 0 440 165" className="w-full">
        {/* Population Bin */}
        <rect x="20" y="22" width="175" height="125" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.8" />
        <text x="107" y="16" textAnchor="middle" className="fill-sky-300 text-[10px] font-bold">
          Population Lot (N = 1,000 • μ, σ, p)
        </text>

        {/* Top layer highlight if biased */}
        {biased && (
          <rect
            x="24"
            y="26"
            width="167"
            height="34"
            rx="4"
            fill="#f43f5e"
            fillOpacity="0.28"
            stroke="#fb7185"
            strokeDasharray="3 2"
          />
        )}

        {/* Dots in population bin */}
        {Array.from({ length: 24 }, (_, i) => {
          const row = Math.floor(i / 6);
          const col = i % 6;
          const cx = 42 + col * 26;
          const cy = 42 + row * 26;
          const picked = biased ? row === 0 && col < 5 : i % 5 === 0;
          return (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={picked ? 5.5 : 4}
              fill={picked ? (biased ? '#fb7185' : '#34d399') : '#475569'}
              stroke={picked ? '#ffffff' : 'none'}
              strokeWidth="1.2"
            />
          );
        })}

        {/* Arrow */}
        <line x1="205" y1="84" x2="255" y2="84" stroke={biased ? '#fb7185' : '#34d399'} strokeWidth="2.5" />
        <polygon
          points="255,79 266,84 255,89"
          fill={biased ? '#fb7185' : '#34d399'}
        />
        <text x="235" y="72" textAnchor="middle" className="fill-slate-300 text-[9px] font-bold">
          {biased ? 'หยิบแต่ชั้นบน' : 'สุ่มกระจายทั่วถัง'}
        </text>

        {/* Sample Basket */}
        <rect
          x="275"
          y="36"
          width="145"
          height="96"
          rx="8"
          fill="#0f172a"
          stroke={biased ? '#fb7185' : '#34d399'}
          strokeWidth="1.8"
        />
        <text x="347" y="28" textAnchor="middle" className="fill-emerald-300 text-[10px] font-bold">
          Sample (n = 5 • x̄, s, p̂)
        </text>
        {[0, 1, 2, 3, 4].map((k) => (
          <circle
            key={k}
            cx={297 + k * 25}
            cy="75"
            r="6"
            fill={biased ? '#fb7185' : '#34d399'}
            stroke="#fff"
            strokeWidth="1.2"
          />
        ))}
        <text x="347" y="112" textAnchor="middle" className="fill-slate-200 text-[9.5px] font-semibold">
          {biased ? '❌ เกิด Bias (เพิ่ม n ก็ไม่หาย!)' : '✓ x̄ เป็นตัวแทนที่ดีของ μ'}
        </text>
      </svg>
    </div>
  );
};

// ---------------------------------------------------------------------------
// AST-M2-009: Distribution Roadmap (M2L3-S01)
// Tree branching into Normal (Variable), Binomial (Defective), Poisson (Defect) -> SPC
// ---------------------------------------------------------------------------
export const AstM2009DistributionRoadmap: React.FC = () => {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-950 p-3.5 text-white shadow-sm space-y-2.5">
      <div className="border-b border-slate-800 pb-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-400">
          AST-M2-009 • แผนผังเลือกการแจกแจงความน่าจะเป็นสู่ Control Chart
        </span>
      </div>

      <svg viewBox="0 0 460 190" className="w-full">
        {/* Root node */}
        <rect x="10" y="72" width="92" height="44" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
        <text x="56" y="91" textAnchor="middle" className="fill-white text-[10px] font-extrabold">
          ข้อมูลคุณภาพ
        </text>
        <text x="56" y="105" textAnchor="middle" className="fill-sky-300 text-[8.5px]">
          (Shopfloor Data)
        </text>

        {/* Branches */}
        <path d="M 102 94 L 135 34 L 160 34" fill="none" stroke="#38bdf8" strokeWidth="2" />
        <path d="M 102 94 L 160 94" fill="none" stroke="#fbbf24" strokeWidth="2" />
        <path d="M 102 94 L 135 154 L 160 154" fill="none" stroke="#34d399" strokeWidth="2" />

        {/* Node 1: Normal */}
        <rect x="160" y="12" width="145" height="44" rx="6" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="1.5" />
        <text x="232" y="30" textAnchor="middle" className="fill-sky-200 text-[10px] font-extrabold">
          1. Normal Distribution
        </text>
        <text x="232" y="45" textAnchor="middle" className="fill-white text-[8.5px]">
          วัดค่าต่อเนื่อง (mm, g, N·m)
        </text>
        <line x1="305" y1="34" x2="335" y2="34" stroke="#38bdf8" strokeWidth="1.8" />
        <rect x="335" y="16" width="115" height="36" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.2" />
        <text x="392" y="38" textAnchor="middle" className="fill-sky-300 text-[10px] font-extrabold">
          X̄-R, X̄-S, I-MR
        </text>

        {/* Node 2: Binomial */}
        <rect x="160" y="72" width="145" height="44" rx="6" fill="#78350f" stroke="#fbbf24" strokeWidth="1.5" />
        <text x="232" y="90" textAnchor="middle" className="fill-amber-200 text-[10px] font-extrabold">
          2. Binomial Distribution
        </text>
        <text x="232" y="105" textAnchor="middle" className="fill-white text-[8.5px]">
          นับชิ้นเสีย Pass/Fail (Defective)
        </text>
        <line x1="305" y1="94" x2="335" y2="94" stroke="#fbbf24" strokeWidth="1.8" />
        <rect x="335" y="76" width="115" height="36" rx="6" fill="#0f172a" stroke="#fbbf24" strokeWidth="1.2" />
        <text x="392" y="98" textAnchor="middle" className="fill-amber-300 text-[10px] font-extrabold">
          P Chart, NP Chart
        </text>

        {/* Node 3: Poisson */}
        <rect x="160" y="132" width="145" height="44" rx="6" fill="#064e3b" stroke="#34d399" strokeWidth="1.5" />
        <text x="232" y="150" textAnchor="middle" className="fill-emerald-200 text-[10px] font-extrabold">
          3. Poisson Distribution
        </text>
        <text x="232" y="165" textAnchor="middle" className="fill-white text-[8.5px]">
          นับจุดตำหนิต่อหน่วย (Defects)
        </text>
        <line x1="305" y1="154" x2="335" y2="154" stroke="#34d399" strokeWidth="1.8" />
        <rect x="335" y="136" width="115" height="36" rx="6" fill="#0f172a" stroke="#34d399" strokeWidth="1.2" />
        <text x="392" y="158" textAnchor="middle" className="fill-emerald-300 text-[10px] font-extrabold">
          C Chart, U Chart
        </text>
      </svg>
    </div>
  );
};

// ---------------------------------------------------------------------------
// AST-M2-010: Normal Bell Curve (M2L3-S02)
// Symmetry axis Mean=Median=Mode, +-1/2/3 sigma areas, toggle Shifted Mean vs Widened Sigma
// ---------------------------------------------------------------------------
export const AstM2010NormalBellCurve: React.FC = () => {
  const [preset, setPreset] = useState<'baseline' | 'shifted' | 'widened'>('baseline');

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-950 p-3.5 text-white shadow-sm space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-400">
          AST-M2-010 • Normal Distribution (Mean = Median = Mode)
        </span>
        <div className="flex gap-1">
          {(
            [
              { id: 'baseline', label: 'ตรงเป้า (μ₀, σ₀)' },
              { id: 'shifted', label: 'Shifted Mean (μ เลื่อน)' },
              { id: 'widened', label: 'Widened Sigma (σ กว้างขึ้น)' },
            ] as const
          ).map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPreset(p.id)}
              className={`rounded px-2 py-0.5 text-[10px] font-bold transition cursor-pointer ${
                preset === p.id ? 'bg-sky-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 460 175" className="w-full">
        {/* Empirical bands */}
        <rect x="65" y="25" width="330" height="118" fill="#1e293b" opacity="0.45" rx="4" />
        <rect x="120" y="25" width="220" height="118" fill="#0c4a6e" opacity="0.45" rx="4" />
        <rect x="175" y="25" width="110" height="118" fill="#0284c7" opacity="0.35" rx="4" />

        {/* Baseline Curve */}
        <path
          d="M 45 143 C 110 143, 155 125, 185 72 C 205 38, 218 28, 230 28 C 242 28, 255 38, 275 72 C 305 125, 350 143, 415 143"
          fill="none"
          stroke={preset === 'baseline' ? '#38bdf8' : '#64748b'}
          strokeWidth={preset === 'baseline' ? '3' : '1.5'}
          strokeDasharray={preset === 'baseline' ? undefined : '4 3'}
        />

        {/* Shifted Mean Curve */}
        {preset === 'shifted' && (
          <path
            d="M 100 143 C 165 143, 210 125, 240 72 C 260 38, 273 28, 285 28 C 297 28, 310 38, 330 72 C 360 125, 405 143, 450 143"
            fill="none"
            stroke="#fbbf24"
            strokeWidth="3"
          />
        )}

        {/* Widened Sigma Curve */}
        {preset === 'widened' && (
          <path
            d="M 15 143 C 85 142, 130 125, 175 88 C 202 66, 216 58, 230 58 C 244 58, 258 66, 285 88 C 330 125, 375 142, 445 143"
            fill="none"
            stroke="#fb7185"
            strokeWidth="3"
          />
        )}

        {/* Centerline */}
        <line x1="230" y1="22" x2="230" y2="143" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3 3" />
        <text x="230" y="16" textAnchor="middle" className="fill-emerald-400 text-[9.5px] font-bold">
          Mean = Median = Mode (μ)
        </text>

        <line x1="20" y1="143" x2="440" y2="143" stroke="#475569" strokeWidth="1.5" />
        {[-3, -2, -1, 0, 1, 2, 3].map((k) => (
          <text
            key={k}
            x={230 + k * 55}
            y="158"
            textAnchor="middle"
            className="fill-slate-300 text-[9.5px] font-mono"
          >
            {k === 0 ? 'μ' : `${k > 0 ? '+' : ''}${k}σ`}
          </text>
        ))}
      </svg>

      <div className="grid grid-cols-3 gap-1.5 text-center text-[11px]">
        <div className="rounded bg-slate-900 p-1.5 border border-slate-800">
          <span className="font-bold text-sky-300">±1σ:</span> 68.27%
        </div>
        <div className="rounded bg-slate-900 p-1.5 border border-slate-800">
          <span className="font-bold text-emerald-300">±2σ:</span> 95.45%
        </div>
        <div className="rounded bg-slate-900 p-1.5 border border-slate-800">
          <span className="font-bold text-amber-300">±3σ:</span> 99.73%
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// AST-M2-012: Normality Q-Q Comparison (M2L3-S04)
// CRITICAL REQUIREMENTS:
// - Side-by-side Q-Q plot
// - Left: Straight line (p = 0.42) MUST say "ยังไม่พบหลักฐานว่าไม่ปกติ" (do not say accept as normal)
// - Right: Curved Q-Q plot (p < 0.005) using variable name "Flatness"
// - Both sides MUST display badge: "ข้อมูลตัวอย่างสมมติเพื่อการสอน ไม่ใช่ผลจาก Workshop"
// ---------------------------------------------------------------------------
export const AstM2012NormalityQQComparison: React.FC = () => {
  const normalPts = [
    { x: 32, y: 112 },
    { x: 52, y: 99 },
    { x: 72, y: 88 },
    { x: 92, y: 74 },
    { x: 112, y: 63 },
    { x: 132, y: 50 },
    { x: 152, y: 39 },
    { x: 172, y: 26 },
  ];
  const skewedPts = [
    { x: 32, y: 114 },
    { x: 52, y: 110 },
    { x: 72, y: 105 },
    { x: 92, y: 96 },
    { x: 112, y: 82 },
    { x: 132, y: 64 },
    { x: 152, y: 42 },
    { x: 172, y: 18 },
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-950 p-3.5 text-white shadow-sm space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-400">
          AST-M2-012 • Normality Check: Q-Q Probability Plot &amp; Anderson-Darling p-value
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Left: Normal Bore Diameter (p = 0.42) */}
        <div className="rounded-xl border border-emerald-500/40 bg-slate-900 p-2.5 space-y-1.5">
          <div className="flex items-center justify-between gap-1">
            <span className="text-xs font-extrabold text-emerald-300">
              1. Bore Diameter (เกาะเส้นตรง)
            </span>
            <span className="rounded bg-emerald-950 border border-emerald-400/50 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
              p = 0.42 (≥ 0.05)
            </span>
          </div>
          <div className="rounded bg-amber-500/15 border border-amber-400/40 px-2 py-0.5 text-[10px] font-bold text-amber-200 text-center">
            ข้อมูลตัวอย่างสมมติเพื่อการสอน ไม่ใช่ผลจาก Workshop
          </div>

          <svg viewBox="0 0 205 135" className="w-full bg-slate-950 rounded-lg border border-slate-800">
            <line x1="24" y1="118" x2="182" y2="20" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4 2" />
            {normalPts.map((p, i) => (
              <circle key={i} cx={p.x} cy={p.y} r="3.5" fill="#38bdf8" stroke="#fff" strokeWidth="0.8" />
            ))}
            <text x="102" y="130" textAnchor="middle" className="fill-emerald-300 text-[9px] font-bold">
              ยังไม่พบหลักฐานว่าไม่ปกติ
            </text>
          </svg>

          <div className="text-[11px] text-slate-200 leading-snug">
            <strong className="text-emerald-300">ผลตรวจ (p = 0.42):</strong> ยังไม่พบหลักฐานว่าไม่ปกติ (ใช้สูตร Z / Cpk มาตรฐานได้เมื่อกระบวนการเสถียร)
          </div>
        </div>

        {/* Right: Skewed Flatness (p < 0.005) */}
        <div className="rounded-xl border border-rose-500/40 bg-slate-900 p-2.5 space-y-1.5">
          <div className="flex items-center justify-between gap-1">
            <span className="text-xs font-extrabold text-rose-300">
              2. Flatness (ความเรียบผิว — เบ้ขวา)
            </span>
            <span className="rounded bg-rose-950 border border-rose-400/50 px-1.5 py-0.5 font-mono text-[10px] font-bold text-rose-300">
              p &lt; 0.005 (&lt; 0.05)
            </span>
          </div>
          <div className="rounded bg-amber-500/15 border border-amber-400/40 px-2 py-0.5 text-[10px] font-bold text-amber-200 text-center">
            ข้อมูลตัวอย่างสมมติเพื่อการสอน ไม่ใช่ผลจาก Workshop
          </div>

          <svg viewBox="0 0 205 135" className="w-full bg-slate-950 rounded-lg border border-slate-800">
            <line x1="24" y1="118" x2="182" y2="20" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 2" />
            <polyline
              fill="none"
              stroke="#fb7185"
              strokeWidth="1.5"
              points={skewedPts.map((p) => `${p.x},${p.y}`).join(' ')}
            />
            {skewedPts.map((p, i) => (
              <circle key={i} cx={p.x} cy={p.y} r="3.5" fill="#f43f5e" stroke="#fff" strokeWidth="0.8" />
            ))}
            <text x="102" y="130" textAnchor="middle" className="fill-rose-300 text-[9px] font-bold">
              จุดโค้งหนีเส้นตรง (Non-Normal / Skewed)
            </text>
          </svg>

          <div className="text-[11px] text-slate-200 leading-snug">
            <strong className="text-rose-300">ผลตรวจ Flatness (p &lt; 0.005):</strong> ข้อมูลไม่ปกติ ห้ามใช้ตาราง Z แบบ Normal ตรงๆ!
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// AST-M2-013: Binomial PMF Chart (M2L3-S05)
// Discrete probability bars (k=0..5) for n=20, p=0.05 highlighting P(0)=35.85%
// ---------------------------------------------------------------------------
export const AstM2013BinomialPmfChart: React.FC = () => {
  const bars = [
    { k: 0, pct: 35.85, highlight: true },
    { k: 1, pct: 37.74, highlight: false },
    { k: 2, pct: 18.87, highlight: false },
    { k: 3, pct: 5.96, highlight: false },
    { k: 4, pct: 1.33, highlight: false },
    { k: 5, pct: 0.22, highlight: false },
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-950 p-3.5 text-white shadow-sm space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-400">
          AST-M2-013 • Binomial Distribution (n = 20 ชิ้น, p = 0.05)
        </span>
        <span className="font-mono text-xs font-extrabold text-amber-300">
          P(X = 0) = (0.95)²⁰ = 35.85%
        </span>
      </div>

      <svg viewBox="0 0 430 170" className="w-full">
        <line x1="36" y1="138" x2="405" y2="138" stroke="#475569" strokeWidth="1.5" />
        {bars.map((b, i) => {
          const x = 52 + i * 56;
          const h = Math.max(3, b.pct * 2.6);
          const y = 138 - h;
          return (
            <g key={b.k}>
              <rect
                x={x}
                y={y}
                width="36"
                height={h}
                rx="3"
                fill={b.highlight ? '#f59e0b' : '#0284c7'}
                stroke={b.highlight ? '#fde68a' : '#38bdf8'}
                strokeWidth="1.2"
              />
              <text
                x={x + 18}
                y={y - 5}
                textAnchor="middle"
                className={`text-[9.5px] font-mono font-bold ${
                  b.highlight ? 'fill-amber-300' : 'fill-sky-200'
                }`}
              >
                {b.pct.toFixed(2)}%
              </text>
              <text x={x + 18} y="153" textAnchor="middle" className="fill-slate-300 text-[10px] font-mono">
                X={b.k}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="rounded-lg border border-amber-500/40 bg-amber-950/30 px-3 py-2 text-xs text-amber-200">
        <strong>ข้อคิดหน้างาน:</strong> แม้ล็อตมีของเสีย 5% แต่ถ้าสุ่มตรวจแค่ 20 ชิ้น มีโอกาสสูงถึง{' '}
        <strong className="text-white font-mono">35.85%</strong> ที่จะไม่เจอของเสียเลย (X = 0)!
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// AST-M2-014: Poisson Unit Defect Grid (M2L3-S06)
// PCB/panel inspection grid with defect dots + lambda=0.5 PMF bars (P(0)=60.65%, P(>=2)=9.02%)
// ---------------------------------------------------------------------------
export const AstM2014PoissonDefectGrid: React.FC = () => {
  const pmf = [
    { k: '0 จุด', pct: 60.65, color: '#10b981' },
    { k: '1 จุด', pct: 30.33, color: '#38bdf8' },
    { k: '2 จุด', pct: 7.58, color: '#f59e0b' },
    { k: '≥3 จุด', pct: 1.44, color: '#f43f5e' },
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-950 p-3.5 text-white shadow-sm space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-400">
          AST-M2-014 • Poisson Distribution (λ = 0.5 จุดตำหนิ/ชิ้น)
        </span>
        <span className="font-mono text-xs font-extrabold text-emerald-300">
          P(0) = 60.65% • P(X ≥ 2) = 9.02%
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        {/* PCB Defect Unit Visual */}
        <div className="sm:col-span-5 rounded-lg border border-slate-800 bg-slate-900 p-2.5 text-center">
          <div className="text-[10px] font-bold text-slate-300 mb-1.5">
            พื้นที่ตรวจสอบ 1 หน่วย (เช่น แผง PCB / ผิวชิ้นงาน)
          </div>
          <svg viewBox="0 0 160 120" className="w-full max-w-[160px] mx-auto">
            <rect x="10" y="10" width="140" height="100" rx="6" fill="#064e3b" stroke="#10b981" strokeWidth="1.5" />
            <line x1="56" y1="10" x2="56" y2="110" stroke="#047857" strokeWidth="1" />
            <line x1="103" y1="10" x2="103" y2="110" stroke="#047857" strokeWidth="1" />
            <line x1="10" y1="43" x2="150" y2="43" stroke="#047857" strokeWidth="1" />
            <line x1="10" y1="76" x2="150" y2="76" stroke="#047857" strokeWidth="1" />
            {/* Random defect dots */}
            <circle cx="35" cy="28" r="4.5" fill="#f43f5e" stroke="#fff" strokeWidth="1" />
            <circle cx="122" cy="60" r="4.5" fill="#f43f5e" stroke="#fff" strokeWidth="1" />
            <circle cx="78" cy="92" r="4.5" fill="#fbbf24" stroke="#fff" strokeWidth="1" />
          </svg>
          <div className="text-[10px] text-amber-300 font-semibold mt-1">
            นับจำนวนจุดตำหนิ (Defects per Unit)
          </div>
        </div>

        {/* Poisson PMF Bars */}
        <div className="sm:col-span-7 space-y-2">
          {pmf.map((item) => (
            <div key={item.k} className="space-y-0.5 text-xs">
              <div className="flex justify-between font-mono">
                <span className="text-slate-200 font-bold">X = {item.k}</span>
                <span className="font-extrabold text-white">{item.pct.toFixed(2)}%</span>
              </div>
              <div className="h-3.5 w-full rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${item.pct}%`, backgroundColor: item.color }}
                />
              </div>
            </div>
          ))}
          <div className="rounded bg-slate-900 border border-slate-800 p-2 text-[11px] text-slate-300">
            โอกาสไร้ตำหนิ <strong className="text-emerald-300 font-mono">P(0) = e⁻⁰·⁵ = 60.65%</strong> • โอกาสพบตั้งแต่ 2 จุดขึ้นไป <strong className="text-amber-300 font-mono">P(X ≥ 2) = 9.02%</strong>
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// AST-M2-015: Subgroup Sampling Flow (M2L4-S01)
// Groups of n=5 parts averaging into Xbar bars on secondary histogram
// ---------------------------------------------------------------------------
export const AstM2015SubgroupSamplingFlow: React.FC = () => {
  const subgroups = [
    { id: 'SG-01 (n=5)', vals: '19.98, 20.01, 20.00, 20.02, 19.99', xbar: '20.000' },
    { id: 'SG-02 (n=5)', vals: '20.01, 20.00, 19.99, 20.00, 20.00', xbar: '20.000' },
    { id: 'SG-03 (n=5)', vals: '20.02, 20.00, 20.01, 19.99, 20.00', xbar: '20.004' },
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-950 p-3.5 text-white shadow-sm space-y-2.5">
      <div className="border-b border-slate-800 pb-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-400">
          AST-M2-015 • กระบวนการสร้าง Sampling Distribution of the Mean (X̄)
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        <div className="sm:col-span-7 space-y-1.5">
          {subgroups.map((sg) => (
            <div
              key={sg.id}
              className="rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-2 flex items-center justify-between text-xs"
            >
              <div>
                <div className="font-bold text-sky-300">{sg.id}</div>
                <div className="font-mono text-[10px] text-slate-400">{sg.vals}</div>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-400 block">หาค่าเฉลี่ย</span>
                <span className="rounded bg-emerald-950 border border-emerald-500/40 px-2 py-0.5 font-mono font-extrabold text-emerald-300">
                  X̄ = {sg.xbar}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="sm:col-span-5 rounded-lg border border-slate-800 bg-slate-900 p-2.5 text-center">
          <div className="text-[11px] font-bold text-emerald-300 mb-1">
            พล็อตกราฟของค่าเฉลี่ย X̄
          </div>
          <svg viewBox="0 0 180 115" className="w-full">
            <line x1="15" y1="98" x2="165" y2="98" stroke="#475569" strokeWidth="1.5" />
            <rect x="42" y="68" width="18" height="30" fill="#0284c7" rx="2" />
            <rect x="64" y="42" width="18" height="56" fill="#0284c7" rx="2" />
            <rect x="86" y="22" width="18" height="76" fill="#10b981" rx="2" />
            <rect x="108" y="45" width="18" height="53" fill="#0284c7" rx="2" />
            <rect x="130" y="70" width="18" height="28" fill="#0284c7" rx="2" />
            <path
              d="M 28 97 C 55 95, 72 22, 95 22 C 118 22, 135 95, 162 97"
              fill="none"
              stroke="#fbbf24"
              strokeWidth="2.2"
            />
          </svg>
          <div className="text-[10px] text-slate-300">
            ฮิสโตแกรมของ <strong className="text-amber-300">X̄</strong> แคบและสมมาตรกว่าข้อมูลรายชิ้น
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// AST-M2-016: CLT Shape Morph (M2L4-S02)
// 3 initial populations (Skewed, Uniform, Bimodal) all morphing into Normal Xbar curve as n increases
// ---------------------------------------------------------------------------
export const AstM2016CltShapeMorph: React.FC = () => {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-950 p-3.5 text-white shadow-sm space-y-2.5">
      <div className="border-b border-slate-800 pb-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-400">
          AST-M2-016 • Central Limit Theorem (CLT): 3 ประชากรตั้งต้น → โค้งปกติของ X̄
        </span>
      </div>

      <svg viewBox="0 0 450 175" className="w-full">
        {/* Top Row: 3 Raw Populations */}
        {/* 1. Right-Skewed */}
        <rect x="15" y="12" width="125" height="62" rx="6" fill="#0f172a" stroke="#fb7185" strokeWidth="1.2" />
        <path d="M 25 64 C 35 22, 50 22, 75 48 C 95 60, 115 63, 130 64" fill="none" stroke="#fb7185" strokeWidth="2.2" />
        <text x="77" y="25" textAnchor="middle" className="fill-rose-300 text-[9px] font-bold">
          1. Skewed (เบ้ขวา)
        </text>

        {/* 2. Uniform */}
        <rect x="162" y="12" width="125" height="62" rx="6" fill="#0f172a" stroke="#fbbf24" strokeWidth="1.2" />
        <path d="M 178 64 L 178 34 L 270 34 L 270 64" fill="none" stroke="#fbbf24" strokeWidth="2.2" />
        <text x="224" y="25" textAnchor="middle" className="fill-amber-300 text-[9px] font-bold">
          2. Uniform (แบนราบ)
        </text>

        {/* 3. Bimodal */}
        <rect x="310" y="12" width="125" height="62" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.2" />
        <path
          d="M 320 64 C 335 28, 350 28, 365 54 C 372 60, 378 60, 385 54 C 400 28, 415 28, 425 64"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="2.2"
        />
        <text x="372" y="25" textAnchor="middle" className="fill-sky-300 text-[9px] font-bold">
          3. Bimodal (2 ยอด)
        </text>

        {/* Converging Arrows */}
        <path d="M 77 76 L 195 104" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 2" />
        <path d="M 224 76 L 224 104" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 2" />
        <path d="M 372 76 L 255 104" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 2" />
        <text x="224" y="94" textAnchor="middle" className="fill-emerald-300 text-[9.5px] font-extrabold">
          สุ่มกลุ่มย่อย n = 5 ชิ้น → คำนวณค่าเฉลี่ย X̄
        </text>

        {/* Bottom Resulting Normal Curve */}
        <rect x="95" y="104" width="260" height="64" rx="8" fill="#064e3b" fillOpacity="0.4" stroke="#10b981" strokeWidth="1.8" />
        <path
          d="M 120 158 C 165 157, 195 145, 210 124 C 218 112, 222 110, 225 110 C 228 110, 232 112, 240 124 C 255 145, 285 157, 330 158"
          fill="none"
          stroke="#34d399"
          strokeWidth="2.8"
        />
        <text x="225" y="165" textAnchor="middle" className="fill-emerald-200 text-[10px] font-bold">
          การแจกแจงของ X̄ ลู่เข้าสู่ Normal Distribution เสมอ!
        </text>
      </svg>
    </div>
  );
};

// ---------------------------------------------------------------------------
// AST-M2-017: Individual vs Xbar Spread (M2L4-S03)
// Nested bell curves: Wide individual X (sigma) vs Narrow subgroup mean Xbar (sigma/sqrt(n)) + Spec warning
// ---------------------------------------------------------------------------
export const AstM2017IndividualVsXbarSpread: React.FC = () => {
  const [nVal, setNVal] = useState<4 | 5 | 9>(5);

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-950 p-3.5 text-white shadow-sm space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-400">
          AST-M2-017 • โค้งชิ้นงานเดี่ยว (σ) vs โค้งค่าเฉลี่ยกลุ่มย่อย (σ_x̄ = σ/√n)
        </span>
        <div className="flex gap-1">
          {([4, 5, 9] as const).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setNVal(n)}
              className={`rounded px-2 py-0.5 text-[10px] font-bold transition cursor-pointer ${
                nVal === n ? 'bg-sky-600 text-white' : 'bg-slate-800 text-slate-300'
              }`}
            >
              n = {n} (แคบลง {Math.sqrt(n).toFixed(2)}×)
            </button>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 450 175" className="w-full">
        {/* Spec Limits LSL / USL */}
        <line x1="65" y1="18" x2="65" y2="145" stroke="#f43f5e" strokeWidth="1.8" />
        <text x="65" y="13" textAnchor="middle" className="fill-rose-400 text-[9.5px] font-bold">
          LSL (ชิ้นเดี่ยว)
        </text>
        <line x1="385" y1="18" x2="385" y2="145" stroke="#f43f5e" strokeWidth="1.8" />
        <text x="385" y="13" textAnchor="middle" className="fill-rose-400 text-[9.5px] font-bold">
          USL (ชิ้นเดี่ยว)
        </text>

        {/* Individual X wide curve */}
        <path
          d="M 15 145 C 75 143, 125 128, 175 88 C 202 65, 215 58, 225 58 C 235 58, 248 65, 275 88 C 325 128, 375 143, 435 145"
          fill="none"
          stroke="#94a3b8"
          strokeWidth="2.2"
          strokeDasharray="5 3"
        />
        <text x="115" y="84" className="fill-slate-300 text-[9.5px] font-bold">
          ชิ้นงานเดี่ยว X (กว้าง σ)
        </text>

        {/* Narrow Xbar curve */}
        <path
          d={
            nVal === 9
              ? 'M 155 145 C 185 144, 202 120, 214 60 C 220 30, 222 20, 225 20 C 228 20, 230 30, 236 60 C 248 120, 265 144, 295 145'
              : 'M 130 145 C 170 144, 192 120, 208 62 C 216 32, 221 22, 225 22 C 229 22, 234 32, 242 62 C 258 120, 280 144, 320 145'
          }
          fill="#0284c7"
          fillOpacity="0.25"
          stroke="#38bdf8"
          strokeWidth="2.8"
        />
        <text x="225" y="15" textAnchor="middle" className="fill-sky-300 text-[10px] font-extrabold">
          กราฟค่าเฉลี่ย X̄ (σ_x̄ = σ/√{nVal})
        </text>

        <line x1="15" y1="145" x2="435" y2="145" stroke="#475569" strokeWidth="1.5" />
      </svg>

      <div className="rounded-lg border border-rose-500/50 bg-rose-950/50 px-3 py-2 text-xs text-rose-200 font-semibold">
        🚨 <strong>คำเตือนสำคัญ:</strong> ห้ามนำเส้น USL / LSL ของชิ้นงานเดี่ยวมาตีบนกราฟ X̄ เด็ดขาด! เพราะแม้จุด X̄ อยู่ในสเปก แต่หางของชิ้นงานเดี่ยว (เส้นประสีเทา) อาจทะลุ USL/LSL ไปแล้ว
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// AST-M2-018: Subgroup Sensitivity (M2L4-S04)
// Compare 1sigma shift in SE units: 2.24 SE (n=5) vs 1.00 SE (n=1)
// ---------------------------------------------------------------------------
export const AstM2018SubgroupSensitivity: React.FC = () => {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-950 p-3.5 text-white shadow-sm space-y-2.5">
      <div className="border-b border-slate-800 pb-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-400">
          AST-M2-018 • ทำไมโรงงานนิยม Subgroup n = 5? (2.24 SE vs 1.00 SE)
        </span>
        <div className="text-[11px] text-slate-300 mt-0.5">
          same 1σ shift stands out more on the n=5 X̄ curve (2.24 SE vs 1.00 SE)
        </div>
      </div>

      <svg viewBox="0 0 460 175" className="w-full">
        {/* Original Mean mu_0 */}
        <line x1="165" y1="18" x2="165" y2="145" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3 3" />
        <text x="165" y="13" textAnchor="middle" className="fill-emerald-400 text-[9.5px] font-bold">
          μ₀ (เป้าหมายเดิม)
        </text>

        {/* Shifted Mean mu_1 = mu_0 + 1 sigma */}
        <line x1="275" y1="18" x2="275" y2="145" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="4 2" />
        <text x="275" y="13" textAnchor="middle" className="fill-amber-300 text-[9.5px] font-bold">
          μ₁ = μ₀ + 1σ (หลังค่าเฉลี่ยเลื่อน)
        </text>

        {/* Individual curve shifted (n=1 -> 1.00 SE) */}
        <path
          d="M 85 145 C 145 143, 195 126, 235 90 C 258 68, 268 62, 275 62 C 282 62, 292 68, 315 90 C 355 126, 405 143, 445 145"
          fill="none"
          stroke="#94a3b8"
          strokeWidth="2"
          strokeDasharray="4 3"
        />

        {/* Subgroup Xbar curve shifted (n=5 -> 2.24 SE) */}
        <path
          d="M 195 145 C 228 144, 246 118, 260 60 C 267 32, 271 22, 275 22 C 279 22, 283 32, 290 60 C 304 118, 322 144, 355 145"
          fill="#0284c7"
          fillOpacity="0.28"
          stroke="#38bdf8"
          strokeWidth="2.8"
        />

        {/* Shift distance arrow */}
        <line x1="165" y1="102" x2="275" y2="102" stroke="#fbbf24" strokeWidth="2" />
        <text x="220" y="96" textAnchor="middle" className="fill-amber-300 text-[9.5px] font-extrabold">
          1.00 SE (n=1) vs 2.24 SE (n=5)
        </text>

        <line x1="20" y1="145" x2="445" y2="145" stroke="#475569" strokeWidth="1.5" />
      </svg>

      <div className="rounded-lg border border-sky-500/40 bg-slate-900 px-3 py-2 text-xs text-slate-200 leading-relaxed">
        <strong className="text-sky-300">หลักการทางสถิติ:</strong> ค่าเฉลี่ยเลื่อน 1σ (ของชิ้นเดี่ยว) = ห่างเส้นกลาง{' '}
        <strong className="font-mono text-white">1.00 SE</strong> บนกราฟรายชิ้น แต่{' '}
        <strong className="font-mono text-amber-300">2.24 SE</strong> บนกราฟ X̄ (n=5) · SE = σ/√n
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// AST-M2-019: Workshop SG-09 Highlight & Engineering Solution (M2L4-S07)
// CRITICAL REQUIREMENTS:
// - Compare All 50 vs Baseline 45 (Table + Subgroup Mean Chart)
// - 5 Focus buttons (1. ภาพรวม Mean/SD, 2. สัญญาณ Special Cause SG-09, 3. ค่าทำนาย OOS, 4. Baseline n=45, 5. สรุปมาตรการทางวิศวกรรม), default = 1
// - Warning badge at OOS 0.68%: "ตัวอย่างว่าใช้ไม่ได้ (ข้อมูลมี Special Cause SG-09 ห้ามนำมาทำนาย Capability)"
// - Baseline n=45 OOS displays: "≈ 5.8 PPM (0.0006%)" with label "(ค่าประมาณจากแบบจำลอง Normal, n=45)"
// - Subgroup Mean chart highlights SG-09 = 20.094 mm clearly
// ---------------------------------------------------------------------------
export const AstM2019WorkshopSolutionDashboard: React.FC = () => {
  const [focusTab, setFocusTab] = useState<1 | 2 | 3 | 4 | 5>(1);

  const subgroups = [
    { id: 'SG-01', time: '08:00', mean: 20.0 },
    { id: 'SG-02', time: '09:00', mean: 20.0 },
    { id: 'SG-03', time: '10:00', mean: 20.004 },
    { id: 'SG-04', time: '11:00', mean: 20.0 },
    { id: 'SG-05', time: '12:00', mean: 20.002 },
    { id: 'SG-06', time: '13:00', mean: 20.004 },
    { id: 'SG-07', time: '14:00', mean: 20.004 },
    { id: 'SG-08', time: '15:00', mean: 19.994 },
    { id: 'SG-09', time: '16:00', mean: 20.094 },
    { id: 'SG-10', time: '17:00', mean: 20.0 },
  ];

  const focusTabs: Array<{ id: 1 | 2 | 3 | 4 | 5; label: string; summary: string }> = [
    {
      id: 1,
      label: '1. ภาพรวม Mean/SD',
      summary:
        'เมื่อรวม SG-09 (n=50) ค่าเฉลี่ยถูกดึงขึ้นเป็น 20.0102 mm และ SD กว้างถึง 0.0356 mm แต่เมื่อแยก SG-09 ออก (Baseline n=45) ค่าเฉลี่ยอยู่ที่ 20.0009 mm (ตรงเป้า 20.00) และ SD ลดลงเหลือเพียง 0.0220 mm',
    },
    {
      id: 2,
      label: '2. สัญญาณ Special Cause SG-09',
      summary:
        'เวลา 16:00 น. (SG-09) ค่าเฉลี่ยกลุ่มย่อยพุ่งไปที่ 20.094 mm (ห่างเป้า +0.094 mm หรือ ≈ +9.4 เท่าของ Standard Error 0.0099 mm) พร้อมพบชิ้นงานจริงทะลุ USL 2 ชิ้น (20.11, 20.12 mm) และ Visual Fail 4 ชิ้น',
    },
    {
      id: 3,
      label: '3. ค่าทำนาย OOS (กับดัก n=50)',
      summary:
        'การนำข้อมูล n=50 ที่มี Special Cause ไปคำนวณ Z (+2.52 / -3.10) ได้ OOS = 0.68% (≈ 6,808 PPM) ซึ่งเป็น "ตัวอย่างว่าใช้ไม่ได้" เพราะกระบวนการไม่เสถียรและไม่เป็นการแจกแจงปกติ (Shapiro-Wilk p = 0.0005)',
    },
    {
      id: 4,
      label: '4. Baseline n=45 (ช่วงเสถียร)',
      summary:
        'เฉพาะช่วงเสถียร n=45 (Shapiro-Wilk p = 0.26) ได้ Z_USL = +4.50 และ Z_LSL = -4.58 คาดการณ์ของเสียสองด้านรวม ≈ 5.8 PPM (0.0006%) (ค่าประมาณจากแบบจำลอง Normal, n=45) และ Standard Error σ_x̄ = 0.0099 mm',
    },
    {
      id: 5,
      label: '5. สรุปมาตรการทางวิศวกรรม',
      summary:
        'ห้ามปรับรื้อระบบเครื่องจักรทั้งหมดเพราะเห็น SD 0.0356 mm ในชุดรวม 50 ชิ้น! สิ่งที่ต้องทำคือสืบสวนหาสาเหตุเฉพาะจุด (Root Cause) ของ SG-09 เวลา 16:00 น. และใช้กราฟ X̄-R คุมไม่ให้เกิดซ้ำ',
    },
  ];

  const currentFocus = focusTabs.find((t) => t.id === focusTab) ?? focusTabs[0];

  return (
    <div className="w-full rounded-xl border border-slate-300 bg-white p-4 shadow-sm space-y-3">
      {/* Header & 5 Focus Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-800">
            AST-M2-019 • แผนภาพเฉลยเชิงวิศวกรรม: เปรียบเทียบ All Data (n=50) vs Baseline (n=45)
          </span>
          <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
            แยกผลกระทบของ Special Cause (SG-09) ก่อนประเมินสมรรถนะกระบวนการ
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {focusTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFocusTab(tab.id)}
              className={`rounded-lg px-2.5 py-1 text-xs font-bold transition cursor-pointer ${
                focusTab === tab.id
                  ? 'bg-sky-700 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Active Focus Banner */}
      <div className="rounded-xl border border-sky-200 bg-sky-50/80 px-3.5 py-2.5 text-xs sm:text-sm text-slate-800">
        <strong className="text-sky-950">{currentFocus.label}:</strong> {currentFocus.summary}
      </div>

      {/* Side-by-side Table & Subgroup Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Comparison Table */}
        <div className="lg:col-span-7 overflow-x-auto rounded-xl border border-slate-300 bg-white shadow-2xs">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="bg-slate-900 text-white">
                <th className="px-3 py-2 border-r border-slate-700 font-extrabold">ตัวชี้วัดทางสถิติ</th>
                <th className="px-3 py-2 border-r border-slate-700 font-extrabold text-rose-200">
                  รวมทั้งหมด (All n = 50)
                </th>
                <th className="px-3 py-2 font-extrabold text-emerald-200">
                  ช่วงเสถียร (Baseline n = 45)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr className={focusTab === 1 ? 'bg-sky-50/90 font-semibold' : 'hover:bg-slate-50'}>
                <td className="px-3 py-2 border-r border-slate-200 font-bold text-slate-900">
                  Mean (x̄) / Sample SD (s)
                </td>
                <td className="px-3 py-2 border-r border-slate-200 font-mono text-slate-800">
                  x̄ = 20.0102 mm • s = 0.0356 mm
                </td>
                <td className="px-3 py-2 font-mono font-bold text-emerald-900">
                  x̄ = 20.0009 mm • s = 0.0220 mm
                </td>
              </tr>

              <tr className={focusTab === 2 ? 'bg-rose-50/80 font-semibold' : 'hover:bg-slate-50'}>
                <td className="px-3 py-2 border-r border-slate-200 font-bold text-slate-900">
                  สถานะเสถียรภาพ &amp; Normality
                </td>
                <td className="px-3 py-2 border-r border-slate-200 text-rose-900">
                  ❌ มี Special Cause <strong className="font-mono">SG-09 = 20.094 mm</strong> (p = 0.0005)
                </td>
                <td className="px-3 py-2 text-emerald-900 font-semibold">
                  ✓ เสถียร (ตัด SG-09) • p = 0.26 (ปกติ)
                </td>
              </tr>

              <tr className={focusTab === 3 || focusTab === 4 ? 'bg-amber-50/80' : 'hover:bg-slate-50'}>
                <td className="px-3 py-2 border-r border-slate-200 font-bold text-slate-900">
                  Z_USL / Z_LSL
                </td>
                <td className="px-3 py-2 border-r border-slate-200 font-mono text-rose-900">
                  +2.52 / −3.10
                </td>
                <td className="px-3 py-2 font-mono font-bold text-emerald-900">
                  +4.50 / −4.58
                </td>
              </tr>

              <tr className={focusTab === 3 || focusTab === 4 ? 'bg-amber-50/90' : 'hover:bg-slate-50'}>
                <td className="px-3 py-2 border-r border-slate-200 font-bold text-slate-900">
                  Predicted Out-of-Spec (OOS)
                </td>
                <td className="px-3 py-2 border-r border-slate-200">
                  <div className="font-mono font-extrabold text-rose-800">
                    0.68% (≈ 6,808 PPM)
                  </div>
                  <span className="mt-1 inline-block rounded bg-rose-100 border border-rose-300 px-1.5 py-0.5 text-[10px] font-extrabold text-rose-900">
                    ❌ ตัวอย่างว่าใช้ไม่ได้ (ข้อมูลมี Special Cause SG-09 ห้ามนำมาทำนาย Capability)
                  </span>
                </td>
                <td className="px-3 py-2">
                  <div className="font-mono font-extrabold text-emerald-800">
                    ≈ 5.8 PPM (0.0006%)
                  </div>
                  <span className="mt-1 inline-block rounded bg-emerald-100 border border-emerald-300 px-1.5 py-0.5 text-[10px] font-bold text-emerald-900">
                    (ค่าประมาณจากแบบจำลอง Normal, n=45)
                  </span>
                </td>
              </tr>

              <tr className={focusTab === 4 || focusTab === 5 ? 'bg-sky-50/80' : 'hover:bg-slate-50'}>
                <td className="px-3 py-2 border-r border-slate-200 font-bold text-slate-900">
                  Standard Error (σ_x̄ = s/√5)
                </td>
                <td className="px-3 py-2 border-r border-slate-200 font-mono text-slate-700">
                  0.0159 mm
                </td>
                <td className="px-3 py-2 font-mono font-bold text-sky-900">
                  0.0099 mm (SG-09 ห่างถึง +9.4σ_x̄)
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Subgroup Mean Chart Highlighting SG-09 */}
        <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-slate-950 p-3 text-white space-y-2">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-bold text-sky-300">กราฟ Subgroup Mean (X̄: SG-01 ถึง SG-10)</span>
            <span className="rounded bg-rose-600 px-2 py-0.5 font-mono text-[10px] font-extrabold text-white">
              🚨 SG-09 = 20.094 mm
            </span>
          </div>

          <svg viewBox="0 0 420 165" className="w-full">
            {/* USL = 20.10 at y=22, Target = 20.00 at y=118 */}
            <line x1="34" y1="22" x2="385" y2="22" stroke="#f43f5e" strokeWidth="1.2" strokeDasharray="4 2" />
            <text x="388" y="25" className="fill-rose-400 text-[8.5px] font-mono">
              20.10
            </text>

            <line x1="34" y1="118" x2="385" y2="118" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3 3" />
            <text x="388" y="121" className="fill-emerald-400 text-[8.5px] font-mono">
              20.00
            </text>

            <polyline
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.2"
              points={subgroups
                .map((sg, i) => {
                  const x = 46 + i * 36;
                  const y = 118 - (sg.mean - 20.0) * 950;
                  return `${x},${y.toFixed(1)}`;
                })
                .join(' ')}
            />

            {subgroups.map((sg, i) => {
              const x = 46 + i * 36;
              const y = 118 - (sg.mean - 20.0) * 950;
              const isSg09 = sg.id === 'SG-09';
              return (
                <g key={sg.id}>
                  {isSg09 && (
                    <>
                      <circle cx={x} cy={y} r="11" fill="#f43f5e" opacity="0.3" />
                      <text
                        x={x - 10}
                        y={y - 12}
                        textAnchor="end"
                        className="fill-amber-300 text-[9px] font-mono font-extrabold"
                      >
                        SG-09: 20.094 mm
                      </text>
                    </>
                  )}
                  <circle
                    cx={x}
                    cy={y}
                    r={isSg09 ? 6 : 3.8}
                    fill={isSg09 ? '#f43f5e' : '#38bdf8'}
                    stroke="#ffffff"
                    strokeWidth="1.2"
                  />
                  <text
                    x={x}
                    y="148"
                    textAnchor="middle"
                    className={`text-[8.5px] font-mono ${
                      isSg09 ? 'fill-rose-400 font-extrabold' : 'fill-slate-300'
                    }`}
                  >
                    {sg.id.replace('SG-', '')}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="text-[11px] text-slate-300 leading-snug">
            จุด <strong className="text-rose-400 font-mono">SG-09 (16:00 น.)</strong> พุ่งขึ้นไปที่{' '}
            <strong className="text-white font-mono">20.094 mm</strong> ขณะที่กลุ่มอื่นเกาะอยู่ที่ 19.994–20.004 mm
          </div>
        </div>
      </div>
    </div>
  );
};
