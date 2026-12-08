/**
 * Shared audio cue table keyed by screenId.
 * Used by SeekBar to render cue ticks and by visual components for audioTime sync.
 */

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
  const ratioCues = AUDIO_CUES_RATIOS[screenId];
  if (ratioCues) {
    return ratioCues.filter((r) => r > 0 && r < 1);
  }
  const secCues = AUDIO_CUES_SECONDS[screenId];
  if (secCues && Number.isFinite(duration) && duration > 0) {
    return secCues.map((t) => t / duration).filter((r) => r > 0 && r < 1);
  }
  return [];
}
