import cueData from '../data/audio-cue-times.json';

const SCREENS: Record<string, number[]> =
  (cueData as { screens?: Record<string, number[]> }).screens ?? {};

const STEP_TOLERANCE_SEC = 0.15;

export function stepTimes(screenId: string): number[] {
  const times = SCREENS[screenId];
  return Array.isArray(times) ? times : [];
}

/** 1-based active step at a given audio time. undefined = draw everything (no data / not started). */
export function stepAt(screenId: string, audioTime: number): number | undefined {
  if (!Number.isFinite(audioTime) || audioTime <= 0) return undefined;
  const times = stepTimes(screenId);
  if (times.length === 0) return undefined;
  let count = 0;
  for (const t of times) {
    if (t <= audioTime + STEP_TOLERANCE_SEC) count += 1;
  }
  return Math.max(1, Math.min(times.length, count));
}

/** Cue positions 0..1 for the seek bar. */
export function stepCueRatios(screenId: string, duration: number): number[] {
  if (!Number.isFinite(duration) || duration <= 0) return [];
  const times = stepTimes(screenId);
  if (times.length === 0) return [];
  return times
    .map((t) => t / duration)
    .filter((r) => Number.isFinite(r) && r > 0 && r < 1);
}
