import React, { useEffect, useRef, useState } from 'react';
import { InlineMarkdown } from '../MarkdownContent';
import type { DimensionDefectRow } from '../../lib/types';

const useSvgBoxSize = (defaultW: number, defaultH: number) => {
  const ref = useRef<SVGSVGElement | null>(null);
  const [size, setSize] = useState({ w: defaultW, h: defaultH });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const w = Math.round(rect.width);
      const h = Math.round(rect.height);
      if (w > 0 && h > 0) {
        setSize((prev) => (prev.w === w && prev.h === h ? prev : { w, h }));
      }
    };
    update();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => update());
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return { ref, w: Math.max(220, size.w), h: Math.max(130, size.h) };
};

// -------------------------------------------------------------
// ข้อมูลจริงจาก workshop_m1_dimensions_and_defects.csv (ส่งผ่าน moduleData.workshops)
// -------------------------------------------------------------
type CsvRow = DimensionDefectRow;

const LSL = 49.95;
const TARGET = 50.0;
const USL = 50.05;

const toSamples = (rows: CsvRow[]) =>
  rows.map((r) => ({
    id: Number(r.Sample_No),
    time: (r.Timestamp ?? '').split(' ')[1] ?? '',
    mc: r.Machine,
    temp: Number(r.Mold_Temp_C),
    diam: Number(r.Shaft_Diameter_mm),
    defectCount: Number(r.Defect_Count),
    defect: r.Defect_Type,
  }));

const medianOf = (v: number[]) => {
  const m = Math.floor(v.length / 2);
  return v.length % 2 ? v[m] : (v[m - 1] + v[m]) / 2;
};

// Box Plot แบบ Moore & McCabe: Q1/Q3 = median ของครึ่งล่าง/บน (n คี่ ไม่รวม median)
// whisker = ค่าจริงต่ำสุด/สูงสุดที่อยู่ในรั้ว Q1 − 1.5×IQR, Q3 + 1.5×IQR; ค่าเกินรั้ว = outlier
export const boxStats = (values: number[]) => {
  const v = [...values].sort((a, b) => a - b);
  const half = Math.floor(v.length / 2);
  const q1 = medianOf(v.slice(0, half));
  const med = medianOf(v);
  const q3 = medianOf(v.slice(v.length - half));
  const iqr = q3 - q1;
  const eps = 1e-9;
  const inside = (x: number) => x >= q1 - 1.5 * iqr - eps && x <= q3 + 1.5 * iqr + eps;
  const kept = v.filter(inside);
  return {
    q1,
    med,
    q3,
    iqr,
    whiskerLo: kept[0],
    whiskerHi: kept[kept.length - 1],
    outliers: v.filter((x) => !inside(x)),
  };
};

// โครงการ์ดกราฟมาตรฐาน: หัวเรื่อง → พื้นที่กราฟสูงเท่ากัน (หรือยืดเต็มพื้นที่เมื่อ fill=true) → กล่องคำอธิบายตำแหน่งเดียวกัน
const ChartCard: React.FC<{
  label: string;
  title: string;
  badge: string;
  explanation: React.ReactNode;
  fill?: boolean;
  children: React.ReactNode;
}> = ({ label, title, badge, explanation, fill = false, children }) => (
  <div
    className={`rounded-xl border border-sky-300 bg-white p-4 shadow-sm space-y-3${
      fill ? ' flex flex-col h-full min-h-0' : ''
    }`}
  >
    <div className={`flex items-center justify-between gap-2${fill ? ' shrink-0' : ''}`}>
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-sky-700">{label}</span>
        <h4 className="text-sm font-bold text-slate-900">{title}</h4>
      </div>
      <span className="shrink-0 rounded bg-sky-100 px-2 py-0.5 text-xs font-bold text-sky-900 border border-sky-300">
        {badge}
      </span>
    </div>
    <div
      className={`${
        fill ? 'flex-1 min-h-[160px]' : 'h-56'
      } rounded-xl border border-sky-200 bg-sky-50/50 p-2`}
    >
      {children}
    </div>
    <p
      className={`${
        fill ? 'shrink-0 ' : ''
      }rounded-lg border border-sky-200 bg-sky-50 p-3 text-xs sm:text-sm leading-relaxed text-slate-800`}
    >
      {explanation}
    </p>
  </div>
);

