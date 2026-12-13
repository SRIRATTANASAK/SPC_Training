import React, { useRef } from 'react';
import { RotateCcw } from 'lucide-react';
import { uiT } from '../lib/uiI18n';

export type AudioStatus = 'loading' | 'ready' | 'missing' | 'error';

export interface SeekBarProps {
  currentTime: number;
  duration: number;
  status: AudioStatus;
  isPreview?: boolean;
  cueRatios: number[];
  onSeekStart: () => void;
  onSeekInput: (time: number) => void;
  onSeekEnd: (time: number) => void;
  onStep: (deltaSeconds: number) => void;
  onTogglePlay: () => void;
  onRestart: () => void;
  onRetry: () => void;
}

export function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function formatThaiAriaTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return uiT('{0} นาที {1} วินาที', 0, 0);
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return uiT('{0} นาที {1} วินาที', mins, secs);
}

export const SeekBar: React.FC<SeekBarProps> = ({
  currentTime,
  duration,
  status,
  isPreview = false,
  cueRatios,
  onSeekStart,
  onSeekInput,
  onSeekEnd,
  onStep,
  onTogglePlay,
  onRestart,
  onRetry,
}) => {
  const rangeRef = useRef<HTMLInputElement | null>(null);
  const pointerActiveRef = useRef(false);
  const isReady = (status === 'ready' || isPreview) && Number.isFinite(duration) && duration > 0;
  const clampedTime = isReady ? Math.max(0, Math.min(duration, currentTime)) : 0;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const target = e.target as HTMLElement | null;
    if (!target) return;

    const tag = target.tagName;
    if (tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable) return;
    if (tag === 'INPUT' && target !== rangeRef.current) return;

    if (e.code === 'Space') {
      if (tag === 'BUTTON') return;
      e.preventDefault();
      onTogglePlay();
      return;
    }

    if (!isReady) return;

    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      onStep(e.shiftKey ? -10 : -5);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      onStep(e.shiftKey ? 10 : 5);
    } else if (e.key === 'Home') {
      e.preventDefault();
      onSeekEnd(0);
    }
  };

  if (!isPreview && status === 'error') {
    return (
      <div
        data-seek-row="true"
        className="flex min-h-[32px] w-full items-center justify-center gap-2 border-t border-slate-200 bg-white/95 px-2 sm:px-4 py-1 text-slate-500"
      >
        <input
          type="range"
          min={0}
          max={0}
          value={0}
          disabled
          aria-label={uiT('แถบเลื่อนเวลาเสียงบรรยาย (โหลดเสียงไม่สำเร็จ)')}
          className="h-1.5 w-24 sm:w-40 accent-slate-600 bg-slate-100 rounded-lg opacity-40 cursor-not-allowed"
        />
        <span className="text-[11px] font-medium text-rose-700">
          {uiT('โหลดเสียงไม่สำเร็จ')}
        </span>
        <button
          type="button"
          onClick={onRetry}
          className="flex min-h-[24px] items-center justify-center rounded border border-slate-300 bg-slate-100 px-2 text-[10px] font-bold text-slate-800 hover:bg-slate-200 transition"
        >
          {uiT('ลองใหม่')}
        </button>
      </div>
    );
  }

  if (!isPreview && status === 'missing') {
    return (
      <div
        data-seek-row="true"
        className="flex min-h-[32px] w-full items-center justify-center gap-2 border-t border-slate-200 bg-white/95 px-2 sm:px-4 py-1 text-slate-500"
      >
        <input
          type="range"
          min={0}
          max={0}
          value={0}
          disabled
          aria-label={uiT('แถบเลื่อนเวลาเสียงบรรยาย (ไม่มีไฟล์เสียง)')}
          className="h-1.5 w-24 sm:w-40 accent-slate-600 bg-slate-100 rounded-lg opacity-40 cursor-not-allowed"
        />
        <span className="text-[11px] font-medium text-slate-500">
          {uiT('หน้านี้ยังไม่มีไฟล์เสียง')}
        </span>
      </div>
    );
  }

  return (
    <div
      data-seek-row="true"
      onKeyDown={handleKeyDown}
      className="flex min-h-[32px] w-full items-center gap-1.5 sm:gap-2 border-t border-slate-200 bg-white/95 px-2 sm:px-4 py-1 text-slate-800"
    >
      {/* -10s */}
      <button
        type="button"
        disabled={!isReady}
        onClick={() => onStep(-10)}
        title={uiT('ถอยหลัง 10 วินาที')}
        aria-label={uiT('ถอยหลัง 10 วินาที')}
        className="flex min-h-[24px] min-w-[28px] shrink-0 items-center justify-center rounded border border-slate-300 bg-slate-100 px-1.5 text-[10px] font-bold text-slate-800 hover:bg-slate-200 disabled:opacity-40 transition"
      >
        -10s
      </button>

      {/* Native range slider + cue ticks */}
      <div className="relative flex flex-1 items-center min-w-0">
        <input
          ref={rangeRef}
          type="range"
          min={0}
          max={isReady ? duration : 0}
          step={0.01}
          value={clampedTime}
          disabled={!isReady}
          aria-label={uiT('แถบเลื่อนเวลาเสียงบรรยาย')}
          aria-valuetext={uiT('{0} จาก {1}', formatThaiAriaTime(clampedTime), formatThaiAriaTime(isReady ? duration : 0))}
          onPointerDown={() => {
            if (!isReady) return;
            pointerActiveRef.current = true;
            onSeekStart();
          }}
          onInput={(e) => {
            if (!isReady) return;
            onSeekInput(parseFloat((e.target as HTMLInputElement).value));
          }}
          onChange={(e) => {
            if (!isReady) return;
            onSeekInput(parseFloat(e.target.value));
          }}
          onPointerUp={(e) => {
            if (!isReady || !pointerActiveRef.current) return;
            pointerActiveRef.current = false;
            onSeekEnd(parseFloat((e.target as HTMLInputElement).value));
          }}
          onPointerCancel={(e) => {
            if (!isReady || !pointerActiveRef.current) return;
            pointerActiveRef.current = false;
            onSeekEnd(parseFloat((e.target as HTMLInputElement).value));
          }}
          onLostPointerCapture={(e) => {
            if (!isReady || !pointerActiveRef.current) return;
            pointerActiveRef.current = false;
            onSeekEnd(parseFloat((e.target as HTMLInputElement).value));
          }}
          className="relative z-10 h-6 w-full cursor-pointer accent-sky-400 bg-transparent disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
        />
        {isReady && cueRatios.length > 0 && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-3 z-0"
          >
            {cueRatios.map((ratio, idx) => (
              <span
                key={idx}
                style={{ left: `calc(8px + ${ratio} * (100% - 16px))` }}
                className="absolute top-0 h-3 w-[1.5px] -translate-x-1/2 rounded-full bg-amber-400/85"
              />
            ))}
          </div>
        )}
      </div>

      {/* +10s */}
      <button
        type="button"
        disabled={!isReady}
        onClick={() => onStep(10)}
        title={uiT('เดินหน้า 10 วินาที')}
        aria-label={uiT('เดินหน้า 10 วินาที')}
        className="flex min-h-[24px] min-w-[28px] shrink-0 items-center justify-center rounded border border-slate-300 bg-slate-100 px-1.5 text-[10px] font-bold text-slate-800 hover:bg-slate-200 disabled:opacity-40 transition"
      >
        +10s
      </button>

      {/* Time display */}
      <span
        data-seek-time="true"
        className="font-mono text-[11px] font-semibold text-slate-700 tabular-nums shrink-0 select-none"
      >
        {formatTime(clampedTime)} / {formatTime(isReady ? duration : 0)}
      </span>

      {/* Restart button */}
      <button
        type="button"
        disabled={!isReady}
        onClick={onRestart}
        title={uiT('เริ่มฟังใหม่ตั้งแต่ต้น (0:00)')}
        aria-label={uiT('เริ่มใหม่')}
        className="flex min-h-[24px] min-w-[24px] shrink-0 items-center justify-center gap-1 rounded border border-slate-300 bg-slate-100 px-1.5 text-[10px] font-bold text-slate-700 hover:bg-slate-200 hover:text-white disabled:opacity-40 transition"
      >
        <RotateCcw className="h-3 w-3" />
        <span className="hidden sm:inline">{uiT('เริ่มใหม่')}</span>
      </button>
    </div>
  );
};
