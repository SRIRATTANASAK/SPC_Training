import React from 'react';
import { uiT } from '../../../lib/uiI18n';

// M8-VISUALS-2026-12-05 (V9): iceberg of cause levels. HTML rows (Thai text wraps naturally) with a
// decorative SVG slice per row so the slices stack into one iceberg; a water line separates the visible tip.

export interface IcebergLevel {
  tag: string;
  title: string;
  text: string;
  fix?: string;
}

const SLICES: [number, number][] = [
  [14, 46],
  [46, 78],
  [78, 100],
];

export const Iceberg: React.FC<{ levels: IcebergLevel[]; step?: number }> = ({ levels, step }) => (
  <div className="overflow-hidden rounded-lg border border-sky-300">
    {levels.map((l, i) => {
      if (step !== undefined && step < i + 1) return null;
      const [t, b] = SLICES[Math.min(i, SLICES.length - 1)];
      const under = i > 0;
      return (
        <div
          key={l.tag}
          data-level={i + 1}
          className={`flex items-stretch gap-2 ${under ? 'bg-sky-50 text-white' : 'bg-sky-50 text-slate-900'} ${i === 1 ? 'border-t-4 border-sky-400' : ''}`}
        >
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-14 shrink-0 self-stretch sm:w-20" aria-hidden="true">
            <polygon points={`${50 - t / 2},0 ${50 + t / 2},0 ${50 + b / 2},100 ${50 - b / 2},100`} fill={under ? '#bae6fd' : '#ffffff'} stroke="#0369a1" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="min-w-0 py-1.5 pr-2">
            {i === 1 && <div className="text-xs font-bold text-sky-700">{uiT('ใต้ระดับน้ำ (มองไม่เห็นจากหน้าเครื่อง)')}</div>}
            <div className="text-sm font-bold">
              {l.tag} — {l.title}
            </div>
            <div className="text-xs leading-snug sm:text-sm">{l.text}</div>
            {l.fix && <div className={`mt-0.5 text-xs font-bold sm:text-sm ${under ? 'text-amber-700' : 'text-rose-700'}`}>{l.fix}</div>}
          </div>
        </div>
      );
    })}
  </div>
);
