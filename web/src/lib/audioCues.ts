/**
 * Shared audio cue table keyed by screenId.
 * Used by SeekBar to render cue ticks and by visual components for audioTime sync.
 */

import { stepCueRatios } from './audioCueTimes';

/** Cue times in seconds (from word-timing / component code) */
export const AUDIO_CUES_SECONDS: Record<string, readonly number[]> = {
  // FishboneDiagram.tsx BONES[].triggerSec
  'M1L1-S04': [19.5, 20.5, 21.3, 22.8, 23.9, 25.1],
  // InteractiveLessonVisuals.tsx SIGMA_CUES[].start
  'M1L3-S04': [40.62, 44.42, 47.28],
};

/** Cue times stored as ratios of total audio duration (0..1) */
export const AUDIO_CUES_RATIOS: Record<string, readonly number[]> = {
  // InteractiveLessonVisuals.tsx HISTOGRAM_SHAPES[].startAt (excluding 0)
  'M1L4-S02': [0.28, 0.336, 0.626],
};

/**
 * Returns normalized cue positions (0..1) for a given screenId and audio duration.
 */
export function getAudioCueRatios(screenId: string, duration: number): number[] {
  const out: number[] = [];
  const ratioCues = AUDIO_CUES_RATIOS[screenId];
  if (ratioCues) {
    for (const r of ratioCues) {
      if (r > 0 && r < 1) out.push(r);
    }
  }
  const secCues = AUDIO_CUES_SECONDS[screenId];
  if (secCues && Number.isFinite(duration) && duration > 0) {
    for (const t of secCues) {
      const r = t / duration;
      if (r > 0 && r < 1) out.push(r);
    }
  }
  for (const r of stepCueRatios(screenId, duration)) {
    if (r > 0 && r < 1) out.push(r);
  }
  if (out.length <= 1) return out;
  out.sort((a, b) => a - b);
  const deduped: number[] = [out[0]];
  for (let i = 1; i < out.length; i++) {
    if (out[i] - deduped[deduped.length - 1] > 1e-6) {
      deduped.push(out[i]);
    }
  }
  return deduped;
}
