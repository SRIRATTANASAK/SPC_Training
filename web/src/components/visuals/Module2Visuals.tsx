import React, { useEffect, useMemo, useState } from 'react';
import { uiT } from '../../lib/uiI18n';
import { useLang } from '../../lib/langContext';

// Helper to generate SVG polyline/path points from exact Normal PDF
function buildNormalCurvePoints(
  xMin: number,
  xMax: number,
  step: number,
  meanX: number,
  sigmaX: number,
  baseY: number,
  peakHeightAtRefSigma: number,
  refSigmaX: number
): string {
  const pts: string[] = [];
  const scaleH = peakHeightAtRefSigma * (refSigmaX / sigmaX);
  for (let x = xMin; x <= xMax + 0.001; x += step) {
    const z = (x - meanX) / sigmaX;
    const y = baseY - scaleH * Math.exp(-0.5 * z * z);
    pts.push(`${x.toFixed(1)},${Math.max(8, y).toFixed(1)}`);
  }
  return pts.join(' ');
}

// ---------------------------------------------------------------------------
// AST-M2-001: Variation to Probability Hero (M2L1-S01)
// CNC bore inspection histogram bars morphing into probability density curve
// Scale: x(v) = 202 + (v - 20.00) * 1650 -> LSL 19.90 = 37, Target 20.00 = 202, USL 20.10 = 367
// ---------------------------------------------------------------------------
export const AstM2001VariationHero: React.FC = () => {
  // Review A6: the learner-facing toggle was removed; the probability curve always shows.
  const showCurve = true;
  const valToX = (v: number) => 202 + (v - 20.0) * 1650;
  const barWidth = 28; // <= 31px, centers spaced 33px per 0.02 mm
  const bars = [
    { valNum: 19.94, h: 16, val: '19.94' },
    { valNum: 19.96, h: 36, val: '19.96' },
    { valNum: 19.98, h: 72, val: '19.98' },
    { valNum: 20.0, h: 112, val: '20.00' },
    { valNum: 20.02, h: 76, val: '20.02' },
    { valNum: 20.04, h: 38, val: '20.04' },
    { valNum: 20.06, h: 18, val: '20.06' },
  ];

  // Normal curve with mu = 202 (20.00 mm), sigma = 52px (~0.0315 mm) matching histogram spread
  const baseY = 148;
  const muX = 202;
  const sigmaX = 52;
  const peakH = 118;
  const curvePts = buildNormalCurvePoints(20, 405, 3, muX, sigmaX, baseY, peakH, sigmaX);

  // Shaded red tail P(X > USL) starting strictly at USL x = 367
  const uslX = valToX(20.1); // 367
  const lslX = valToX(19.9); // 37
  const tailPolygonPts = (() => {
    const pts: string[] = [`${uslX.toFixed(1)},${baseY}`];
    for (let x = uslX; x <= 405.001; x += 3) {
      const z = (x - muX) / sigmaX;
      const y = baseY - peakH * Math.exp(-0.5 * z * z);
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    pts.push(`405.0,${baseY}`);
    return pts.join(' ');
  })();

  return (
    <div className="rounded-xl border border-sky-200 bg-gradient-to-b from-sky-50 to-white p-3.5 text-slate-900 shadow-sm space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-200 pb-2">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-700">
            Variation → Probability → SPC
          </span>
          <div className="text-xs font-bold text-slate-700">
            {uiT('รู้ระดับความแปรปรวน = ทำนายความเสี่ยงของเสียได้ล่วงหน้า')}
          </div>
        </div>
      </div>

      <svg viewBox="0 0 420 185" className="w-full flex-1 min-h-0 mx-auto">
        {/* Spec limits at exact scale: LSL = 37, USL = 367 */}
        <line x1={lslX} y1="18" x2={lslX} y2={baseY} stroke="#e11d48" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x={lslX} y="13" textAnchor="middle" className="fill-rose-600 text-[9px] font-bold">
          LSL 19.90
        </text>
        <line x1={uslX} y1="18" x2={uslX} y2={baseY} stroke="#e11d48" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x={uslX} y="13" textAnchor="middle" className="fill-rose-600 text-[9px] font-bold">
          USL 20.10
        </text>

        {/* Target centerline at x = 202 */}
        <line x1={muX} y1="18" x2={muX} y2={baseY} stroke="#047857" strokeWidth="1.2" strokeDasharray="3 3" />
        <text x={muX} y="13" textAnchor="middle" className="fill-emerald-700 text-[9px] font-bold">
          Target μ = 20.00 mm
        </text>

        {/* Histogram Bars (spaced 33px per 0.02 mm, width 28px <= 31px) */}
        {bars.map((b, i) => {
          const cx = valToX(b.valNum);
          return (
            <g key={i}>
              <rect
                x={cx - barWidth / 2}
                y={baseY - b.h}
                width={barWidth}
                height={b.h}
                rx="3"
                fill="#0ea5e9"
                fillOpacity={showCurve ? 0.5 : 0.9}
                stroke="#0369a1"
                strokeWidth="1.2"
              />
              <text
                x={cx}
                y="162"
                textAnchor="middle"
                className="fill-slate-500 text-[9px] font-mono"
              >
                {b.val}
              </text>
            </g>
          );
        })}

        {/* Shaded Probability Tail starting strictly at USL (x = 367) */}
        {showCurve && (
          <>
            <polygon points={tailPolygonPts} fill="#fb7185" opacity="0.55" />
            <polyline fill="none" stroke="#b45309" strokeWidth="2.8" points={curvePts} />
            <text x="295" y="52" className="fill-amber-700 text-[10px] font-bold">
              PDF f(x)
            </text>
            <text x="386" y="132" textAnchor="middle" className="fill-rose-600 text-[8.5px] font-bold">
              P(X &gt; USL)
            </text>
          </>
        )}

        <line x1="15" y1={baseY} x2="408" y2={baseY} stroke="#94a3b8" strokeWidth="1.5" />
        <text x="202" y="178" textAnchor="middle" className="fill-slate-600 text-[10px] font-semibold">
          {uiT('ขนาดรูเจาะ CNC Bore Diameter (mm) → พื้นที่ใต้โค้งนอก USL = โอกาสเกิดของเสีย')}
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
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-slate-900 shadow-sm space-y-2.5">
      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-600">
          Common Cause Variation (System Noise)
        </span>
        <span className="rounded-full bg-emerald-900/70 border border-emerald-500/40 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
          Stable / In Statistical Control
        </span>
      </div>

      <svg viewBox="0 0 440 155" className="w-full flex-1 min-h-0 mx-auto">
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
          {uiT('แกว่งตัวสม่ำเสมอในกรอบธรรมชาติ — คาดเดาขอบเขตผลลัพธ์ได้ (Predictable)')}
        </text>
      </svg>

      {/* Micro-source badges (without 5M1E/4M1E label per Q5) */}
      <div className="grid grid-cols-2 gap-1 pt-0.5">
        {microSources.map((s, idx) => (
          <div key={idx} className="rounded border border-slate-200 bg-white/90 px-2 py-1 text-[10px] leading-tight">
            <div className="font-bold text-sky-700">{uiT(s.title)}</div>
            <div className="text-[9.5px] text-slate-500">{uiT(s.desc)}</div>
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
  const specialPts = [42, 40, 44, 41, 43, 40, 10, 17, 15, 14]; // Panel 1: center=42, UCL=20, LCL=64
  const tamperPts = [42, 31, 55, 24, 63, 15, 70, 11, 72, 13]; // Panel 2: widening oscillation (SD ~ 1.41x)

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-slate-900 shadow-sm space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-rose-600">
          Special Cause Signal vs Tampering Chaos
        </span>
        <div className="flex gap-1">
          {(
            [
              { id: 'both', label: 'เทียบ 2 กราฟแยกช่อง' },
              { id: 'special', label: 'เฉพาะ Special Cause' },
              { id: 'tampering', label: 'เฉพาะ Tampering (ปรับมั่ว)' },
            ] as const
          ).map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setMode(b.id)}
              className={`rounded px-2 py-0.5 text-[10px] font-bold transition cursor-pointer ${
                mode === b.id ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {uiT(b.label)}
            </button>
          ))}
        </div>
      </div>

      <div className={`grid grid-cols-1 ${mode === 'both' ? 'sm:grid-cols-2' : ''} gap-2.5 flex-1 min-h-0`}>
        {(mode === 'both' || mode === 'special') && (
          <div className="rounded-lg border border-rose-500/40 bg-white p-2 flex flex-col justify-between space-y-1 min-h-0">
            <div className="text-[10.5px] font-extrabold text-rose-700 shrink-0">
              {uiT('1. Special Cause Signal (มีดกลึงบิ่น / ตั้ง Offset ผิด)')}
            </div>
            <svg viewBox="0 0 220 90" className="w-full flex-1 min-h-0 bg-slate-50 rounded border border-slate-200">
              <line x1="24" y1="20" x2="210" y2="20" stroke="#f43f5e" strokeWidth="1" strokeDasharray="3 2" />
              <text x="20" y="23" textAnchor="end" className="fill-rose-400 text-[7.5px] font-mono">UCL</text>
              <line x1="24" y1="42" x2="210" y2="42" stroke="#64748b" strokeWidth="1" />
              <text x="20" y="45" textAnchor="end" className="fill-slate-400 text-[7.5px] font-mono">CL</text>
              <line x1="24" y1="64" x2="210" y2="64" stroke="#f43f5e" strokeWidth="1" strokeDasharray="3 2" />
              <text x="20" y="67" textAnchor="end" className="fill-rose-400 text-[7.5px] font-mono">LCL</text>

              <polyline
                fill="none"
                stroke="#fb7185"
                strokeWidth="2"
                points={specialPts.map((y, i) => `${32 + i * 19},${y}`).join(' ')}
              />
              {specialPts.map((y, i) => {
                const x = 32 + i * 19;
                const isOoc = y < 20;
                return (
                  <circle
                    key={i}
                    cx={x}
                    cy={y}
                    r={isOoc ? 4 : 2.8}
                    fill={isOoc ? '#f43f5e' : '#38bdf8'}
                    stroke="#fff"
                    strokeWidth="0.8"
                  />
                );
              })}
              <text x="115" y="82" textAnchor="middle" className="fill-rose-300 text-[8px] font-bold">
                {uiT('🚨 จุดทะลุ UCL ชัดเจน → หยุดหา Root Cause')}
              </text>
            </svg>
          </div>
        )}

        {(mode === 'both' || mode === 'tampering') && (
          <div className="rounded-lg border border-amber-500/40 bg-white p-2 flex flex-col justify-between space-y-1 min-h-0">
            <div className="text-[10.5px] font-extrabold text-amber-700 shrink-0">
              {uiT('2. Tampering Chaos (ปรับตั้งเครื่องชดเชยทุกชิ้น)')}
            </div>
            <svg viewBox="0 0 220 90" className="w-full flex-1 min-h-0 bg-slate-50 rounded border border-slate-200">
              <line x1="24" y1="20" x2="210" y2="20" stroke="#f43f5e" strokeWidth="1" strokeDasharray="3 2" />
              <text x="20" y="23" textAnchor="end" className="fill-rose-400 text-[7.5px] font-mono">UCL</text>
              <line x1="24" y1="42" x2="210" y2="42" stroke="#64748b" strokeWidth="1" />
              <text x="20" y="45" textAnchor="end" className="fill-slate-400 text-[7.5px] font-mono">CL</text>
              <line x1="24" y1="64" x2="210" y2="64" stroke="#f43f5e" strokeWidth="1" strokeDasharray="3 2" />
              <text x="20" y="67" textAnchor="end" className="fill-rose-400 text-[7.5px] font-mono">LCL</text>

              <polyline
                fill="none"
                stroke="#fbbf24"
                strokeWidth="1.8"
                strokeDasharray="3 2"
                points={tamperPts.map((y, i) => `${32 + i * 19},${y}`).join(' ')}
              />
              {tamperPts.map((y, i) => (
                <rect
                  key={i}
                  x={32 + i * 19 - 2.5}
                  y={y - 2.5}
                  width="5"
                  height="5"
                  fill="#fbbf24"
                  stroke="#0f172a"
                />
              ))}
              <text x="115" y="82" textAnchor="middle" className="fill-amber-300 text-[8px] font-bold">
                {uiT('⚠️ แกว่งกว้างขึ้น (Variance 2 เท่า / SD ≈ 1.41×)')}
              </text>
            </svg>
          </div>
        )}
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
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-slate-900 shadow-sm space-y-2.5">
      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-600">
          {uiT('ตารางความเสี่ยงการตรวจสอบ 2×2 (Inspection Risk Matrix)')}
        </span>
        <span className="text-[10px] text-slate-500">{uiT('คลิกช่องเพื่อดูคำอธิบาย')}</span>
      </div>

      <div className="grid grid-cols-3 gap-1.5 text-xs text-center">
        <div className="rounded bg-white p-2 font-bold text-slate-500 flex items-center justify-center">
          {uiT('สภาพจริง \\ ผลตรวจ')}
        </div>
        <div className="rounded bg-white p-2 font-extrabold text-emerald-700 border border-slate-200">
          {uiT('ตัดสินว่า “ผ่าน (Pass)”')}
        </div>
        <div className="rounded bg-white p-2 font-extrabold text-rose-700 border border-slate-200">
          {uiT('ตัดสินว่า “ตก (Fail)”')}
        </div>

        {/* Row 1: True Good */}
        <div className="rounded bg-white p-2 font-extrabold text-sky-700 border border-slate-200 flex items-center justify-center">
          {uiT('ของจริง “ดี” (True Good)')}
        </div>
        <button
          type="button"
          onClick={() => setSelected('ok1')}
          className={`rounded-lg p-2.5 border text-left transition cursor-pointer ${
            selected === 'ok1'
              ? 'border-emerald-400 bg-emerald-950/80 ring-1 ring-emerald-400'
              : 'border-slate-200 bg-white/70 hover:bg-slate-50'
          }`}
        >
          <div className="font-extrabold text-emerald-700">✓ Correct Pass</div>
          <div className="text-[10px] text-slate-700 mt-0.5">{uiT('ความเชื่อมั่น (1 − α)')}</div>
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
          <div className="font-extrabold text-amber-700">⚠️ False Alarm (α)</div>
          <div className="text-[10px] text-amber-700 mt-0.5">{uiT('Type I: ทิ้งของดี / หยุดเครื่องฟรี')}</div>
        </button>

        {/* Row 2: True Defect */}
        <div className="rounded bg-white p-2 font-extrabold text-rose-700 border border-slate-200 flex items-center justify-center">
          {uiT('ของจริง “เสีย” (True Defect)')}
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
          <div className="font-extrabold text-rose-700">🚨 Escape / Miss (β)</div>
          <div className="text-[10px] text-rose-700 mt-0.5">{uiT('Type II: ของเสียหลุดไปลูกค้า!')}</div>
        </button>
        <button
          type="button"
          onClick={() => setSelected('ok2')}
          className={`rounded-lg p-2.5 border text-left transition cursor-pointer ${
            selected === 'ok2'
              ? 'border-emerald-400 bg-emerald-950/80 ring-1 ring-emerald-400'
              : 'border-slate-200 bg-white/70 hover:bg-slate-50'
          }`}
        >
          <div className="font-extrabold text-emerald-700">✓ Correct Catch</div>
          <div className="text-[10px] text-slate-700 mt-0.5">{uiT('อำนาจตรวจจับ (1 − β)')}</div>
        </button>
      </div>

      <div className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs">
        <div className="font-bold text-amber-700">{details[selected].title}</div>
        <div className="text-slate-700 mt-0.5 leading-relaxed">{uiT(details[selected].desc)}</div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// AST-M2-007: Why Sampling Cards (M2L2-S03)
// 3 cards: Destructive testing, Speed/Cost, Visual 100% Inspection Fatigue (~80-85%)
// ---------------------------------------------------------------------------
const WhyIcon: React.FC<{ kind: 'destructive' | 'speed' | 'fatigue' }> = ({ kind }) => (
  <svg viewBox="0 0 200 84" className="block h-auto w-full max-w-[220px] mx-auto" role="img" data-why-icon={kind}>
    <title>
      {kind === 'destructive'
        ? uiT('ภาพชิ้นงานถูกดึงจนขาดสองท่อน')
        : kind === 'speed'
          ? uiT('ภาพสายพานลำเลียงชิ้นงานจำนวนมากผ่านจุดตรวจ')
          : uiT('ภาพดวงตาล้าตรวจชิ้นงานซ้ำ ๆ')}
    </title>
    <rect x="1" y="1" width="198" height="82" rx="8" fill="#0f172a" stroke="#334155" />
    {kind === 'destructive' && (
      <g>
        <polygon points="22,32 88,32 94,38 86,44 94,50 88,56 22,56" fill="#fda4af" stroke="#fb7185" />
        <polygon points="112,32 178,32 178,56 112,56 106,50 114,44 106,38" fill="#fda4af" stroke="#fb7185" />
        <path d="M10 44 H20 M16 38 L22 44 L16 50" stroke="#fff" strokeWidth="2" fill="none" />
        <path d="M190 44 H180 M184 38 L178 44 L184 50" stroke="#fff" strokeWidth="2" fill="none" />
        <text x="100" y="20" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fecdd3">{uiT('ดึงจนขาด')}</text>
        <text x="100" y="74" textAnchor="middle" fontSize="12" fill="#e2e8f0">{uiT('ใช้แล้วไม่เหลือขาย')}</text>
      </g>
    )}
    {kind === 'speed' && (
      <g>
        <rect x="10" y="50" width="180" height="8" rx="4" fill="#475569" />
        {[16, 46, 76, 106, 136, 166].map((x) => (
          <rect key={x} x={x} y="36" width="16" height="14" rx="2" fill="#7dd3fc" stroke="#0ea5e9" />
        ))}
        <circle cx="30" cy="62" r="3" fill="#94a3b8" />
        <circle cx="100" cy="62" r="3" fill="#94a3b8" />
        <circle cx="170" cy="62" r="3" fill="#94a3b8" />
        <text x="100" y="20" textAnchor="middle" fontSize="12" fontWeight="700" fill="#bae6fd">{uiT('ไหลเร็ว วัดไม่ทัน')}</text>
        <text x="100" y="77" textAnchor="middle" fontSize="12" fill="#e2e8f0">{uiT('CMM วัดช้า · ต้นทุนสูง')}</text>
      </g>
    )}
    {kind === 'fatigue' && (
      <g>
        <path d="M40 44 Q100 6 160 44 Q100 82 40 44 Z" fill="#fff" stroke="#fbbf24" strokeWidth="2" />
        <circle cx="100" cy="44" r="14" fill="#f59e0b" />
        <circle cx="100" cy="44" r="6" fill="#0f172a" />
        <path d="M40 44 Q100 26 160 44 L160 40 Q100 4 40 40 Z" fill="#78350f" opacity="0.85" />
        <text x="170" y="22" fontSize="12" fontWeight="700" fill="#fde68a">z z</text>
        <text x="100" y="78" textAnchor="middle" fontSize="12" fill="#e2e8f0">{uiT('ตาล้า ของเสียหลุดรอด')}</text>
      </g>
    )}
  </svg>
);

export const AstM2007WhySamplingCards: React.FC = () => {
  const cards = [
    {
      num: '01',
      kind: 'destructive' as const,
      title: 'Destructive Testing (การทดสอบทำลายชิ้นงาน)',
      badge: 'ตรวจ 100% ไม่ได้เด็ดขาด',
      desc: 'เช่น ทดสอบดึงขาด (Tensile Pull Test), ผ่าเช็ครอยเชื่อมทะลุ, หรือกระแทกแตกหัก หากตรวจทุกชิ้นจะไม่มีสินค้าส่งลูกค้า',
      color: 'border-rose-500/40 bg-rose-950/30 text-rose-700',
    },
    {
      num: '02',
      kind: 'speed' as const,
      title: 'High Speed & Cost (ความเร็วและต้นทุนการวัด)',
      badge: '10,000 ชิ้น/ชม.',
      desc: 'สายการผลิตความเร็วสูงไม่สามารถใช้ CMM หรือ Micrometer วัดละเอียดทุกชิ้นได้ทันเวลาและคุ้มต้นทุน',
      color: 'border-sky-500/40 bg-sky-950/30 text-sky-700',
    },
    {
      num: '03',
      kind: 'fatigue' as const,
      title: '100% Inspection Fatigue (ความล้าจากการตรวจ 100%)',
      badge: 'จับได้เพียง ~80–85%*',
      desc: 'พนักงานตรวจด้วยสายตาซ้ำๆ เกิดความล้า ทำให้ของเสียยังหลุดรอด (*ค่าประมาณเพื่อการสอน ไม่ใช่ค่ามาตรฐานจากงานวิจัย)',
      color: 'border-amber-500/40 bg-amber-950/30 text-amber-700',
    },
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-slate-900 shadow-sm space-y-3">
      <div className="space-y-3">
      <div className="border-b border-slate-200 pb-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-600">
          {uiT('3 เหตุผลหลักที่วิศวกรต้องใช้การสุ่มตัวอย่าง (Why Sampling?)')}
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 items-stretch">
        {cards.map((c) => (
          <div key={c.num} className={`rounded-xl border p-4 flex flex-col justify-between gap-2.5 ${c.color}`}>
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-lg font-extrabold font-mono text-slate-900/90">#{c.num}</span>
                <span className="rounded-md bg-white/90 px-2.5 py-1 text-[11px] font-bold border border-slate-300">
                  {uiT(c.badge)}
                </span>
              </div>
              <h3 className="text-sm font-extrabold text-slate-900 leading-snug">{uiT(c.title)}</h3>
              <WhyIcon kind={c.kind} />
            </div>
            <p className="text-xs text-slate-800 leading-relaxed">{uiT(c.desc)}</p>
          </div>
        ))}
      </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// AST-M2-008: Population vs Sample (M2L2-S04)
// Lot bin N (mu, sigma) extracting random sample n (xbar, s) vs biased top-layer grab
// ---------------------------------------------------------------------------
export const AstM2008PopulationVsSample: React.FC<{ audioTime?: number; audioDuration?: number }> = ({
  audioTime = 0,
  audioDuration = 0,
}) => {
  const progress = audioDuration > 0 ? audioTime / audioDuration : 0;
  // Auto-switch to Biased when narration reaches the Biased explanation (~68% of track, both TH and EN)
  const cuedBiased = progress >= 0.68;
  const [manualBiased, setManualBiased] = useState<boolean | null>(null);
  useEffect(() => {
    setManualBiased(null);
  }, [cuedBiased]);
  const biased = manualBiased ?? cuedBiased;

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-slate-900 shadow-sm space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-600">
          Population (N, μ, σ, p) vs Sample (n, x̄, s, p̂)
        </span>
        <div className="flex gap-1">
          <button
            type="button"
            aria-pressed={!biased}
            onClick={() => setManualBiased(false)}
            className={`rounded px-2.5 py-1 text-[10px] font-bold transition cursor-pointer ${
              !biased ? 'bg-emerald-600 text-white shadow-2xs' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            {uiT('✓ สุ่มแบบตัวแทนที่ดี (Random)')}
          </button>
          <button
            type="button"
            aria-pressed={biased}
            onClick={() => setManualBiased(true)}
            className={`rounded px-2.5 py-1 text-[10px] font-bold transition cursor-pointer ${
              biased ? 'bg-rose-600 text-white shadow-2xs' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            {uiT('⚠️ สุ่มเฉพาะผิวบน (Biased)')}
          </button>
        </div>
      </div>

      <svg viewBox="0 0 440 165" className="w-full flex-1 min-h-0 mx-auto">
        {/* Population Bin */}
        <rect x="20" y="22" width="175" height="125" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.8" />
        <text x="107" y="16" textAnchor="middle" className="fill-sky-800 text-[10px] font-bold">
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
        <line x1="205" y1="84" x2="255" y2="84" stroke={biased ? '#e11d48' : '#059669'} strokeWidth="2.5" />
        <polygon
          points="255,79 266,84 255,89"
          fill={biased ? '#e11d48' : '#059669'}
        />
        <text x="235" y="72" textAnchor="middle" className={`${biased ? 'fill-rose-700' : 'fill-emerald-700'} text-[9px] font-bold`}>
          {biased ? uiT('หยิบแต่ชั้นบน') : uiT('สุ่มกระจายทั่วถัง')}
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
        <text x="347" y="28" textAnchor="middle" className={`${biased ? 'fill-rose-700' : 'fill-emerald-700'} text-[10px] font-bold`}>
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
          {biased ? uiT('❌ เกิด Bias (เพิ่ม n ก็ไม่หาย!)') : uiT('✓ x̄ เป็นตัวแทนที่ดีของ μ')}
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
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-slate-900 shadow-sm space-y-2.5">
      <div className="border-b border-slate-200 pb-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-600">
          {uiT('แผนผังเลือกการแจกแจงความน่าจะเป็นสู่ Control Chart')}
        </span>
      </div>

      {/* Review A10(c): below 640px the 460-wide SVG shrinks text to ~6px, so show the same roadmap as readable HTML rows */}
      <div className="space-y-2 sm:hidden">
        <div className="rounded-md border border-sky-400 bg-slate-100 px-3 py-2 text-center">
          <div className="text-sm font-extrabold text-slate-900">{uiT('ข้อมูลคุณภาพ')}</div>
          <div className="text-xs text-sky-700">(Shopfloor Data)</div>
        </div>
        {[
          { title: '1. Normal Distribution', sub: 'วัดค่าต่อเนื่อง (mm, g, N·m)', chart: 'X̄-R, X̄-S, I-MR', box: 'border-sky-400 bg-sky-50', t: 'text-sky-700', c: 'text-sky-700' },
          { title: '2. Binomial Distribution', sub: 'นับชิ้นเสีย Pass/Fail (Defective)', chart: 'p chart, np chart', box: 'border-amber-400 bg-amber-50', t: 'text-amber-700', c: 'text-amber-700' },
          { title: '3. Poisson Distribution', sub: 'นับจุดตำหนิต่อหน่วย (Defects)', chart: 'c chart, u chart', box: 'border-emerald-400 bg-emerald-50', t: 'text-emerald-700', c: 'text-emerald-700' },
        ].map((n) => (
          <div key={n.title} className={`flex items-center justify-between gap-2 rounded-md border px-3 py-2 ${n.box}`}>
            <div>
              <div className={`text-sm font-extrabold ${n.t}`}>{n.title}</div>
              <div className="text-xs text-slate-900">{uiT(n.sub)}</div>
            </div>
            <div className={`shrink-0 rounded border border-slate-400 bg-white px-2 py-1 text-sm font-extrabold ${n.c}`}>→ {n.chart}</div>
          </div>
        ))}
      </div>

      <svg viewBox="0 0 460 190" className="hidden sm:block w-full flex-1 min-h-0 mx-auto">
        {/* Root node */}
        <rect x="10" y="72" width="92" height="44" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
        <text x="56" y="91" textAnchor="middle" className="fill-white text-[12px] font-extrabold">
          {uiT('ข้อมูลคุณภาพ')}
        </text>
        <text x="56" y="105" textAnchor="middle" className="fill-sky-300 text-[9.5px]">
          (Shopfloor Data)
        </text>

        {/* Branches */}
        <path d="M 102 94 L 135 34 L 160 34" fill="none" stroke="#38bdf8" strokeWidth="2" />
        <path d="M 102 94 L 160 94" fill="none" stroke="#fbbf24" strokeWidth="2" />
        <path d="M 102 94 L 135 154 L 160 154" fill="none" stroke="#34d399" strokeWidth="2" />

        {/* Node 1: Normal */}
        <rect x="160" y="12" width="145" height="44" rx="6" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="1.5" />
        <text x="232" y="30" textAnchor="middle" className="fill-sky-200 text-[12px] font-extrabold">
          1. Normal Distribution
        </text>
        <text x="232" y="45" textAnchor="middle" className="fill-white text-[10.5px]">
          {uiT('วัดค่าต่อเนื่อง (mm, g, N·m)')}
        </text>
        <line x1="305" y1="34" x2="335" y2="34" stroke="#38bdf8" strokeWidth="1.8" />
        <rect x="335" y="16" width="115" height="36" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.2" />
        <text x="392" y="38" textAnchor="middle" className="fill-sky-300 text-[12px] font-extrabold">
          <tspan textDecoration="overline">X</tspan>-R, <tspan textDecoration="overline">X</tspan>-S, I-MR
        </text>

        {/* Node 2: Binomial */}
        <rect x="160" y="72" width="145" height="44" rx="6" fill="#78350f" stroke="#fbbf24" strokeWidth="1.5" />
        <text x="232" y="90" textAnchor="middle" className="fill-amber-200 text-[12px] font-extrabold">
          2. Binomial Distribution
        </text>
        <text x="232" y="105" textAnchor="middle" className="fill-white text-[10.5px]">
          {uiT('นับชิ้นเสีย Pass/Fail (Defective)')}
        </text>
        <line x1="305" y1="94" x2="335" y2="94" stroke="#fbbf24" strokeWidth="1.8" />
        <rect x="335" y="76" width="115" height="36" rx="6" fill="#0f172a" stroke="#fbbf24" strokeWidth="1.2" />
        <text x="392" y="98" textAnchor="middle" className="fill-amber-300 text-[11.5px] font-extrabold">
          p chart, np chart
        </text>

        {/* Node 3: Poisson */}
        <rect x="160" y="132" width="145" height="44" rx="6" fill="#064e3b" stroke="#34d399" strokeWidth="1.5" />
        <text x="232" y="150" textAnchor="middle" className="fill-emerald-200 text-[12px] font-extrabold">
          3. Poisson Distribution
        </text>
        <text x="232" y="165" textAnchor="middle" className="fill-white text-[10.5px]">
          {uiT('นับจุดตำหนิต่อหน่วย (Defects)')}
        </text>
        <line x1="305" y1="154" x2="335" y2="154" stroke="#34d399" strokeWidth="1.8" />
        <rect x="335" y="136" width="115" height="36" rx="6" fill="#0f172a" stroke="#34d399" strokeWidth="1.2" />
        <text x="392" y="158" textAnchor="middle" className="fill-emerald-300 text-[11.5px] font-extrabold">
          c chart, u chart
        </text>
      </svg>
    </div>
  );
};

// ---------------------------------------------------------------------------
// AST-M2-010: Normal Bell Curve (M2L3-S02)
// Symmetry axis Mean=Median=Mode, +-1/2/3 sigma areas, toggle Shifted Mean vs Widened Sigma
// Uses exact Normal PDF equation matching the 55px per 1-sigma tick spacing
// ---------------------------------------------------------------------------
// REVIEW-2026-12-06 (item 03): four small-multiple normal curves, ascending ±1σ → ±2σ → ±3σ → ±6σ.
// Each draws the same curve over ±6.5σ and shades only its own band (values are exact normal areas, see numbers_check.json).
const SIGMA_LEVELS = [
  { k: 1, pct: '68.27', color: '#0284c7', fill: '#bae6fd' },
  { k: 2, pct: '95.45', color: '#0891b2', fill: '#a5f3fc' },
  { k: 3, pct: '99.73', color: '#059669', fill: '#a7f3d0' },
  { k: 6, pct: '99.9999998', color: '#7c3aed', fill: '#ddd6fe' },
] as const;
const SixSigmaMini: React.FC<{ k: number; pct: string; color: string; fill: string }> = ({ k, pct, color, fill }) => {
  const W = 150;
  const cx = W / 2;
  const u = (W - 12) / 13; // px per sigma, axis ±6.5σ
  const base = 44;
  const y = (z: number) => base - 38 * Math.exp(-0.5 * z * z);
  const curve = Array.from({ length: 105 }, (_, i) => {
    const z = -6.5 + (13 * i) / 104;
    return `${(cx + z * u).toFixed(1)},${y(z).toFixed(1)}`;
  }).join(' ');
  const n = Math.max(12, k * 16);
  const band = Array.from({ length: n + 1 }, (_, i) => {
    const z = -k + (2 * k * i) / n;
    return `${(cx + z * u).toFixed(1)},${y(z).toFixed(1)}`;
  }).join(' ');
  return (
    <div className="flex flex-col items-center">
      <svg viewBox={`0 0 ${W} 56`} className="block h-[42px] w-full" role="img">
        <title>{uiT('ช่วง ±{0}σ ครอบคลุม {1} เปอร์เซ็นต์ของข้อมูล', k, pct)}</title>
        <polygon points={`${(cx - k * u).toFixed(1)},${base} ${band} ${(cx + k * u).toFixed(1)},${base}`} fill={fill} />
        <polyline points={curve} fill="none" stroke="#0369a1" strokeWidth="1.8" />
        <line x1="4" y1={base} x2={W - 4} y2={base} stroke="#94a3b8" />
        <line x1={cx - k * u} x2={cx - k * u} y1={y(k) - 3} y2={base} stroke={color} strokeWidth="1.5" />
        <line x1={cx + k * u} x2={cx + k * u} y1={y(k) - 3} y2={base} stroke={color} strokeWidth="1.5" />
        <text x={cx} y="54" textAnchor="middle" fontSize="11" fill="#475569">μ</text>
      </svg>
      <div className="text-center text-[10px] font-bold leading-tight" style={{ color }}>
        <span>{`±${k}σ`}</span> · <span>{`${pct}%`}</span>
      </div>
    </div>
  );
};
const SixSigmaStrip: React.FC<{ activeBand?: 1 | 2 | 3 | null }> = ({ activeBand = null }) => (
  <div className="rounded-lg border border-violet-200 bg-white p-1" data-six-strip>
    <div className="grid grid-cols-2 gap-1">
      {SIGMA_LEVELS.map((l) => (
        <figure
          key={l.k}
          className={`m-0 rounded-md border px-1 py-0.5 transition ${
            activeBand === l.k
              ? 'border-sky-600 bg-sky-50 ring-2 ring-sky-300'
              : 'border-slate-200 bg-slate-50/60'
          }`}
          data-sigma-mini={l.k}
          {...(l.k === 6 ? { 'data-six-sigma': '' } : {})}
        >
          <SixSigmaMini k={l.k} pct={l.pct} color={l.color} fill={l.fill} />
        </figure>
      ))}
    </div>
    <p className="mt-1 text-center text-[10px] leading-tight text-slate-600">{uiT('หางนอก ±6σ (สองข้างรวม) ≈ 0.002 ppm · ประมาณ 2 ใน 1 พันล้านชิ้น')}</p>
  </div>
);

export const AstM2010NormalBellCurve: React.FC = () => {
  const lang = useLang();
  const L = (th: string, en: string) => (lang === 'en' ? en : th);
  const [preset, setPreset] = useState<'baseline' | 'shifted' | 'widened'>('baseline');
  const [selectedBand, setSelectedBand] = useState<1 | 2 | 3 | null>(null);
  const baseY = 143;
  const mu0 = 230;
  const sigma0 = 55; // matches tick spacing 230 + k * 55
  const peakH0 = 112;

  const baselinePts = buildNormalCurvePoints(25, 435, 3, mu0, sigma0, baseY, peakH0, sigma0);
  const shiftedPts = buildNormalCurvePoints(25, 445, 3, mu0 + 55, sigma0, baseY, peakH0, sigma0);
  const widenedPts = buildNormalCurvePoints(15, 445, 3, mu0, sigma0 * 1.45, baseY, peakH0, sigma0);
  const shiftedArea = `25,${baseY} ${shiftedPts} 445,${baseY}`;
  const widenedArea = `15,${baseY} ${widenedPts} 445,${baseY}`;
  const baselineArea = `25,${baseY} ${baselinePts} 435,${baseY}`;

  const presetSummary =
    preset === 'baseline'
      ? L(
          'โหมดตรงเป้า (μ₀, σ₀): โค้งสมมาตรที่จุดกึ่งกลาง μ — พื้นที่ ±1σ = 68.27%, ±2σ = 95.45%, ±3σ = 99.73%',
          'On-Target (μ₀, σ₀): Symmetric bell centered at μ — ±1σ = 68.27%, ±2σ = 95.45%, ±3σ = 99.73%'
        )
      : preset === 'shifted'
        ? L(
            'Shifted Mean (μ เลื่อน +1σ): ค่าเฉลี่ยขยับไปทางขวา +1σ (เส้นสีส้ม) ทำให้หางฝั่งขวาเกินขอบ +3σ₀ เพิ่มขึ้นชัดเจน',
            'Shifted Mean (μ +1σ): The center shifts right by +1σ (amber curve), pushing more of the right tail beyond +3σ₀'
          )
        : L(
            'Widened Sigma (σ กว้างขึ้น 1.45×): ความแปรปรวนขยายตัว (เส้นสีแดง) ยอดโค้งเตี้ยลงและหางทั้งสองข้างล้นออกนอก ±3σ₀',
            'Widened Sigma (1.45× σ): Increased spread (red curve) flattens the peak and pushes both tails outside ±3σ₀'
          );

  return (
    <div className="rounded-xl border border-sky-200 bg-gradient-to-b from-sky-50 to-white p-2 text-slate-900 shadow-sm space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-sky-200 pb-1 shrink-0">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-700">
          Normal Distribution (Mean = Median = Mode)
        </span>
        <div className="flex flex-wrap gap-1">
          {(
            [
              { id: 'baseline', label: 'ตรงเป้า (μ₀, σ₀)', activeCls: 'bg-sky-600 text-white shadow-2xs' },
              { id: 'shifted', label: 'Shifted Mean (μ เลื่อน +1σ)', activeCls: 'bg-amber-600 text-white shadow-2xs' },
              { id: 'widened', label: 'Widened Sigma (σ กว้างขึ้น)', activeCls: 'bg-rose-600 text-white shadow-2xs' },
            ] as const
          ).map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={preset === p.id}
              onClick={() => setPreset(p.id)}
              className={`rounded px-2 py-0.5 text-[10px] font-bold transition cursor-pointer ${
                preset === p.id ? p.activeCls : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              {uiT(p.label)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 flex-1 min-h-0 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between gap-1 min-h-0">
          <svg
            viewBox="0 0 460 175"
            className="w-full flex-1 min-h-[145px] max-h-[190px] mx-auto"
            data-normal-preset={preset}
          >
            {/* Empirical bands matching +-3sigma (65..395), +-2sigma (120..340), +-1sigma (175..285) */}
            <rect
              x="65"
              y="25"
              width="330"
              height="118"
              fill="#e0f2fe"
              opacity={selectedBand === null ? 0.9 : selectedBand === 3 ? 0.95 : 0.25}
              stroke={selectedBand === 3 ? '#059669' : 'none'}
              strokeWidth={selectedBand === 3 ? '2' : '0'}
              rx="4"
            />
            <rect
              x="120"
              y="25"
              width="220"
              height="118"
              fill="#bae6fd"
              opacity={selectedBand === null ? 0.9 : selectedBand === 2 ? 0.95 : 0.2}
              stroke={selectedBand === 2 ? '#0891b2' : 'none'}
              strokeWidth={selectedBand === 2 ? '2' : '0'}
              rx="4"
            />
            <rect
              x="175"
              y="25"
              width="110"
              height="118"
              fill="#7dd3fc"
              opacity={selectedBand === null ? 0.85 : selectedBand === 1 ? 0.95 : 0.2}
              stroke={selectedBand === 1 ? '#0284c7' : 'none'}
              strokeWidth={selectedBand === 1 ? '2' : '0'}
              rx="4"
            />

            {/* Active Curve Fill */}
            {preset === 'baseline' && <polygon points={baselineArea} fill="#0284c7" fillOpacity="0.14" />}
            {preset === 'shifted' && <polygon points={shiftedArea} fill="#f59e0b" fillOpacity="0.24" />}
            {preset === 'widened' && <polygon points={widenedArea} fill="#f43f5e" fillOpacity="0.22" />}

            {/* Baseline Curve */}
            <polyline
              points={baselinePts}
              fill="none"
              stroke={preset === 'baseline' ? '#0284c7' : '#94a3b8'}
              strokeWidth={preset === 'baseline' ? '3' : '1.6'}
              strokeDasharray={preset === 'baseline' ? undefined : '4 3'}
            />

            {/* Shifted Mean Curve + Shift Indicator */}
            {preset === 'shifted' && (
              <g>
                <polyline points={shiftedPts} fill="none" stroke="#d97706" strokeWidth="3.2" />
                <line x1="285" y1="22" x2="285" y2="143" stroke="#d97706" strokeWidth="2" strokeDasharray="3 2" />
                <line x1="234" y1="48" x2="281" y2="48" stroke="#b45309" strokeWidth="2" />
                <polygon points="278,44 285,48 278,52" fill="#b45309" />
                <text x="318" y="20" textAnchor="middle" className="fill-amber-700 text-[10px] font-extrabold">
                  μ&apos; = μ + 1σ
                </text>
              </g>
            )}

            {/* Widened Sigma Curve + Spread Indicator */}
            {preset === 'widened' && (
              <g>
                <polyline points={widenedPts} fill="none" stroke="#e11d48" strokeWidth="3.2" />
                <line x1="150" y1="100" x2="310" y2="100" stroke="#e11d48" strokeWidth="1.8" />
                <polygon points="154,96 146,100 154,104" fill="#e11d48" />
                <polygon points="306,96 314,100 306,104" fill="#e11d48" />
                <text x="230" y="94" textAnchor="middle" className="fill-rose-700 text-[10px] font-extrabold">
                  σ&apos; = 1.45σ
                </text>
              </g>
            )}

            {/* Centerline */}
            <line x1="230" y1="22" x2="230" y2="143" stroke="#047857" strokeWidth="1.5" strokeDasharray="3 3" />
            <text
              x={preset === 'shifted' ? 195 : 230}
              y="16"
              textAnchor="middle"
              className="fill-emerald-700 text-[9.5px] font-bold"
            >
              {preset === 'shifted' ? 'μ₀' : 'Mean = Median = Mode (μ)'}
            </text>

            <line x1="20" y1="143" x2="440" y2="143" stroke="#94a3b8" strokeWidth="1.5" />
            {[-3, -2, -1, 0, 1, 2, 3].map((k) => (
              <text
                key={k}
                x={230 + k * 55}
                y="158"
                textAnchor="middle"
                className="fill-slate-600 text-[10.5px] font-mono font-bold"
              >
                {k === 0 ? 'μ' : `${k > 0 ? '+' : ''}${k}σ`}
              </text>
            ))}
          </svg>

          <div
            className={`shrink-0 rounded-md border px-2 py-0.5 text-[10.5px] leading-tight font-semibold ${
              preset === 'baseline'
                ? 'border-sky-200 bg-sky-50/80 text-sky-900'
                : preset === 'shifted'
                  ? 'border-amber-300 bg-amber-50 text-amber-900'
                  : 'border-rose-300 bg-rose-50 text-rose-900'
            }`}
          >
            {presetSummary}
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between gap-1 min-h-0">
          <div className="grid grid-cols-3 gap-1 text-center text-[10.5px] shrink-0">
            {(
              [
                { k: 1 as const, pct: '68.27%', base: 'bg-sky-50 border-sky-200 text-sky-800', active: 'bg-sky-600 border-sky-700 text-white shadow-2xs' },
                { k: 2 as const, pct: '95.45%', base: 'bg-cyan-50 border-cyan-200 text-cyan-800', active: 'bg-cyan-600 border-cyan-700 text-white shadow-2xs' },
                { k: 3 as const, pct: '99.73%', base: 'bg-emerald-50 border-emerald-200 text-emerald-800', active: 'bg-emerald-600 border-emerald-700 text-white shadow-2xs' },
              ] as const
            ).map((b) => {
              const isSel = selectedBand === b.k;
              return (
                <button
                  key={b.k}
                  type="button"
                  aria-pressed={isSel}
                  onClick={() => setSelectedBand((prev) => (prev === b.k ? null : b.k))}
                  className={`rounded p-1 border font-semibold transition cursor-pointer ${isSel ? b.active : `${b.base} hover:brightness-95`}`}
                >
                  <span className="font-bold">±{b.k}σ:</span> {b.pct}
                </button>
              );
            })}
          </div>
          <SixSigmaStrip activeBand={selectedBand} />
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
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-slate-900 shadow-sm space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-600">
          Normality Check: Q-Q Probability Plot &amp; Anderson-Darling p-value
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1 min-h-0">
        {/* Left: Normal Bore Diameter (p = 0.42) */}
        <div className="rounded-xl border border-emerald-500/40 bg-white p-2.5 flex flex-col justify-between space-y-1.5 min-h-0">
          <div className="flex items-center justify-between gap-1 shrink-0">
            <span className="text-xs font-extrabold text-emerald-700">
              {uiT('1. Bore Diameter (เกาะเส้นตรง)')}
            </span>
            <span className="rounded bg-emerald-50 border border-emerald-400/50 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-700">
              p = 0.42 (≥ 0.05)
            </span>
          </div>
          <div className="rounded bg-amber-500/15 border border-amber-400/40 px-2 py-0.5 text-[10px] font-bold text-amber-700 text-center shrink-0">
            {uiT('ข้อมูลตัวอย่างสมมติเพื่อการสอน ไม่ใช่ผลจาก Workshop')}
          </div>

          <svg viewBox="0 0 205 142" className="w-full flex-1 min-h-0 mx-auto bg-slate-50 rounded-lg border border-slate-200">
            <line x1="24" y1="14" x2="24" y2="118" stroke="#334155" strokeWidth="1" />
            <line x1="24" y1="118" x2="188" y2="118" stroke="#334155" strokeWidth="1" />
            <text x="16" y="68" textAnchor="middle" transform="rotate(-90 16 68)" className="fill-slate-400 text-[7.5px]">
              {uiT('ค่าข้อมูลที่วัดได้ (Sample Quantile)')}
            </text>
            <text x="106" y="127" textAnchor="middle" className="fill-slate-400 text-[8px]">
              Normal Score (Z)
            </text>
            <line x1="24" y1="118" x2="182" y2="20" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4 2" />
            {normalPts.map((p, i) => (
              <circle key={i} cx={p.x} cy={p.y} r="3.5" fill="#38bdf8" stroke="#fff" strokeWidth="0.8" />
            ))}
            <text x="106" y="138" textAnchor="middle" className="fill-emerald-300 text-[8.5px] font-bold">
              {uiT('ยังไม่พบหลักฐานว่าไม่ปกติ')}
            </text>
          </svg>

          <div className="text-[11px] text-slate-800 leading-snug">
            <strong className="text-emerald-700">{uiT('ผลตรวจ (p = 0.42):')}</strong> {uiT('ยังไม่พบหลักฐานว่าไม่ปกติ (ใช้สูตร Z / Cpk(AIAG) มาตรฐานได้เมื่อกระบวนการเสถียร)')}
          </div>
        </div>

        {/* Right: Skewed Flatness (p < 0.005) */}
        <div className="rounded-xl border border-rose-500/40 bg-white p-2.5 flex flex-col justify-between space-y-1.5 min-h-0">
          <div className="flex items-center justify-between gap-1 shrink-0">
            <span className="text-xs font-extrabold text-rose-700">
              {uiT('2. Flatness (ความเรียบผิว — เบ้ขวา)')}
            </span>
            <span className="rounded bg-rose-50 border border-rose-400/50 px-1.5 py-0.5 font-mono text-[10px] font-bold text-rose-700">
              p &lt; 0.005 (&lt; 0.05)
            </span>
          </div>
          <div className="rounded bg-amber-500/15 border border-amber-400/40 px-2 py-0.5 text-[10px] font-bold text-amber-700 text-center shrink-0">
            {uiT('ข้อมูลตัวอย่างสมมติเพื่อการสอน ไม่ใช่ผลจาก Workshop')}
          </div>

          <svg viewBox="0 0 205 142" className="w-full flex-1 min-h-0 mx-auto bg-slate-50 rounded-lg border border-slate-200">
            <line x1="24" y1="14" x2="24" y2="118" stroke="#334155" strokeWidth="1" />
            <line x1="24" y1="118" x2="188" y2="118" stroke="#334155" strokeWidth="1" />
            <text x="16" y="68" textAnchor="middle" transform="rotate(-90 16 68)" className="fill-slate-400 text-[7.5px]">
              {uiT('ค่าข้อมูลที่วัดได้ (Sample Quantile)')}
            </text>
            <text x="106" y="127" textAnchor="middle" className="fill-slate-400 text-[8px]">
              Normal Score (Z)
            </text>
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
            <text x="106" y="138" textAnchor="middle" className="fill-rose-300 text-[8.5px] font-bold">
              {uiT('จุดโค้งหนีเส้นตรง (Non-Normal / Skewed)')}
            </text>
          </svg>

          <div className="text-[11px] text-slate-800 leading-snug">
            <strong className="text-rose-700">{uiT('ผลตรวจ Flatness (p < 0.005):')}</strong> {uiT('ข้อมูลไม่ปกติ ห้ามใช้ตาราง Z แบบ Normal ตรงๆ!')}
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
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-slate-900 shadow-sm space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-600">
          {uiT('Binomial Distribution (n = 20 ชิ้น, p = 0.05)')}
        </span>
        <span className="font-mono text-xs font-extrabold text-amber-700">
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

      <div className="rounded-lg border border-amber-500/40 bg-amber-950/30 px-3 py-2 text-xs text-amber-700">
        <strong>{uiT('ข้อคิดหน้างาน:')}</strong> {uiT('แม้ล็อตมีของเสีย 5% แต่ถ้าสุ่มตรวจแค่ 20 ชิ้น มีโอกาสสูงถึง')}{' '}
        <strong className="text-slate-900 font-mono">35.85%</strong> {uiT('ที่จะไม่เจอของเสียเลย (X = 0)!')}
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
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-slate-900 shadow-sm space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-600">
          {uiT('Poisson Distribution (λ = 0.5 จุดตำหนิ/ชิ้น)')}
        </span>
        <span className="font-mono text-xs font-extrabold text-emerald-700">
          P(0) = 60.65% • P(X ≥ 2) = 9.02%
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        {/* PCB Defect Unit Visual */}
        <div className="sm:col-span-5 rounded-lg border border-slate-200 bg-white p-2.5 text-center">
          <div className="text-[10px] font-bold text-slate-700 mb-1.5">
            {uiT('พื้นที่ตรวจสอบ 1 หน่วย (เช่น แผง PCB / ผิวชิ้นงาน)')}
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
          <div className="text-[10px] text-amber-700 font-semibold mt-1">
            {uiT('นับจำนวนจุดตำหนิ (Defects per Unit)')}
          </div>
        </div>

        {/* Poisson PMF Bars */}
        <div className="sm:col-span-7 space-y-2">
          {pmf.map((item) => (
            <div key={item.k} className="space-y-0.5 text-xs">
              <div className="flex justify-between font-mono">
                <span className="text-slate-800 font-bold">X = {uiT(item.k)}</span>
                <span className="font-extrabold text-slate-900">{item.pct.toFixed(2)}%</span>
              </div>
              <div className="h-3.5 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${item.pct}%`, backgroundColor: item.color }}
                />
              </div>
            </div>
          ))}
          <div className="rounded bg-white border border-slate-200 p-2 text-[11px] text-slate-700">
            {uiT('โอกาสไร้ตำหนิ')} <strong className="text-emerald-700 font-mono">P(0) = e⁻⁰·⁵ = 60.65%</strong> {uiT('• โอกาสพบตั้งแต่ 2 จุดขึ้นไป')} <strong className="text-amber-700 font-mono">P(X ≥ 2) = 9.02%</strong>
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
    { id: 'SG-01 (n=5)', vals: '20.01, 19.98, 20.02, 19.99, 20.00', xbar: '20.000' },
    { id: 'SG-02 (n=5)', vals: '20.03, 19.97, 20.01, 20.00, 19.99', xbar: '20.000' },
    { id: 'SG-03 (n=5)', vals: '19.96, 20.02, 20.01, 20.04, 19.99', xbar: '20.004' },
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-slate-900 shadow-sm space-y-2.5">
      <div className="border-b border-slate-200 pb-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-600">
          {uiT('กระบวนการสร้าง Sampling Distribution of the Mean (X̄)')}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-stretch flex-1 min-h-0">
        <div className="sm:col-span-6 flex flex-col justify-between space-y-1.5">
          {subgroups.map((sg) => (
            <div
              key={sg.id}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 flex items-center justify-between text-xs flex-1"
            >
              <div>
                <div className="font-bold text-sky-700">{sg.id}</div>
                <div className="font-mono text-[10.5px] text-slate-500">{sg.vals}</div>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-500 block">{uiT('หาค่าเฉลี่ย')}</span>
                <span className="rounded bg-emerald-50 border border-emerald-500/40 px-2 py-0.5 font-mono font-extrabold text-emerald-700">
                  X̄ = {sg.xbar}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="sm:col-span-6 rounded-lg border border-slate-200 bg-white p-2.5 text-center flex flex-col justify-between min-h-0">
          <div className="text-xs font-bold text-emerald-700 mb-1 shrink-0">
            {uiT('พล็อตกราฟของค่าเฉลี่ย X̄')}
          </div>
          <svg viewBox="0 0 180 115" className="w-full flex-1 min-h-0 mx-auto">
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
          <div className="text-[10px] text-slate-700">
            {uiT('ฮิสโตแกรมของ')} <strong className="text-amber-700">X̄</strong> {uiT('แคบและสมมาตรกว่าข้อมูลรายชิ้น')}
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// AST-M2-016: CLT Shape Morph (M2L4-S02)
// 3 separate cards for 3 Distributions (Skewed, Uniform, Bimodal)
// Computed from real deterministic random sampling (CltSimulator logic, fixed seed)
// With Animation n = 1 -> 5 -> 15 -> 30 converging to Normal
// ---------------------------------------------------------------------------
type CltPopShape = 'Skewed' | 'Uniform' | 'Bimodal';

function sampleCltPop(shape: CltPopShape, u1: number, u2: number): number {
  const safeU1 = Math.max(0.0001, Math.min(0.9999, u1));
  const safeU2 = Math.max(0.0001, Math.min(0.9999, u2));
  if (shape === 'Skewed') {
    const expVal = -Math.log(1 - safeU1);
    return 20.0 + (expVal - 1.0) * 0.03;
  }
  if (shape === 'Uniform') {
    return 20.0 + (safeU1 - 0.5) * 2 * Math.sqrt(3) * 0.03;
  }
  const z = Math.sqrt(-2 * Math.log(safeU1)) * Math.cos(2 * Math.PI * safeU2);
  const modeShift = safeU2 < 0.5 ? -0.026 : 0.026;
  return 20.0 + modeShift + z * 0.015;
}

const CLT_STEPS = [1, 5, 15, 30] as const;
type CltStep = (typeof CLT_STEPS)[number];

export const AstM2016CltShapeMorph: React.FC = () => {
  const [nStep, setNStep] = useState<CltStep>(1);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setNStep((prev) => {
        const idx = CLT_STEPS.indexOf(prev);
        if (idx >= CLT_STEPS.length - 1) {
          setIsPlaying(false);
          return 30;
        }
        return CLT_STEPS[idx + 1];
      });
    }, 950);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const handlePlayAnimation = () => {
    setNStep(1);
    setIsPlaying(true);
  };

  // Precompute deterministic 500-subgroup simulations for all 3 shapes at current nStep (fixed seed = 1)
  const cardsData = useMemo(() => {
    const shapes: Array<{
      id: CltPopShape;
      title: string;
      subtitle: string;
      borderClass: string;
      barColor: string;
      textColor: string;
    }> = [
      {
        id: 'Skewed',
        title: '1. Right-Skewed (เบ้ขวา)',
        subtitle: 'เช่น Flatness, Roughness, Cycle Time',
        borderClass: 'border-rose-500/40',
        barColor: '#fb7185',
        textColor: 'text-rose-700',
      },
      {
        id: 'Uniform',
        title: '2. Uniform (แบนราบ)',
        subtitle: 'โอกาสเกิดเท่ากันทุกค่าในช่วงสเปก',
        borderClass: 'border-amber-500/40',
        barColor: '#fbbf24',
        textColor: 'text-amber-700',
      },
      {
        id: 'Bimodal',
        title: '3. Bimodal (2 ยอด)',
        subtitle: 'เช่น ผสมชิ้นงานจาก 2 เครื่องจักร/กะ',
        borderClass: 'border-sky-500/40',
        barColor: '#38bdf8',
        textColor: 'text-sky-700',
      },
    ];

    const fixedSeed = 1;
    const numSubgroups = 500;

    return shapes.map((sh) => {
      const means: number[] = [];
      for (let g = 0; g < numSubgroups; g++) {
        let sum = 0;
        for (let i = 0; i < nStep; i++) {
          const k = fixedSeed * 10007 + g * 37 + i * 13 + 1;
          const u1 = ((Math.sin(k * 12.9898) * 43758.5453) % 1 + 1) % 1;
          const u2 = ((Math.cos(k * 78.233) * 43758.5453) % 1 + 1) % 1;
          sum += sampleCltPop(sh.id, u1, u2);
        }
        means.push(sum / nStep);
      }

      const avgMean = means.reduce((a, b) => a + b, 0) / means.length;
      const variance = means.reduce((acc, v) => acc + Math.pow(v - avgMean, 2), 0) / (means.length - 1);
      const actualSe = Math.sqrt(variance);

      // 17 bins from 19.92 to 20.08 (step 0.01); bin 0 is <= 19.92, bin 16 is >= 20.08 (overflow tail)
      const bins = Array.from({ length: 17 }, (_, idx) => ({
        center: 19.92 + idx * 0.01,
        count: 0,
        isTail: idx === 0 || idx === 16,
      }));
      for (const m of means) {
        const idx = Math.max(0, Math.min(16, Math.round((m - 19.92) / 0.01)));
        bins[idx].count++;
      }
      const maxCount = Math.max(1, ...bins.map((b) => b.count));

      // Fitted Normal overlay curve in bin coordinate space (x: 16..220, bin step = 12px, center 20.00 at idx=8 -> x=16+8*12+4.5=116.5)
      const sigmaPx = Math.max(4, (actualSe / 0.01) * 12);
      const normalOverlayPts = buildNormalCurvePoints(14, 218, 2, 116.5, sigmaPx, 108, 84, sigmaPx);

      return {
        ...sh,
        avgMean,
        actualSe,
        bins,
        maxCount,
        normalOverlayPts,
      };
    });
  }, [nStep]);

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-slate-900 shadow-sm space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-600">
            {uiT('Central Limit Theorem (CLT): 3 ประชากรตั้งต้น → ลู่เข้าสู่ Normal (500 Subgroups, Seed คงที่)')}
          </span>
          <div className="text-xs text-slate-700 mt-0.5">
            {uiT('คำนวณจากการสุ่มจริง 500 กลุ่มย่อย: เมื่อเพิ่มขนาดกลุ่มตัวอย่าง')} <strong className="text-emerald-700 font-mono">n = 1 → 5 → 15 → 30</strong> {uiT('ทุกการแจกแจงของ X̄ จะบีบแคบลงและลู่เข้าสู่โค้งปกติ')}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={handlePlayAnimation}
            className="rounded-lg bg-emerald-600 hover:bg-emerald-500 px-3 py-1 text-xs font-extrabold text-white shadow-xs transition cursor-pointer"
          >
            {isPlaying ? uiT('⏳ กำลังจำลอง n = 1 → 30...') : uiT('▶ เล่น Animation (n = 1 → 30)')}
          </button>
          {CLT_STEPS.map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setNStep(n);
              }}
              className={`rounded-lg px-2.5 py-1 text-xs font-bold transition cursor-pointer ${
                nStep === n
                  ? 'bg-sky-600 text-white ring-1 ring-sky-300'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              n = {n}
            </button>
          ))}
        </div>
      </div>

      {/* 3 Distribution Cards side-by-side */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 items-stretch flex-1 min-h-0">
        {cardsData.map((card) => (
          <div
            key={card.id}
            className={`rounded-xl border ${card.borderClass} bg-white p-2.5 flex flex-col justify-between space-y-1.5 min-h-0`}
          >
            <div className="flex items-start justify-between gap-1 shrink-0">
              <div>
                <div className={`text-xs font-extrabold ${card.textColor}`}>{uiT(card.title)}</div>
                <div className="text-[10px] text-slate-500">{uiT(card.subtitle)}</div>
              </div>
              <span className="rounded bg-slate-50 border border-slate-300 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-700 shrink-0">
                n = {nStep}
              </span>
            </div>

            <svg viewBox="0 0 232 132" className="w-full flex-1 min-h-0 bg-slate-50 rounded-lg border border-slate-200">
              <line x1="12" y1="108" x2="220" y2="108" stroke="#475569" strokeWidth="1.2" />
              {/* Target mean 20.00 at x = 116.5 */}
              <line x1="116.5" y1="14" x2="116.5" y2="108" stroke="#10b981" strokeWidth="1.2" strokeDasharray="3 2" />

              {card.bins.map((b, idx) => {
                const bw = 9;
                const x = 16 + idx * 12;
                const h = (b.count / card.maxCount) * 84;
                const isRightTailBin = idx === 16;
                const barFill = isRightTailBin && b.count > 0 && nStep === 1
                  ? '#a855f7'
                  : nStep >= 5
                    ? '#34d399'
                    : card.barColor;
                return (
                  <g key={idx}>
                    <rect
                      x={x}
                      y={108 - h}
                      width={bw}
                      height={h}
                      rx="1.5"
                      fill={barFill}
                      opacity="0.88"
                    />
                    {idx % 4 === 0 && (
                      <text
                        x={x + bw / 2}
                        y="120"
                        textAnchor={isRightTailBin ? 'end' : 'middle'}
                        className={`text-[8.5px] font-mono ${isRightTailBin ? 'fill-purple-300 font-bold' : 'fill-slate-400'}`}
                      >
                        {idx === 0 ? '≤19.92' : isRightTailBin ? '≥20.08' : b.center.toFixed(2)}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Fitted Normal reference overlay when n >= 5 */}
              {nStep >= 5 && (
                <polyline
                  points={card.normalOverlayPts}
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="1.8"
                />
              )}
            </svg>

            <div className="flex items-center justify-between text-[10.5px] font-mono bg-slate-50/80 rounded px-2 py-1 border border-slate-200">
              <span className="text-slate-700">
                x̄ = <strong className="text-slate-900">{card.avgMean.toFixed(4)}</strong>
              </span>
              <span className="text-emerald-700">
                SE = <strong>{card.actualSe.toFixed(4)}</strong>
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-emerald-500/40 bg-emerald-950/30 px-3 py-1.5 text-xs text-emerald-700 flex flex-wrap items-center justify-between gap-2">
        <span>
          <strong>{uiT('สรุป CLT (กำลังดู n = {0}):', nStep)}</strong>{' '}
          {nStep === 1
            ? uiT('ที่ n = 1 กราฟยังคงรูปร่างดิบของประชากรเดิม (เบ้ขวา / แบนราบ / 2 ยอด)')
            : nStep === 5
              ? uiT('ที่ n = 5 (ขนาดกลุ่มย่อยมาตรฐานโรงงาน) ทั้ง 3 กราฟเริ่มสมมาตรเข้าใกล้โค้งปกติ (เส้นสีทอง)')
              : uiT('ที่ n = {0} การแจกแจงของค่าเฉลี่ย X̄ ลู่เข้าสู่ Normal Distribution และบีบแคบลงตาม σ/√{0}', nStep)}
        </span>
        <span className="font-mono text-[11px] font-bold text-amber-700">
          {uiT('ตัวหารความแคบ √{0} = {1}×', nStep, Math.sqrt(nStep).toFixed(2))}
        </span>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// AST-M2-017: Individual vs Xbar Spread (M2L4-S03)
// Nested bell curves from exact Normal PDF:
// Individual X has sigma_ind = 60px, height = 38px (area ~ 60 * 38 = 2280)
// Subgroup Xbar has sigma_xbar = sigma_ind / sqrt(n), height = 38 * sqrt(n) (exact equal area & width ratio sqrt(n))
// ---------------------------------------------------------------------------
const AST017_STEPS = [4, 5, 9] as const;
type Ast017Step = (typeof AST017_STEPS)[number];

export const AstM2017IndividualVsXbarSpread: React.FC = () => {
  const [nVal, setNVal] = useState<Ast017Step>(5);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setNVal((prev) => {
        const idx = AST017_STEPS.indexOf(prev);
        if (idx >= AST017_STEPS.length - 1) {
          setIsPlaying(false);
          return 9;
        }
        return AST017_STEPS[idx + 1];
      });
    }, 900);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const baseY = 145;
  const meanX = 225;
  const sigmaInd = 60;
  const peakInd = 38; // at n=9 -> peak = 38 * 3 = 114px (top y = 31)
  const sigmaXbar = sigmaInd / Math.sqrt(nVal);

  const indCurvePts = buildNormalCurvePoints(15, 435, 3, meanX, sigmaInd, baseY, peakInd, sigmaInd);
  const xbarCurvePts = buildNormalCurvePoints(15, 435, 2, meanX, sigmaXbar, baseY, peakInd, sigmaInd);
  const xbarFillPolygon = `15.0,${baseY} ${xbarCurvePts} 435.0,${baseY}`;

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-slate-900 shadow-sm space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-600">
          {uiT('โค้งชิ้นงานเดี่ยว (σ) vs โค้งค่าเฉลี่ยกลุ่มย่อย (σ_x̄ = σ/√n)')}
        </span>
        <div className="flex flex-wrap gap-1">
          <button
            type="button"
            onClick={() => {
              setNVal(4);
              setIsPlaying(true);
            }}
            className="rounded px-2 py-0.5 text-[10px] font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition cursor-pointer"
          >
            {isPlaying ? uiT('⏳ กำลังเล่น...') : uiT('▶ Animation')}
          </button>
          {AST017_STEPS.map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setNVal(n);
              }}
              className={`rounded px-2 py-0.5 text-[10px] font-bold transition cursor-pointer ${
                nVal === n ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-700'
              }`}
            >
              n = {n} ({Math.sqrt(n).toFixed(2)}×)
            </button>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 450 175" className="w-full flex-1 min-h-0 mx-auto">
        {/* Spec Limits LSL / USL for individual parts (placed at +-2.5 sigma_ind = 75 and 375) */}
        <line x1="75" y1="18" x2="75" y2={baseY} stroke="#f43f5e" strokeWidth="1.8" />
        <text x="75" y="13" textAnchor="middle" className="fill-rose-400 text-[9.5px] font-bold">
          {uiT('LSL (ชิ้นเดี่ยว)')}
        </text>
        <line x1="375" y1="18" x2="375" y2={baseY} stroke="#f43f5e" strokeWidth="1.8" />
        <text x="375" y="13" textAnchor="middle" className="fill-rose-400 text-[9.5px] font-bold">
          {uiT('USL (ชิ้นเดี่ยว)')}
        </text>

        {/* Individual X wide curve (sigma = 60px, peak = 38px) */}
        <polyline
          points={indCurvePts}
          fill="none"
          stroke="#94a3b8"
          strokeWidth="2.2"
          strokeDasharray="5 3"
        />
        <text x="125" y="102" className="fill-slate-300 text-[9.5px] font-bold">
          {uiT('ชิ้นงานเดี่ยว X (กว้าง σ)')}
        </text>

        {/* Narrow Xbar curve (sigma_xbar = 60/sqrt(n), peak = 38*sqrt(n), equal area) */}
        <polygon points={xbarFillPolygon} fill="#0284c7" fillOpacity="0.25" />
        <polyline
          points={xbarCurvePts}
          fill="none"
          stroke="#38bdf8"
          strokeWidth="2.8"
        />
        <text x="225" y="15" textAnchor="middle" className="fill-sky-300 text-[10px] font-extrabold">
          X̄: σ_x̄ = σ/√{nVal}
        </text>

        <line x1="15" y1={baseY} x2="435" y2={baseY} stroke="#475569" strokeWidth="1.5" />
      </svg>

      <div className="rounded-lg border border-rose-500/50 bg-rose-950/50 px-2.5 py-1.5 text-[11px] text-rose-700 font-semibold leading-snug">
        🚨 <strong>{uiT('คำเตือนสำคัญ:')}</strong> {uiT('ห้ามนำเส้น USL / LSL ของชิ้นงานเดี่ยวมาตีบนกราฟ X̄ เด็ดขาด! เพราะแม้จุด X̄ อยู่ในสเปก แต่หางของชิ้นงานเดี่ยว (เส้นประสีเทา) อาจทะลุ USL/LSL ไปแล้ว')}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// AST-M2-018: Subgroup Sensitivity & 3 Pillars of n=5 (M2L4-S04)
// Exact Normal PDF:
// Shift = 1 sigma_ind = 68px (mu_0 = 165 -> mu_1 = 233)
// Individual curve has sigma_ind = 68px (so shift is exactly 1.00 SE_ind)
// Subgroup Xbar (n=5) has sigma_xbar = 68 / sqrt(5) = 30.41px (so shift is 68 / 30.41 = 2.24 SE_xbar)
// Includes the 3 Pillars of why factories use n = 5
// ---------------------------------------------------------------------------
export const AstM2018SubgroupSensitivity: React.FC = () => {
  const baseY = 142;
  const mu0 = 165;
  const shiftPx = 68; // 1 sigma_ind = 68px
  const mu1 = mu0 + shiftPx; // 233
  const sigmaInd = shiftPx; // 68px -> shift is 1.00 sigma_ind
  const sigmaXbar = sigmaInd / Math.sqrt(5); // 30.41px -> shift is 2.236 SE
  const peakInd = 46; // Xbar peak = 46 * 2.236 = 102.9px (top y = 39.1)

  const indShiftedPts = buildNormalCurvePoints(20, 440, 3, mu1, sigmaInd, baseY, peakInd, sigmaInd);
  const xbarShiftedPts = buildNormalCurvePoints(20, 440, 2, mu1, sigmaXbar, baseY, peakInd, sigmaInd);
  const xbarFillPolygon = `20.0,${baseY} ${xbarShiftedPts} 440.0,${baseY}`;

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-slate-900 shadow-sm space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-1 border-b border-slate-200 pb-1 shrink-0">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-600">
          {uiT('3 เสาหลักทำไมโรงงานนิยม Subgroup n = 5 (2.24 SE vs 1.00 SE)')}
        </span>
      </div>

      {/* 3 Pillars of n = 5 (compact horizontal cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 text-[9.5px] leading-tight shrink-0">
        <div className="rounded border border-emerald-500/40 bg-white px-1.5 py-1">
          <span className="font-extrabold text-emerald-700">{uiT('1. CLT ทำงาน:')}</span>{' '}
          <span className="text-slate-700">{uiT('n = 4–5 เพียงพอให้ X̄ เข้าใกล้โค้งปกติ ใช้กฎ ±3σ_x̄ ได้')}</span>
        </div>
        <div className="rounded border border-amber-500/40 bg-white px-1.5 py-1">
          <span className="font-extrabold text-amber-700">2. 2.24 vs 1.00 SE:</span>{' '}
          <span className="text-slate-700">{uiT('Mean เลื่อน 1σ รายชิ้น = 2.24 SE บนกราฟ X̄')}</span>
        </div>
        <div className="rounded border border-sky-500/40 bg-white px-1.5 py-1">
          <span className="font-extrabold text-sky-700">{uiT('3. ปฏิบัติง่าย:')}</span>{' '}
          <span className="text-slate-700">{uiT('หาร 5 คำนวณหน้างานง่าย และ n ≥ 4 เพียงพอให้ CLT ทำงาน')}</span>
        </div>
      </div>

      <svg viewBox="0 0 460 168" className="w-full flex-1 min-h-0 mx-auto">
        {/* Original Mean mu_0 = 165 */}
        <line x1={mu0} y1="18" x2={mu0} y2={baseY} stroke="#10b981" strokeWidth="1.5" strokeDasharray="3 3" />
        <text x={mu0 - 4} y="13" textAnchor="end" className="fill-emerald-400 text-[9.5px] font-bold">
          {uiT('μ₀ (เป้าหมายเดิม)')}
        </text>

        {/* Shifted Mean mu_1 = mu_0 + 1 sigma = 233 */}
        <line x1={mu1} y1="18" x2={mu1} y2={baseY} stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="4 2" />
        <text x={mu1 + 4} y="13" textAnchor="start" className="fill-amber-300 text-[9.5px] font-bold">
          {uiT('μ₁ = μ₀ + 1σ (เลื่อน 1σ)')}
        </text>

        {/* Individual curve shifted (n=1 -> sigma_ind = 68px = shiftPx) */}
        <polyline
          points={indShiftedPts}
          fill="none"
          stroke="#94a3b8"
          strokeWidth="2"
          strokeDasharray="4 3"
        />
        <text x="456" y="112" textAnchor="end" className="fill-slate-300 text-[9.5px] font-bold">
          {uiT('รายชิ้น (σ = ระยะ Shift = 1.00 SE)')}
        </text>

        {/* Subgroup Xbar curve shifted (n=5 -> sigma_xbar = 30.41px -> shift = 2.24 SE) */}
        <polygon points={xbarFillPolygon} fill="#0284c7" fillOpacity="0.28" />
        <polyline
          points={xbarShiftedPts}
          fill="none"
          stroke="#38bdf8"
          strokeWidth="2.8"
        />

        {/* Shift distance arrow between mu0 (165) and mu1 (233) */}
        <line x1={mu0} y1="88" x2={mu1} y2="88" stroke="#fbbf24" strokeWidth="2" />
        <text x={(mu0 + mu1) / 2} y="81" textAnchor="middle" className="fill-amber-300 text-[9.5px] font-extrabold">
          2.24 SE vs 1.00 SE
        </text>

        <line x1="20" y1={baseY} x2="440" y2={baseY} stroke="#475569" strokeWidth="1.5" />
      </svg>

      <div className="rounded border border-sky-500/40 bg-white px-2 py-0.5 text-[10px] text-slate-800 leading-tight shrink-0">
        <strong className="text-sky-700">{uiT('หลักการทางสถิติ:')}</strong> {uiT('ค่าเฉลี่ยเลื่อน 1σ (ชิ้นเดี่ยว) = ห่างเส้นกลาง')}{' '}
        <strong className="font-mono text-slate-900">1.00 SE</strong> {uiT('บนกราฟรายชิ้น แต่')}{' '}
        <strong className="font-mono text-amber-700">2.24 SE</strong> {uiT('บนกราฟ X̄ (n=5) · SE = σ/√n')}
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
            {uiT('แผนภาพเฉลยเชิงวิศวกรรม: เปรียบเทียบ All Data (n=50) vs Baseline (n=45)')}
          </span>
          <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
            {uiT('แยกผลกระทบของ Special Cause (SG-09) ก่อนประเมินสมรรถนะกระบวนการ')}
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
              {uiT(tab.label)}
            </button>
          ))}
        </div>
      </div>

      {/* Active Focus Banner */}
      <div className="rounded-xl border border-sky-200 bg-sky-50/80 px-3.5 py-2.5 text-xs sm:text-sm text-slate-800">
        <strong className="text-sky-950">{uiT(currentFocus.label)}:</strong> {uiT(currentFocus.summary)}
      </div>

      {/* Side-by-side Table & Subgroup Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Comparison Table */}
        <div className="lg:col-span-7 overflow-x-auto rounded-xl border border-slate-300 bg-white shadow-2xs">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="bg-white text-slate-900">
                <th className="px-3 py-2 border-r border-slate-300 font-extrabold">{uiT('ตัวชี้วัดทางสถิติ')}</th>
                <th className="px-3 py-2 border-r border-slate-300 font-extrabold text-rose-700">
                  {uiT('รวมทั้งหมด (All n = 50)')}
                </th>
                <th className="px-3 py-2 font-extrabold text-emerald-700">
                  {uiT('ช่วงเสถียร (Baseline n = 45)')}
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
                  {uiT('สถานะเสถียรภาพ & Normality')}
                </td>
                <td className="px-3 py-2 border-r border-slate-200 text-rose-900">
                  {uiT('❌ มี Special Cause')} <strong className="font-mono">SG-09 = 20.094 mm</strong> (p = 0.0005)
                </td>
                <td className="px-3 py-2 text-emerald-900 font-semibold">
                  {uiT('✓ เสถียร (ตัด SG-09) • p = 0.26 (ปกติ)')}
                </td>
              </tr>

              <tr
                className={
                  focusTab === 3
                    ? 'bg-rose-50/80 font-semibold'
                    : focusTab === 4
                      ? 'bg-emerald-50/80 font-semibold'
                      : 'hover:bg-slate-50'
                }
              >
                <td className="px-3 py-2 border-r border-slate-200 font-bold text-slate-900">
                  Z_USL / Z_LSL
                </td>
                <td
                  className={`px-3 py-2 border-r border-slate-200 font-mono text-rose-900 ${
                    focusTab === 3 ? 'ring-2 ring-inset ring-rose-400 bg-rose-100/60 font-extrabold' : ''
                  }`}
                >
                  +2.52 / −3.10
                </td>
                <td
                  className={`px-3 py-2 font-mono font-bold text-emerald-900 ${
                    focusTab === 4 ? 'ring-2 ring-inset ring-emerald-500 bg-emerald-100/60 font-extrabold' : ''
                  }`}
                >
                  +4.50 / −4.58
                </td>
              </tr>

              <tr
                className={
                  focusTab === 3
                    ? 'bg-rose-50/90'
                    : focusTab === 4
                      ? 'bg-emerald-50/90'
                      : 'hover:bg-slate-50'
                }
              >
                <td className="px-3 py-2 border-r border-slate-200 font-bold text-slate-900">
                  Predicted Out-of-Spec (OOS)
                </td>
                <td
                  className={`px-3 py-2 border-r border-slate-200 ${
                    focusTab === 3 ? 'ring-2 ring-inset ring-rose-400 bg-rose-100/50' : ''
                  }`}
                >
                  <div className="font-mono font-extrabold text-rose-800">
                    0.68% (≈ 6,808 PPM)
                  </div>
                  <span className="mt-1 inline-block rounded bg-rose-100 border border-rose-300 px-1.5 py-0.5 text-[10px] font-extrabold text-rose-900">
                    {uiT('❌ ตัวอย่างว่าใช้ไม่ได้ (ข้อมูลมี Special Cause SG-09 ห้ามนำมาทำนาย Capability)')}
                  </span>
                </td>
                <td
                  className={`px-3 py-2 ${
                    focusTab === 4 ? 'ring-2 ring-inset ring-emerald-500 bg-emerald-100/50' : ''
                  }`}
                >
                  <div className="font-mono font-extrabold text-emerald-800">
                    ≈ 5.8 PPM (0.0006%)
                  </div>
                  <span className="mt-1 inline-block rounded bg-emerald-100 border border-emerald-300 px-1.5 py-0.5 text-[10px] font-bold text-emerald-900">
                    {uiT('(ค่าประมาณจากแบบจำลอง Normal, n=45)')}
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
                  {uiT('0.0099 mm (SG-09 ห่างถึง +9.4σ_x̄)')}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Subgroup Mean Chart Highlighting SG-09 */}
        <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-slate-50 p-3 text-slate-900 space-y-2">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-bold text-sky-700">{uiT('กราฟ Subgroup Mean (X̄: SG-01 ถึง SG-10)')}</span>
            <span className="rounded bg-rose-600 px-2 py-0.5 font-mono text-[10px] font-extrabold text-white">
              🚨 SG-09 = 20.094 mm
            </span>
          </div>

          <svg viewBox="0 0 420 165" className="w-full">
            {/* Target = 20.00 at y=118 (No USL line on Xbar chart per M2L4-S03 rule) */}
            <line x1="34" y1="118" x2="385" y2="118" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3 3" />
            <text x="385" y="110" textAnchor="end" className="fill-emerald-400 text-[8.5px] font-mono">
              Target 20.00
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

          <div className="text-[11px] text-slate-700 leading-snug">
            {uiT('จุด')} <strong className="text-rose-600 font-mono">{uiT('SG-09 (16:00 น.)')}</strong> {uiT('พุ่งขึ้นไปที่')}{' '}
            <strong className="text-slate-900 font-mono">20.094 mm</strong> {uiT('ขณะที่กลุ่มอื่นเกาะอยู่ที่ 19.994–20.004 mm')}
          </div>
        </div>
      </div>
    </div>
  );
};
