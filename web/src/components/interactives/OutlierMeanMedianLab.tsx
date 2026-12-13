import React, { useMemo, useState } from 'react';
import { useLang } from '../../lib/langContext';
import { InlineMarkdown } from '../MarkdownContent';

const DEFAULT_VALUES = [50.00, 50.01, 49.99, 50.02, 50.00];

interface Props {
  title?: string;
  showMedian?: boolean;
}

export const OutlierMeanMedianLab: React.FC<Props> = ({
  title,
  showMedian = false,
}) => {
  const lang = useLang();
  const L = (th: string, en: string) => (lang === 'en' ? en : th);
  const resolvedTitle = title ?? L('แบบจำลองผลกระทบของ Outlier ต่อค่าเฉลี่ย', 'Outlier Impact Simulator on Mean');
  const [values, setValues] = useState<number[]>([...DEFAULT_VALUES]);
  const [selectedIndices, setSelectedIndices] = useState<number[]>([4]); // Default select item #5

  // Slider value reflects the first selected item or default
  const activeSliderValue = useMemo(() => {
    if (selectedIndices.length === 0) return 50.0;
    return values[selectedIndices[0]];
  }, [values, selectedIndices]);

  const handleSliderChange = (newVal: number) => {
    if (selectedIndices.length === 0) return;
    setValues((prev) => {
      const next = [...prev];
      selectedIndices.forEach((idx) => {
        next[idx] = newVal;
      });
      return next;
    });
  };

  const toggleSelectIndex = (idx: number) => {
    setSelectedIndices((prev) => {
      if (prev.includes(idx)) {
        if (prev.length === 1) return prev; // Keep at least one selected
        return prev.filter((i) => i !== idx);
      }
      return [...prev, idx].sort((a, b) => a - b);
    });
  };

  const selectAll = () => {
    if (selectedIndices.length === values.length) {
      setSelectedIndices([4]);
    } else {
      setSelectedIndices([0, 1, 2, 3, 4]);
    }
  };

  const setPreset = (preset: 'normal' | 'low' | 'high' | 'both') => {
    if (preset === 'normal') {
      setValues([...DEFAULT_VALUES]);
      setSelectedIndices([4]);
    } else if (preset === 'low') {
      const next = [...DEFAULT_VALUES];
      next[0] = 30.0;
      setValues(next);
      setSelectedIndices([0]);
    } else if (preset === 'high') {
      const next = [...DEFAULT_VALUES];
      next[4] = 80.0;
      setValues(next);
      setSelectedIndices([4]);
    } else if (preset === 'both') {
      const next = [...DEFAULT_VALUES];
      next[0] = 30.0;
      next[4] = 80.0;
      setValues(next);
      setSelectedIndices([0, 4]);
    }
  };

  const stats = useMemo(() => {
    const mean = values.reduce((s, v) => s + v, 0) / values.length;
    const sorted = [...values].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    const median =
      sorted.length % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
    const minVal = sorted[0];
    const maxVal = sorted[sorted.length - 1];
    const range = maxVal - minVal;
    const hasLowOutlier = values.some((v) => v <= 40);
    const hasHighOutlier = values.some((v) => v >= 60);
    const isOutlierPresent = hasLowOutlier || hasHighOutlier;
    return {
      mean,
      median,
      range,
      minVal,
      maxVal,
      hasLowOutlier,
      hasHighOutlier,
      isOutlierPresent,
    };
  }, [values]);

  const selectedLabels = selectedIndices.map((i) => `#${i + 1}`).join(', ');

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-3 sm:p-3.5 shadow-xs flex flex-col justify-between">
      <div>
        {/* Header with Title and Presets (Compact) */}
        <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2">
          <div>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-rose-500 animate-pulse" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-rose-700">
                Interactive Simulator
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
              {resolvedTitle}
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-1">
            <button
              type="button"
              onClick={() => setPreset('normal')}
              className="rounded-md border border-slate-300 bg-slate-50 px-2 py-0.5 text-[10px] sm:text-[11px] font-bold text-slate-700 hover:bg-slate-100 transition shadow-2xs"
            >
              {L('รีเซ็ต (~50 mm)', 'Reset (~50 mm)')}
            </button>
            <button
              type="button"
              onClick={() => setPreset('low')}
              className="rounded-md border border-amber-300 bg-amber-50 px-2 py-0.5 text-[10px] sm:text-[11px] font-bold text-amber-900 hover:bg-amber-100 transition shadow-2xs"
            >
              {L('Outlier ต่ำ (30 mm)', 'Low Outlier (30 mm)')}
            </button>
            <button
              type="button"
              onClick={() => setPreset('high')}
              className="rounded-md border border-rose-300 bg-rose-50 px-2 py-0.5 text-[10px] sm:text-[11px] font-bold text-rose-900 hover:bg-rose-100 transition shadow-2xs"
            >
              {L('Outlier สูง (80 mm)', 'High Outlier (80 mm)')}
            </button>
          </div>
        </div>

        {/* Section 2 & 3: Selection & Slider (Range 30 to 80 mm) (Compact) */}
        <div className="mb-2 rounded-xl bg-slate-50 p-2 sm:p-2.5 border border-slate-200">
          <div className="flex justify-between items-center text-xs font-bold text-slate-800 mb-1">
            <span className="text-sky-950 font-bold text-[11px] sm:text-xs">
              {L('ลองเลือกชิ้นงานและปรับค่า:', 'Select parts and adjust value:')}
            </span>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] text-slate-500 font-normal">
                {L(`กำลังปรับ ${selectedLabels}:`, `Adjusting ${selectedLabels}:`)}
              </span>
              <span
                className={`font-mono text-xs px-1.5 py-0.5 rounded font-extrabold ${
                  activeSliderValue <= 40
                    ? 'bg-amber-100 text-amber-900 border border-amber-300'
                    : activeSliderValue >= 60
                    ? 'bg-rose-100 text-rose-900 border border-rose-300'
                    : 'bg-slate-200 text-slate-900'
                }`}
              >
                {activeSliderValue.toFixed(2)} mm
                {activeSliderValue <= 40 && L(' ⚠️ ต่ำ!', ' ⚠️ Low!')}
                {activeSliderValue >= 60 && L(' ⚠️ สูง!', ' ⚠️ High!')}
              </span>
            </div>
          </div>

          <div className="relative flex items-center gap-2">
            <span className="text-[10px] font-bold font-mono text-slate-500">30</span>
            <input
              type="range"
              min={30}
              max={80}
              step={0.1}
              value={activeSliderValue}
              onChange={(e) => handleSliderChange(Number(e.target.value))}
              className="w-full accent-rose-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
            />
            <span className="text-[10px] font-bold font-mono text-slate-500">80</span>
          </div>

          {/* Section 4: Multi-item Selector (Compact) */}
          <div className="mt-2 pt-1.5 border-t border-slate-200/80">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] font-bold text-slate-600">
                {L('คลิกเลือกชิ้นงานเพื่อปรับค่า (เลือกได้หลายชิ้น):', 'Click parts to adjust (multi-select):')}
              </span>
              <button
                type="button"
                onClick={selectAll}
                className="text-[10px] font-bold text-sky-700 hover:text-sky-900 underline"
              >
                {selectedIndices.length === values.length
                  ? L('ยกเลิก', 'Deselect')
                  : L('เลือกทั้งหมด (5 ชิ้น)', 'Select All (5 parts)')}
              </button>
            </div>

            <div className="grid grid-cols-5 gap-1.5">
              {values.map((v, i) => {
                const isSelected = selectedIndices.includes(i);
                const isOutlier = v <= 40 || v >= 60;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => toggleSelectIndex(i)}
                    className={`rounded-lg p-1 sm:p-1.5 text-center transition-all border flex flex-col items-center justify-center ${
                      isSelected
                        ? 'bg-sky-50 border-sky-500 ring-2 ring-sky-400 shadow-2xs'
                        : 'bg-white border-slate-300 hover:border-slate-400'
                    }`}
                  >
                    <div className="flex items-center gap-0.5 text-[10px] font-bold text-slate-600">
                      <span>#{i + 1}</span>
                      {isSelected && <span className="text-sky-700 font-extrabold text-[11px]">✓</span>}
                    </div>
                    <div
                      className={`text-xs font-black font-mono mt-0.5 ${
                        isOutlier ? 'text-rose-700 font-extrabold' : 'text-slate-900'
                      }`}
                    >
                      {v.toFixed(2)}
                    </div>
                    <span
                      className={`mt-0.5 text-[9px] px-1 py-0 rounded font-semibold ${
                        v <= 40
                          ? 'bg-amber-100 text-amber-900 border border-amber-300'
                          : v >= 60
                          ? 'bg-rose-100 text-rose-900 border border-rose-300'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {v <= 40 ? L('ต่ำ', 'Low') : v >= 60 ? L('สูง', 'High') : L('ปกติ', 'Normal')}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Section 5 & 6: Stat Cards (Mean X̄, optional Median X̃, and Range R) */}
        <div
          className={`grid grid-cols-1 ${
            showMedian ? 'sm:grid-cols-3' : 'sm:grid-cols-2'
          } gap-2 text-center`}
        >
          {/* Card 1: Mean (X̄) with KaTeX symbol */}
          <div
            className={`rounded-xl border p-2 sm:p-2.5 transition-all ${
              stats.isOutlierPresent
                ? 'border-rose-300 bg-rose-50/90 shadow-2xs ring-1 ring-rose-200'
                : 'border-slate-200 bg-slate-50'
            }`}
          >
            <div className="flex items-center justify-center gap-1 text-[11px] font-bold text-slate-700">
              <span>{L('ค่าเฉลี่ย Mean', 'Mean')}</span>
              <span className="inline-block bg-white px-1.5 py-0.5 rounded border border-slate-200 shadow-2xs">
                <InlineMarkdown text="$\bar{X}$" />
              </span>
              <span>{stats.isOutlierPresent ? L('(ถูกดึง!)', '(Pulled!)') : L('(ปกติ)', '(Normal)')}</span>
            </div>
            <div
              className={`text-xl sm:text-2xl font-black font-mono mt-0.5 ${
                stats.isOutlierPresent ? 'text-rose-700' : 'text-slate-900'
              }`}
            >
              {stats.mean.toFixed(3)}
              <span className="text-[11px] font-normal text-slate-500 ml-1">mm</span>
            </div>
            <div className="mt-0.5 text-[10px] font-semibold text-slate-600 truncate">
              {stats.isOutlierPresent
                ? L('⚠️ โดน Outlier ดึงศูนย์กลาง', '⚠️ Center pulled by Outlier')
                : L('✓ จุดกึ่งกลางตามเป้า (~50 mm)', '✓ Centered near target (~50 mm)')}
            </div>
          </div>

          {/* Card 2 (Optional): Median (X̃) next to Mean */}
          {showMedian && (
            <div className="rounded-xl border border-emerald-300 bg-emerald-50/80 p-2 sm:p-2.5 shadow-2xs transition-all">
              <div className="flex items-center justify-center gap-1 text-[11px] font-bold text-emerald-900">
                <span>{L('มัธยฐาน Median', 'Median')}</span>
                <span className="inline-block bg-white px-1.5 py-0.5 rounded border border-emerald-200 shadow-2xs">
                  <InlineMarkdown text="$\tilde{X}$" />
                </span>
                <span>
                  {stats.isOutlierPresent && Math.abs(stats.median - 50) <= 0.05
                    ? L('(นิ่ง!)', '(Stable!)')
                    : L('(ปกติ)', '(Normal)')}
                </span>
              </div>
              <div className="text-xl sm:text-2xl font-black font-mono mt-0.5 text-emerald-900">
                {stats.median.toFixed(3)}
                <span className="text-[11px] font-normal text-emerald-700 ml-1">mm</span>
              </div>
              <div className="mt-0.5 text-[10px] font-semibold text-emerald-800 truncate">
                {Math.abs(stats.median - 50) <= 0.05
                  ? L('✓ ทนทานต่อ Outlier', '✓ Robust against Outliers')
                  : L('⚠️ ค่ากลางขยับตามหลายชิ้น', '⚠️ Median shifted by multiple parts')}
              </div>
            </div>
          )}

          {/* Card 3: Range (R) */}
          <div
            className={`rounded-xl border p-2 sm:p-2.5 transition-all ${
              stats.range > 5
                ? 'border-amber-300 bg-amber-50/90 shadow-2xs ring-1 ring-amber-200'
                : 'border-slate-200 bg-slate-50'
            }`}
          >
            <div className="flex items-center justify-center gap-1 text-[11px] font-bold text-slate-700">
              <span>{L('พิสัย Range', 'Range')}</span>
              <span className="inline-block bg-white px-1.5 py-0.5 rounded border border-slate-200 shadow-2xs">
                <InlineMarkdown text="$R$" />
              </span>
              <span>(Max − Min)</span>
            </div>
            <div
              className={`text-xl sm:text-2xl font-black font-mono mt-0.5 ${
                stats.range > 5 ? 'text-amber-900' : 'text-slate-900'
              }`}
            >
              {stats.range.toFixed(3)}
              <span className="text-[11px] font-normal text-slate-500 ml-1">mm</span>
            </div>
            <div className="mt-0.5 text-[10px] font-semibold text-slate-600 truncate">
              {stats.range > 5
                ? L('⚠️ แกว่งกว้างจาก Outlier', '⚠️ Widened by Outlier')
                : L('✓ การกระจายตัวแคบ สม่ำเสมอ', '✓ Narrow, consistent spread')}
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Shop Floor Insight Callout Box (Compact) */}
      <div className="mt-2 pt-1.5 border-t border-slate-100">
        {stats.isOutlierPresent ? (
          <div className="rounded-lg border border-rose-300 bg-rose-50/90 p-2 text-[11px] text-rose-900 leading-snug shadow-2xs flex items-start gap-1.5">
            <span className="text-sm shrink-0">⚠️</span>
            <div>
              <span className="font-bold">{L('ข้อสังเกต:', 'Observation:')}</span> {L('ข้อมูลหลุดไปที่', 'Data shifted to')}{' '}
              <strong className="font-mono text-rose-800">
                {stats.minVal <= 40 && `${L('ต่ำสุด', 'min')} ${stats.minVal.toFixed(2)} mm`}
                {stats.minVal <= 40 && stats.maxVal >= 60 && L(' และ ', ' and ')}
                {stats.maxVal >= 60 && `${L('สูงสุด', 'max')} ${stats.maxVal.toFixed(2)} mm`}
              </strong>{' '}
              {L('ส่งผลให้', ', pulling')} <strong className="font-bold">Mean (<InlineMarkdown text="$\bar{X}$" />)</strong>{' '}
              {L('ถูกดึงไปเป็น', 'to')}{' '}
              <strong className="font-mono text-rose-800">{stats.mean.toFixed(3)} mm</strong>{' '}
              {showMedian && (
                <>
                  {L('ขณะที่', 'while')} <strong className="font-bold text-emerald-900">Median (<InlineMarkdown text="$\tilde{X}$" />)</strong>{' '}
                  {L('อยู่ที่', 'stays at')}{' '}
                  <strong className="font-mono text-emerald-900">{stats.median.toFixed(3)} mm</strong>{' '}
                </>
              )}
              {L('และ', 'and')} <strong className="font-bold">Range (<InlineMarkdown text="$R$" />)</strong>{' '}
              {L('ถ่างกว้างเป็น', 'widens to')}{' '}
              <strong className="font-mono text-rose-800">{stats.range.toFixed(3)} mm</strong>{' '}
              {L('ทันที!', 'immediately!')}
            </div>
          </div>
        ) : (
          <div className="rounded-lg border border-sky-200 bg-sky-50/70 p-2 text-[11px] text-sky-900 leading-snug shadow-2xs flex items-start gap-1.5">
            <span className="text-sm shrink-0">💡</span>
            <div>
              <span className="font-bold">{L('สภาวะปกติ (ไม่มี Outlier):', 'Normal State (No Outliers):')}</span>{' '}
              {L('ข้อมูลทั้ง 5 ชิ้นเกาะกลุ่มชิดกันที่ ~50 mm ค่าเฉลี่ย', 'All 5 parts cluster tightly around ~50 mm.')}{' '}
              <strong className="font-bold">Mean (<InlineMarkdown text="$\bar{X}$" />)</strong>{' '}
              {L('อยู่ที่', 'is')}{' '}
              <strong className="font-mono text-sky-900">{stats.mean.toFixed(3)} mm</strong>
              {showMedian && (
                <>
                  {', '}
                  <strong className="font-bold text-emerald-900">Median (<InlineMarkdown text="$\tilde{X}$" />)</strong>{' '}
                  {L('อยู่ที่', 'is')}{' '}
                  <strong className="font-mono text-emerald-900">{stats.median.toFixed(3)} mm</strong>
                </>
              )}{' '}
              {L('และค่า', 'and')} <strong className="font-bold">Range (<InlineMarkdown text="$R$" />)</strong>{' '}
              {L('แคบเพียง', 'is only')}{' '}
              <strong className="font-mono text-sky-900">{stats.range.toFixed(3)} mm</strong>{' '}
              {L('กระบวนการนิ่งสม่ำเสมอดี', '— process is stable and consistent.')}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
