import React, { useEffect, useRef, useState } from 'react';
import { FastForward, Minus, Pause, Play, Plus, Subtitles, Volume1, Volume2, VolumeX } from 'lucide-react';
import type { VoiceoverTrack } from '../lib/types';
import { progressStore } from '../lib/storage';
import { withBase } from '../lib/base';
import { InlineMarkdown } from './MarkdownContent';
import { SeekBar, type AudioStatus } from './SeekBar';
import { getAudioCueRatios } from '../lib/audioCues';
import { uiT } from '../lib/uiI18n';

const AUDIO_POSITIONS_KEY = 'spc_audio_positions_v1';
const SPEEDS: readonly (1 | 1.25 | 1.5 | 2)[] = [1, 1.25, 1.5, 2];
const MIN_VALID_EN_DURATION_SEC = 1.5;

function deriveAudioFile(audioFile: string | undefined, lang: 'th' | 'en'): string {
  if (!audioFile) return '';
  if (lang === 'en' && /\.mp3$/i.test(audioFile)) {
    return audioFile.replace(/\.mp3$/i, '.en.mp3');
  }
  return audioFile;
}

function parseDurationSeconds(label: string | undefined): number {
  if (!label) return 0;
  const m = label.match(/(\d+(?:\.\d+)?)/);
  return m ? Number(m[1]) : 0;
}