// =============================================================
// 1. M1L3-S03: Mode & Bimodal Explorer Card
// =============================================================
export const ModeVisualCard: React.FC = () => {
  const [bimodal, setBimodal] = useState(false);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start w-full">
      {/* Left Column: Theory & Calculation */}
      <div className="rounded-2xl border border-sky-200 bg-sky-50/60 p-4 shadow-xs space-y-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-sky-600 animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-wider text-sky-900">
            หลักการและวิธีหาค่าฐานนิยม (Mode)
          </span>
        </div>

        <div className="rounded-xl border border-sky-200 bg-white p-3 shadow-2xs space-y-2">
          <div className="text-xs text-slate-700">
            <strong>นิยาม:</strong> ค่าที่มีความถี่เกิดขึ้นซ้ำบ่อยที่สุดในชุดข้อมูล
          </div>
          <div className="rounded-lg bg-slate-50 p-2.5 border border-sky-200/70 text-center text-xs font-mono">
            <span>49.99, </span>
            <span className="bg-sky-100 text-sky-950 font-bold px-1.5 py-0.5 rounded border border-sky-300">
              50.00
            </span>
            <span>, </span>
            <span className="bg-sky-100 text-sky-950 font-bold px-1.5 py-0.5 rounded border border-sky-300">
              50.00
            </span>
            <span>, 50.01, 50.02</span>
            <div className="mt-1 font-sans font-bold text-sky-900 text-sm">
              → Mode = 50.00 mm (ซ้ำ 2 ครั้ง)
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-2xs space-y-1.5 text-xs text-slate-700">
          <div className="font-bold text-slate-900">จุดเด่นที่สำคัญในงานวิศวกรรม:</div>
          <p>• ใช้ได้กับข้อมูลทุกระดับรวมถึง <strong>Nominal Data</strong> (เช่น Defect ชนิดไหนพบบ่อยสุด)</p>
          <p>• เป็นตัวตรวจจับความผิดปกติแบบ <strong>Bimodal (2 ยอด)</strong> ที่ Mean และ Median มองไม่เห็น</p>
        </div>
      </div>

      {/* Right Column: Interactive Bimodal Detector */}
      <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-900">
            แบบจำลองตรวจจับ Bimodal (2 ยอด)
          </span>
          <button
            type="button"
            onClick={() => setBimodal((v) => !v)}
            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition shadow-2xs ${
              bimodal ? 'bg-amber-600 text-white' : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
            }`}
          >
            {bimodal ? 'สลับ: 1 เครื่องจักร (ปกติ)' : 'สลับ: 2 เครื่องจักรปนกัน (Bimodal)'}
          </button>
        </div>

        {/* Visual Frequency Bars */}
        <div className="rounded-xl border border-amber-200 bg-white p-4 shadow-2xs">
          <div className="text-xs font-semibold text-slate-600 mb-2 text-center">
            {bimodal ? '⚠️ ตรวจพบข้อมูล 2 ยอด (Peak ที่ 50.00 mm และ 50.08 mm)' : '✓ ข้อมูลกระจายยอดเดี่ยวสม่ำเสมอ (Peak ที่ 50.00 mm)'}
          </div>
          <div className="h-32 flex items-end justify-center gap-3 pt-4 border-b border-slate-300">
            {/* Bar 1 */}
            <div className="flex flex-col items-center gap-1 w-12">
              <span className="text-[10px] font-bold text-slate-500">{bimodal ? '3' : '2'}</span>
              <div
                className="w-full bg-sky-500 rounded-t transition-all duration-500"
                style={{ height: bimodal ? '45px' : '30px' }}
              />
              <span className="text-[10px] font-mono text-slate-600">49.99</span>
            </div>
            {/* Bar 2: Peak 1 */}
            <div className="flex flex-col items-center gap-1 w-12">
              <span className="text-[10px] font-bold text-sky-700">{bimodal ? '7' : '10'}</span>
              <div
                className="w-full bg-sky-600 rounded-t transition-all duration-500 ring-2 ring-sky-300"
                style={{ height: bimodal ? '85px' : '105px' }}
              />
              <span className="text-[10px] font-mono font-bold text-sky-900">50.00*</span>
            </div>
            {/* Bar 3 */}
            <div className="flex flex-col items-center gap-1 w-12">
              <span className="text-[10px] font-bold text-slate-500">{bimodal ? '2' : '4'}</span>
              <div
                className="w-full bg-sky-500 rounded-t transition-all duration-500"
                style={{ height: bimodal ? '30px' : '55px' }}
              />
              <span className="text-[10px] font-mono text-slate-600">50.02</span>
            </div>
            {/* Bar 4: Peak 2 (when bimodal) */}
            <div className="flex flex-col items-center gap-1 w-12">
              <span className="text-[10px] font-bold text-amber-700">{bimodal ? '8' : '1'}</span>
              <div
                className={`w-full rounded-t transition-all duration-500 ${
                  bimodal ? 'bg-amber-600 ring-2 ring-amber-300' : 'bg-slate-300'
                }`}
                style={{ height: bimodal ? '95px' : '15px' }}
              />
              <span className="text-[10px] font-mono font-bold text-amber-900">50.08{bimodal ? '*' : ''}</span>
            </div>
          </div>

          <div className="mt-3 p-2.5 rounded-lg bg-amber-50 text-xs text-amber-950 border border-amber-200 leading-relaxed">
            <strong>คำเตือนโรงงาน:</strong> {bimodal
              ? 'เมื่อกราฟมี 2 ยอด (Bimodal) ห้ามหาค่าเฉลี่ยเด็ดขาด! ให้สงสัยทันทีว่ามี 2 เครื่องจักร, 2 กะการทำงาน หรือ 2 หลุมแม่พิมพ์ปนกันอยู่ในล็อตเดียวกัน'
              : 'กระบวนการยอดเดี่ยว (Unimodal) บ่งบอกว่าข้อมูลมาจากแหล่งผลิตแหล่งเดียวที่มีความสม่ำเสมอ'}
          </div>
        </div>
      </div>
    </div>
  );
};

// =============================================================
// 2. M1L3-S04: Unified Measures of Dispersion (Range + Var + SD)
// =============================================================
/* REVIEW #1 helpers: true normal curve in σ units (z), x: 160 ± 42 per σ */
// Real cue times from word timings of AUD-M1L3-S04.mp3 (faster-whisper; D:\OpenBot\_Team	asks\REVIEW-2026-12-06udio_timings_m1l3s04.json)
const SIGMA_CUES = [
  { k: 1 as const, start: 40.62 },
  { k: 2 as const, start: 44.42 },
  { k: 3 as const, start: 47.28 },
];
const cueAt = (t: number): 1 | 2 | 3 | null => {
  let c: 1 | 2 | 3 | null = null;
  for (const q of SIGMA_CUES) if (t >= q.start) c = q.k;
  return c;
};
const SIGMA_STEP_MS = 3500; // silent "เล่นตามลำดับ" pacing only (not tied to the narration)
const SIGMA_BANDS = [
  { k: 1 as const, pct: '68.27', fill: '#38bdf8', edge: '#0369a1', ring: 'ring-sky-400', text: 'text-sky-900' },
  { k: 2 as const, pct: '95.45', fill: '#818cf8', edge: '#4338ca', ring: 'ring-indigo-400', text: 'text-indigo-900' },
  { k: 3 as const, pct: '99.73', fill: '#34d399', edge: '#047857', ring: 'ring-emerald-400', text: 'text-emerald-900' },
];
const SX = (z: number) => 160 + z * 42;
const sigmaY = (z: number) => 138 - 100 * Math.exp(-(z * z) / 2);
const sigmaCurve = () => {
  const pts: string[] = [];
  for (let i = 0; i <= 68; i++) {
    const z = -3.4 + (6.8 * i) / 68;
    pts.push(`${i === 0 ? 'M' : 'L'}${SX(z).toFixed(1)} ${sigmaY(z).toFixed(1)}`);
  }
  return pts.join(' ');
};
const sigmaArea = (a: number, b: number) => {
  const pts: string[] = [`M${SX(a).toFixed(1)} 138`];
  const n = Math.max(8, Math.round((b - a) * 10));
  for (let i = 0; i <= n; i++) {
    const z = a + ((b - a) * i) / n;
    pts.push(`L${SX(z).toFixed(1)} ${sigmaY(z).toFixed(1)}`);
  }
  pts.push(`L${SX(b).toFixed(1)} 138 Z`);
  return pts.join(' ');
};

export const DispersionUnifiedCard: React.FC = () => {
  const [outlier, setOutlier] = useState(false);
  const [activeSigma, setActiveSigma] = useState<1 | 2 | 3>(3);
  // REVIEW #1: the band follows the real narration cues (SIGMA_CUES). A manual click wins until the next cue boundary.
  // "เล่นตามลำดับ" is the silent fallback (fixed pacing) and is ignored while the narration is playing.
  const [seqPlaying, setSeqPlaying] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const lastCue = useRef<1 | 2 | 3 | null>(null);
  const narrating = useRef(false);
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => {
      setReducedMotion(mq.matches);
      if (mq.matches) setSeqPlaying(false); // disables the timed walk only; audio-driven bands and buttons keep working
    };
    apply();
    mq.addEventListener?.('change', apply);
    return () => mq.removeEventListener?.('change', apply);
  }, []);
  useEffect(() => {
    // media events do not bubble: capture them on document so a re-mounted <audio> is still seen
    const onTime = (e: Event) => {
      const el = e.target as HTMLElement | null;
      if (!el || el.tagName !== 'AUDIO') return;
      const cue = cueAt((el as HTMLAudioElement).currentTime);
      if (cue === lastCue.current) return; // same cue: do not fight a manual click
      lastCue.current = cue;
      if (cue !== null) {
        setSeqPlaying(false);
        setActiveSigma(cue);
      }
    };
    const onPlay = (e: Event) => {
      if ((e.target as HTMLElement | null)?.tagName === 'AUDIO') {
        narrating.current = true;
        setSeqPlaying(false);
      }
    };
    const onStop = (e: Event) => {
      if ((e.target as HTMLElement | null)?.tagName === 'AUDIO') narrating.current = false;
    };
    document.addEventListener('timeupdate', onTime, true);
    document.addEventListener('play', onPlay, true);
    document.addEventListener('pause', onStop, true);
    document.addEventListener('ended', onStop, true);
    return () => {
      document.removeEventListener('timeupdate', onTime, true);
      document.removeEventListener('play', onPlay, true);
      document.removeEventListener('pause', onStop, true);
      document.removeEventListener('ended', onStop, true);
    };
  }, []);
  useEffect(() => {
    if (!seqPlaying) return;
    const t = setTimeout(() => {
      if (activeSigma >= 3) setSeqPlaying(false);
      else setActiveSigma((k) => (k + 1) as 1 | 2 | 3);
    }, SIGMA_STEP_MS);
    return () => clearTimeout(t);
  }, [seqPlaying, activeSigma]);
  const startSequence = () => {
    if (reducedMotion || narrating.current) return;
    if (seqPlaying) {
      setSeqPlaying(false);
      return;
    }
    setActiveSigma(1);
    setSeqPlaying(true);
  };
  const pickSigma = (k: 1 | 2 | 3) => {
    setSeqPlaying(false);
    setActiveSigma(k);
  };

  // Dataset calculation: normal vs outlier
  const data = outlier ? [49.99, 50.00, 50.00, 50.01, 50.50] : [49.99, 50.00, 50.00, 50.01, 50.02];
  const mean = data.reduce((a, b) => a + b, 0) / data.length;
  const range = Math.max(...data) - Math.min(...data);
  const variance = data.reduce((acc, x) => acc + Math.pow(x - mean, 2), 0) / (data.length - 1);
  const sd = Math.sqrt(variance);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start w-full">
      {/* Left 6 cols: 3 Dispersion Formulas & Calculations */}
      <div className="lg:col-span-5 space-y-3">
        {/* Card 1: Range */}
        <div className="rounded-xl border border-sky-200 bg-sky-50/60 p-3.5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-sky-950">1. พิสัย (Range: R)</span>
            <span className="rounded bg-sky-200/80 px-2 py-0.5 text-[11px] font-mono font-bold text-sky-900">
              R = Max − Min
            </span>
          </div>
          <div className="mt-2 text-xs text-slate-800 flex items-center justify-between">
            <span>คำนวณ: {Math.max(...data).toFixed(2)} − {Math.min(...data).toFixed(2)}</span>
            <span className="font-mono font-bold text-sm text-sky-950">R = {range.toFixed(3)} mm</span>
          </div>
          <div className="text-[11px] text-slate-600 mt-1">
            ⚡ คำนวณเร็วมาก เหมาะกับกลุ่มย่อยเล็กหน้างาน (<InlineMarkdown text="$n \le 10$" /> ใน <InlineMarkdown text="$\bar{X}\text{-}R$" /> Chart)
          </div>
        </div>

        {/* Card 2: Variance */}
        <div className="rounded-xl border border-indigo-200 bg-indigo-50/60 p-3.5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-indigo-950">2. ความแปรปรวน (Variance: s²)</span>
            <span className="rounded bg-indigo-200/80 px-2 py-0.5 text-[11px] font-mono font-bold text-indigo-900">
              s² = Σ(x − x̄)² / (n − 1)
            </span>
          </div>
          <div className="mt-2 text-xs text-slate-800 flex items-center justify-between">
            <span>ผลรวมกำลังสองหารด้วย n−1:</span>
            <span className="font-mono font-bold text-sm text-indigo-950">s² = {variance.toFixed(6)} mm²</span>
          </div>
          <div className="text-[11px] text-slate-700 mt-1 leading-relaxed">
            <strong>ทำไมหารด้วย n−1:</strong> การประมาณค่าเฉลี่ย (x̄) จากข้อมูลตัวอย่างทำให้เสียองศาอิสระ (Degrees of Freedom)
            ไป 1 ระดับ การหารด้วย n−1 จึงชดเชยส่วนนี้และได้ตัวประมาณค่าความแปรปรวนที่ไม่เอนเอียง (Unbiased Estimator)
          </div>
          <div className="text-[11px] text-slate-600 mt-1">
            📐 นำข้อมูลทุกจุดมาคิด แต่หน่วยเป็นกำลังสอง (<InlineMarkdown text="$\text{mm}^2$" />) ทำให้อ่านเทียบสเปกจริงยาก
          </div>
        </div>

        {/* Card 3: Standard Deviation */}
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-950">3. ส่วนเบี่ยงเบนมาตรฐาน (SD: s / σ)</span>
            <span className="rounded bg-emerald-200/80 px-2 py-0.5 text-[11px] font-mono font-bold text-emerald-900">
              s = √s²
            </span>
          </div>
          <div className="mt-2 text-xs text-slate-800 flex items-center justify-between">
            <span>ถอดรากที่สองกลับสู่หน่วยจริง:</span>
            <span className="font-mono font-bold text-sm text-emerald-950">s = {sd.toFixed(4)} mm</span>
          </div>
          <div className="text-[11px] text-emerald-800 font-semibold mt-1">
            🎯 หน่วยเดียวกับชิ้นงานจริง เป็นรากฐานของเส้น Control Limit ใน SPC!
          </div>
        </div>
      </div>

      {/* Right 6 cols: Empirical Rule (68-95-99.7) & Outlier Test */}
      <div className="lg:col-span-7 rounded-2xl border border-sky-200 bg-white p-4 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-900">
            กฎการกระจายตัวปกติ (Empirical Rule)
          </span>
          <button
            type="button"
            onClick={() => setOutlier((v) => !v)}
            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition shadow-2xs ${
              outlier ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
            }`}
          >
            {outlier ? 'คืนค่าปกติ (ไร้ Outlier)' : 'ทดสอบใส่ Outlier 50.50 mm'}
          </button>
        </div>

        {/* Sigma band buttons (REVIEW #1) */}
        <div className="grid grid-cols-3 gap-1.5 rounded-lg bg-slate-100 p-1 text-xs" role="group" aria-label="เลือกช่วงซิกมาที่ต้องการไฮไลต์">
          {SIGMA_BANDS.map((b) => (
            <button
              key={b.k}
              type="button"
              data-sigma-btn={b.k}
              aria-pressed={activeSigma === b.k}
              aria-label={`ไฮไลต์ช่วงบวกลบ ${b.k} ซิกมา ครอบคลุม ${b.pct} เปอร์เซ็นต์`}
              onClick={() => pickSigma(b.k)}
              className={`rounded px-1 py-1.5 text-center font-bold leading-tight ${
                activeSigma === b.k ? `bg-white shadow-2xs ring-1 ${b.ring} ${b.text}` : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span className="block">±{b.k}σ</span>
              <span className="block font-mono">{b.pct}%</span>
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <button
            type="button"
            data-sigma-play
            aria-label={seqPlaying ? 'หยุดเล่นตามลำดับ' : 'เล่นตามลำดับ ไฮไลต์ 1 ซิกมา 2 ซิกมา 3 ซิกมา'}
            disabled={reducedMotion}
            onClick={startSequence}
            className="rounded-lg bg-sky-600 px-3 py-1.5 font-bold text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            {seqPlaying ? '⏸ หยุด' : '▶ เล่นตามลำดับ'}
          </button>
          <span className="text-slate-600" data-sigma-note>
            {reducedMotion
              ? 'ลดการเคลื่อนไหวเปิดอยู่: ปิดปุ่มเล่นตามลำดับ แต่ไฮไลต์ยังเปลี่ยนตามเสียงบรรยายและปุ่มด้านบนได้'
              : 'ไฮไลต์จะเปลี่ยนตามเสียงบรรยายจริงเมื่อพูดถึง ±1σ / ±2σ / ±3σ (68.27% / 95.45% / 99.73%) · ปุ่มเล่นตามลำดับใช้เมื่อไม่เปิดเสียง'}
          </span>
        </div>

        {/* SVG Normal Distribution Curve: only the selected ±kσ band is highlighted */}
        <div className="relative overflow-hidden rounded-xl border border-sky-200 bg-sky-50 p-2" data-sigma-active={activeSigma} data-sigma-playing={seqPlaying ? 'true' : 'false'}>
          <svg viewBox="0 0 320 168" className="h-auto w-full" role="img" aria-label={`กราฟ Normal ไฮไลต์ช่วงบวกลบ ${activeSigma} ซิกมา ครอบคลุม ${SIGMA_BANDS[activeSigma - 1].pct} เปอร์เซ็นต์`}>
            <title>{`กราฟ Normal: ช่วง ±${activeSigma}σ = ${SIGMA_BANDS[activeSigma - 1].pct}%`}</title>
            <path d={sigmaArea(-3.4, 3.4)} fill="#e0f2fe" />
            <path d={sigmaArea(-activeSigma, activeSigma)} fill={SIGMA_BANDS[activeSigma - 1].fill} opacity="0.75" data-sigma-band />
            <path d={sigmaCurve()} fill="none" stroke="#0284c7" strokeWidth="2.5" />
            <line x1="20" y1="138" x2="300" y2="138" stroke="#94a3b8" />
            <line x1={SX(0)} y1="24" x2={SX(0)} y2="138" stroke="#0f172a" strokeWidth="1.5" strokeDasharray="3 3" />
            <text x={SX(0)} y="14" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">
              Mean ({mean.toFixed(3)})
            </text>
            {[-activeSigma, activeSigma].map((z) => (
              <line key={z} x1={SX(z)} y1={sigmaY(z) - 4} x2={SX(z)} y2="138" stroke={SIGMA_BANDS[activeSigma - 1].edge} strokeWidth="2.5" />
            ))}
            <text x={SX(0)} y="112" textAnchor="middle" fontSize="18" fontWeight="800" fill="#0f172a" stroke="#ffffff" strokeWidth="4" paintOrder="stroke" data-sigma-label>
              {SIGMA_BANDS[activeSigma - 1].pct}%
            </text>
            {[-3, -2, -1, 1, 2, 3].map((z) => (
              <text
                key={z}
                x={SX(z)}
                y="156"
                textAnchor="middle"
                fontSize="13"
                fontWeight={Math.abs(z) === activeSigma ? 800 : 400}
                fill={Math.abs(z) === activeSigma ? SIGMA_BANDS[activeSigma - 1].edge : '#475569'}
              >
                {z > 0 ? `+${z}σ` : `−${Math.abs(z)}σ`}
              </text>
            ))}
          </svg>
        </div>

        <div className="text-xs text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-200 leading-relaxed">
          {activeSigma === 1 && (
            <span><strong>ช่วง ±1σ:</strong> ครอบคลุมชิ้นงานประมาณ <strong>68.27%</strong> เกาะกลุ่มแน่นรอบค่าเฉลี่ย</span>
          )}
          {activeSigma === 2 && (
            <span><strong>ช่วง ±2σ:</strong> ครอบคลุมชิ้นงานประมาณ <strong>95.45%</strong> เป็นขอบเขตเฝ้าระวัง (Warning Limit)</span>
          )}
          {activeSigma === 3 && (
            <span>
              <strong>ช่วง ±3σ (หัวใจของ SPC):</strong> ครอบคลุมชิ้นงานถึง <strong>99.73%</strong> ในกระบวนการปกติ โอกาสที่ชิ้นงานหลุดออกนอก ±3σ ตามธรรมชาติมีเพียง <strong>0.27%</strong> (3 ใน 1,000 ชิ้น) เท่านั้น!
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

// =============================================================
// 3. M1L4-S01: Real Data Preview (Shaft Samples Table)
// =============================================================
export const Workshop2DataPreview: React.FC<{ rows: CsvRow[] }> = ({ rows }) => {
  const samples = toSamples(rows);
  const half = Math.ceil(samples.length / 2);
  const columns = [samples.slice(0, half), samples.slice(half)];
  // แถวบีบตามความสูงจอ เพื่อให้เห็นครบทุกแถวโดยไม่ต้องเลื่อน
  const rowStyle = { height: 'clamp(14px, 2.3vh, 22px)', lineHeight: 'clamp(14px, 2.3vh, 22px)' };

  return (
    <div className="w-full overflow-hidden rounded-xl border border-slate-300 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-x-2 bg-slate-900 px-3 py-1 text-xs sm:text-sm font-bold text-white">
        <span>ข้อมูลจริง {samples.length} แถว (ตัวอย่างการวัดชิ้นงาน)</span>
        <span className="font-mono text-[11px] text-sky-300">
          Spec: 50.00 ± 0.05 mm · <span className="text-rose-300">แถวสีแดง = เกิน USL</span>
        </span>
      </div>
      <div className="grid grid-cols-2 divide-x-2 divide-slate-300">
        {columns.map((group, col) => (
          <table key={col} className="w-full self-start border-collapse text-center text-[10px] xl:text-[11px]">
            <thead className="border-b border-slate-300 bg-slate-100 font-bold text-slate-800">
              <tr>
                <th className="px-0.5 py-0.5">#</th>
                <th className="px-0.5 py-0.5">เวลา</th>
                <th className="px-0.5 py-0.5">เครื่อง</th>
                <th className="px-0.5 py-0.5">°C</th>
                <th className="px-0.5 py-0.5">ขนาด (mm)</th>
                <th className="px-0.5 py-0.5">จำนวน</th>
                <th className="px-0.5 py-0.5">ของเสีย</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 font-mono">
              {group.map((row) => (
                <tr
                  key={row.id}
                  style={rowStyle}
                  className={`whitespace-nowrap ${row.diam > USL ? 'bg-rose-100 font-bold text-rose-900' : 'text-slate-700'}`}
                >
                  <td className="px-0.5 py-0 text-slate-500">{row.id}</td>
                  <td className="px-0.5 py-0">{row.time}</td>
                  <td className={`px-0.5 py-0 font-bold ${row.mc === 'MC-A' ? 'text-sky-700' : 'text-amber-700'}`}>{row.mc}</td>
                  <td className="px-0.5 py-0">{row.temp}</td>
                  <td className="px-0.5 py-0 font-bold">{row.diam.toFixed(2)}</td>
                  <td className="px-0.5 py-0">{row.defectCount}</td>
                  <td className="px-0.5 py-0 font-sans">
                    {row.defect === 'None' ? <span className="text-slate-400">ปกติ</span> : row.defect}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ))}
      </div>
    </div>
  );
};

// =============================================================
// 4. M1L4-S02: Histogram Shapes synced with narration
// =============================================================
// startAt = สัดส่วนของความยาวเสียง (0–1, ทศนิยม 3 ตำแหน่ง) ที่บทบรรยายเริ่มพูดถึงรูปร่างนั้น
// เวลามาจาก M1_fix4_audio_2026-11-29/word_times/AUD-M1L4-S02_words.csv (STT ของ AUD-M1L4-S02.mp3 ความยาว 27.49 s)
const HISTOGRAM_SHAPES = [
  {
    key: 'bell',
    // 0 = 0.00 s / 27.49 s · word_times/AUD-M1L4-S02_words.csv: เริ่มแทร็ก AUD-M1L4-S02.mp3
    startAt: 0,
    tab: 'ระฆังคว่ำ (ตรงเป้า)',
    name: 'Normal / Bell-shaped',
    look: 'ระฆังคว่ำสมมาตร',
    cause: 'รูปร่างระฆังบอกได้เพียงว่า "ดูปกติ" — ยังสรุปความเสถียรไม่ได้ ต้องดู Run/Control Chart (AIAG)',
    bars: [2, 5, 9, 12, 9, 5, 2],
  },
  {
    key: 'skewed',
    // 0.280 = 7.70 s / 27.49 s · word_times/AUD-M1L4-S02_words.csv: คำ "เบ้ซ้าย" เริ่ม 7.70 s
    startAt: 0.280,
    tab: 'เบ้ซ้าย/ขวา',
    name: 'Skewed (Right/Left)',
    look: 'หางยาวข้างเดียว',
    cause: 'มีขีดจำกัดทางกายภาพด้านหนึ่ง หรือเกิด Tool wear ไหลทางเดียว',
    bars: [5, 12, 10, 7, 4, 2, 1],
  },
  {
    key: 'cliff',
    // 0.336 = 9.24 s / 27.49 s · word_times/AUD-M1L4-S02_words.csv: วลี "และถ้าเห็น" เริ่ม 9.24 s
    startAt: 0.336,
    tab: 'หน้าผา (Cliff)',
    name: 'Cliff / Truncated',
    look: 'ขอบตัดตรงเป็นหน้าผา',
    cause: 'มีการคัดงานเสีย (100% Sorting) ทิ้งไปก่อนบันทึกข้อมูล!',
    bars: [2, 4, 7, 10, 12, 0, 0],
  },
  {
    key: 'bimodal',
    // 0.626 = 17.20 s / 27.49 s · word_times/AUD-M1L4-S02_words.csv: วลี "ส่วนกราฟสองยอด" เริ่ม 17.20 s
    startAt: 0.626,
    tab: 'สองยอด (Bimodal)',
    name: 'Bimodal',
    look: 'สองยอด',
    cause:
      'มีแท่งสูงสุด 2 แท่งแยกกันชัดเจน และมีร่อง (Valley) ตรงกลางต่ำกว่ายอดที่เตี้ยกว่าอย่างเห็นได้ชัด → สงสัยข้อมูล 2 แหล่งปนกัน (เครื่อง/กะ/Cavity/ผู้วัด) · วิธีตรวจ: แยกข้อมูลตามแหล่ง (Stratify) แล้ววาดใหม่ ถ้าแต่ละกลุ่มกลับเป็นยอดเดียว = ยืนยันว่าเป็นการปนกัน',
    bars: [3, 9, 5, 2, 5, 10, 3],
  },
] as const;

type ShapeKey = (typeof HISTOGRAM_SHAPES)[number]['key'];

export const HistogramChart: React.FC<{ audioTime?: number; audioDuration?: number }> = ({
  audioTime = 0,
  audioDuration = 0,
}) => {
  const progress = audioDuration > 0 ? audioTime / audioDuration : 0;
  const cued = [...HISTOGRAM_SHAPES].reverse().find((s) => progress >= s.startAt) ?? HISTOGRAM_SHAPES[0];
  const [manual, setManual] = useState<ShapeKey | null>(null);
  // เมื่อเสียงข้ามไปช่วงใหม่ ให้กลับมาตามเสียง
  useEffect(() => setManual(null), [cued.key]);
  const shape = HISTOGRAM_SHAPES.find((s) => s.key === manual) ?? cued;

  return (
    <div className="rounded-xl border border-sky-300 bg-white p-4 shadow-sm space-y-3">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-sky-700">Histogram (ฮิสโตแกรม)</span>
        <h4 className="text-sm font-bold text-slate-900">รูปร่างการกระจายตัวของข้อมูล</h4>
      </div>
      <div className="grid grid-cols-2 sm:flex gap-1 rounded-lg bg-sky-50 p-1 text-xs">
        {HISTOGRAM_SHAPES.map((s) => (
          <button
            key={s.key}
            type="button"
            onClick={() => setManual(s.key)}
            aria-pressed={shape.key === s.key}
            className={`flex-1 rounded px-2 py-1 font-bold transition ${
              shape.key === s.key ? 'bg-sky-700 text-white shadow-sm' : 'text-slate-700 hover:bg-sky-100'
            }`}
          >
            {s.tab}
          </button>
        ))}
      </div>

      <div className="h-32 w-full flex items-end justify-between gap-1 rounded-xl border border-sky-200 bg-sky-50/50 px-4 pt-4">
        {shape.bars.map((v, i) => (
          <div
            key={i}
            className="flex-1 rounded-t bg-sky-500 transition-all duration-500"
            style={{ height: `${(v / 12) * 100}%` }}
          />
        ))}
      </div>
      <div className="text-center text-[11px] text-slate-500">ภาพจำลองเพื่ออธิบายรูปร่าง (ไม่ใช่ข้อมูลวัดจริง)</div>

      <div className="rounded-lg border border-sky-200 bg-sky-50 p-3 text-sm leading-relaxed text-slate-800">
        <strong className="text-sky-900">{shape.name}</strong> — {shape.look}: {shape.cause}
      </div>
    </div>
  );
};

// =============================================================
// 5. M1L4-S03: Interactive Box Plot Chart
// =============================================================
export const BoxPlotChart: React.FC<{ rows: CsvRow[] }> = ({ rows }) => {
  const samples = toSamples(rows);
  const groups = [
    { mc: 'MC-A', y: 48, color: '#0284c7', dark: '#0369a1', fill: '#e0f2fe' },
    { mc: 'MC-B', y: 122, color: '#d97706', dark: '#b45309', fill: '#fef3c7' },
  ]
    .map((g) => ({ ...g, values: samples.filter((s) => s.mc === g.mc).map((s) => s.diam) }))
    .filter((g) => g.values.length > 1)
    .map((g) => ({ ...g, stats: boxStats(g.values) }));

  // แกน X ครอบคลุมทั้งข้อมูลจริงและเส้นสเปก
  const all = [LSL, USL, ...samples.map((s) => s.diam)];
  const min = Math.min(...all) - 0.01;
  const max = Math.max(...all) + 0.01;
  const xOf = (v: number) => 50 + ((v - min) / (max - min)) * 390;
  const f = (v: number) => v.toFixed(2);
  const b = groups.find((g) => g.mc === 'MC-B')?.stats;

  return (
    <ChartCard
      label="Box Plot (แผนภาพกล่อง)"
      title="เปรียบเทียบ MC-A vs MC-B และตรวจจับ Outlier"
      badge="5-Point Summary"
      explanation={
        <>
          <strong>การอ่านกราฟ:</strong> กล่องคือ Q1 ถึง Q3 เส้นกลางกล่องคือ Median (Q1/Q3 คิดจากมัธยฐานของครึ่งล่าง/ครึ่งบน
          ไม่รวม Median) ปลาย Whisker คือค่าจริงต่ำสุดและสูงสุดที่อยู่ในช่วง Q1 − 1.5×IQR ถึง Q3 + 1.5×IQR
          ค่าที่อยู่นอกช่วงนี้คือจุด Outlier <strong>การแปลผล:</strong> MC-A นิ่งและเกาะกลุ่มใกล้เป้าหมาย ส่วน MC-B
          ค่ากลางเริ่มเลื่อนสูงขึ้น{b ? ` (Median = ${f(b.med)})` : ''} กล่องกว้างขึ้น
          {b && b.outliers.length > 0 ? ` และมี Outlier หลุดสเปกที่ ${b.outliers.map(f).join(', ')} mm!` : ''}
        </>
      }
    >
      <svg viewBox="0 0 460 180" className="w-full h-full">
        {[
          { v: LSL, color: '#64748b', text: 'LSL 49.95' },
          { v: TARGET, color: '#0284c7', text: 'Target 50.00' },
          { v: USL, color: '#e11d48', text: 'USL 50.05' },
        ].map((l) => (
          <g key={l.text}>
            <line x1={xOf(l.v)} y1="18" x2={xOf(l.v)} y2="165" stroke={l.color} strokeDasharray="3 3" />
            <text x={xOf(l.v)} y="12" textAnchor="middle" fill={l.color} fontSize="9" fontWeight="bold">
              {l.text}
            </text>
          </g>
        ))}

        {groups.map(({ mc, y, color, dark, fill, stats: s }) => (
          <g key={mc} data-box={mc}>
            <text x="6" y={y + 4} fill={dark} fontSize="11" fontWeight="bold">{mc}</text>
            <line x1={xOf(s.whiskerLo)} y1={y} x2={xOf(s.whiskerHi)} y2={y} stroke={color} strokeWidth="2" />
            {[s.whiskerLo, s.whiskerHi].map((w) => (
              <line key={w} data-whisker={f(w)} x1={xOf(w)} y1={y - 10} x2={xOf(w)} y2={y + 10} stroke={color} strokeWidth="2" />
            ))}
            <rect x={xOf(s.q1)} y={y - 15} width={xOf(s.q3) - xOf(s.q1)} height="30" fill={fill} stroke={color} strokeWidth="2" rx="3" />
            <line data-median={f(s.med)} x1={xOf(s.med)} y1={y - 15} x2={xOf(s.med)} y2={y + 15} stroke={dark} strokeWidth="3" />
            {s.outliers.map((o, i) => (
              <g key={i}>
                <circle data-outlier={f(o)} cx={xOf(o)} cy={y} r="5" fill="#e11d48" stroke="#fff" strokeWidth="1.5" />
                <text x={xOf(o)} y={y - 11} textAnchor="middle" fill="#e11d48" fontSize="9" fontWeight="bold">
                  Outlier {f(o)}
                </text>
              </g>
            ))}
            {[
              `Q1 ${f(s.q1)} · Median ${f(s.med)} · Q3 ${f(s.q3)} · IQR ${f(s.iqr)}`,
              `Whisker ${f(s.whiskerLo)}–${f(s.whiskerHi)} · ${s.outliers.length ? `Outlier ${s.outliers.map(f).join(', ')}` : 'ไม่มี Outlier'}`,
            ].map((line, i) => (
              <text
                key={i}
                x="230"
                y={y + 28 + i * 12}
                textAnchor="middle"
                fill={dark}
                stroke="#ffffff"
                strokeWidth="3"
                paintOrder="stroke"
                fontSize="9.5"
                fontWeight="bold"
              >
                {line}
              </text>
            ))}
          </g>
        ))}
      </svg>
    </ChartCard>
  );
};

// =============================================================
// 6. M1L4-S04: Interactive Pareto Chart
// =============================================================
export const ParetoChart: React.FC<{ rows: CsvRow[] }> = ({ rows }) => {
  // นับจำนวนจุดเสียจาก CSV (ถ่วงด้วย Defect_Count) เรียงมากไปน้อย แล้วคิดเปอร์เซ็นต์สะสม
  const counts = new Map<string, number>();
  toSamples(rows).forEach((s) => {
    if (s.defect !== 'None' && s.defectCount > 0) counts.set(s.defect, (counts.get(s.defect) ?? 0) + s.defectCount);
  });
  const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);
  const total = sorted.reduce((sum, [, v]) => sum + v, 0);
  let running = 0;
  const items = sorted.map(([defect, count]) => {
    running += count;
    return { defect, count, cum: total ? (running / total) * 100 : 0 };
  });
  const topTwo = items[1] ?? items[0];

  // สเกลกราฟ: แกนซ้าย 0..จำนวนสูงสุด, แกนขวา 0..100%
  const left = 52;
  const right = 408;
  const top = 40;
  const bottom = 180;
  const maxCount = Math.max(1, ...items.map((i) => i.count));
  const slot = (right - left) / Math.max(items.length, 1);
  const xOf = (i: number) => left + slot * (i + 0.5);
  const yCount = (v: number) => bottom - (v / maxCount) * (bottom - top);
  const yPct = (v: number) => bottom - (v / 100) * (bottom - top);
  const countTicks = Array.from({ length: Math.floor(maxCount / 3) + 1 }, (_, i) => i * 3);
  if (countTicks[countTicks.length - 1] !== maxCount) countTicks.push(maxCount);

  return (
    <div className="rounded-xl border border-sky-300 bg-white p-4 shadow-sm space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-sky-700">Pareto Chart (พาเรโต)</span>
          <h4 className="text-sm font-bold text-slate-900">กฎ 80/20 จัดลำดับความสำคัญของเสียหน้างาน</h4>
        </div>
        <span className="shrink-0 rounded bg-sky-100 px-2 py-0.5 text-xs font-bold text-sky-900 border border-sky-300">
          Vital Few vs Trivial Many
        </span>
      </div>

      <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-2">
        <svg viewBox="0 0 460 210" className="w-full h-60" role="img" aria-label="กราฟพาเรโตของเสียพร้อมเส้นเปอร์เซ็นต์สะสม">
          <text x={left} y="14" textAnchor="middle" fill="#334155" fontSize="9" fontWeight="bold">จำนวน (จุด)</text>
          <text x={right} y="14" textAnchor="middle" fill="#b45309" fontSize="9" fontWeight="bold">สะสม (%)</text>
          <line x1={left} y1={top} x2={left} y2={bottom} stroke="#64748b" strokeWidth="1.2" />
          <line x1={right} y1={top} x2={right} y2={bottom} stroke="#b45309" strokeWidth="1.2" />
          <line x1={left} y1={bottom} x2={right} y2={bottom} stroke="#64748b" strokeWidth="1.2" />

          {countTicks.map((v) => (
            <g key={`c${v}`}>
              <line x1={left - 4} y1={yCount(v)} x2={left} y2={yCount(v)} stroke="#64748b" />
              <text x={left - 7} y={yCount(v) + 3} textAnchor="end" fill="#334155" fontSize="9">{v}</text>
            </g>
          ))}
          {[0, 20, 40, 60, 80, 100].map((v) => (
            <g key={`p${v}`}>
              <line x1={right} y1={yPct(v)} x2={right + 4} y2={yPct(v)} stroke="#b45309" />
              <text x={right + 7} y={yPct(v) + 3} fill="#92400e" fontSize="9">{v}%</text>
            </g>
          ))}

          {items.map((it, i) => (
            <g key={it.defect}>
              <rect
                data-bar={it.defect}
                x={xOf(i) - slot * 0.32}
                y={yCount(it.count)}
                width={slot * 0.64}
                height={bottom - yCount(it.count)}
                fill={i < 2 ? '#0284c7' : '#94a3b8'}
                rx="2"
              />
              <text x={xOf(i)} y={bottom - 5} textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">
                {it.count}
              </text>
              <text x={xOf(i)} y={bottom + 14} textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="bold">
                {it.defect}
              </text>
            </g>
          ))}

          {/* เส้นอ้างอิง 80% ตามสเกลแกนขวา */}
          <line data-ref="80" x1={left} y1={yPct(80)} x2={right} y2={yPct(80)} stroke="#e11d48" strokeWidth="1.5" strokeDasharray="5 3" />
          <text x={right - 6} y={yPct(80) + 12} textAnchor="end" fill="#be123c" fontSize="10" fontWeight="bold">80%</text>

          <polyline
            points={items.map((it, i) => `${xOf(i)},${yPct(it.cum)}`).join(' ')}
            fill="none"
            stroke="#d97706"
            strokeWidth="2.5"
          />
          {items.map((it, i) => (
            <g key={`m${it.defect}`}>
              <circle data-cum={it.cum.toFixed(1)} cx={xOf(i)} cy={yPct(it.cum)} r="4" fill="#d97706" stroke="#ffffff" strokeWidth="1.5" />
              <text x={xOf(i)} y={yPct(it.cum) - 8} textAnchor="middle" fill="#92400e" stroke="#ffffff" strokeWidth="3" paintOrder="stroke" fontSize="10" fontWeight="bold">
                {it.cum.toFixed(1)}%
              </text>
            </g>
          ))}
        </svg>
      </div>

      {topTwo && (
        <p className="rounded-lg border border-sky-200 bg-sky-50 p-3 text-xs sm:text-sm leading-relaxed text-slate-800">
          <strong>สรุปการจัดการ:</strong> แก้ไขเพียง 2 ปัญหาแรก (
          <strong>
            {items[0].defect} + {topTwo.defect}
          </strong>
          ) จะลดของเสียในกระบวนการได้ถึง <strong>{topTwo.cum.toFixed(1)}%</strong> ทันที! (จุดเสียรวม {total} จุด)
        </p>
      )}
    </div>
  );
};

// =============================================================
// 7. M1L4-S05: Scatter Plot
// =============================================================
export const ScatterPlotChart: React.FC<{ rows: CsvRow[] }> = ({ rows }) => {
  const { ref: svgRef, w: W, h: H } = useSvgBoxSize(400, 190);
  const samples = toSamples(rows);
  const n = samples.length || 1;
  const meanX = samples.reduce((a, s) => a + s.temp, 0) / n;
  const meanY = samples.reduce((a, s) => a + s.diam, 0) / n;
  const sxy = samples.reduce((a, s) => a + (s.temp - meanX) * (s.diam - meanY), 0);
  const sxx = samples.reduce((a, s) => a + (s.temp - meanX) ** 2, 0);
  const syy = samples.reduce((a, s) => a + (s.diam - meanY) ** 2, 0);
  const r = sxx && syy ? sxy / Math.sqrt(sxx * syy) : 0;
  const slope = sxx ? sxy / sxx : 0;

  const temps = samples.map((s) => s.temp);
  const minT = samples.length ? Math.min(...temps) : 0;
  const maxT = samples.length ? Math.max(...temps) : 1;
  const xLeft = 62;
  const xRight = W - 18;
  const xOf = (t: number) => xLeft + ((t - minT) / (maxT - minT || 1)) * (xRight - xLeft);
  // แกน Y 49.96–50.16 mm ปรับตามความสูงกรอบจริงโดยเว้นขอบให้จุดและป้ายไม่ล้น
  const yTop = 8;
  const yAxisBottom = H - 30;
  const plotTop = yTop + 7;
  const plotBottom = yAxisBottom - 10;
  const yOf = (d: number) => plotBottom - ((d - 49.96) / 0.2) * (plotBottom - plotTop);
  const yMid = Math.round((yTop + yAxisBottom) / 2);

  return (
    <ChartCard
      fill
      label="Scatter Plot (แผนภาพการกระจาย)"
      title="ความสัมพันธ์ระหว่าง อุณหภูมิแม่พิมพ์ vs ขนาดเพลา"
      badge={`r = ${r >= 0 ? '+' : ''}${r.toFixed(4)}`}
      explanation={
        <>
          <strong>การอ่านกราฟ:</strong> พล็อตตัวแปรต้น X (อุณหภูมิแม่พิมพ์, แกนนอน) กับตัวแปรผล Y (ขนาดเพลา, แกนตั้ง)
          เพื่อประเมินทิศทางและความแรงของสหสัมพันธ์ ข้อมูล Workshop 2 ให้ค่า{' '}
          <InlineMarkdown text={`$r = +${r.toFixed(4)}$`} /> (สหสัมพันธ์เชิงบวกสูงมาก) <strong>ข้อควรระวัง:</strong>{' '}
          <strong>Correlation ≠ Causation</strong> — สหสัมพันธ์สูงบอกว่าตัวแปรเปลี่ยนไปพร้อมกัน แต่ต้องพิสูจน์ทางวิศวกรรมเสมอว่า
          อุณหภูมิที่สูงขึ้นทำให้เนื้อโลหะขยายตัวจริง หรือมีปัจจัยแฝงอื่น!
        </>
      }
    >
      <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} className="w-full h-full">
        <line x1="50" y1={yAxisBottom} x2={W - 8} y2={yAxisBottom} stroke="#64748b" strokeWidth="1.5" />
        <line x1="50" y1={yTop} x2="50" y2={yAxisBottom} stroke="#64748b" strokeWidth="1.5" />
        {[50.0, 50.05, 50.1, 50.15].map((v) => (
          <text key={v} x="46" y={yOf(v) + 3} textAnchor="end" fill="#475569" fontSize="6.8px">
            {v.toFixed(2)}
          </text>
        ))}
        <text x={xOf(minT)} y={yAxisBottom + 12} textAnchor="middle" fill="#475569" fontSize="6.8px">{minT}</text>
        <text x={xOf(maxT)} y={yAxisBottom + 12} textAnchor="middle" fill="#475569" fontSize="6.8px">{maxT}</text>
        <text x={Math.round((50 + W - 8) / 2)} y={H - 5} textAnchor="middle" fill="#334155" fontSize="7.5px" fontWeight="bold">
          อุณหภูมิแม่พิมพ์ Mold Temp (°C: {minT}–{maxT})
        </text>
        <text x="12" y={yMid} textAnchor="middle" fill="#334155" fontSize="6.8px" fontWeight="bold" transform={`rotate(-90 12 ${yMid})`}>
          ขนาด (mm)
        </text>

        {/* เส้นแนวโน้ม (least squares) */}
        <line
          x1={xOf(minT)}
          y1={yOf(meanY + slope * (minT - meanX))}
          x2={xOf(maxT)}
          y2={yOf(meanY + slope * (maxT - meanX))}
          stroke="#059669"
          strokeWidth="2"
          strokeDasharray="4 2"
        />
        {samples.map((s) => (
          <circle
            key={s.id}
            cx={xOf(s.temp)}
            cy={yOf(s.diam)}
            r="4"
            fill={s.diam > USL ? '#e11d48' : '#0284c7'}
            stroke="#fff"
            strokeWidth="1"
          />
        ))}
      </svg>
    </ChartCard>
  );
};

// =============================================================
// 8. M1L4-S06: Run Chart
// =============================================================
export const RunChart: React.FC<{ rows: CsvRow[] }> = ({ rows }) => {
  const { ref: svgRef, w: W, h: H } = useSvgBoxSize(460, 190);
  const samples = toSamples(rows);
  const xLeft = 40;
  const xRight = W - 104;
  const xOf = (idx: number) => xLeft + (idx / Math.max(samples.length - 1, 1)) * (xRight - xLeft);
  // แกน Y 49.94–50.15 mm ปรับตามความสูงกรอบจริงภายใน y = 25..(H-20)
  const plotTop = 25;
  const plotBottom = H - 20;
  const yOf = (d: number) => plotBottom - ((d - 49.94) / 0.21) * (plotBottom - plotTop);
  const firstB = samples.findIndex((s) => s.mc === 'MC-B');
  const split = firstB > 0 ? (xOf(firstB - 1) + xOf(firstB)) / 2 : null;
  const midX = split ?? (xLeft + xRight) / 2;
  const mcAX = W < 360 ? Math.round(W * 0.26) : Math.round((xLeft + midX) / 2);
  const mcBX = W < 360 ? Math.round(W * 0.74) : Math.round((midX + xRight) / 2);
  const range = (mc: string) => {
    const group = samples.filter((s) => s.mc === mc);
    return group.length ? `${group[0].time}–${group[group.length - 1].time}` : '';
  };

  return (
    <ChartCard
      fill
      label="Run Chart (กราฟแสดงแนวโน้มตามเวลา)"
      title="ตรวจจับแนวโน้ม Upward Drift (ขนาดค่อยๆ ไหลสูงขึ้น)"
      badge="Time-Ordered"
      explanation={
        <>
          <strong>จุดเด่นของ Run Chart:</strong> Histogram มองไม่เห็นลำดับเวลา แต่ Run Chart พล็อตข้อมูลเรียงตามเวลาการผลิต
          เมื่อพล็อต Sample 1..30 ตามเวลา 08:00–16:30 จะเห็นชัดว่าช่วงเช้า (MC-A) นิ่ง แต่ช่วงบ่าย (MC-B) ขนาดเพลาค่อยๆ
          ไหลสูงขึ้นเรื่อยๆ (Upward Drift) จนทะลุเส้นสเปก USL (50.05 mm) จึงใช้จับสัญญาณการเลื่อน (Shift), ไหลเอียง (Drift)
          หรือเป็นรอบ (Cycles) ก่อนเติมเส้น Control Limits ใน SPC
        </>
      }
    >
      <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} className="w-full h-full">
        <rect x="25" y="4" width={W - 28} height={H - 8} fill="#ffffff" rx="6" />
        {[
          { v: USL, color: '#e11d48', text: 'USL 50.05 mm' },
          { v: TARGET, color: '#0284c7', text: 'Target 50.00 mm' },
          { v: LSL, color: '#64748b', text: 'LSL 49.95 mm' },
        ].map((l) => (
          <g key={l.text}>
            <line x1="30" y1={yOf(l.v)} x2={W - 96} y2={yOf(l.v)} stroke={l.color} strokeWidth="1.5" strokeDasharray="4 3" />
            <text x={W - 92} y={yOf(l.v) + 3} fill={l.color} fontSize="9.8px" fontWeight="bold">
              {l.text}
            </text>
          </g>
        ))}

        {split !== null && (
          <line x1={split} y1="10" x2={split} y2={H - 10} stroke="#94a3b8" strokeWidth="1" strokeDasharray="2 4" />
        )}
        <text x={mcAX} y={W < 340 ? '13' : '16'} textAnchor="middle" fill="#0369a1" fontSize="9.8px" fontWeight="bold">
          MC-A (ช่วงเช้า {range('MC-A')})
        </text>
        <text x={mcBX} y={W < 340 ? '24' : '16'} textAnchor="middle" fill="#b45309" fontSize="9.8px" fontWeight="bold">
          MC-B (ช่วงบ่าย {range('MC-B')})
        </text>

        <polyline
          points={samples.map((s, idx) => `${xOf(idx)},${yOf(s.diam)}`).join(' ')}
          fill="none"
          stroke="#d97706"
          strokeWidth="2"
        />
        {samples.map((s, idx) => (
          <circle
            key={s.id}
            cx={xOf(idx)}
            cy={yOf(s.diam)}
            r={s.diam > USL ? 5 : 3.5}
            fill={s.diam > USL ? '#e11d48' : '#0284c7'}
            stroke="#ffffff"
            strokeWidth="1"
          />
        ))}
      </svg>
    </ChartCard>
  );
};
