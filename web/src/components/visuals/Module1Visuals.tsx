import React, { useState } from 'react';
import { useLang } from '../../lib/langContext';

export const CopqIcebergSvg: React.FC = () => {
  const lang = useLang();
  const L = (th: string, en: string) => (lang === 'en' ? en : th);
  const [showHidden, setShowHidden] = useState(true);
  return (
    <div className="rounded-xl border border-slate-200 bg-gradient-to-b from-sky-50 via-sky-100 to-white p-4 text-slate-900">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider text-sky-900">
          COPQ Iceberg Model
        </span>
        <button
          type="button"
          onClick={() => setShowHidden((v) => !v)}
          className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-sky-900 shadow hover:bg-white"
        >
          {showHidden
            ? L('ซ่อนต้นทุนใต้น้ำ', 'Hide Hidden Costs')
            : L('เปิดดูต้นทุนใต้น้ำ (Hidden)', 'Show Hidden Costs')}
        </button>
      </div>
      <svg viewBox="0 0 640 300" className="w-full max-w-2xl mx-auto">
        <rect x="0" y="0" width="640" height="108" fill="#e0f2fe" rx="8" />
        <rect x="0" y="108" width="640" height="192" fill="#0f172a" opacity="0.88" rx="8" />
        <line x1="0" y1="108" x2="640" y2="108" stroke="#0284c7" strokeWidth="3" strokeDasharray="8 4" />
        {/* Tip */}
        <polygon points="320,24 250,108 390,108" fill="#f8fafc" stroke="#38bdf8" strokeWidth="2" />
        <text x="320" y="72" textAnchor="middle" className="fill-slate-900 text-[13px] font-bold">
          Visible (~20%)
        </text>
        <text x="320" y="92" textAnchor="middle" className="fill-rose-700 text-[12px] font-semibold">
          Scrap &amp; Rework
        </text>
        {/* Underwater */}
        <g opacity={showHidden ? 1 : 0.12} className="transition-opacity duration-500">
          <polygon points="250,108 390,108 465,248 320,285 175,248" fill="#1e3a8a" stroke="#38bdf8" strokeWidth="2" />
          <text x="320" y="140" textAnchor="middle" className="fill-amber-300 text-[13px] font-bold">
            Hidden Costs (~80%)
          </text>
          <text x="320" y="168" textAnchor="middle" className="fill-sky-100 text-[12px]">
            • {L('Sorting Labor (ค่าแรงคัดแยก 100%)', 'Sorting Labor (100% Inspection)')}
          </text>
          <text x="320" y="192" textAnchor="middle" className="fill-sky-100 text-[12px]">
            • Machine Downtime &amp; Lost Capacity
          </text>
          <text x="320" y="216" textAnchor="middle" className="fill-sky-100 text-[12px]">
            • Expedited Freight &amp; Warranty Claims
          </text>
          <text x="320" y="242" textAnchor="middle" className="fill-amber-200 text-[12px] font-semibold">
            • Lost Customer Trust
          </text>
        </g>
      </svg>
    </div>
  );
};