function readAudioPositions(): Record<string, number> {
  try {
    const raw = localStorage.getItem(AUDIO_POSITIONS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function loadSavedPosition(screenId: string): number {
  const map = readAudioPositions();
  const val = map[screenId];
  return typeof val === 'number' && Number.isFinite(val) && val > 0 ? val : 0;
}

function saveAudioPosition(screenId: string, seconds: number, duration: number): void {
  if (!Number.isFinite(duration) || duration <= 0) return;
  try {
    const map = readAudioPositions();
    if (duration - seconds < 3) {
      delete map[screenId];
    } else {
      map[screenId] = Math.max(0, Math.round(seconds * 100) / 100);
    }
    localStorage.setItem(AUDIO_POSITIONS_KEY, JSON.stringify(map));
  } catch {
    // ignore storage errors
  }
}

function clearSavedPosition(screenId: string): void {
  try {
    const map = readAudioPositions();
    if (screenId in map) {
      delete map[screenId];
      localStorage.setItem(AUDIO_POSITIONS_KEY, JSON.stringify(map));
    }
  } catch {
    // ignore storage errors
  }
}

/**
 * Master Template Props สำหรับ AudioPlayerBar
 * สามารถนำไปใช้ซ้ำใน Module 01 ถึง Module 10 โดยเชื่อมโยงกับ VoiceoverTrack และ Screen ID
 */
export interface MasterAudioPlayerBarProps {
  /** ข้อมูลเสียงบรรยายของหน้าจอ เช่น audioId, audioFile, duration, scripts */
  voiceover: VoiceoverTrack;
  /** รหัสหน้าจอปัจจุบัน เช่น M1L1-S01 หรือ M2L1-S01 */
  screenId: string;
  /** ระบุว่าเป็นหน้ากิจกรรม/แบบทดสอบ/Workshop หรือไม่ (แสดงป้ายกิจกรรม) */
  isQuizOrWorkshop?: boolean;
  /** ความยาวสำหรับโหมดพรีวิวเมื่อยังไม่มีไฟล์เสียง (วินาที) */
  previewDuration?: number;
  /** ค่าเริ่มต้นของการแสดงคำบรรยาย (CC) */
  defaultShowCaptions?: boolean;
  onCaptionsChange?: (show: boolean) => void;
  /** Callback รายงานเวลาปัจจุบันและความยาวเสียง (วินาที) สำหรับ sync แอนิเมชัน */
  onTimeUpdate?: (currentTime: number, duration: number) => void;
  /** Callback แจ้งสถานะการเล่นว่ากำลังเล่นอยู่หรือไม่ */
  onPlayStateChange?: (isPlaying: boolean) => void;
  /** Callback แจ้งภาษาเสียงที่ใช้งานจริง (th / en) และความยาวเสียงไทยอ้างอิง (วินาที) */
  onAudioLangChange?: (lang: 'th' | 'en', thaiDuration: number) => void;
  /** Callback แจ้งภาษาคำบรรยายที่ผู้ใช้เลือก (th / en) */
  onCaptionLangChange?: (lang: 'th' | 'en') => void;
  /** Callback เมื่อเสียงเล่นจบ (เรียกเมื่อเปิด Auto เท่านั้น หลังหน่วง ~0.6 วินาที) */
  onEnded?: () => void;
  /** ส่วนแสดงผลฝั่งซ้ายของแถบ Header ด้านบน (เช่น ชื่อหลักสูตร / Breadcrumbs) */
  leftSlot?: React.ReactNode;
  /** ส่วนแสดงผลฝั่งขวาของแถบ Header ด้านบน (เช่น สารบัญ / Resources / Progress) */
  rightSlot?: React.ReactNode;
}

/**
 * Master Template: AudioPlayerBar
 * แถบควบคุมเสียงและคำบรรยายส่วนกลางของแพลตฟอร์มการเรียนรู้ SPC Training
 * รองรับ:
 * - เล่น / หยุดชั่วคราว (Play/Pause)
 * - ปุ่มปิดเสียง / เปิดเสียง (Mute/Unmute)
 * - ตัวเลือกปรับระดับเสียง (Volume Slider + ปุ่มเพิ่ม-ลด + แสดงผลเปอร์เซ็นต์)
 * - เปิด/ปิด การเล่นเสียงอัตโนมัติ (เมื่อเปิด Auto และเสียงจบ จะเรียก onEnded หลังหน่วง ~0.6 วินาที)
 * - ปรับความเร็วเสียง (Speed 1x / 1.25x)
 * - สลับภาษาคำบรรยาย (TH / EN)
 * - เปิด/ปิด แถบคำบรรยาย (CC)
 * - บันทึกสถานะลงใน Local Storage เพื่อคงค่าข้ามหน้าและข้ามโมดูลอัตโนมัติ
 */
export const AudioPlayerBar: React.FC<MasterAudioPlayerBarProps> = ({
  voiceover,
  screenId,
  isQuizOrWorkshop = false,
  previewDuration,
  defaultShowCaptions = true,
  onCaptionsChange,
  onTimeUpdate,
  onPlayStateChange,
  onAudioLangChange,
  onCaptionLangChange,
  onEnded,
  leftSlot,
  rightSlot,
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playIntentRef = useRef(0);
  const dragRef = useRef<{ active: boolean; wasPlaying: boolean; lastWrite: number }>({
    active: false,
    wasPlaying: false,
    lastWrite: 0,
  });
  const lastSavedAtRef = useRef(0);
  const appliedResumeRef = useRef<string | null>(null);
  const loadedSrcRef = useRef<string>('');
  const pendingSwitchRef = useRef<{ active: boolean; shouldPlay: boolean }>({
    active: false,
    shouldPlay: false,
  });
  const thaiDurationRef = useRef<number>(parseDurationSeconds(voiceover?.duration));
  const prevScreenRef = useRef(screenId);
  const activeScreenRef = useRef(screenId);
  const errorCheckAbortRef = useRef<AbortController | null>(null);
  const endedTimerRef = useRef<number | null>(null);
  const onAudioLangChangeRef = useRef(onAudioLangChange);
  const onCaptionLangChangeRef = useRef(onCaptionLangChange);
  const onEndedRef = useRef(onEnded);
  onAudioLangChangeRef.current = onAudioLangChange;
  onCaptionLangChangeRef.current = onCaptionLangChange;
  onEndedRef.current = onEnded;
  activeScreenRef.current = screenId;

  const clearEndedTimer = () => {
    if (endedTimerRef.current !== null) {
      window.clearTimeout(endedTimerRef.current);
      endedTimerRef.current = null;
    }
  };
  const [playing, setPlaying] = useState(false);
  const [audioStatus, setAudioStatus] = useState<AudioStatus>(() =>
    voiceover?.audioFile ? 'loading' : 'missing'
  );
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [dragValue, setDragValue] = useState<number | null>(null);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [speed, setSpeed] = useState<1 | 1.25 | 1.5 | 2>(1);
  const [captionLang, setCaptionLang] = useState<'th' | 'en'>('th');
  const [fallbackScreenId, setFallbackScreenId] = useState<string | null>(null);
  const [showCaptions, setShowCaptions] = useState(true);
  const [autoPlay, setAutoPlay] = useState(true);
  const [volume, setVolume] = useState<number>(1);
  const [muted, setMuted] = useState<boolean>(false);
  const [hydrated, setHydrated] = useState(false);

  const enFallbackToTh = fallbackScreenId === screenId;
  const effectiveAudioLang: 'th' | 'en' = captionLang === 'en' && !enFallbackToTh ? 'en' : 'th';
  const positionKey = effectiveAudioLang === 'en' ? `${screenId}:en` : screenId;
  const resolvedAudioFile = deriveAudioFile(voiceover?.audioFile, effectiveAudioLang);
  const effectiveAudioLangRef = useRef(effectiveAudioLang);
  const positionKeyRef = useRef(positionKey);
  effectiveAudioLangRef.current = effectiveAudioLang;
  positionKeyRef.current = positionKey;

  if (prevScreenRef.current !== screenId) {
    prevScreenRef.current = screenId;
    pendingSwitchRef.current = { active: false, shouldPlay: false };
    thaiDurationRef.current = parseDurationSeconds(voiceover?.duration);
  }

  // โหลดค่ากำหนดของผู้เรียนจาก localStorage เมื่อเปิดหน้าจอ
  useEffect(() => {
    const saved = progressStore.load();
    setCaptionLang(saved.captionLang ?? 'th');
    const nextShow = saved.showCaptions ?? true;
    setShowCaptions(nextShow);
    onCaptionsChange?.(nextShow);
    setAutoPlay(saved.autoPlay ?? true);
    setSpeed(saved.audioSpeed ?? 1);
    const savedVolume = typeof saved.audioVolume === 'number' ? saved.audioVolume : 1;
    setVolume(Math.max(0, Math.min(1, savedVolume)));
    setMuted(typeof saved.audioMuted === 'boolean' ? saved.audioMuted : false);
    setHydrated(true);
  }, []);

  // ซิงค์ภาษาเสียงที่ใช้งานจริงให้ ScreenStage
  useEffect(() => {
    if (!hydrated) return;
    onAudioLangChangeRef.current?.(effectiveAudioLang, thaiDurationRef.current);
  }, [hydrated, effectiveAudioLang, screenId, voiceover?.duration]);

  // ซิงค์ภาษาคำบรรยาย (สำหรับสลับเนื้อหาบนจอ) ให้ ScreenStage
  useEffect(() => {
    onCaptionLangChangeRef.current?.(captionLang);
  }, [captionLang]);

  // ซิงค์ระดับเสียงและสถานะ Mute ไปยัง audioRef เมื่อมีการเปลี่ยนแปลง
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      audioRef.current.muted = muted;
      audioRef.current.playbackRate = speed;
    }
  }, [volume, muted, speed]);

  // ฟังก์ชันเริ่มเล่นเสียงอย่างปลอดภัยพร้อมจัดการ Autoplay Policy ของเบราว์เซอร์
  const startPlayback = (audioEl?: HTMLAudioElement | null) => {
    clearEndedTimer();
    const el = audioEl || audioRef.current;
    if (!el || !voiceover?.audioFile) return;

    el.playbackRate = speed;
    el.volume = volume;
    el.muted = muted;

    const intent = ++playIntentRef.current;
    const promise = el.play();

    promise
      .then(() => {
        if (playIntentRef.current === intent) {
          setPlaying(true);
          setAutoplayBlocked(false);
          onPlayStateChange?.(true);
        }
      })
      .catch((err: unknown) => {
        if (playIntentRef.current === intent) {
          setPlaying(false);
          onPlayStateChange?.(false);
          // หากเบราว์เซอร์บล็อก Autoplay เนื่องจากยังไม่มี User Gesture
          if (err instanceof Error && err.name === 'NotAllowedError') {
            setAutoplayBlocked(true);
          }
        }
      });
  };

  // ฟังก์ชันหยุดเล่นเสียงชั่วคราวแบบ synchronous (ป้องกัน race condition)
  const pausePlayback = () => {
    const el = audioRef.current;
    if (!el) return;
    playIntentRef.current++;
    pendingSwitchRef.current = { active: false, shouldPlay: false };
    el.pause();
    setPlaying(false);
    onPlayStateChange?.(false);
    if (audioStatus === 'ready' && Number.isFinite(el.duration) && el.duration > 0) {
      saveAudioPosition(positionKeyRef.current, el.currentTime, el.duration);
    }
  };

  const fallbackToThai = (el?: HTMLAudioElement | null) => {
    if (effectiveAudioLangRef.current !== 'en') return;
    const shouldPlay = pendingSwitchRef.current.active
      ? pendingSwitchRef.current.shouldPlay
      : playing || Boolean(el && !el.paused) || (appliedResumeRef.current === null && hydrated && autoPlay);
    playIntentRef.current++;
    if (el && !el.paused) {
      el.pause();
    }
    pendingSwitchRef.current = { active: true, shouldPlay };
    appliedResumeRef.current = null;
    setCurrentTime(0);
    setDuration(0);
    setAudioStatus('loading');
    setFallbackScreenId(screenId);
  };

  const applyMetadataAndResume = (el: HTMLAudioElement) => {
    if (!Number.isFinite(el.duration) || el.duration <= 0) return;
    const lang = effectiveAudioLangRef.current;
    if (lang === 'en' && el.duration < MIN_VALID_EN_DURATION_SEC) {
      fallbackToThai(el);
      return;
    }
    if (lang === 'th') {
      thaiDurationRef.current = el.duration;
      onAudioLangChangeRef.current?.('th', el.duration);
    } else {
      onAudioLangChangeRef.current?.('en', thaiDurationRef.current);
    }
    setDuration(el.duration);
    setAudioStatus('ready');

    const resumeToken = `${screenId}:${lang}`;
    if (appliedResumeRef.current !== resumeToken) {
      appliedResumeRef.current = resumeToken;
      if (pendingSwitchRef.current.active) {
        const { shouldPlay } = pendingSwitchRef.current;
        pendingSwitchRef.current = { active: false, shouldPlay: false };
        el.currentTime = 0;
        setCurrentTime(0);
        onTimeUpdate?.(0, el.duration);
        if (shouldPlay) {
          startPlayback(el);
        } else {
          el.pause();
          setPlaying(false);
          onPlayStateChange?.(false);
        }
        return;
      }

      const savedPos = loadSavedPosition(positionKeyRef.current);
      if (savedPos > 0 && savedPos < el.duration - 0.25) {
        el.currentTime = savedPos;
        setCurrentTime(savedPos);
        onTimeUpdate?.(savedPos, el.duration);
      }
      if (hydrated && autoPlay) {
        startPlayback(el);
      }
    }
  };

  // จัดการโหลดและเล่นเสียงเมื่อเปลี่ยนหน้าจอ เปลี่ยนภาษา หรือเมื่อ Hydrated สำเร็จ
  useEffect(() => {
    return () => clearEndedTimer();
  }, []);

  useEffect(() => {
    clearEndedTimer();
    if (!hydrated) return;
    playIntentRef.current++;
    dragRef.current.active = false;
    dragRef.current.wasPlaying = false;
    setDragValue(null);
    if (!pendingSwitchRef.current.active) {
      setPlaying(false);
    }
    setAutoplayBlocked(false);
    setCurrentTime(0);
    setDuration(0);
    appliedResumeRef.current = null;
    lastSavedAtRef.current = 0;
    errorCheckAbortRef.current?.abort();
    errorCheckAbortRef.current = null;

    if (!resolvedAudioFile) {
      loadedSrcRef.current = '';
      setAudioStatus('missing');
      return;
    }

    setAudioStatus('loading');

    const el = audioRef.current;
    if (el) {
      const targetUrl = withBase(resolvedAudioFile);
      const srcChanged = loadedSrcRef.current !== targetUrl;
      loadedSrcRef.current = targetUrl;
      el.playbackRate = speed;
      el.volume = volume;
      el.muted = muted;
      if (!srcChanged && el.readyState >= 1 && Number.isFinite(el.duration) && el.duration > 0) {
        applyMetadataAndResume(el);
      } else {
        el.load();
      }
    }
  }, [screenId, resolvedAudioFile, hydrated]);

  // บันทึกตำแหน่งเสียงเมื่อปิด/เปลี่ยนหน้า
  useEffect(() => {
    const handlePageHide = () => {
      const el = audioRef.current;
      if (el && audioStatus === 'ready' && Number.isFinite(el.duration) && el.duration > 0) {
        saveAudioPosition(positionKeyRef.current, el.currentTime, el.duration);
      }
    };
    window.addEventListener('pagehide', handlePageHide);
    return () => window.removeEventListener('pagehide', handlePageHide);
  }, [screenId, positionKey, audioStatus]);

  // ปลดล็อกเสียงอัตโนมัติทันทีเมื่อผู้ใช้แตะหรือคลิกที่ใดก็ได้บนหน้าจอ (ยกเว้นแถบ seek)
  useEffect(() => {
    if (!autoplayBlocked || !autoPlay) return;

    const handleUnlockInteraction = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-seek-row="true"]')) return;

      window.removeEventListener('pointerdown', handleUnlockInteraction, { capture: true });
      window.removeEventListener('keydown', handleUnlockInteraction, { capture: true });

      if (audioRef.current && audioRef.current.paused) {
        startPlayback(audioRef.current);
      }
    };

    window.addEventListener('pointerdown', handleUnlockInteraction, { capture: true });
    window.addEventListener('keydown', handleUnlockInteraction, { capture: true });

    return () => {
      window.removeEventListener('pointerdown', handleUnlockInteraction, { capture: true });
      window.removeEventListener('keydown', handleUnlockInteraction, { capture: true });
    };
  }, [autoplayBlocked, autoPlay, speed, volume, muted]);

  const isPreviewMode = Boolean(previewDuration && previewDuration > 0 && (audioStatus === 'missing' || audioStatus === 'error'));
  const onTimeUpdateRef = useRef(onTimeUpdate);
  const onPlayStateChangeRef = useRef(onPlayStateChange);
  onTimeUpdateRef.current = onTimeUpdate;
  onPlayStateChangeRef.current = onPlayStateChange;
  const previewBaseTimeRef = useRef(0);
  const previewStartTsRef = useRef(0);

  // Virtual preview clock when audio is missing/404 (never starts by autoplay)
  useEffect(() => {
    if (!isPreviewMode || !previewDuration) return;
    setDuration(previewDuration);
    if (!playing) return;
    previewBaseTimeRef.current = currentTime;
    previewStartTsRef.current = performance.now();
    let rafId = 0;
    const tick = (now: number) => {
      const elapsed = ((now - previewStartTsRef.current) / 1000) * speed;
      const next = Math.min(previewDuration, +(previewBaseTimeRef.current + elapsed).toFixed(2));
      setCurrentTime(next);
      onTimeUpdateRef.current?.(next, previewDuration);
      if (next >= previewDuration) {
        setPlaying(false);
        onPlayStateChangeRef.current?.(false);
        return;
      }
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isPreviewMode, previewDuration, playing, speed]);

  const togglePlay = () => {
    if (isPreviewMode && previewDuration) {
      if (!playing && currentTime >= previewDuration - 0.05) {
        previewBaseTimeRef.current = 0;
        previewStartTsRef.current = performance.now();
        setCurrentTime(0);
        onTimeUpdateRef.current?.(0, previewDuration);
      }
      const next = !playing;
      setPlaying(next);
      onPlayStateChangeRef.current?.(next);
      return;
    }
    if (audioStatus !== 'ready' || !audioRef.current) return;
    if (playing) {
      pausePlayback();
    } else {
      startPlayback(audioRef.current);
    }
  };

  const handleSeekStart = () => {
    clearEndedTimer();
    if (dragRef.current.active) return;
    if (isPreviewMode) {
      dragRef.current.active = true;
      dragRef.current.wasPlaying = playing;
      if (playing) {
        setPlaying(false);
        onPlayStateChangeRef.current?.(false);
      }
      return;
    }
    const el = audioRef.current;
    if (!el || audioStatus !== 'ready') return;
    dragRef.current.active = true;
    dragRef.current.wasPlaying = !el.paused;
    if (!el.paused) {
      playIntentRef.current++;
      el.pause();
    }
  };

  const handleSeekInput = (val: number) => {
    clearEndedTimer();
    if (isPreviewMode && previewDuration) {
      const target = Math.max(0, Math.min(previewDuration, val));
      previewBaseTimeRef.current = target;
      previewStartTsRef.current = performance.now();
      setCurrentTime(target);
      onTimeUpdateRef.current?.(target, previewDuration);
      return;
    }
    const el = audioRef.current;
    if (!el || audioStatus !== 'ready') return;
    if (!dragRef.current.active) {
      const dur = Number.isFinite(el.duration) ? el.duration : duration;
      const target = Math.max(0, Math.min(dur, val));
      el.currentTime = target;
      setCurrentTime(target);
      onTimeUpdate?.(target, dur);
      saveAudioPosition(positionKeyRef.current, target, dur);
      return;
    }
    setDragValue(val);
    const now = performance.now();
    if (now - dragRef.current.lastWrite >= 100) {
      dragRef.current.lastWrite = now;
      el.currentTime = val;
      onTimeUpdate?.(val, el.duration || 0);
    }
  };

  const handleSeekEnd = (val: number) => {
    clearEndedTimer();
    if (isPreviewMode && previewDuration) {
      const target = Math.max(0, Math.min(previewDuration, val));
      const wasPlaying = dragRef.current.wasPlaying;
      dragRef.current.active = false;
      dragRef.current.wasPlaying = false;
      setDragValue(null);
      previewBaseTimeRef.current = target;
      previewStartTsRef.current = performance.now();
      setCurrentTime(target);
      onTimeUpdateRef.current?.(target, previewDuration);
      if (wasPlaying && target < previewDuration - 0.25) {
        setPlaying(true);
        onPlayStateChangeRef.current?.(true);
      }
      return;
    }
    const el = audioRef.current;
    if (!el || audioStatus !== 'ready') return;
    const dur = Number.isFinite(el.duration) ? el.duration : duration;
    const target = Math.max(0, Math.min(dur, val));
    const wasPlaying = dragRef.current.wasPlaying;
    dragRef.current.active = false;
    dragRef.current.wasPlaying = false;
    setDragValue(null);

    el.currentTime = target;
    setCurrentTime(target);
    onTimeUpdate?.(target, dur);
    saveAudioPosition(positionKeyRef.current, target, dur);

    if (wasPlaying && target < dur - 0.25) {
      startPlayback(el);
    } else if (wasPlaying) {
      setPlaying(false);
      onPlayStateChange?.(false);
    }
  };

  const handleRetry = () => {
    const el = audioRef.current;
    if (!el || !voiceover?.audioFile) return;
    setFallbackScreenId(null);
    appliedResumeRef.current = null;
    loadedSrcRef.current = '';
    setAudioStatus('loading');
    el.load();
  };

  const handleSeekStep = (deltaSeconds: number) => {
    clearEndedTimer();
    if (isPreviewMode && previewDuration) {
      const target = Math.max(0, Math.min(previewDuration, currentTime + deltaSeconds));
      previewBaseTimeRef.current = target;
      previewStartTsRef.current = performance.now();
      setCurrentTime(target);
      onTimeUpdateRef.current?.(target, previewDuration);
      return;
    }
    const el = audioRef.current;
    if (!el || audioStatus !== 'ready') return;
    const dur = Number.isFinite(el.duration) ? el.duration : duration;
    const target = Math.max(0, Math.min(dur, el.currentTime + deltaSeconds));
    el.currentTime = target;
    setCurrentTime(target);
    onTimeUpdate?.(target, dur);
    saveAudioPosition(positionKeyRef.current, target, dur);
  };

  const handleRestart = () => {
    clearEndedTimer();
    if (isPreviewMode && previewDuration) {
      previewBaseTimeRef.current = 0;
      previewStartTsRef.current = performance.now();
      setCurrentTime(0);
      onTimeUpdateRef.current?.(0, previewDuration);
      return;
    }
    const el = audioRef.current;
    clearSavedPosition(positionKeyRef.current);
    if (!el) return;
    el.currentTime = 0;
    setCurrentTime(0);
    onTimeUpdate?.(0, el.duration || 0);
  };

  /**
   * ปุ่มเปิด-ปิดเสียง (Mute / Unmute)
   */
  const handleToggleMute = () => {
    const nextMuted = !muted;
    let nextVolume = volume;

    // ถ้ากดปลด Mute แต่เสียงอยู่ที่ 0 ให้ปรับกลับขึ้นมาที่ 80% (0.8) เพื่อให้มีเสียงทันที
    if (!nextMuted && volume === 0) {
      nextVolume = 0.8;
      setVolume(nextVolume);
    }

    setMuted(nextMuted);

    if (audioRef.current) {
      audioRef.current.muted = nextMuted;
      audioRef.current.volume = nextVolume;
    }

    progressStore.save({ audioMuted: nextMuted, audioVolume: nextVolume });
  };

  /**
   * ปรับระดับเสียงจาก Slider (0.0 ถึง 1.0)
   */
  const handleVolumeChange = (newVol: number) => {
    const clamped = Math.max(0, Math.min(1, Math.round(newVol * 100) / 100));
    setVolume(clamped);

    // หากลดเสียงจนถึง 0 ให้ปรับเป็นสถานะ Mute โดยอัตโนมัติ
    // หากเลื่อนเพิ่มเสียงจาก 0 ขึ้นมา ให้ปลด Mute อัตโนมัติ
    const shouldMute = clamped === 0;
    setMuted(shouldMute);

    if (audioRef.current) {
      audioRef.current.volume = clamped;
      audioRef.current.muted = shouldMute;
    }

    progressStore.save({ audioVolume: clamped, audioMuted: shouldMute });
  };

  /**
   * ปรับระดับเสียงทีละ Step (+/- 10%)
   */
  const handleVolumeStep = (delta: number) => {
    handleVolumeChange(volume + delta);
  };

  const handleSpeedToggle = () => {
    const idx = SPEEDS.indexOf(speed);
    const nextSpeed = SPEEDS[(idx + 1) % SPEEDS.length];
    setSpeed(nextSpeed);
    if (audioRef.current) {
      audioRef.current.playbackRate = nextSpeed;
    }
    progressStore.save({ audioSpeed: nextSpeed });
  };

  const handleLangToggle = () => {
    const nextLang: 'th' | 'en' = captionLang === 'th' ? 'en' : 'th';
    const el = audioRef.current;
    if (
      !pendingSwitchRef.current.active &&
      el &&
      audioStatus === 'ready' &&
      Number.isFinite(el.duration) &&
      el.duration > 0
    ) {
      saveAudioPosition(positionKeyRef.current, el.currentTime, el.duration);
    }
    const shouldPlay = pendingSwitchRef.current.active
      ? pendingSwitchRef.current.shouldPlay
      : playing || Boolean(el && !el.paused);
    const nextResolvedFile = deriveAudioFile(voiceover?.audioFile, nextLang);
    playIntentRef.current++;
    setFallbackScreenId(null);
    setCaptionLang(nextLang);
    progressStore.save({ captionLang: nextLang });

    if (nextResolvedFile === resolvedAudioFile && el) {
      pendingSwitchRef.current = { active: false, shouldPlay: false };
      el.currentTime = 0;
      setCurrentTime(0);
      onTimeUpdate?.(0, el.duration || 0);
      if (shouldPlay) {
        startPlayback(el);
      } else {
        el.pause();
        setPlaying(false);
        onPlayStateChange?.(false);
      }
      return;
    }

    if (el && !el.paused) {
      el.pause();
    }
    pendingSwitchRef.current = { active: true, shouldPlay };
  };

  const handleCaptionsToggle = () => {
    const nextShow = !showCaptions;
    setShowCaptions(nextShow);
    onCaptionsChange?.(nextShow);
    progressStore.save({ showCaptions: nextShow });
  };

  const handleAutoPlayToggle = () => {
    const nextAuto = !autoPlay;
    if (!nextAuto) {
      clearEndedTimer();
    }
    setAutoPlay(nextAuto);
    progressStore.save({ autoPlay: nextAuto });
  };

  const handleEnded = () => {
    setPlaying(false);
    onPlayStateChange?.(false);
    clearSavedPosition(positionKeyRef.current);
    clearEndedTimer();
    if (autoPlay && onEndedRef.current) {
      const endedScreenId = activeScreenRef.current;
      endedTimerRef.current = window.setTimeout(() => {
        endedTimerRef.current = null;
        if (!window.location.pathname.includes(endedScreenId)) return;
        onEndedRef.current?.();
      }, 600);
    }
  };

  const cueRatios = effectiveAudioLang === 'en' ? [] : getAudioCueRatios(screenId, duration);
  const displayTime = dragValue ?? currentTime;

  const captionText =
    captionLang === 'th' ? voiceover?.displayScriptTh || voiceover?.ttsCleanTh : voiceover?.enReference;

  // เลือกระดับความดังสำหรับคำนวณไอคอน (0 หากโดน Mute)
  const effectiveVolume = muted ? 0 : volume;

  return (
    <header className="shrink-0 z-30 border-b border-slate-200 bg-white">
      {voiceover?.audioFile && (
        <audio
          ref={audioRef}
          src={hydrated && resolvedAudioFile ? withBase(resolvedAudioFile) : undefined}
          onEnded={handleEnded}
          onLoadedMetadata={(e) => applyMetadataAndResume(e.currentTarget)}
          onTimeUpdate={(e) => {
            const t = e.currentTarget.currentTime;
            const dur = e.currentTarget.duration || 0;
            if (!dragRef.current.active) {
              setCurrentTime(t);
            }
            onTimeUpdate?.(t, dur);
            const now = performance.now();
            if (audioStatus === 'ready' && dur > 0 && now - lastSavedAtRef.current >= 5000) {
              lastSavedAtRef.current = now;
              saveAudioPosition(positionKeyRef.current, t, dur);
            }
          }}
          onSeeked={(e) => {
            const t = e.currentTarget.currentTime;
            const dur = e.currentTarget.duration || 0;
            if (!dragRef.current.active) {
              setCurrentTime(t);
            }
            onTimeUpdate?.(t, dur);
          }}
          onPlay={() => {
            clearEndedTimer();
            setPlaying(true);
            setAutoplayBlocked(false);
            onPlayStateChange?.(true);
          }}
          onPause={() => {
            if (!dragRef.current.active && !pendingSwitchRef.current.active) {
              setPlaying(false);
              onPlayStateChange?.(false);
            }
          }}
          onError={(e) => {
            const el = e.currentTarget;
            if (effectiveAudioLangRef.current === 'en') {
              fallbackToThai(el);
              return;
            }
            if (Number.isFinite(el.duration) && el.duration > 0 && el.currentTime > 0) {
              saveAudioPosition(positionKeyRef.current, el.currentTime, el.duration);
            }
            dragRef.current.active = false;
            dragRef.current.wasPlaying = false;
            pendingSwitchRef.current = { active: false, shouldPlay: false };
            setDragValue(null);
            setAudioStatus('loading');
            setDuration(0);
            setPlaying(false);
            onPlayStateChange?.(false);

            if (!voiceover?.audioFile) {
              setAudioStatus('missing');
              return;
            }

            errorCheckAbortRef.current?.abort();
            const controller = new AbortController();
            errorCheckAbortRef.current = controller;
            const targetScreen = screenId;
            const url = withBase(voiceover.audioFile);

            fetch(url, { method: 'HEAD', cache: 'no-store', signal: controller.signal })
              .then((res) => {
                if (controller.signal.aborted || activeScreenRef.current !== targetScreen) return;
                setAudioStatus((prev) => (prev === 'ready' ? prev : res.status === 404 ? 'missing' : 'error'));
              })
              .catch(() => {
                if (controller.signal.aborted || activeScreenRef.current !== targetScreen) return;
                setAudioStatus((prev) => (prev === 'ready' ? prev : 'error'));
              });
          }}
          onCanPlay={(e) => {
            if (audioStatus !== 'ready' && Number.isFinite(e.currentTarget.duration) && e.currentTarget.duration > 0) {
              applyMetadataAndResume(e.currentTarget);
            }
          }}
          preload="auto"
        />
      )}

      {/* Row 1: Course & Topic Navigation Bar (Left) + Tools/Drawers (Right) */}
      <div className="flex h-12 w-full items-center justify-between gap-3 overflow-hidden [contain:paint] border-b border-slate-100 px-4 sm:px-6">
        {/* Left: Course & Full Topic Breadcrumb */}
        <div className="flex items-center min-w-0 flex-1">{leftSlot}</div>

        {/* Right: Progress & Drawers (สารบัญ, Resources) */}
        <div className="flex items-center gap-2 shrink-0">{rightSlot}</div>
      </div>

      {/* Row 2: Master Audio Playback & Narration Toolbar */}
      <div className="flex h-9 w-full items-center justify-center bg-white px-2 sm:px-4 text-slate-900 shadow-inner overflow-x-auto scrollbar-none">
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Play / Pause Toggle Button */}
          <button
            type="button"
            onClick={togglePlay}
            disabled={audioStatus !== 'ready' && !isPreviewMode}
            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-slate-900 transition ${
              autoplayBlocked
                ? 'bg-amber-500 hover:bg-amber-400 ring-2 ring-amber-300 animate-pulse'
                : 'bg-sky-600 hover:bg-sky-500'
            } disabled:opacity-40`}
            aria-label={playing ? 'Pause narration' : 'Play narration'}
            title={
              autoplayBlocked
                ? uiT('เบราว์เซอร์รอการคลิก — กดตรงนี้หรือคลิกบนหน้าจอเพื่อเริ่มฟังเสียง')
                : playing
                ? uiT('หยุดชั่วคราว (Pause)')
                : uiT('เล่นเสียงบรรยาย (Play)')
            }
          >
            {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3 ml-0.5" />}
          </button>
          {isPreviewMode && (
            <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-bold shrink-0">
              {uiT('พรีวิว')}
            </span>
          )}

          {/* Autoplay Blocked Hint Badge */}
          {autoplayBlocked && (
            <button
              type="button"
              onClick={togglePlay}
              className="flex items-center gap-1 rounded bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold text-amber-700 border border-amber-500/40 animate-pulse shrink-0 cursor-pointer hover:bg-amber-500/30 transition"
              title={uiT('คลิกเพื่อเริ่มฟังเสียงบรรยาย')}
            >
              <span>{uiT('🔊 คลิกเพื่อเปิดเสียง')}</span>
            </button>
          )}

          {/* Audio Track Badge */}
          <div className="flex items-center gap-1.5 px-1 text-[11px] font-bold text-slate-900 shrink-0">
            <span className="text-slate-500 font-normal" data-testid="audio-duration-label">
              ({duration > 0 ? `${Math.round(duration)} sec` : voiceover?.duration})
            </span>
            {isQuizOrWorkshop && (
              <span className="hidden md:inline rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700">
                {uiT('กิจกรรม (รอผู้เรียนกดถัดไป)')}
              </span>
            )}
          </div>

          <span className="h-3.5 w-px bg-slate-200 mx-0.5" />

          {/* Master Volume Controls: Mute Toggle + Volume Option (Slider + % + Step +/-) */}
          <div className="flex items-center gap-1 rounded border border-slate-300 bg-slate-100/95 px-1.5 py-0.5 shrink-0">
            {/* ปุ่ม Mute / Unmute */}
            <button
              type="button"
              onClick={handleToggleMute}
              title={effectiveVolume === 0 ? uiT('เปิดเสียง (Unmute)') : uiT('ปิดเสียง (Mute)')}
              className={`flex h-5 w-5 items-center justify-center rounded transition ${
                effectiveVolume === 0
                  ? 'bg-rose-950/80 text-rose-600 hover:bg-rose-800'
                  : 'text-sky-700 hover:bg-slate-200'
              }`}
              aria-label={effectiveVolume === 0 ? uiT('เปิดเสียง (Unmute)') : uiT('ปิดเสียง (Mute)')}
            >
              {effectiveVolume === 0 ? (
                <VolumeX className="h-3.5 w-3.5" />
              ) : effectiveVolume < 0.5 ? (
                <Volume1 className="h-3.5 w-3.5" />
              ) : (
                <Volume2 className="h-3.5 w-3.5" />
              )}
            </button>

            {/* ปุ่มลดเสียง (-) ทีละ 10% */}
            <button
              type="button"
              onClick={() => handleVolumeStep(-0.1)}
              title={uiT('ลดเสียง 10%')}
              disabled={effectiveVolume <= 0}
              className="hidden sm:flex h-4 w-4 items-center justify-center rounded text-slate-500 hover:bg-slate-200 hover:text-white disabled:opacity-30 transition"
              aria-label={uiT('ลดระดับเสียง')}
            >
              <Minus className="h-2.5 w-2.5" />
            </button>

            {/* แถบเลื่อนปรับระดับเสียง (Volume Slider) */}
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={effectiveVolume}
              onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
              title={effectiveVolume === 0 ? uiT('ปรับระดับเสียง: ปิดเสียง (Muted)') : uiT('ปรับระดับเสียง: {0}%', Math.round(volume * 100))}
              aria-label={uiT('แถบปรับระดับเสียง')}
              className="h-1.5 w-12 sm:w-16 accent-sky-400 bg-slate-200 rounded-lg cursor-pointer"
            />

            {/* ตัวเลขเปอร์เซ็นต์ระดับเสียง */}
            <span className="font-mono text-[10px] font-bold text-slate-700 w-7 text-right select-none">
              {effectiveVolume === 0 ? '0%' : `${Math.round(volume * 100)}%`}
            </span>

            {/* ปุ่มเพิ่มเสียง (+) ทีละ 10% */}
            <button
              type="button"
              onClick={() => handleVolumeStep(0.1)}
              title={uiT('เพิ่มเสียง 10%')}
              disabled={effectiveVolume >= 1}
              className="hidden sm:flex h-4 w-4 items-center justify-center rounded text-slate-500 hover:bg-slate-200 hover:text-white disabled:opacity-30 transition"
              aria-label={uiT('เพิ่มระดับเสียง')}
            >
              <Plus className="h-2.5 w-2.5" />
            </button>
          </div>

          <span className="h-3.5 w-px bg-slate-200 mx-0.5" />

          {/* Auto Play Toggle */}
          <button
            type="button"
            onClick={handleAutoPlayToggle}
            title={uiT('เปิด: เสียงจบแล้วไปหน้าถัดไปเอง (ยกเว้นหน้ากิจกรรม) · ปิด: ไม่เปลี่ยนหน้าให้')}
            className={`flex h-6 items-center gap-1 rounded border px-2 text-[11px] font-bold shrink-0 transition ${
              autoPlay
                ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                : 'border-slate-300 bg-slate-100 text-slate-500'
            }`}
          >
            <FastForward className="h-3 w-3" />
            <span>Auto {autoPlay ? 'ON' : 'OFF'}</span>
          </button>

          {/* Narration Speed Toggle */}
          <button
            type="button"
            onClick={handleSpeedToggle}
            title={uiT('ปรับความเร็วการเล่นเสียง (1x / 1.25x / 1.5x / 2x)')}
            className="flex h-6 items-center rounded border border-slate-300 bg-slate-100 px-2 text-[11px] font-bold text-slate-800 hover:bg-slate-200 shrink-0"
          >
            {speed}x
          </button>

          {/* Caption Language Toggle (TH / EN) */}
          <button
            type="button"
            onClick={handleLangToggle}
            title={uiT('สลับภาษาคำบรรยาย (TH / EN) — จำค่าทุกหน้า')}
            className="flex h-6 items-center rounded border border-slate-300 bg-slate-100 px-2 text-[11px] font-bold text-sky-700 hover:bg-slate-200 shrink-0"
          >
            {captionLang.toUpperCase()}
          </button>

          {/* Closed Captions (CC) Show/Hide Toggle */}
          <button
            type="button"
            onClick={handleCaptionsToggle}
            title={uiT('เปิด/ปิด คำบรรยาย (CC) — จำค่าทุกหน้า')}
            className={`flex h-6 items-center gap-1 rounded border px-2 text-[11px] font-bold shrink-0 transition ${
              showCaptions
                ? 'border-sky-500 bg-sky-50 text-sky-700'
                : 'border-slate-300 bg-slate-100 text-slate-500'
            }`}
          >
            <Subtitles className="h-3 w-3" />
            <span>CC {showCaptions ? 'ON' : 'OFF'}</span>
          </button>
        </div>
      </div>

      {/* Seek Bar Row (above caption strip) */}
      <SeekBar
        currentTime={displayTime}
        duration={isPreviewMode && previewDuration ? previewDuration : duration}
        status={audioStatus}
        isPreview={isPreviewMode}
        cueRatios={cueRatios}
        onSeekStart={handleSeekStart}
        onSeekInput={handleSeekInput}
        onSeekEnd={handleSeekEnd}
        onStep={handleSeekStep}
        onTogglePlay={togglePlay}
        onRestart={handleRestart}
        onRetry={handleRetry}
      />

      {/* Row 3: Caption Strip Directly Below Top Bar */}
      {showCaptions && captionText && (
        <div data-testid="cc-strip" className="border-t border-slate-200 bg-white/95 px-4 py-1.5 text-center text-xs sm:text-sm text-sky-700 leading-snug">
          <InlineMarkdown text={captionText} />
        </div>
      )}
    </header>
  );
};