export const NoirScaleCards: React.FC = () => {
  const lang = useLang();
  const L = (th: string, en: string) => (lang === 'en' ? en : th);
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const cards = [
    {
      id: 'N',
      title: L('Nominal (นามบัญญัติ)', 'Nominal'),
      example: 'Cavity ID (1,2,3,4), Pass/Fail, Defect Code',
      math: L('Count / Mode เท่านั้น (ห้ามหา Mean!)', 'Count / Mode only (Never calculate Mean!)'),
      color: 'border-sky-300 bg-sky-50',
    },
    {
      id: 'O',
      title: L('Ordinal (เรียงลำดับ)', 'Ordinal'),
      example: L('เกรดผิวงาน (Poor / Fair / Good / Excellent)', 'Surface grade (Poor / Fair / Good / Excellent)'),
      math: L('เรียงลำดับได้ ใช้ Median / Mode ได้', 'Rankable; Median / Mode valid'),
      color: 'border-indigo-300 bg-indigo-50',
    },
    {
      id: 'I',
      title: L('Interval (อันตรภาค)', 'Interval'),
      example: L('อุณหภูมิเตาอบ (°C, °F) — ไม่มี 0 แท้', 'Oven temperature (°C, °F) — no true 0'),
      math: L('บวกลบได้ แต่อ้างเป็น "2 เท่า" ไม่ได้', 'Add/subtract valid, but cannot claim "2x" ratios'),
      color: 'border-amber-300 bg-amber-50',
    },
    {
      id: 'R',
      title: L('Ratio (อัตราส่วน)', 'Ratio'),
      example: L('Shaft OD (mm), น้ำหนัก (g), แรงบิด (N·m)', 'Shaft OD (mm), Weight (g), Torque (N·m)'),
      math: L(
        'มี 0 แท้ คำนวณสัดส่วนกี่เท่าและค่า CV (%) ได้ครบทุกตัว (ส่วน Control Chart และ Cpk(AIAG) ใช้ได้ตั้งแต่ระดับ Interval Scale เช่น อุณหภูมิ °C เป็นต้นไป)',
        'True 0; ratios and CV (%) valid for all values (Control Charts and Cpk(AIAG) apply from Interval scale upward, e.g. °C)'
      ),
      color: 'border-emerald-300 bg-emerald-50',
    },
  ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {cards.map((c) => {
        const isOpen = !!flipped[c.id];
        return (
          <button
            key={c.id}
            type="button"
            onClick={() => setFlipped((prev) => ({ ...prev, [c.id]: !prev[c.id] }))}
            className={`rounded-xl border-2 p-4 text-left transition-all hover:shadow-md ${c.color}`}
          >
            <div className="flex items-center justify-between">
              <span className="text-base font-bold text-slate-900">{c.title}</span>
              <span className="rounded bg-white px-2 py-0.5 text-xs font-semibold text-slate-600 shadow-sm">
                {isOpen ? L('ซ่อน', 'Hide') : L('คลิกดู Allowed Math', 'Click for Allowed Math')}
              </span>
            </div>
            <p className="mt-1.5 text-sm text-slate-700">{c.example}</p>
            {isOpen && (
              <div className="mt-3 rounded-lg bg-white/90 px-3 py-2 text-xs font-semibold text-slate-800 border border-slate-200">
                Allowed Math: {c.math}
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
};

export const EmpiricalRuleBellSvg: React.FC = () => {
  const lang = useLang();
  const L = (th: string, en: string) => (lang === 'en' ? en : th);
  const [band, setBand] = useState<1 | 2 | 3>(1);
  const labels = {
    1: L('±1σ ครอบคลุม ~68.27% ของข้อมูลทั้งหมด', '±1σ covers ~68.27% of all data'),
    2: L('±2σ ครอบคลุม ~95.45% ของข้อมูลทั้งหมด', '±2σ covers ~95.45% of all data'),
    3: L('±3σ ครอบคลุม ~99.73% (ใช้เป็นขอบเขต Control Limits)', '±3σ covers ~99.73% (used as Control Limits)'),
  };
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
          Empirical Rule (Normal Curve)
        </span>
        <div className="flex gap-1.5">
          {([1, 2, 3] as const).map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setBand(b)}
              className={`rounded-lg px-3 py-1 text-xs font-bold transition ${
                band === b ? 'bg-sky-700 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              ±{b}σ
            </button>
          ))}
        </div>
      </div>
      <svg viewBox="0 0 560 190" className="w-full max-w-xl mx-auto">
        <line x1="30" y1="150" x2="530" y2="150" stroke="#94a3b8" strokeWidth="2" />
        {/* Highlight region */}
        <rect
          x={280 - band * 70}
          y="22"
          width={band * 140}
          height="128"
          fill={band === 1 ? '#bae6fd' : band === 2 ? '#fde68a' : '#bbf7d0'}
          opacity="0.6"
          rx="4"
        />
        {/* Bell Curve */}
        <path
          d="M 40 150 C 120 150, 175 135, 215 80 C 245 38, 260 25, 280 25 C 300 25, 315 38, 345 80 C 385 135, 440 150, 520 150"
          fill="none"
          stroke="#0f172a"
          strokeWidth="3"
        />
        <line x1="280" y1="22" x2="280" y2="150" stroke="#0284c7" strokeWidth="2" strokeDasharray="4 3" />
        {[-3, -2, -1, 0, 1, 2, 3].map((k) => (
          <text key={k} x={280 + k * 70} y="170" textAnchor="middle" className="fill-slate-700 text-[12px] font-semibold">
            {k === 0 ? 'Mean' : `${k > 0 ? '+' : ''}${k}σ`}
          </text>
        ))}
      </svg>
      <p className="mt-2 text-center text-sm font-semibold text-sky-900">{labels[band]}</p>
    </div>
  );
};

// ---------------------------------------------------------------------------
// AST-M1-018: Scale comparison Small Pin 10.0 mm vs Long Shaft 500.0 mm (M1L3-S05)
// Drawn at true relative scale (pin = 2% of shaft length) plus a 10x inset zoom,
// so the pin stays readable at 375 px.
// ---------------------------------------------------------------------------
export const AstM1018ScaleComparisonSvg: React.FC = () => {
  const lang = useLang();
  const L = (th: string, en: string) => (lang === 'en' ? en : th);
  return (
    <div className="rounded-xl border border-slate-200 bg-gradient-to-b from-slate-50 to-white p-3 shadow-sm">
      <svg viewBox="0 0 360 236" className="mx-auto block w-full max-w-[520px]">
        <defs>
          <linearGradient id="m1-shaft-steel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e2e8f0" />
            <stop offset="45%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
        </defs>

        {/* Long shaft — 500.0 mm */}
        <text x="180" y="18" textAnchor="middle" className="fill-slate-800 text-[13px] font-extrabold">
          {L('เพลายาว (Long Shaft) — 500.0 mm', 'Long Shaft — 500.0 mm')}
        </text>
        <rect x="16" y="26" width="328" height="18" rx="4" fill="url(#m1-shaft-steel)" stroke="#334155" strokeWidth="1.2" />
        <line x1="16" y1="54" x2="16" y2="63" stroke="#0f172a" strokeWidth="1.2" />
        <line x1="344" y1="54" x2="344" y2="63" stroke="#0f172a" strokeWidth="1.2" />
        <line x1="16" y1="58" x2="344" y2="58" stroke="#0f172a" strokeWidth="1" />
        <text x="180" y="76" textAnchor="middle" className="fill-slate-700 text-[12px] font-bold">
          {L('500.0 mm (เต็มความกว้างสเกล)', '500.0 mm (full scale width)')}
        </text>

        {/* Small pin at true relative scale (10 / 500 = 2%) */}
        <text x="16" y="100" className="fill-amber-800 text-[12.5px] font-extrabold">
          {L('พินเล็ก (Small Pin) — 10.0 mm', 'Small Pin — 10.0 mm')}
        </text>
        <rect x="16" y="106" width="6.6" height="15" rx="1" fill="#f59e0b" stroke="#b45309" strokeWidth="1.2" />
        <text x="30" y="136" className="fill-slate-600 text-[11px] font-semibold">
          {L('กว้าง ~2% ของเพลา', '~2% of shaft length')}
        </text>
        <text x="30" y="150" className="fill-slate-600 text-[11px] font-semibold">
          {L('(มองแทบไม่เห็น)', '(barely visible)')}
        </text>

        {/* Zoom inset: pin enlarged 10x */}
        <line x1="24" y1="104" x2="204" y2="156" stroke="#b45309" strokeWidth="1.2" strokeDasharray="4 3" />
        <circle cx="250" cy="176" r="58" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="5 3" />
        <text x="250" y="132" textAnchor="middle" className="fill-amber-800 text-[11px] font-extrabold">
          {L('ขยาย 10 เท่า', '10x Zoom')}
        </text>
        <rect x="217" y="150" width="66" height="20" rx="2" fill="#f59e0b" stroke="#b45309" strokeWidth="1.2" />
        <line x1="217" y1="182" x2="217" y2="189" stroke="#92400e" strokeWidth="1.1" />
        <line x1="283" y1="182" x2="283" y2="189" stroke="#92400e" strokeWidth="1.1" />
        <line x1="217" y1="186" x2="283" y2="186" stroke="#92400e" strokeWidth="1" />
        <text x="250" y="204" textAnchor="middle" className="fill-amber-900 text-[13px] font-extrabold">
          10.0 mm
        </text>
        <text x="250" y="220" textAnchor="middle" className="fill-amber-800 text-[10.5px] font-semibold">
          {L('หัวพินจริง', 'Actual pin')}
        </text>

        {/* Explanation block */}
        <text x="16" y="172" className="fill-slate-700 text-[11.5px] font-bold">
          {L('เทียบที่สเกลจริง 1:50', 'True 1:50 scale')}
        </text>
        <text x="16" y="189" className="fill-slate-600 text-[11.5px]">
          {L('ยาว 500 mm กับ 10 mm', '500 mm vs 10 mm')}
        </text>
        <text x="16" y="206" className="fill-slate-600 text-[11.5px]">
          {L('ต่างกัน 50 เท่า', '50x size difference')}
        </text>
        <text x="16" y="223" className="fill-slate-600 text-[11.5px]">
          {L('จึงต้องซูมหัวพิน', 'Pin zoomed in')}
        </text>
      </svg>
    </div>
  );
};

