import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, Database, Layers, ListChecks, X } from 'lucide-react';
import type { ModulePayload, ScreenItem } from '../lib/types';
import { LanguageProvider } from '../lib/langContext';
import { setUiLang, uiT } from '../lib/uiI18n';
import { getProgressStore } from '../lib/storage';
import { InlineMarkdown, MarkdownContent } from './MarkdownContent';
import { AssetViewer } from './visuals/AssetViewer';
import { AstM4018WorkshopAnimation } from './visuals/Module4Visuals';
import type { WorkshopRow } from './visuals/WorkshopAnimation';
import { Batch2Layout, BATCH2_LAYOUT_SCREENS } from './Batch2Layouts';
import { FishboneDiagram } from './visuals/FishboneDiagram';
import {
  InteractiveRouter,
  KC_SCREEN_LESSONS,
  EXAM_SCREEN_IDS,
  PHASE2_SIMULATOR_SCREENS,
  SIM_SET1_SCREENS,
} from './interactives/InteractiveRouter';
import { OutlierMeanMedianLab } from './interactives/OutlierMeanMedianLab';
import { ZScoreCalculator } from './interactives/ZScoreCalculator';
import { AudioPlayerBar } from './AudioPlayerBar';

const STAGE_W = 1280;
const STAGE_H = 720;
import { withBase } from '../lib/base';
import { stepAt } from '../lib/audioCueTimes';
import { ScenePlayer } from './scenes/ScenePlayer';
import { plainTitle } from '../lib/title';
import {
  ModeVisualCard,
  DispersionUnifiedCard,
  Workshop2DataPreview,
  HistogramChart,
  BoxPlotChart,
  ParetoChart,
  ScatterPlotChart,
  RunChart,
} from './visuals/InteractiveLessonVisuals';

interface Props {
  screen: ScreenItem;
  moduleData: ModulePayload;
}

// Screens that have an interactive component rendered by InteractiveRouter
const INTERACTIVE_SCREENS = new Set([
  'M1L1-S03',
  'M1L1-S04',
  'M1L1-S06',
  'M1L2-S04',
  'M1L2-S06',
  'M1L3-S01',
  'M1L3-S06',
  'M1L3-S07',
  'M1L4-S07',
  'M1L4-S08',
  'M2L1-S04',
  'M2L1-S05',
  'M2L2-S01',
  'M2L2-S05',
  'M2L2-S06',
  'M2L3-S03',
  'M2L3-S07',
  'M2L3-S08',
  'M2L3-S09',
  'M2L4-S05',
  'M2L4-S06',
  'M2L4-S08',
  // Module 4: simulators (M4L4-S06 is pause-only: its animation renders on one slide)
  'M4L2-S04',
  'M4L3-S07',
  'M4L3-S08',
  'M4L4-S05',
  // M3 / M5: phase-2 simulators set 1 (theory slide + lab slide)
  ...SIM_SET1_SCREENS,
  // Module 10: case dashboards (spec 33)
  'M10L1-S05', 'M10L2-S04', 'M10L3-S04', 'M10L4-S04',
  // Module 6: simulators (spec 34)
  'M6L1-S07', 'M6L2-S06', 'M6L3-S04', 'M6L4-S01', 'M6L4-S04',
  // Module 9: simulators (spec 35)
  'M9L1-S04', 'M9L2-S06', 'M9L3-S05', 'M9L4-S03',
  // Module 7: simulators (spec 36)
  'M7L1-S04', 'M7L1-S05', 'M7L2-S05', 'M7L3-S04', 'M7L4-S04', 'M7L4-S06',
  // Module 8: simulators (spec 37)
  'M8L1-S05', 'M8L2-S05', 'M8L2-S06', 'M8L3-S05', 'M8L4-S04', 'M8L4-S06',
  // M3–M10: Knowledge Check & Final Exam
  ...Object.keys(KC_SCREEN_LESSONS),
  ...Object.keys(EXAM_SCREEN_IDS),
]);

// REVIEW batch 3: theory text + simulator merged into one continuously scrolling page
const SINGLE_PAGE_LAB_SCREENS = new Set(['M3L2-S04', 'M3L3-S06', 'M3L4-S06', 'M4L3-S08', 'M4L4-S05']);

// U6 (2026-12-15): M7 simulator screens merged into a single page (content + simulator together)
const M7_SINGLE_PAGE_SCREENS = new Set([
  'M7L1-S04',
  'M7L1-S05',
  'M7L2-S05',
  'M7L3-S04',
  'M7L4-S04',
  'M7L4-S06',
]);

// Screens that have 2 separate interactive steps
const TWO_STEP_INTERACTIVE_SCREENS = new Set(['M1L3-S06', 'M1L4-S07']);

// Workshop and Quiz/Assessment screens where auto-advance to the next screen pauses for user action
const PAUSE_AUTO_ADVANCE_SCREENS = new Set([
  'M1L1-S06', // KC-M1-L1
  'M1L2-S04', // Workshop 1
  'M1L2-S06', // KC-M1-L2
  'M1L3-S02', // Median screen + Outlier lab (InteractiveRouter)
  'M10L1-S05', 'M10L2-S04', 'M10L3-S04', 'M10L4-S04',
  'M1L3-S06', // Simulator & Match Game Workshop
  'M1L3-S07', // KC-M1-L3
  'M1L4-S07', // Workshop 2
  'M1L4-S08', // Final Exam
  'M2L1-S04', // Classifier & Deming Funnel Lab
  'M2L1-S05', // KC-M2-L1
  'M2L2-S01', // Interactive FPY Simulator
  'M2L2-S05', // FPY & Random Sampling Simulator
  'M2L2-S06', // KC-M2-L2
  'M2L3-S03', // Z-Score Calculator
  'M2L3-S07', // Distribution Explorer
  'M2L3-S08', // Distribution Selection Matrix
  'M2L3-S09', // KC-M2-L3
  'M2L4-S05', // CLT Simulator
  'M2L4-S06', // CTQ Bore Analyzer Workshop
  'M2L4-S08', // Final Exam M2
  // Module 4: interactive labs
  'M4L2-S04', // VOP-Inside-VOC Explorer
  'M4L3-S07', // Cp vs Cpk Playground
  'M4L3-S08', // Capability Diagnostic Match
  'M4L4-S05', // Release Gate Simulator
  'M4L4-S06', // Workshop & Solution Animation
  // M3 / M5: phase-2 simulators set 1
  ...SIM_SET1_SCREENS,
  // Module 6: simulators (spec 34)
  'M6L1-S07', 'M6L2-S06', 'M6L3-S04', 'M6L4-S01', 'M6L4-S04',
  // Module 9: simulators (spec 35)
  'M9L1-S04', 'M9L2-S06', 'M9L3-S05', 'M9L4-S03',
  // Module 7: simulators (spec 36)
  'M7L1-S04', 'M7L1-S05', 'M7L2-S05', 'M7L3-S04', 'M7L4-S04', 'M7L4-S06',
  // Module 8: simulators (spec 37)
  'M8L1-S05', 'M8L2-S05', 'M8L2-S06', 'M8L3-S05', 'M8L4-S04', 'M8L4-S06',
  // M3–M10: Knowledge Check & Final Exam
  ...Object.keys(KC_SCREEN_LESSONS),
  ...Object.keys(EXAM_SCREEN_IDS),
]);

const PURE_INTERACTIVE_SCREENS = new Set([
  'M1L1-S06',
  'M1L2-S04',
  'M1L2-S06',
  'M1L3-S07',
  'M1L4-S08',
  'M2L1-S04',
  'M2L1-S05',
  'M2L2-S05',
  'M2L2-S06',
  'M2L3-S07',
  'M2L3-S08',
  'M2L3-S09',
  'M2L4-S05',
  'M2L4-S06',
  'M2L4-S08',
  // M3–M10: Knowledge Check & Final Exam
  ...Object.keys(KC_SCREEN_LESSONS),
  ...Object.keys(EXAM_SCREEN_IDS),
]);

// Screens that actually render a visible asset in AssetViewer
const VISIBLE_ASSET_IDS = new Set([
  'AST-M1-001',
  'AST-M1-002',
  'AST-M1-003',
  'AST-M1-006',
  'AST-M1-007',
  'AST-M1-010',
  'AST-M1-016',
  'AST-M1-018',
  'AST-M2-001',
  'AST-M2-002',
  'AST-M2-003',
  'AST-M2-006',
  'AST-M2-007',
  'AST-M2-008',
  'AST-M2-009',
  'AST-M2-010',
  'AST-M2-012',
  'AST-M2-015',
  'AST-M2-016',
  'AST-M2-017',
  'AST-M2-018',
  'AST-M2-019',
  // Module 4
  'AST-M4-001',
  'AST-M4-002',
  'AST-M4-003',
  'AST-M4-004',
  'AST-M4-005',
  'AST-M4-006',
  'AST-M4-007',
  'AST-M4-008',
  'AST-M4-009',
  'AST-M4-010',
  'AST-M4-011',
  'AST-M4-012',
  'AST-M4-013',
  'AST-M4-014',
  'AST-M4-015',
  'AST-M4-016',
  'AST-M4-017',
  'AST-M4-018',
  // PILOT-VISUALS-2026-12-05 (static SVG)
  'AST-M5-005',
  'AST-M5-006',
  'AST-M5-007',
  'AST-M5-010',
  'AST-M5-011',
  'AST-M5-015',
  'AST-M5-001',
  'AST-M5-002',
  'AST-M5-003',
  'AST-M5-004',
  'AST-M5-008',
  'AST-M5-009',
  'AST-M5-012',
  'AST-M5-013',
  'AST-M5-014',
  'AST-M5-016',
  'AST-M5-017',
  'AST-M5-018',
  'AST-M5-019',
  'AST-M6-003',
  'AST-M6-004',
  // M3-VISUALS-2026-12-05 (AST-M3-004 intentionally not listed)
  'AST-M3-001',
  'AST-M3-002',
  'AST-M3-003',
  'AST-M3-005',
  'AST-M3-006',
  'AST-M3-007',
  'AST-M3-008',
  'AST-M3-009',
  'AST-M3-010',
  'AST-M3-011',
  'AST-M3-012',
  'AST-M3-013',
  'AST-M3-014',
  'AST-M3-015',
  'AST-M3-016',
  'AST-M3-017',
  'AST-M3-018',
  // M6-VISUALS-2026-12-05 (AST-M6-003/004 already listed above — not repeated)
  'AST-M6-001',
  'AST-M6-002',
  'AST-M6-005',
  'AST-M6-006',
  'AST-M6-007',
  'AST-M6-008',
  'AST-M6-009',
  'AST-M6-010',
  'AST-M6-011',
  'AST-M6-012',
  'AST-M6-013',
  'AST-M6-014',
  'AST-M6-015',
  'AST-M6-016',
  'AST-M6-017',
  'AST-M6-018',
  'AST-M6-019',
  // M7-VISUALS-2026-12-05
  ...Array.from({ length: 17 }, (_, i) => `AST-M7-${String(i + 1).padStart(3, '0')}`),
  // M8-VISUALS-2026-12-05
  ...Array.from({ length: 18 }, (_, i) => `AST-M8-${String(i + 1).padStart(3, '0')}`),
  // M9-VISUALS-2026-12-05
  ...Array.from({ length: 21 }, (_, i) => `AST-M9-${String(i + 1).padStart(3, '0')}`),
  // REVIEW-2026-12-06 addendum 1: new reference assets (free ids)
  'AST-M3-019',
  'AST-M4-019',
  'AST-M5-021',
  // M10-VISUALS-2026-12-05
  ...Array.from({ length: 16 }, (_, i) => `AST-M10-${String(i + 1).padStart(3, '0')}`),
]);

// PILOT-VISUALS-2026-12-05: these screens show their visual full width above the text (not in the 5/12 column)
const STACKED_VISUAL_SCREENS = new Set(['M5L2-S03', 'M5L4-S02', 'M6L1-S03', 'M6L1-S04', 'M3L3-S03', 'M3L4-S01', 'M3L4-S04', 'M4L3-S02', 'M6L1-S06', 'M6L3-S01', 'M6L3-S02', 'M6L4-S05', 'M7L2-S03', 'M7L4-S05', 'M7L4-S07', 'M8L4-S05', 'M9L4-S01']);

// Review A5: only these screens actually read moduleData.workshops, so only they show the CSV drawer button.
const WORKSHOP_CSV_SCREENS = new Set([
  'M1L2-S04',
  'M1L4-S01',
  'M1L4-S02',
  'M1L4-S03',
  'M1L4-S04',
  'M1L4-S05',
  'M1L4-S06',
  'M1L4-S07',
  'M2L4-S06',
]);

// M10-VISUALS-2026-12-05: the final exam screen that also shows the sample certificate (targeted exception, no other exam changes)
const CERTIFICATE_SLIDE_SCREEN = 'M10L4-S08';
/** pass rule as written on the page, e.g. "`>= 80%` (`16/20`)" → { pct: 80, pass: 16, items: 20 } */
const examRequirementFromMarkdown = (md: string) => {
  const m = md.match(/(\d+)%`?\s*\(`?(\d+)\s*\/\s*(\d+)`?\)/);
  return m ? { pct: Number(m[1]), pass: Number(m[2]), items: Number(m[3]) } : null;
};

interface SlideView {
  id: string;
  label: string;
  kind: 'content' | 'visual-content' | 'interactive';
  interactiveStep?: number;
}

export const ScreenStage: React.FC<Props> = ({ screen, moduleData }) => {
  const [completedCount, setCompletedCount] = useState(0);
  const moduleNum = useMemo(() => {
    const m = (moduleData.moduleId || screen.screenId || 'M1').match(/M(\d+)/i);
    return m ? Number(m[1]) : 1;
  }, [moduleData.moduleId, screen.screenId]);
  const moduleSlug = `module-${String(moduleNum).padStart(2, '0')}`;
  const store = useMemo(() => getProgressStore(moduleData.moduleId || `M${moduleNum}`), [moduleData.moduleId, moduleNum]);
  const [drawer, setDrawer] = useState<'none' | 'resources' | 'workshop' | 'nav'>('none');
  const [slideIdx, setSlideIdx] = useState(0);
  const [fadeIn, setFadeIn] = useState(true);
  const [audioTime, setAudioTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [audioLang, setAudioLang] = useState<'th' | 'en'>('th');
  const [captionLang, setCaptionLang] = useState<'th' | 'en'>('th');
  setUiLang(captionLang);
  useEffect(() => {
    const activeTitle = captionLang === 'en' ? (screen.titleEn ?? screen.title) : screen.title;
    document.title = `${screen.screenId} — ${plainTitle(activeTitle)} | SPC Training`;
  }, [captionLang, screen.screenId, screen.title, screen.titleEn]);
  const L = (th: string, en: string) => (captionLang === 'en' ? en : th);
  const [thaiDuration, setThaiDuration] = useState<number>(() => {
    const m = (screen.voiceover?.duration ?? '').match(/(\d+(?:\.\d+)?)/);
    return m ? Number(m[1]) : 0;
  });
  const [sceneCaptions, setSceneCaptions] = useState(true);
  const activeStep = audioLang === 'en' ? undefined : stepAt(screen.screenId, audioTime);
  const sceneTime =
    audioLang === 'en' && audioDuration > 0 && thaiDuration > 0
      ? (audioTime * thaiDuration) / audioDuration
      : audioTime;

  const hasVisibleAsset = useMemo(
    () =>
      screen.screenId !== 'M9L2-S03' &&
      (screen.assetIds ?? []).some((id) => VISIBLE_ASSET_IDS.has(id)),
    [screen.screenId, screen.assetIds]
  );
  const hasInteractive = INTERACTIVE_SCREENS.has(screen.screenId);
  const autoAdvanceBlocked = hasInteractive || PAUSE_AUTO_ADVANCE_SCREENS.has(screen.screenId);

  // Build sub-slides so every view fits comfortably on a single viewport without vertical scrolling
  const slides = useMemo<SlideView[]>(() => {
    const sid = screen.screenId;
    // M10-VISUALS-2026-12-05: M10L4-S08 only — one certificate slide before the (unchanged) Final Exam slide
    if (sid === CERTIFICATE_SLIDE_SCREEN) {
      return [
        { id: 'certificate', label: 'ใบประกาศที่จะได้รับ', kind: 'visual-content' },
        { id: 'interactive-0', label: 'กิจกรรม / แบบทดสอบ', kind: 'interactive', interactiveStep: 0 },
      ];
    }
    // Pure Quiz / Workshop / Exam screens where the markdown is just a 1-line intro
    if (PURE_INTERACTIVE_SCREENS.has(sid)) {
      return [{ id: 'interactive-0', label: 'กิจกรรม / แบบทดสอบ', kind: 'interactive', interactiveStep: 0 }];
    }
    // M1L3-S01..S04 & M1L4-S01..S06: Rich visual content (M1L4-S07 เป็น Workshop 2 สเต็ป)
    if (
      sid === 'M1L3-S01' ||
      sid === 'M1L3-S02' ||
      sid === 'M1L3-S03' ||
      sid === 'M1L3-S04' ||
      (sid.startsWith('M1L4-S0') && sid !== 'M1L4-S07')
    ) {
      return [{ id: 'main', label: 'เนื้อหา & ภาพประกอบ', kind: 'visual-content' }];
    }
    if (TWO_STEP_INTERACTIVE_SCREENS.has(sid)) {
      return [
        {
          id: 'interactive-0',
          label: sid === 'M1L3-S06' ? 'ส่วนที่ 1: Sigma Simulator' : 'ส่วนที่ 1: จับคู่เลือกกราฟ',
          kind: 'interactive',
          interactiveStep: 0,
        },
        {
          id: 'interactive-1',
          label: sid === 'M1L3-S06' ? 'ส่วนที่ 2: เกมจับคู่ค่าสถิติ' : 'ส่วนที่ 2: Factory Dashboard',
          kind: 'interactive',
          interactiveStep: 1,
        },
      ];
    }
    if (sid === 'M2L2-S01') {
      return [{ id: 'main', label: 'เนื้อหา & Interactive FPY Simulator', kind: 'visual-content' }];
    }
    // REVIEW batch 3 #5/#6/#8/#24: same single-segment pattern as M2L2-S01 (content + lab on one scrolling page)
    if (SINGLE_PAGE_LAB_SCREENS.has(sid) || M7_SINGLE_PAGE_SCREENS.has(sid)) {
      return [{ id: 'main', label: 'เนื้อหา & ทดลองจำลอง', kind: 'visual-content' }];
    }
    if (sid === 'M2L3-S03') {
      return [{ id: 'main', label: 'เนื้อหา & เครื่องคำนวณ Z-Score', kind: 'visual-content' }];
    }
    // REVIEW batch 2 #17/#23: theory text and live lab share one view (no separate lab slide)
    if (sid === 'M4L2-S04' || sid === 'M4L3-S07') {
      return [{ id: 'main', label: 'เนื้อหา & ทดลองจำลอง', kind: 'visual-content' }];
    }
    // M4L4-S06: the workshop animation (AST-M4-018) is itself the interactive content — keep one slide
    if (sid === 'M4L4-S06') {
      return [{ id: 'main', label: 'เนื้อหา & แอนิเมชัน Workshop', kind: 'visual-content' }];
    }
    // Screens with both theory/visuals AND an interactive lab (M1L1-S03, M1L1-S04, M1L3-S01, M1L3-S02)
    if (hasInteractive) {
      return [
        {
          id: 'theory',
          label: sid.startsWith('M1') ? L('ส่วนที่ 1: เนื้อหา & แนวคิดหลัก', 'Part 1: Content & Key Concepts') : 'ส่วนที่ 1: เนื้อหา & แนวคิดหลัก',
          kind: 'visual-content',
        },
        {
          id: 'lab',
          label: sid.startsWith('M1') ? L('ส่วนที่ 2: ทดลองจำลอง (Interactive Lab)', 'Part 2: Interactive Lab') : 'ส่วนที่ 2: ทดลองจำลอง (Interactive Lab)',
          kind: 'interactive',
          interactiveStep: 0,
        },
      ];
    }
    // Content + Visual screens fit side-by-side or cleanly in one full-screen slide
    return [{ id: 'main', label: 'เนื้อหาหลัก', kind: 'visual-content' }];
  }, [screen.screenId, hasInteractive, captionLang]);

  const validScreenIds = useMemo(
    () => new Set((moduleData.screens ?? []).map((s) => s.screenId)),
    [moduleData.screens]
  );

  useEffect(() => {
    setSlideIdx(0);
    setFadeIn(true);
    setAudioTime(0);
    setAudioDuration(0);
    setAudioPlaying(false);
    const m = (screen.voiceover?.duration ?? '').match(/(\d+(?:\.\d+)?)/);
    setThaiDuration(m ? Number(m[1]) : 0);
    const next = store.markScreenCompleted(screen.screenId);
    const filteredCompleted = next.var_completed_screens.filter((id) => validScreenIds.has(id));
    setCompletedCount(filteredCompleted.length);
  }, [screen.screenId, store, validScreenIds]);

  const goToSlide = (nextIdx: number) => {
    if (nextIdx === slideIdx || nextIdx < 0 || nextIdx >= slides.length) return;
    setFadeIn(false);
    setTimeout(() => {
      setSlideIdx(nextIdx);
      setFadeIn(true);
    }, 180);
  };

  const progressPct = Math.round((screen.index / moduleData.totalScreens) * 100);
  const currentSlide = slides[slideIdx] ?? slides[0];

  const headerLeft = (
    <div className="flex items-center gap-2.5 min-w-0">
      <a
        href={withBase('/')}
        className="shrink-0 rounded-lg bg-white px-2.5 py-1 text-xs font-extrabold text-slate-900 hover:bg-slate-100 transition"
      >
        SPC Training
      </a>
      <div className="flex items-center gap-1.5 text-xs sm:text-sm min-w-0 truncate">
        <span className="font-bold text-sky-800 shrink-0">{screen.lessonId}</span>
        <span className="text-slate-700 shrink-0">/</span>
        <span className="font-bold text-slate-800 shrink-0">{screen.screenId}</span>
        <span className="text-slate-700 shrink-0">—</span>
        <span
          className="font-semibold text-slate-800 truncate"
          title={`${captionLang === 'en' ? (screen.lessonTitleEn ?? screen.lessonTitle) : screen.lessonTitle}: ${plainTitle(captionLang === 'en' ? (screen.titleEn ?? screen.title) : screen.title)}`}
        >
          <span className="text-slate-800 font-bold">
            {captionLang === 'en' ? (screen.lessonTitleEn ?? screen.lessonTitle) : screen.lessonTitle}
          </span>
          <span className="mx-1.5 text-slate-500 font-normal">:</span>
          <span className="text-slate-600 font-medium">
            <InlineMarkdown text={captionLang === 'en' ? (screen.titleEn ?? screen.title) : screen.title} />
          </span>
        </span>
      </div>
    </div>
  );

  const headerRight = (
    <>
      <div className="hidden lg:flex h-8 items-center gap-2 mr-1">
        <div className="h-2 w-20 overflow-hidden rounded-full bg-slate-200">
          <div className="h-full bg-sky-600 transition-all" style={{ width: `${progressPct}%` }} />
        </div>
        <span className="text-xs font-bold text-slate-600">
          {uiT('{0}/{1} ({2} อ่านแล้ว)', screen.index, moduleData.totalScreens, completedCount)}
        </span>
      </div>

      <button
        type="button"
        onClick={() => setDrawer((d) => (d === 'nav' ? 'none' : 'nav'))}
        className="flex h-8 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
      >
        <ListChecks className="h-3.5 w-3.5" />
        <span>{uiT('สารบัญ')}</span>
      </button>
      <button
        type="button"
        onClick={() => setDrawer((d) => (d === 'resources' ? 'none' : 'resources'))}
        className="flex h-8 items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-3 text-xs font-bold text-sky-900 hover:bg-sky-100 transition"
      >
        <BookOpen className="h-3.5 w-3.5" />
        <span>Resources</span>
      </button>
    </>
  );

  // Strip redundant **หัวข้อ:** line from markdown on screens where the title already shows it
  const cleanMarkdown = useMemo(() => {
    const sid = screen.screenId;
    // Per spec_m2_review §3.1: Visual-only M2 screens where theory box is removed and explained via voiceover
    const visualOnlyM2Screens = new Set([
      'M2L1-S01',
      'M2L1-S02',
      'M2L2-S03',
      'M2L3-S01',
      'M2L3-S02',
      'M2L3-S04',
      'M2L4-S01',
      'M2L4-S02',
      'M2L4-S03',
    ]);
    if (visualOnlyM2Screens.has(sid)) {
      return '';
    }
    const raw = captionLang === 'en' ? (screen.markdownEn ?? screen.markdown ?? '') : (screen.markdown ?? '');
    return raw.replace(/^\*\*(?:หัวข้อ|Topic):\*\*.*\n?/m, '').trim();
  }, [screen.markdown, screen.markdownEn, screen.screenId, captionLang]);

  // Fixed 16:9 training stage: identical layout on every window size, scaled to fit.
  const [stageScale, setStageScale] = useState(1);
  useEffect(() => {
    const fit = () =>
      setStageScale(Math.min(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H));
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  return (
    <LanguageProvider lang={captionLang}>
    <div className="fixed inset-0 flex items-center justify-center overflow-hidden bg-slate-300">
      <div
        className="flex flex-col overflow-hidden bg-slate-100 text-slate-900 shadow-2xl"
        style={{
          flexShrink: 0,
          width: STAGE_W,
          height: STAGE_H,
          transform: `scale(${stageScale})`,
          transformOrigin: 'center center',
        }}
      >
      {/* Unified Top Header with Audio, Auto ON, Speed, TH/EN, CC */}
      <AudioPlayerBar
        voiceover={screen.voiceover}
        screenId={screen.screenId}
        isQuizOrWorkshop={autoAdvanceBlocked}
        previewDuration={
          screen.scenes?.length
            ? screen.scenes.reduce((max, s) => Math.max(max, s.at + s.duration), 0)
            : undefined
        }
        defaultShowCaptions={!screen.scenes?.length}
        onCaptionsChange={setSceneCaptions}
        onTimeUpdate={(time, duration) => {
          setAudioTime(time);
          setAudioDuration(duration);
        }}
        onPlayStateChange={setAudioPlaying}
        onAudioLangChange={(lang, thDur) => {
          setAudioLang(lang);
          if (thDur > 0) setThaiDuration(thDur);
        }}
        onCaptionLangChange={setCaptionLang}
        onEnded={() => {
          if (!autoAdvanceBlocked && screen.nextScreenId) {
            window.location.assign(withBase(`/${moduleSlug}/${screen.nextScreenId}`));
          }
        }}
        leftSlot={headerLeft}
        rightSlot={headerRight}
      />

      {/* Full-Viewport Stage Area (no page scroll, smooth fade-in/out sub-slides) */}
      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between overflow-hidden px-4 py-2.5">
        <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm">
          {/* Screen Title & Sub-Slide Switcher Bar */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2 shrink-0">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-sky-700">
                {screen.lessonId}: {captionLang === 'en' ? (screen.lessonTitleEn ?? screen.lessonTitle) : screen.lessonTitle}
              </div>
              <div className="flex flex-wrap items-baseline gap-2.5">
                <h1 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  <InlineMarkdown text={captionLang === 'en' ? (screen.titleEn ?? screen.title) : screen.title} />
                </h1>
                {screen.screenId === 'M1L1-S01' && (
                  <span className="text-sm font-semibold text-slate-500">
                    {L('ทุกกระบวนการมีความแปรปรวน', 'Every process has variation')}
                  </span>
                )}
              </div>
            </div>

            {slides.length > 1 && (
              <div className="flex items-center gap-1.5 rounded-xl bg-slate-100 p-1">
                <Layers className="ml-1.5 h-3.5 w-3.5 text-slate-500" />
                {slides.map((sl, idx) => (
                  <button
                    key={sl.id}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                      slideIdx === idx
                        ? 'bg-sky-700 text-white shadow-sm'
                        : 'text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {uiT(sl.label)}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Animated Slide Body */}
          <div
            className={`flex-1 overflow-y-auto pr-1 transition-opacity duration-200 ${
              fadeIn ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {screen.scenes?.length && currentSlide.kind === 'visual-content' ? (
              <ScenePlayer scenes={screen.scenes} time={sceneTime} playing={audioPlaying} showCaptions={sceneCaptions} />
            ) : screen.screenId === 'M1L1-S01' ? (
              <div className="flex h-full flex-col items-center justify-center gap-4 w-full max-w-6xl mx-auto">
                <AssetViewer assetIds={screen.assetIds} screenId={screen.screenId} step={activeStep} />
                <div className="w-full max-w-5xl xl:max-w-6xl rounded-2xl border border-slate-200 bg-slate-50/90 px-6 py-4 text-center text-sm sm:text-base leading-relaxed text-slate-800 shadow-sm transition-all">
                  {L(
                    'พื้นฐานสถิติสำหรับงานวิศวกรรมการผลิต ในโรงงานอุตสาหกรรม ไม่ว่าเครื่องจักรจะใหม่แค่ไหน หรือช่างจะเก่งเพียงใด ไม่มีกระบวนการผลิตไหนที่ทำชิ้นงานออกมาได้เท่ากันเป๊ะร้อยเปอร์เซ็นต์ทุกชิ้น ความแตกต่างเล็กๆ น้อยๆ ตามธรรมชาตินี้ เราเรียกว่า',
                    'Statistical foundations for manufacturing engineering. On the shop floor, no matter how new the machine is or how skilled the operator is, no manufacturing process produces 100% identical parts every time. This small, natural difference is called'
                  )}{' '}
                  <strong className="text-sky-800 font-bold whitespace-nowrap">
                    {L('ความแปรปรวน หรือ Variation', 'Variation')}
                  </strong>
                </div>
              </div>
            ) : screen.screenId === 'M1L1-S02' ? (
              <div className="flex h-full flex-col items-center justify-start gap-3 w-full max-w-5xl xl:max-w-6xl mx-auto pt-0 sm:pt-1">
                <div className="w-full max-w-3xl lg:max-w-4xl">
                  <AssetViewer assetIds={screen.assetIds} screenId={screen.screenId} step={activeStep} />
                </div>
                {/* 3x3 Comparison Table: Dimension vs Gut Feeling vs Data-Driven */}
                <div className="w-full max-w-3xl lg:max-w-4xl">
                  <div className="overflow-hidden rounded-xl border border-slate-300 shadow-sm bg-white">
                    <table className="w-full border-collapse text-left text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-slate-300 bg-white text-slate-900">
                          <th className="w-[24%] px-4 py-2.5 border-r border-slate-300 font-extrabold text-slate-900">
                            {L('มิติการตัดสินใจ', 'Decision Dimension')}
                          </th>
                          <th className="w-[38%] px-4 py-2.5 border-r border-slate-300 font-extrabold text-amber-700">
                            {L('แบบเดิม (Gut Feeling / ประสบการณ์ล้วน)', 'Traditional (Gut Feeling / Experience Only)')}
                          </th>
                          <th className="w-[38%] px-4 py-2.5 font-extrabold text-sky-700">
                            {L('แบบ Data-Driven Decision (ใช้สถิติ)', 'Data-Driven Decision (Using Statistics)')}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        <tr className="hover:bg-slate-50 transition-colors">
                          <td className="px-4 py-2.5 border-r border-slate-200 font-bold text-slate-900 bg-slate-50/70">
                            {L('การหาสาเหตุ', 'Root Cause Finding')}
                          </td>
                          <td className="px-4 py-2.5 border-r border-slate-200 text-slate-700 leading-relaxed">
                            {L('ลองผิดลองถูก ปรับตั้งเครื่องไปเรื่อยๆ', 'Trial and error, repeatedly tweaking machine settings')}
                          </td>
                          <td className="px-4 py-2.5 text-sky-950 font-medium bg-sky-50/40 leading-relaxed">
                            {L('วัดผลและทดสอบสมมติฐาน ชี้เป้าสาเหตุจริง', 'Measure data and test hypotheses to pinpoint the true cause')}
                          </td>
                        </tr>
                        <tr className="hover:bg-slate-50 transition-colors">
                          <td className="px-4 py-2.5 border-r border-slate-200 font-bold text-slate-900 bg-slate-50/70">
                            {L('มุมมองความเห็น', 'Team Alignment')}
                          </td>
                          <td className="px-4 py-2.5 border-r border-slate-200 text-slate-700 leading-relaxed">
                            {L('เถียงกันตามความเห็นของแต่ละกะ/แผนก', 'Debating by opinion across shifts and departments')}
                          </td>
                          <td className="px-4 py-2.5 text-sky-950 font-medium bg-sky-50/40 leading-relaxed">
                            {L('ใช้ตัวเลขกลางชุดเดียวกัน คุยด้วยหลักฐาน', 'Use one shared dataset and speak with evidence')}
                          </td>
                        </tr>
                        <tr className="hover:bg-slate-50 transition-colors">
                          <td className="px-4 py-2.5 border-r border-slate-200 font-bold text-slate-900 bg-slate-50/70">
                            {L('จังหวะการแก้ไข', 'Response Timing')}
                          </td>
                          <td className="px-4 py-2.5 border-r border-slate-200 text-slate-700 leading-relaxed">
                            {L('รอให้ลูกค้าเคลมหรือเกิดของเสียกองโตก่อน (Reactive)', 'Wait for customer claims or a pile of scrap (Reactive)')}
                          </td>
                          <td className="px-4 py-2.5 text-sky-950 font-medium bg-sky-50/40 leading-relaxed">
                            {L('จับสัญญาณแนวโน้มก่อนหลุด Spec (Proactive)', 'Catch drift signals before going out of spec (Proactive)')}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            ) : screen.screenId === CERTIFICATE_SLIDE_SCREEN && currentSlide.id === 'certificate' ? (
              (() => {
                const req = examRequirementFromMarkdown(screen.markdown ?? '');
                return (
                  <div className="mx-auto flex w-full max-w-xl flex-col justify-start gap-3">
                    <div className="w-full min-w-0">
                      <AssetViewer assetIds={screen.assetIds} screenId={screen.screenId} step={activeStep} />
                    </div>
                    {req && (
                      <div data-exam-requirement="" className="w-full rounded-lg border-2 border-amber-400 bg-amber-50 px-3 py-2 text-center text-sm font-bold text-amber-950">
                        {uiT('ผ่าน Final Exam ≥ {0}% ({1}/{2} ข้อ) เพื่อรับใบประกาศนี้', req.pct, req.pass, req.items)}
                      </div>
                    )}
                  </div>
                );
              })()
            ) : screen.screenId === 'M1L1-S04' && currentSlide.id === 'theory' ? (
              <div className="flex h-full flex-col items-center justify-start gap-2.5 w-full max-w-5xl xl:max-w-6xl mx-auto pt-0 sm:pt-1">
                {/* หมายเลข 1: ปรับตารางตัวอย่างอุตสาหกรรมให้สูงขึ้นและสวยงามเด่นชัด */}
                <div className="w-full">
                  <div className="overflow-hidden rounded-xl border border-slate-300 shadow-sm bg-white">
                    <table className="w-full border-collapse text-left text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-slate-300 bg-white text-slate-900">
                          <th className="w-[26%] px-3.5 py-2 border-r border-slate-300 font-extrabold text-slate-900">
                            {L('อุตสาหกรรม (Industry)', 'Industry')}
                          </th>
                          <th className="w-[34%] px-3.5 py-2 border-r border-slate-300 font-extrabold text-amber-700">
                            {L('ตัวแปรคุณภาพที่ควบคุม', 'Controlled Quality Variable')}
                          </th>
                          <th className="w-[40%] px-3.5 py-2 font-extrabold text-sky-700">
                            {L('ตัวอย่างการประยุกต์ใช้สถิติ', 'Statistical Application Example')}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                        <tr className="hover:bg-slate-50 transition-colors">
                          <td className="px-3.5 py-1.5 border-r border-slate-200 font-bold text-slate-900 bg-slate-50/70">
                            1. Machining (CNC)
                          </td>
                          <td className="px-3.5 py-1.5 border-r border-slate-200 font-mono text-slate-800">
                            {L('เส้นผ่านศูนย์กลางเพลา 50.00 ± 0.05 mm', 'Shaft diameter 50.00 ± 0.05 mm')}
                          </td>
                          <td className="px-3.5 py-1.5 text-slate-700 leading-snug">
                            {L('ติดตามการสึกหรอของมีดกลึง (Tool Wear) ก่อนหลุดสเปก', 'Monitor cutting tool wear before going out of spec')}
                          </td>
                        </tr>
                        <tr className="hover:bg-slate-50 transition-colors">
                          <td className="px-3.5 py-1.5 border-r border-slate-200 font-bold text-slate-900 bg-slate-50/70">
                            2. Injection Molding
                          </td>
                          <td className="px-3.5 py-1.5 border-r border-slate-200 text-slate-800">
                            {L('น้ำหนักชิ้นงาน (Shot Weight)', 'Shot Weight')}
                          </td>
                          <td className="px-3.5 py-1.5 text-slate-700 leading-snug">
                            {L('เปรียบเทียบความสม่ำเสมอระหว่าง Cavity 1–4', 'Compare consistency across Cavities 1–4')}
                          </td>
                        </tr>
                        <tr className="hover:bg-slate-50 transition-colors">
                          <td className="px-3.5 py-1.5 border-r border-slate-200 font-bold text-slate-900 bg-slate-50/70">
                            3. Stamping
                          </td>
                          <td className="px-3.5 py-1.5 border-r border-slate-200 text-slate-800">
                            {L('ความหนาแผ่นโลหะ & จำนวนครีบ (Burr)', 'Sheet thickness & Burr count')}
                          </td>
                          <td className="px-3.5 py-1.5 text-slate-700 leading-snug">
                            {L('ควบคุมแรงกดปั๊มและนับความถี่จุดบกพร่อง', 'Control press force and count defect frequency')}
                          </td>
                        </tr>
                        <tr className="hover:bg-slate-50 transition-colors">
                          <td className="px-3.5 py-1.5 border-r border-slate-200 font-bold text-slate-900 bg-slate-50/70">
                            4. Electronics / Assembly
                          </td>
                          <td className="px-3.5 py-1.5 border-r border-slate-200 text-slate-800">
                            {L('แรงบิดขันสกรู (Torque)', 'Screw Torque')}
                          </td>
                          <td className="px-3.5 py-1.5 text-slate-700 leading-snug">
                            {L('คุมค่าเฉลี่ยแรงบิดและจัดอันดับ Defect ด้วย Pareto', 'Control mean torque and rank defects with Pareto')}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* หมายเลข 2: Fishbone Diagram หัวปลาคือ "ความแปรปรวน" พร้อมก้างปลาขึ้นตามเสียงบรรยาย */}
                <div className="w-full">
                  <FishboneDiagram audioTime={sceneTime} isPlaying={audioPlaying} />
                </div>
              </div>
            ) : screen.screenId === 'M1L1-S05' ? (
              <div className="flex h-full flex-col items-center justify-start gap-4 sm:gap-5 w-full max-w-5xl xl:max-w-6xl mx-auto pt-1 sm:pt-2">
                {/* ข้อ 2: นำ 3 หลักคิดขึ้นด้านบน และปรับขนาดตัวหนังสือให้ใหญ่ขึ้น ชัดเจน โดดเด่น */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 w-full">
                  {/* กล่องหลักคิดที่ 1 */}
                  <div className="rounded-xl border border-sky-200 bg-gradient-to-br from-sky-50 to-white p-4 shadow-sm hover:shadow transition">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-sky-700 text-white font-extrabold text-xs shadow-sm">
                        1
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider text-sky-800">
                        All work is a process
                      </span>
                    </div>
                    <p className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                      {L('ทุกงานในโรงงานคือกระบวนการที่เชื่อมโยงกัน', 'All work in the factory is a linked process')}{' '}
                      <span className="font-mono text-sm sm:text-base font-semibold text-sky-700 whitespace-nowrap bg-sky-100/70 px-2 py-0.5 rounded-md border border-sky-300/60">
                        Input → Process → Output
                      </span>
                    </p>
                  </div>

                  {/* กล่องหลักคิดที่ 2 */}
                  <div className="rounded-xl border border-indigo-200 bg-gradient-to-br from-indigo-50 to-white p-4 shadow-sm hover:shadow transition">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-indigo-700 text-white font-extrabold text-xs shadow-sm">
                        2
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider text-indigo-800">
                        Variation exists in all processes
                      </span>
                    </div>
                    <p className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                      {L('ทุกกระบวนการมีความแปรปรวนอยู่เสมอ', 'Variation exists in every process')}{' '}
                      <span className="font-mono text-sm sm:text-base font-semibold text-indigo-700 whitespace-nowrap bg-indigo-100/70 px-2 py-0.5 rounded-md border border-indigo-300/60">
                        {L('(เสถียร ≠ เท่ากันทุกชิ้น)', '(Stable ≠ Identical)')}
                      </span>
                    </p>
                  </div>

                  {/* กล่องหลักคิดที่ 3 */}
                  <div className="rounded-xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-4 shadow-sm hover:shadow transition">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-emerald-700 text-white font-extrabold text-xs shadow-sm">
                        3
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                        Understanding and reducing variation are keys to success
                      </span>
                    </div>
                    <p className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                      {L(
                        'การเข้าใจและลดความแปรปรวนอย่างถูกวิธีคือกุญแจของความสำเร็จ',
                        'Understanding and properly reducing variation is the key to success'
                      )}
                    </p>
                  </div>
                </div>

                {/* ข้อ 3: ตารางเปรียบเทียบความแปรปรวน สมดุลกับหน้าต่าง และตัวหนังสือใหญ่ขึ้น คมชัด สวยงาม */}
                <div className="w-full">
                  <div className="overflow-hidden rounded-xl border border-slate-300 shadow-sm bg-white">
                    <table className="w-full border-collapse text-left">
                      <thead>
                        <tr className="border-b border-slate-300 bg-white text-slate-900">
                          <th className="w-[23%] px-4 py-3 border-r border-slate-300 text-sm sm:text-base font-extrabold text-slate-900">
                            {L('ประเภทความแปรปรวน', 'Variation Type')}
                          </th>
                          <th className="w-[27%] px-4 py-3 border-r border-slate-300 text-sm sm:text-base font-extrabold text-amber-700">
                            {L('สาเหตุ (Causes)', 'Causes')}
                          </th>
                          <th className="w-[25%] px-4 py-3 border-r border-slate-300 text-sm sm:text-base font-extrabold text-sky-700">
                            {L('พฤติกรรมของกระบวนการ', 'Process Behavior')}
                          </th>
                          <th className="w-[25%] px-4 py-3 text-sm sm:text-base font-extrabold text-emerald-700">
                            {L('การจัดการที่ถูกต้อง', 'Proper Action')}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 text-sm sm:text-base">
                        {/* แถวที่ 1: Normal Variation */}
                        <tr className="hover:bg-slate-50 transition-colors">
                          <td className="px-4 py-3.5 border-r border-slate-200 bg-slate-50/70">
                            <div className="font-bold text-slate-900">
                              Normal Variation
                            </div>
                            <div className="text-xs text-slate-500 font-medium">
                              {L('(Common Cause / ผันแปรปกติ)', '(Common Cause)')}
                            </div>
                          </td>
                          <td className="px-4 py-3.5 border-r border-slate-200 text-slate-700 leading-relaxed">
                            {L(
                              'สภาพแวดล้อม, การสั่นสะเทือนตามธรรมชาติของเครื่องจักร',
                              'Ambient conditions, natural machine vibration'
                            )}
                          </td>
                          <td className="px-4 py-3.5 border-r border-slate-200 leading-relaxed">
                            <span className="inline-block rounded-md bg-emerald-100 px-2 py-0.5 text-xs sm:text-sm font-bold text-emerald-800 border border-emerald-300 mb-1">
                              In Control
                            </span>
                            <div className="text-slate-700 text-xs sm:text-sm">
                              {L('แกว่งตัวสม่ำเสมอในขอบเขตปกติ', 'Consistent fluctuation within normal limits')}
                            </div>
                          </td>
                          <td className="px-4 py-3.5 bg-amber-50/30 leading-relaxed">
                            <div className="font-bold text-rose-700 text-sm sm:text-base">
                              {L('ห้ามปรับตั้งเครื่องมั่ว', 'Do not over-adjust')}
                            </div>
                            <div className="text-xs sm:text-sm text-slate-600 mt-0.5 font-medium">
                              {L('(ห้าม ', '(Avoid ')}
                              <strong className="text-rose-800">Tampering</strong>
                              {L(' จะยิ่งทำให้เครื่องแกว่งหนักขึ้น)', ' — it increases variation)')}
                            </div>
                          </td>
                        </tr>

                        {/* แถวที่ 2: Abnormal Variation */}
                        <tr className="hover:bg-slate-50 transition-colors">
                          <td className="px-4 py-3.5 border-r border-slate-200 bg-slate-50/70">
                            <div className="font-bold text-slate-900">
                              Abnormal Variation
                            </div>
                            <div className="text-xs text-slate-500 font-medium">
                              {L('(Special Cause / ผิดปกติ)', '(Special Cause)')}
                            </div>
                          </td>
                          <td className="px-4 py-3.5 border-r border-slate-200 text-slate-700 leading-relaxed">
                            {L(
                              'มีดกลึงสึกหรอหรือแตกหัก (Tool wear / breakage), วัตถุดิบผิดสเปก, ช่างตั้งค่าผิด',
                              'Tool wear / breakage, off-spec raw material, incorrect setup'
                            )}
                          </td>
                          <td className="px-4 py-3.5 border-r border-slate-200 leading-relaxed">
                            <span className="inline-block rounded-md bg-rose-100 px-2 py-0.5 text-xs sm:text-sm font-bold text-rose-800 border border-rose-300 mb-1">
                              Out of Control
                            </span>
                            <div className="text-slate-700 text-xs sm:text-sm">
                              {L('หลุดเส้นควบคุม หรือเกิดแนวโน้มผิดปกติ', 'Points outside control limits or abnormal trends')}
                            </div>
                          </td>
                          <td className="px-4 py-3.5 bg-sky-50/30 leading-relaxed">
                            <div className="font-bold text-sky-900 text-sm sm:text-base">
                              {L('หยุดเครื่องและค้นหาสาเหตุรากเหง้า', 'Stop and investigate')}
                            </div>
                            <div className="text-xs sm:text-sm text-slate-600 mt-0.5 font-medium">
                              (<strong className="text-sky-950">Root Cause</strong>) {L('ทันทีเพื่อขจัดต้นตอ', 'immediately to eliminate the source')}
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            ) : screen.screenId === 'M1L2-S01' ? (
              <div className="flex h-full flex-col items-center justify-start gap-4 sm:gap-6 w-full max-w-5xl xl:max-w-6xl mx-auto pt-1 sm:pt-2 pb-1">
                {/* 2 Comparison Image Cards (Balanced & Proportional height) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                  {/* Card 1: Variable Data */}
                  <div className="overflow-hidden rounded-xl border border-sky-200 bg-white shadow-sm flex flex-col">
                    <div className="relative h-[175px] sm:h-[195px] lg:h-[210px] w-full @@K0@@ overflow-hidden">
                      <img
                        src={withBase('/images/module-01/AST-M1-006.jpg')}
                        alt={L('Variable Data: การวัดค่าต่อเนื่องด้วย Micrometer, Torque Wrench และ Thermocouple', 'Variable Data: Continuous measurements using Micrometer, Torque Wrench, and Thermocouple')}
                        className="h-full w-full object-cover object-center"
                        loading="lazy"
                      />
                      <div className="absolute top-2.5 left-2.5 rounded-lg bg-sky-800/95 backdrop-blur px-2.5 py-1 text-xs font-extrabold text-white shadow-md border border-sky-400/40">
                        {L('Variable Data (ข้อมูลเชิงปริมาณ)', 'Variable Data (Quantitative)')}
                      </div>
                    </div>
                    <div className="bg-gradient-to-r from-sky-50 to-white px-3.5 py-2 border-t border-sky-200 flex items-center justify-between text-xs sm:text-sm">
                      <span className="font-bold text-sky-950">
                        {L('Micrometer, Torque, อุณหภูมิ', 'Micrometer, Torque, Temperature')}
                      </span>
                      <span className="rounded-md bg-sky-100 px-2 py-0.5 text-xs font-bold text-sky-800 border border-sky-300">
                        {L('ได้จากการ "วัดค่า" มีทศนิยม', 'Measured on a continuous scale')}
                      </span>
                    </div>
                  </div>

                  {/* Card 2: Attribute Data */}
                  <div className="overflow-hidden rounded-xl border border-amber-200 bg-white shadow-sm flex flex-col">
                    <div className="relative h-[175px] sm:h-[195px] lg:h-[210px] w-full @@K0@@ overflow-hidden">
                      <img
                        src={withBase('/images/module-01/AST-M1-007.jpg')}
                        alt={L('Attribute Data: การตรวจสอบ Pass/Fail และ Go/No-Go Plug Gauge', 'Attribute Data: Pass/Fail inspection and Go/No-Go Plug Gauge')}
                        className="h-full w-full object-cover object-center"
                        loading="lazy"
                      />
                      <div className="absolute top-2.5 left-2.5 rounded-lg bg-amber-600/95 backdrop-blur px-2.5 py-1 text-xs font-extrabold text-white shadow-md border border-amber-300/40">
                        {L('Attribute Data (ข้อมูลเชิงคุณลักษณะ)', 'Attribute Data (Qualitative / Counts)')}
                      </div>
                    </div>
                    <div className="bg-gradient-to-r from-amber-50 to-white px-3.5 py-2 border-t border-amber-200 flex items-center justify-between text-xs sm:text-sm">
                      <span className="font-bold text-amber-950">
                        Go/No-Go Plug Gauge, Pass/Fail
                      </span>
                      <span className="rounded-md bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-900 border border-amber-300">
                        {L('ได้จากการ "นับ/จำแนก" ดี-เสีย', 'Counted or classified (Pass/Fail)')}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 4-Dimension Comparison Table (Shifted down with generous vertical balance) */}
                <div className="w-full mt-1 sm:mt-2">
                  <div className="overflow-hidden rounded-xl border border-slate-300 shadow-sm bg-white">
                    <table className="w-full border-collapse text-left text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-slate-300 bg-white text-slate-900">
                          <th className="w-[22%] px-4 py-2.5 sm:py-3 border-r border-slate-300 font-extrabold text-slate-900">
                            {L('หัวข้อเปรียบเทียบ', 'Comparison')}
                          </th>
                          <th className="w-[39%] px-4 py-2.5 sm:py-3 border-r border-slate-300 font-extrabold text-sky-700">
                            {L('Variable Data (ข้อมูลเชิงปริมาณ)', 'Variable Data')}
                          </th>
                          <th className="w-[39%] px-4 py-2.5 sm:py-3 font-extrabold text-amber-700">
                            {L('Attribute Data (ข้อมูลเชิงคุณลักษณะ)', 'Attribute Data')}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {/* แถวที่ 1: วิธีได้มา */}
                        <tr className="hover:bg-slate-50 transition-colors">
                          <td className="px-4 py-2.5 sm:py-3 border-r border-slate-200 font-bold text-slate-900 bg-slate-50/70">
                            {L('วิธีได้มา', 'How Obtained')}
                          </td>
                          <td className="px-4 py-2.5 sm:py-3 border-r border-slate-200 text-slate-800 bg-sky-50/20 leading-relaxed">
                            <strong className="text-sky-900 font-bold">{L('วัดค่า', 'Measured')}</strong>{' '}
                            {L('ด้วยเครื่องมือวัดที่มีสเกลความละเอียด', 'with a calibrated measuring instrument')}
                          </td>
                          <td className="px-4 py-2.5 sm:py-3 text-slate-800 bg-amber-50/20 leading-relaxed">
                            <strong className="text-amber-900 font-bold">{L('นับจำนวน', 'Counted')}</strong>{' '}
                            {L('หรือ', 'or')}{' '}
                            <strong className="text-amber-900 font-bold">{L('จำแนกหมวดหมู่', 'Classified')}</strong>
                          </td>
                        </tr>

                        {/* แถวที่ 2: ตัวอย่างหน้างาน */}
                        <tr className="hover:bg-slate-50 transition-colors">
                          <td className="px-4 py-2.5 sm:py-3 border-r border-slate-200 font-bold text-slate-900 bg-slate-50/70">
                            {L('ตัวอย่างหน้างาน', 'Shop-Floor Examples')}
                          </td>
                          <td className="px-4 py-2.5 sm:py-3 border-r border-slate-200 text-slate-700 bg-sky-50/20 leading-relaxed">
                            {L('ความยาว (mm), น้ำหนัก (g), แรงบิด (N·m), อุณหภูมิ (°C)', 'Length (mm), Weight (g), Torque (N·m), Temperature (°C)')}
                          </td>
                          <td className="px-4 py-2.5 sm:py-3 text-slate-700 bg-amber-50/20 leading-relaxed">
                            {L('Pass/Fail, Go/No-Go, จำนวน Scratch, Burr, Dent', 'Pass/Fail, Go/No-Go, Scratch, Burr, Dent counts')}
                          </td>
                        </tr>

                        {/* แถวที่ 3: ปริมาณข้อมูลเชิงลึก */}
                        <tr className="hover:bg-slate-50 transition-colors">
                          <td className="px-4 py-2.5 sm:py-3 border-r border-slate-200 font-bold text-slate-900 bg-slate-50/70">
                            {L('ปริมาณข้อมูลเชิงลึก', 'Information Depth')}
                          </td>
                          <td className="px-4 py-2.5 sm:py-3 border-r border-slate-200 text-slate-800 bg-sky-50/20 leading-relaxed">
                            <span className="inline-block rounded bg-sky-100 px-2 py-0.5 text-xs font-bold text-sky-900 border border-sky-300 mr-2">
                              {L('สูง', 'High')}
                            </span>
                            {L('รู้ว่าใกล้ขอบ Spec แค่ไหน (ใช้กลุ่มตัวอย่างน้อย)', 'Shows how close parts are to spec limits (smaller sample size)')}
                          </td>
                          <td className="px-4 py-2.5 sm:py-3 text-slate-800 bg-amber-50/20 leading-relaxed">
                            <span className="inline-block rounded bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-900 border border-amber-300 mr-2">
                              {L('ต่ำกว่า', 'Lower')}
                            </span>
                            {L('รู้แค่ผ่านหรือไม่ผ่าน (ต้องใช้กลุ่มตัวอย่างเยอะ)', 'Only shows pass or fail (requires larger sample size)')}
                          </td>
                        </tr>

                        {/* แถวที่ 4: Control Chart ที่ใช้ */}
                        <tr className="hover:bg-slate-50 transition-colors">
                          <td className="px-4 py-2.5 sm:py-3 border-r border-slate-200 font-bold text-slate-900 bg-slate-50/70">
                            {L('Control Chart ที่ใช้', 'Control Charts')}
                          </td>
                          <td className="px-4 py-2.5 sm:py-3 border-r border-slate-200 font-medium text-slate-900 bg-sky-50/20 leading-relaxed">
                            <span className="font-mono font-bold text-sky-900 bg-white px-2 py-0.5 rounded border border-sky-300 mr-1.5 shadow-2xs">
                              <InlineMarkdown text="$\bar{X}\text{-}R$" />
                            </span>
                            <span className="font-mono font-bold text-sky-900 bg-white px-2 py-0.5 rounded border border-sky-300 mr-1.5 shadow-2xs">
                              <InlineMarkdown text="$\bar{X}\text{-}S$" />
                            </span>
                            <span className="font-mono font-bold text-sky-900 bg-white px-2 py-0.5 rounded border border-sky-300 shadow-2xs">
                              <InlineMarkdown text="$I\text{-}MR$" />
                            </span>
                          </td>
                          <td className="px-4 py-2.5 sm:py-3 font-medium text-slate-900 bg-amber-50/20 leading-relaxed">
                            <span className="font-mono font-bold text-amber-950 bg-white px-2 py-0.5 rounded border border-amber-300 mr-1.5 shadow-2xs">
                              <InlineMarkdown text="$P$" />
                            </span>
                            <span className="font-mono font-bold text-amber-950 bg-white px-2 py-0.5 rounded border border-amber-300 mr-1.5 shadow-2xs">
                              <InlineMarkdown text="$NP$" />
                            </span>
                            <span className="font-mono font-bold text-amber-950 bg-white px-2 py-0.5 rounded border border-amber-300 mr-1.5 shadow-2xs">
                              <InlineMarkdown text="$C$" />
                            </span>
                            <span className="font-mono font-bold text-amber-950 bg-white px-2 py-0.5 rounded border border-amber-300 shadow-2xs">
                              <InlineMarkdown text="$U$" />
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            ) : screen.screenId === 'M1L2-S02' ? (
              <div className="flex h-full flex-col items-center justify-start gap-4 sm:gap-5 w-full max-w-5xl xl:max-w-6xl mx-auto pt-1 sm:pt-2">
                {/* 2 Concept Highlight Cards on top */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 w-full">
                  <div className="rounded-xl border border-sky-200 bg-gradient-to-br from-sky-50 to-white p-3.5 sm:p-4 shadow-sm">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-sky-700 text-white font-extrabold text-xs shadow-sm">
                        C
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider text-sky-800">
                        {L('Continuous Data (ข้อมูลต่อเนื่อง)', 'Continuous Data')}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                      {L('ได้จากการ', 'Obtained by')}{' '}
                      <strong className="text-sky-800">{L('"วัดค่า"', 'measuring')}</strong>{' '}
                      {L('ตามความละเอียดของเครื่องมือวัด ซอยเป็นทศนิยมได้ไม่สิ้นสุด', 'along an infinitely divisible decimal scale')}
                    </p>
                  </div>

                  <div className="rounded-xl border border-amber-200 bg-gradient-to-br from-amber-50 to-white p-3.5 sm:p-4 shadow-sm">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-amber-600 text-white font-extrabold text-xs shadow-sm">
                        A
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider text-amber-900">
                        {L('Discrete / Attribute Data (ข้อมูลเชิงคุณลักษณะ/จำนวนนับ)', 'Discrete / Attribute Data')}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                      {L('ได้จากการ', 'Obtained by')}{' '}
                      <strong className="text-amber-800">{L('"นับจำนวนหรือจัดหมวดหมู่"', 'counting or classifying')}</strong>{' '}
                      {L('เป็นจำนวนเต็มชัดเจน ไม่มีทศนิยม', 'into whole numbers or distinct categories')}
                    </p>
                  </div>
                </div>

                {/* Enhanced 3x3 Comparison Table */}
                <div className="w-full">
                  <div className="overflow-hidden rounded-xl border border-slate-300 shadow-sm bg-white">
                    <table className="w-full border-collapse text-left">
                      <thead>
                        <tr className="border-b border-slate-300 bg-white text-slate-900">
                          <th className="w-[22%] px-4 sm:px-5 py-3 border-r border-slate-300 text-sm sm:text-base font-extrabold text-slate-900">
                            {L('มิติเปรียบเทียบ', 'Dimension')}
                          </th>
                          <th className="w-[39%] px-4 sm:px-5 py-3 border-r border-slate-300 text-sm sm:text-base font-extrabold text-sky-700">
                            {L('Continuous Data (ข้อมูลต่อเนื่อง)', 'Continuous Data')}
                          </th>
                          <th className="w-[39%] px-4 sm:px-5 py-3 text-sm sm:text-base font-extrabold text-amber-700">
                            {L('Discrete / Attribute Data (ข้อมูลเชิงคุณลักษณะ/จำนวนนับ)', 'Discrete / Attribute Data')}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 text-sm sm:text-base">
                        {/* แถวที่ 1: ลักษณะค่าข้อมูล */}
                        <tr className="hover:bg-slate-50 transition-colors">
                          <td className="px-4 sm:px-5 py-3.5 sm:py-4 border-r border-slate-200 font-bold text-slate-900 bg-slate-50/70 align-top">
                            {L('ลักษณะค่าข้อมูล', 'Data Nature')}
                          </td>
                          <td className="px-4 sm:px-5 py-3.5 sm:py-4 border-r border-slate-200 text-slate-700 leading-relaxed bg-sky-50/20 align-top">
                            <div>
                              {L('แบ่งย่อยเป็นทศนิยมได้ไม่สิ้นสุดตามความละเอียดของเครื่องมือวัด', 'Infinitely divisible into decimals based on instrument resolution')}
                            </div>
                            <div className="mt-1.5 flex flex-wrap gap-1.5 text-xs text-sky-800 font-semibold">
                              <span className="rounded bg-sky-100 px-2 py-0.5 border border-sky-300">
                                {L('ซอยละเอียดเป็นช่วงต่อเนื่อง (Continuum)', 'Divisible along a Continuum')}
                              </span>
                            </div>
                          </td>
                          <td className="px-4 sm:px-5 py-3.5 sm:py-4 text-slate-700 leading-relaxed bg-amber-50/20 align-top">
                            <div>
                              {L('เป็นจำนวนนับเต็มหน่วย หรือหมวดหมู่ชัดเจน (ไม่มีทศนิยม)', 'Whole-number counts or distinct categories (no decimals)')}
                            </div>
                            <div className="mt-1.5 flex flex-wrap gap-1.5 text-xs text-amber-900 font-semibold">
                              <span className="rounded bg-amber-100 px-2 py-0.5 border border-amber-300">
                                {L('นับเป็นจำนวนเต็มชัดเจน (ไม่มี 1.5 จุด)', 'Strict whole counts (no 1.5 defects)')}
                              </span>
                            </div>
                          </td>
                        </tr>

                        {/* แถวที่ 2: ตัวอย่างในโรงงาน */}
                        <tr className="hover:bg-slate-50 transition-colors">
                          <td className="px-4 sm:px-5 py-3.5 sm:py-4 border-r border-slate-200 font-bold text-slate-900 bg-slate-50/70 align-top">
                            {L('ตัวอย่างในโรงงาน', 'Factory Examples')}
                          </td>
                          <td className="px-4 sm:px-5 py-3.5 sm:py-4 border-r border-slate-200 text-slate-800 leading-relaxed bg-sky-50/20 align-top">
                            <div className="font-semibold text-slate-900 mb-1">
                              {L('ขนาดเพลา:', 'Shaft Diameter:')}
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs sm:text-sm">
                              <span className="rounded bg-white px-2 py-0.5 border border-slate-300 text-sky-900 font-bold">50.00 mm</span>
                              <span className="text-slate-500">→</span>
                              <span className="rounded bg-white px-2 py-0.5 border border-slate-300 text-sky-900 font-bold">50.01 mm</span>
                              <span className="text-slate-500">→</span>
                              <span className="rounded bg-white px-2 py-0.5 border border-slate-300 text-sky-900 font-bold">50.014 mm</span>
                            </div>
                            <div className="text-xs text-slate-500 mt-1.5">
                              {L('รวมถึงน้ำหนัก (g), แรงบิด (N·m), อุณหภูมิ (°C)', 'Also Weight (g), Torque (N·m), Temperature (°C)')}
                            </div>
                          </td>
                          <td className="px-4 sm:px-5 py-3.5 sm:py-4 text-slate-800 leading-relaxed bg-amber-50/20 align-top">
                            <div className="font-semibold text-slate-900 mb-1">
                              {L('จำนวนจุดเสีย & สถานะ:', 'Defect Counts & Status:')}
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm">
                              <span className="rounded bg-white px-2 py-0.5 border border-slate-300 font-mono font-bold text-amber-900">
                                {L('0, 1, 2, 3 จุด', '0, 1, 2, 3 defects')}
                              </span>
                              <span className="text-slate-500">|</span>
                              <span className="rounded bg-white px-2 py-0.5 border border-slate-300 font-semibold text-slate-800">Pass / Fail</span>
                              <span className="text-slate-500">|</span>
                              <span className="rounded bg-white px-2 py-0.5 border border-slate-300 font-semibold text-slate-800">Day / Night</span>
                            </div>
                            <div className="text-xs text-slate-500 mt-1.5">
                              {L('เช่น จำนวน Scratch, รอย Burr, ฟองอากาศ, คราบน้ำมัน', 'e.g., Scratch, Burr, Air Bubble, Oil Stain counts')}
                            </div>
                          </td>
                        </tr>

                        {/* แถวที่ 3: ข้อควรระวังหน้างาน */}
                        <tr className="hover:bg-slate-50 transition-colors">
                          <td className="px-4 sm:px-5 py-3.5 sm:py-4 border-r border-slate-200 font-bold text-slate-900 bg-slate-50/70 align-top">
                            {L('ข้อควรระวังหน้างาน', 'Shop-Floor Caution')}
                          </td>
                          <td className="px-4 sm:px-5 py-3.5 sm:py-4 border-r border-slate-200 text-slate-700 leading-relaxed bg-sky-50/20 align-top">
                            <div>
                              {L('หากใช้เครื่องมือวัดหยาบเกินไป (Resolution ต่ำ เช่น อ่านได้ทีละ ', 'Using an overly coarse gauge (low resolution, e.g. ')}
                              <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-slate-800">0.5 mm</code>
                              {L(') ข้อมูลจะกลายเป็นขั้นๆ จนวิเคราะห์ SPC ไม่แม่นยำ', ' steps) turns data into steps and weakens SPC analysis')}
                            </div>
                            <div className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-rose-50 border border-rose-300 px-2.5 py-1 text-xs font-bold text-rose-800">
                              {L('⚠️ ระวัง Chunky Data (Insufficient Discrimination)', '⚠️ Beware Chunky Data (Insufficient Discrimination)')}
                            </div>
                          </td>
                          <td className="px-4 sm:px-5 py-3.5 sm:py-4 text-slate-700 leading-relaxed bg-amber-50/20 align-top">
                            <div>
                              {L('ต้องเก็บขนาดตัวอย่าง (', 'Must collect a large enough ')}
                              <strong className="text-slate-900">Sample Size</strong>
                              {L(') ให้มากพอจึงจะเห็นแนวโน้มการเปลี่ยนแปลงและสัญญาณเตือน', ' to detect shifts and early warning signals')}
                            </div>
                            <div className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-amber-100/80 border border-amber-300 px-2.5 py-1 text-xs font-bold text-amber-900">
                              {L('💡 ต้องใช้ขนาดตัวอย่างมากกว่า Variable หลายเท่า', '💡 Requires a much larger sample size than Variable data')}
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            ) : screen.screenId === 'M1L2-S03' ? (
              <div className="flex h-full flex-col items-center justify-start gap-3.5 sm:gap-4 w-full max-w-5xl xl:max-w-6xl mx-auto pt-0 sm:pt-1">
                {/* 4 NOIR Hierarchy Cards on top (Enlarged font & clear badges) */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3 w-full">
                  {/* Card N */}
                  <div className="rounded-xl border border-sky-300 bg-gradient-to-br from-sky-50 to-white p-2.5 sm:p-3 shadow-2xs">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-sky-700 text-white font-extrabold text-xs sm:text-sm shadow-xs">
                        N
                      </span>
                      <span className="text-sm sm:text-base font-extrabold text-sky-900">
                        {L('Nominal (นามบัญญัติ)', 'Nominal')}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 leading-tight">
                      {L('แค่ชื่อหรือป้ายกำกับ', 'Names or labels only')}{' '}
                      <strong className="text-rose-700 font-bold">{L('(ห้าม Mean!)', '(No Mean!)')}</strong>
                    </p>
                  </div>

                  {/* Card O */}
                  <div className="rounded-xl border border-indigo-300 bg-gradient-to-br from-indigo-50 to-white p-2.5 sm:p-3 shadow-2xs">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-indigo-700 text-white font-extrabold text-xs sm:text-sm shadow-xs">
                        O
                      </span>
                      <span className="text-sm sm:text-base font-extrabold text-indigo-900">
                        {L('Ordinal (เรียงลำดับ)', 'Ordinal')}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 leading-tight">
                      {L('จัดลำดับได้ แต่ช่วงห่างไม่เท่ากัน', 'Ranked order, unequal intervals')}
                    </p>
                  </div>

                  {/* Card I */}
                  <div className="rounded-xl border border-amber-300 bg-gradient-to-br from-amber-50 to-white p-2.5 sm:p-3 shadow-2xs">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-amber-600 text-white font-extrabold text-xs sm:text-sm shadow-xs">
                        I
                      </span>
                      <span className="text-sm sm:text-base font-extrabold text-amber-900">
                        {L('Interval (อันตรภาค)', 'Interval')}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 leading-tight">
                      {L('ช่วงห่างเท่ากัน แต่', 'Equal intervals,')}{' '}
                      <strong className="text-slate-900 font-semibold">{L('ไม่มีศูนย์แท้', 'no true zero')}</strong>
                    </p>
                  </div>

                  {/* Card R */}
                  <div className="rounded-xl border border-emerald-300 bg-gradient-to-br from-emerald-50 to-white p-2.5 sm:p-3 shadow-2xs">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-700 text-white font-extrabold text-xs sm:text-sm shadow-xs">
                        R
                      </span>
                      <span className="text-sm sm:text-base font-extrabold text-emerald-900">
                        {L('Ratio (อัตราส่วน)', 'Ratio')}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 leading-tight">
                      {L('มีศูนย์แท้ ทรงพลังที่สุดใน SPC', 'True zero, most powerful in SPC')}
                    </p>
                  </div>
                </div>

                {/* Full-Width 5-Column NOIR Comparison Table (Enlarged fonts) */}
                <div className="w-full">
                  <div className="overflow-hidden rounded-xl border border-slate-300 shadow-sm bg-white">
                    <table className="w-full border-collapse text-left text-sm sm:text-base">
                      <thead>
                        <tr className="border-b border-slate-300 bg-white text-slate-900 text-xs sm:text-sm">
                          <th className="w-[15%] px-4 py-2.5 sm:py-3 border-r border-slate-300 font-extrabold text-slate-900">
                            {L('มาตรา (Scale)', 'Scale')}
                          </th>
                          <th className="w-[21%] px-4 py-2.5 sm:py-3 border-r border-slate-300 font-extrabold text-sky-700">
                            {L('ความหมาย & นิยาม', 'Meaning & Definition')}
                          </th>
                          <th className="w-[23%] px-4 py-2.5 sm:py-3 border-r border-slate-300 font-extrabold text-amber-700">
                            {L('ตัวอย่างในโรงงาน', 'Factory Examples')}
                          </th>
                          <th className="w-[20%] px-4 py-2.5 sm:py-3 border-r border-slate-300 font-extrabold text-emerald-700">
                            {L('สถิติที่คำนวณได้', 'Valid Statistics')}
                          </th>
                          <th className="w-[21%] px-4 py-2.5 sm:py-3 font-extrabold text-rose-700">
                            {L('ข้อควรระวังสำคัญ', 'Key Caution')}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                        {/* แถวที่ 1: N */}
                        <tr className="hover:bg-slate-50 transition-colors">
                          <td className="px-4 py-2.5 sm:py-3 border-r border-slate-200 font-bold bg-sky-50/40 text-slate-900">
                            <div className="flex items-center gap-1.5">
                              <span className="rounded bg-sky-700 px-2 py-0.5 text-xs font-bold text-white shadow-2xs">N</span>
                              <span className="text-sm sm:text-base font-bold">Nominal</span>
                            </div>
                            <div className="text-xs text-slate-500 mt-0.5">{L('นามบัญญัติ', 'Categories / Labels')}</div>
                          </td>
                          <td className="px-4 py-2.5 sm:py-3 border-r border-slate-200 text-slate-800 leading-relaxed">
                            {L('ชื่อ/ป้ายกำกับ จำแนกกลุ่ม', 'Names/labels grouping items')}{' '}
                            <span className="text-slate-500">{L('(เรียงลำดับไม่ได้)', '(no inherent order)')}</span>
                          </td>
                          <td className="px-4 py-2.5 sm:py-3 border-r border-slate-200 text-slate-800 leading-relaxed">
                            {L('รหัสกะ', 'Shift')} (<code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">Day/Night</code>), {L('ชนิด Defect', 'Defect type')}, <strong className="text-sky-950 font-bold">Cavity 1, 2, 3, 4</strong>
                          </td>
                          <td className="px-4 py-2.5 sm:py-3 border-r border-slate-200 text-slate-800 leading-relaxed">
                            <span className="rounded bg-sky-100 px-2 py-0.5 text-xs font-bold text-sky-900 border border-sky-300 mr-1.5 shadow-2xs">Mode</span>
                            {L('% สัดส่วน, Pareto', '%, Proportions, Pareto')}
                          </td>
                          <td className="px-4 py-2.5 sm:py-3 bg-rose-50/30 text-rose-800 leading-relaxed font-bold">
                            {L('⚠️ ห้ามหา Mean เด็ดขาด', '⚠️ Never calculate a Mean')}
                            <div className="text-xs font-normal text-slate-600 mt-0.5">
                              {L('(Cavity 1 กับ 3 เฉลี่ยเป็น 2 ไม่ได้)', '(Cavity 1 & 3 do not average to 2)')}
                            </div>
                          </td>
                        </tr>

                        {/* แถวที่ 2: O */}
                        <tr className="hover:bg-slate-50 transition-colors">
                          <td className="px-4 py-2.5 sm:py-3 border-r border-slate-200 font-bold bg-indigo-50/40 text-slate-900">
                            <div className="flex items-center gap-1.5">
                              <span className="rounded bg-indigo-700 px-2 py-0.5 text-xs font-bold text-white shadow-2xs">O</span>
                              <span className="text-sm sm:text-base font-bold">Ordinal</span>
                            </div>
                            <div className="text-xs text-slate-500 mt-0.5">{L('เรียงลำดับ', 'Ranked Order')}</div>
                          </td>
                          <td className="px-4 py-2.5 sm:py-3 border-r border-slate-200 text-slate-800 leading-relaxed">
                            {L('จัดอันดับได้ แต่ช่วงห่างแต่ละขั้น', 'Can be ranked, but intervals are')}{' '}
                            <strong className="text-slate-900 font-bold">{L('ไม่เท่ากัน', 'unequal')}</strong>
                          </td>
                          <td className="px-4 py-2.5 sm:py-3 border-r border-slate-200 text-slate-800 leading-relaxed">
                            {L('เกรดผิว', 'Surface grade')} (<code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">Poor/Fair/Good</code>),{' '}
                            {L('คะแนน', 'Rating')} <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">{L('1–5 ดาว', '1–5 stars')}</code>, {L('ทักษะช่าง', 'Skill level')}
                          </td>
                          <td className="px-4 py-2.5 sm:py-3 border-r border-slate-200 text-slate-800 leading-relaxed">
                            <span className="rounded bg-indigo-100 px-2 py-0.5 text-xs font-bold text-indigo-900 border border-indigo-300 mr-1.5 shadow-2xs">Median</span>
                            Mode, Percentile
                          </td>
                          <td className="px-4 py-2.5 sm:py-3 bg-amber-50/30 text-slate-800 leading-relaxed">
                            {L('ระยะห่าง', 'Gap')} <code className="font-mono text-xs font-bold text-amber-900 bg-white px-1.5 py-0.5 rounded border border-amber-300">1→2 ≠ 4→5</code>
                            <div className="text-xs text-slate-600 mt-0.5">
                              {L('(ห้ามนำมาบวกลบตรงๆ)', '(Cannot add/subtract directly)')}
                            </div>
                          </td>
                        </tr>

                        {/* แถวที่ 3: I */}
                        <tr className="hover:bg-slate-50 transition-colors">
                          <td className="px-4 py-2.5 sm:py-3 border-r border-slate-200 font-bold bg-amber-50/40 text-slate-900">
                            <div className="flex items-center gap-1.5">
                              <span className="rounded bg-amber-600 px-2 py-0.5 text-xs font-bold text-white shadow-2xs">I</span>
                              <span className="text-sm sm:text-base font-bold">Interval</span>
                            </div>
                            <div className="text-xs text-slate-500 mt-0.5">{L('อันตรภาค', 'Equal Intervals')}</div>
                          </td>
                          <td className="px-4 py-2.5 sm:py-3 border-r border-slate-200 text-slate-800 leading-relaxed">
                            {L('ช่วงห่างเท่ากัน บวกลบได้ แต่', 'Equal intervals, add/subtract valid,')}{' '}
                            <strong className="text-amber-950 font-bold">{L('ไม่มีศูนย์แท้', 'no true zero')}</strong>
                          </td>
                          <td className="px-4 py-2.5 sm:py-3 border-r border-slate-200 text-slate-800 leading-relaxed">
                            {L('อุณหภูมิเตาอบ', 'Oven temp')} <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">°C / °F</code>
                            <div className="text-xs text-slate-500 mt-0.5">
                              {L('(0°C ไม่ได้แปลว่าไร้ความร้อน)', '(0°C does not mean zero heat)')}
                            </div>
                          </td>
                          <td className="px-4 py-2.5 sm:py-3 border-r border-slate-200 text-slate-800 leading-relaxed">
                            <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-900 border border-amber-300 mr-1.5 shadow-2xs">Mean</span>
                            SD, Variance, Range
                          </td>
                          <td className="px-4 py-2.5 sm:py-3 text-slate-800 leading-relaxed">
                            {L('ห้ามพูดว่า', 'Never say')}{' '}
                            <strong className="text-slate-900 font-bold">{L('"40°C ร้อนเป็น 2 เท่าของ 20°C"', '"40°C is twice as hot as 20°C"')}</strong>
                          </td>
                        </tr>

                        {/* แถวที่ 4: R */}
                        <tr className="hover:bg-slate-50 transition-colors">
                          <td className="px-4 py-2.5 sm:py-3 border-r border-slate-200 font-bold bg-emerald-50/40 text-slate-900">
                            <div className="flex items-center gap-1.5">
                              <span className="rounded bg-emerald-700 px-2 py-0.5 text-xs font-bold text-white shadow-2xs">R</span>
                              <span className="text-sm sm:text-base font-bold">Ratio</span>
                            </div>
                            <div className="text-xs text-slate-500 mt-0.5">{L('อัตราส่วน', 'True Zero')}</div>
                          </td>
                          <td className="px-4 py-2.5 sm:py-3 border-r border-slate-200 text-slate-800 leading-relaxed">
                            {L('ช่วงห่างเท่ากัน และ', 'Equal intervals and')}{' '}
                            <strong className="text-emerald-950 font-bold">{L('มีศูนย์แท้ (True Zero)', 'True Zero')}</strong>
                          </td>
                          <td className="px-4 py-2.5 sm:py-3 border-r border-slate-200 text-slate-800 leading-relaxed">
                            {L('ความยาว', 'Length')} (<code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">mm</code>), {L('น้ำหนัก', 'Weight')} (<code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">g</code>), Torque (<code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">N·m</code>), Defect
                          </td>
                          <td className="px-4 py-2.5 sm:py-3 border-r border-slate-200 text-emerald-950 font-bold leading-relaxed">
                            <span className="inline-block rounded bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-950 border border-emerald-300 shadow-2xs">
                              {L('คำนวณได้ทุกตัว', 'All Statistics Valid')}
                            </span>
                            <div className="text-xs font-normal text-slate-600 mt-0.5">
                              {L('Mean, SD, CV, % สัดส่วน', 'Mean, SD, CV, % Proportions')}
                            </div>
                          </td>
                          <td className="px-4 py-2.5 sm:py-3 bg-emerald-50/30 text-emerald-950 leading-relaxed">
                            💡 <strong className="text-emerald-950 font-bold">{L('ทรงพลังที่สุดในวิศวกรรม', 'Most powerful in engineering')}</strong>
                            <div className="text-xs text-slate-600 mt-0.5">
                              {L(
                                'มี 0 แท้ คำนวณสัดส่วนกี่เท่าและค่า CV (%) ได้ครบทุกตัว (ส่วน Control Chart และ Cpk(AIAG) ใช้ได้ตั้งแต่ระดับ Interval Scale เช่น อุณหภูมิ °C เป็นต้นไป)',
                                'True zero allows ratios and CV (%) for all values (Control Charts and Cpk(AIAG) work from Interval scale upward, e.g. °C)'
                              )}
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            ) : screen.screenId === 'M1L2-S05' ? (
              <div className="flex h-full flex-col items-center justify-start gap-3 sm:gap-4 w-full max-w-5xl xl:max-w-6xl mx-auto pt-0 sm:pt-1">
                {/* Banner สรุป 3 กับดักที่พบบ่อย */}
                <div className="w-full rounded-xl border border-amber-300 bg-gradient-to-r from-amber-50 via-white to-amber-50/50 p-3 sm:p-3.5 shadow-2xs flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-600 text-white font-extrabold text-sm shadow-xs">
                      !
                    </span>
                    <div>
                      <h3 className="text-sm sm:text-base font-extrabold text-slate-900 leading-tight">
                        {L('สรุป 3 กับดักที่พบบ่อยจาก Workshop 1 (Common Pitfalls & Statistical Rationale)', '3 Common Pitfalls from Workshop 1 (Statistical Rationale)')}
                      </h3>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {L('จุดวิกฤตที่วิศวกรมักจำแนกผิดพลาด พร้อมคำอธิบายและเหตุผลทางสถิติวิศวกรรม', 'Critical classification mistakes engineers often make, with statistical explanations')}
                      </p>
                    </div>
                  </div>
                  <span className="hidden sm:inline-flex rounded-md bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-900 border border-amber-300">
                    Workshop 1 Review
                  </span>
                </div>

                {/* ตาราง 3 กับดัก ขยับขึ้นด้านบน ชัดเจน โดดเด่น สวยงาม */}
                <div className="w-full">
                  <div className="overflow-hidden rounded-xl border border-slate-300 shadow-sm bg-white">
                    <table className="w-full border-collapse text-left">
                      <thead>
                        <tr className="border-b border-slate-300 bg-white text-slate-900">
                          <th className="w-[28%] px-4 py-3 border-r border-slate-300 text-xs sm:text-sm font-extrabold text-slate-900">
                            {L('รายการข้อมูลหน้างาน', 'Shop-Floor Item')}
                          </th>
                          <th className="w-[20%] px-4 py-3 border-r border-slate-300 text-xs sm:text-sm font-extrabold text-rose-700">
                            {L('มักเข้าใจผิดเป็น ⚠️', 'Common Mistake ⚠️')}
                          </th>
                          <th className="w-[24%] px-4 py-3 border-r border-slate-300 text-xs sm:text-sm font-extrabold text-emerald-700">
                            {L('คำตอบที่ถูกต้อง ✓', 'Correct Answer ✓')}
                          </th>
                          <th className="w-[28%] px-4 py-3 text-xs sm:text-sm font-extrabold text-sky-700">
                            {L('เหตุผลทางสถิติวิศวกรรม', 'Statistical Rationale')}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                        {/* แถวที่ 1: Go / No-Go Plug Gauge */}
                        <tr className="hover:bg-slate-50 transition-colors">
                          <td className="px-4 py-3.5 border-r border-slate-200 font-bold text-slate-900 bg-slate-50/70 align-top">
                            <div className="text-sm sm:text-base text-slate-900 font-extrabold">
                              1. Go / No-Go Plug Gauge
                            </div>
                            <div className="text-xs text-slate-500 font-normal mt-0.5">
                              {L('(เกจสวมเช็คขนาดรูหรือเพลา)', '(Pin/plug gauge for bore or shaft)')}
                            </div>
                          </td>
                          <td className="px-4 py-3.5 border-r border-slate-200 bg-rose-50/20 text-rose-900 align-top leading-relaxed">
                            <span className="inline-flex items-center gap-1 rounded bg-rose-100 px-2 py-0.5 text-xs font-bold text-rose-800 border border-rose-300 mb-1">
                              ✕ Variable Data
                            </span>
                            <div className="text-xs text-slate-600">
                              {L('เห็นว่าเช็คขนาดมิติ จึงนึกว่าวัดค่าได้', 'Checks dimensions, so assumed to be measured')}
                            </div>
                          </td>
                          <td className="px-4 py-3.5 border-r border-slate-200 bg-emerald-50/20 text-emerald-950 align-top leading-relaxed">
                            <span className="inline-flex items-center gap-1 rounded bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-900 border border-emerald-300 shadow-2xs mb-1">
                              ✓ Attribute (Nominal)
                            </span>
                            <div className="text-xs text-slate-700">
                              {L('ผลที่ได้คือสถานะ "ผ่าน / ไม่ผ่าน"', 'Output is only "Pass / Fail" status')}
                            </div>
                          </td>
                          <td className="px-4 py-3.5 text-slate-700 align-top leading-relaxed">
                            {L(
                              'แม้ใช้ตรวจขนาดเพลา แต่ค่าที่บันทึกคือ "ผ่าน หรือ ไม่ผ่าน" ไม่ใช่ตัวเลขต่อเนื่องที่วัดได้ จึงต้องใช้ Attribute Control Charts',
                              'Even though it checks shaft size, the recorded result is "Pass or Fail", not a continuous number — so use Attribute Control Charts'
                            )}
                          </td>
                        </tr>

                        {/* แถวที่ 2: หมายเลข Cavity */}
                        <tr className="hover:bg-slate-50 transition-colors">
                          <td className="px-4 py-3.5 border-r border-slate-200 font-bold text-slate-900 bg-slate-50/70 align-top">
                            <div className="text-sm sm:text-base text-slate-900 font-extrabold">
                              {L('2. หมายเลข Cavity (1, 2, 3, 4)', '2. Cavity Number (1, 2, 3, 4)')}
                            </div>
                            <div className="text-xs text-slate-500 font-normal mt-0.5">
                              {L('(หลุมแม่พิมพ์ฉีดพลาสติก)', '(Injection mold cavities)')}
                            </div>
                          </td>
                          <td className="px-4 py-3.5 border-r border-slate-200 bg-rose-50/20 text-rose-900 align-top leading-relaxed">
                            <span className="inline-flex items-center gap-1 rounded bg-rose-100 px-2 py-0.5 text-xs font-bold text-rose-800 border border-rose-300 mb-1">
                              ✕ Ratio Scale
                            </span>
                            <div className="text-xs text-slate-600">
                              {L('เห็นตัวเลข 1, 2, 3, 4 จึงนึกว่าเป็นตัวเลข', 'Sees digits 1, 2, 3, 4 and assumes numeric')}
                            </div>
                          </td>
                          <td className="px-4 py-3.5 border-r border-slate-200 bg-emerald-50/20 text-emerald-950 align-top leading-relaxed">
                            <span className="inline-flex items-center gap-1 rounded bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-900 border border-emerald-300 shadow-2xs mb-1">
                              ✓ Attribute (Nominal)
                            </span>
                            <div className="text-xs text-slate-700">
                              {L('เป็นป้ายชื่อระบุตำแหน่ง (Label)', 'Just a location label')}
                            </div>
                          </td>
                          <td className="px-4 py-3.5 text-slate-700 align-top leading-relaxed">
                            {L(
                              'ตัวเลขเป็นเพียง ชื่อเรียกหลุมแม่พิมพ์ นำมาบวกลบหรือหาค่าเฉลี่ยไม่ได้ (เช่น Cavity 1 กับ 3 ไม่ได้เฉลี่ยเป็น Cavity 2)',
                              'The digits are only mold cavity labels and cannot be added or averaged (e.g., Cavity 1 and 3 do not average to Cavity 2)'
                            )}
                          </td>
                        </tr>

                        {/* แถวที่ 3: อุณหภูมิเตาอบ */}
                        <tr className="hover:bg-slate-50 transition-colors">
                          <td className="px-4 py-3.5 border-r border-slate-200 font-bold text-slate-900 bg-slate-50/70 align-top">
                            <div className="text-sm sm:text-base text-slate-900 font-extrabold">
                              {L('3. อุณหภูมิเตาอบ (°C)', '3. Oven Temperature (°C)')}
                            </div>
                            <div className="text-xs text-slate-500 font-normal mt-0.5">
                              {L('(องศาเซลเซียส / ฟาเรนไฮต์)', '(Celsius / Fahrenheit)')}
                            </div>
                          </td>
                          <td className="px-4 py-3.5 border-r border-slate-200 bg-rose-50/20 text-rose-900 align-top leading-relaxed">
                            <span className="inline-flex items-center gap-1 rounded bg-rose-100 px-2 py-0.5 text-xs font-bold text-rose-800 border border-rose-300 mb-1">
                              ✕ Ratio Scale
                            </span>
                            <div className="text-xs text-slate-600">
                              {L('วัดค่าได้ มีทศนิยม จึงนึกว่ามีศูนย์แท้', 'Measured with decimals, so assumed true zero')}
                            </div>
                          </td>
                          <td className="px-4 py-3.5 border-r border-slate-200 bg-emerald-50/20 text-emerald-950 align-top leading-relaxed">
                            <span className="inline-flex items-center gap-1 rounded bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-900 border border-emerald-300 shadow-2xs mb-1">
                              ✓ Variable Continuous (Interval)
                            </span>
                            <div className="text-xs text-slate-700">
                              {L('อันตรภาค (ช่วงห่างเท่ากัน แต่ไม่มีศูนย์แท้)', 'Interval (equal steps, no true zero)')}
                            </div>
                          </td>
                          <td className="px-4 py-3.5 text-slate-700 align-top leading-relaxed">
                            {L('ที่ ', 'At ')}
                            <strong className="text-slate-900 font-bold">
                              {L('0 °C ไม่ใช่จุดที่พลังงานความร้อนเป็นศูนย์แท้', '0 °C there is still thermal energy (not true zero)')}
                            </strong>{' '}
                            {L('(เทียบสัดส่วนกี่เท่าไม่ได้ ห้ามพูดว่า 40°C ร้อนเป็น 2 เท่าของ 20°C)', '(ratios are invalid — never say 40°C is twice as hot as 20°C)')}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            ) : currentSlide.kind === 'visual-content' ? (
              BATCH2_LAYOUT_SCREENS.has(screen.screenId) ? (
                <Batch2Layout screen={screen} markdown={cleanMarkdown} step={activeStep} />
              ) : screen.screenId === 'M1L3-S01' ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start w-full">
                  <div className="flex flex-col justify-start">
                    <div className="rounded-2xl border border-sky-200 bg-sky-50/60 p-3.5 sm:p-4 shadow-xs">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="h-2 w-2 rounded-full bg-sky-600 animate-pulse" />
                        <span className="text-xs font-bold uppercase tracking-wider text-sky-900">
                          {L('สูตรและการคำนวณหน้างาน', 'Formula & Shop-Floor Calculation')}
                        </span>
                      </div>

                      {/* Formula Showcase: Neat, balanced, and Centered in Card */}
                      <div className="my-2 rounded-xl border border-sky-200 bg-white py-2 px-3 shadow-2xs flex justify-center items-center text-center">
                        <span className="text-base sm:text-lg font-bold text-sky-950 font-serif">
                          <InlineMarkdown text="$\bar{X} = \frac{\sum_{i=1}^{n} X_i}{n}$" />
                        </span>
                      </div>

                      <div className="mt-2.5 space-y-2 text-xs sm:text-sm text-slate-800">
                        <div>
                          <strong className="font-bold text-slate-900">{L('ตัวอย่างคำนวณ:', 'Example:')}</strong>
                          <div className="mt-1 rounded-lg bg-white/90 py-1.5 px-2.5 border border-sky-200/70 text-center text-xs sm:text-sm font-mono font-semibold text-slate-800 overflow-x-auto">
                            <InlineMarkdown text="$\bar{X} = \frac{50.00 + 50.01 + 49.99 + 50.02 + 50.00}{5} = \frac{250.02}{5} = 50.004\text{ mm}$" />
                          </div>
                        </div>
                        <p className="leading-relaxed">
                          <strong className="font-bold text-slate-900">{L('การใช้หน้างาน:', 'Shop-Floor Use:')}</strong>{' '}
                          {L('วัด', 'Measures')} <strong className="text-sky-900 font-bold">Process Centering</strong>{' '}
                          <span className="whitespace-nowrap">{L('(อยู่ตรง Target หรือเยื้อง)', '(on-target vs shifted)')}</span>
                        </p>
                        <p className="leading-relaxed">
                          <strong className="font-bold text-slate-900">{L('จุดอ่อน:', 'Limitation:')}</strong>{' '}
                          {L('ไวต่อ Outlier มาก', 'Very sensitive to outliers')}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col justify-start">
                    <OutlierMeanMedianLab
                      title={L('แบบจำลองผลกระทบของ Outlier ต่อค่าเฉลี่ย', 'Simulator: Outlier Impact on Mean')}
                    />
                  </div>
                </div>
              ) : screen.screenId === 'M1L3-S02' ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start w-full">
                  <div className="flex flex-col justify-start">
                    <div className="rounded-2xl border border-sky-200 bg-sky-50/60 p-3.5 sm:p-4 shadow-xs">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="h-2 w-2 rounded-full bg-sky-600 animate-pulse" />
                        <span className="text-xs font-bold uppercase tracking-wider text-sky-900">
                          {L('หลักการและวิธีหาค่ามัธยฐาน (Median)', 'Median Concept & Calculation')}
                        </span>
                      </div>

                      <div className="my-2 rounded-xl border border-sky-200 bg-white py-2 px-3 shadow-2xs">
                        <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                          <strong className="font-bold text-slate-900">{L('วิธีหา:', 'Method:')}</strong>{' '}
                          {L('เรียงข้อมูลจากน้อยไปมาก:', 'Sort values from lowest to highest:')}
                        </p>
                        <div className="mt-1 rounded-lg bg-slate-50 py-1.5 px-2.5 border border-sky-200/70 text-center text-xs sm:text-sm font-mono font-semibold text-slate-800 overflow-x-auto">
                          <span>49.99, 50.00, </span>
                          <span className="bg-emerald-100 text-emerald-950 font-bold px-1.5 py-0.5 rounded border border-emerald-300">
                            [50.00]
                          </span>
                          <span>, 50.01, 50.02</span>
                          <span className="font-sans font-bold text-emerald-900 ml-2">
                            → Median = 50.00 mm
                          </span>
                        </div>
                        <div className="mt-1 text-[11px] text-slate-600 text-center">
                          {L('(ถ้า ', '(If ')}
                          <InlineMarkdown text="$n$" />
                          {L(' เป็นเลขคู่ ให้เอา 2 ตัวกลางมาบวกกันหาร 2)', ' is even, average the two middle values)')}
                        </div>
                      </div>

                      <div className="mt-2.5 space-y-2">
                        <div className="text-xs font-bold text-slate-900">
                          {L('ตารางเปรียบเทียบ Mean vs Median เมื่อมี Outlier:', 'Mean vs Median with an Outlier:')}
                        </div>
                        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-2xs">
                          <table className="w-full text-[11px] sm:text-xs text-left border-collapse">
                            <thead>
                              <tr className="border-b border-slate-300 bg-slate-50/70 text-slate-900 font-bold">
                                <th className="px-2.5 py-1.5 border-r border-slate-300">{L('สถานการณ์', 'Scenario')}</th>
                                <th className="px-2 py-1.5 border-r border-slate-300">{L('ข้อมูล (mm)', 'Data (mm)')}</th>
                                <th className="px-2 py-1.5 border-r border-slate-300 text-center">
                                  Mean (<InlineMarkdown text="$\bar{X}$" />)
                                </th>
                                <th className="px-2 py-1.5 border-r border-slate-300 text-center">
                                  Median
                                </th>
                                <th className="px-2.5 py-1.5">{L('การตีความหน้างาน', 'Shop-Floor Interpretation')}</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              <tr className="hover:bg-slate-50">
                                <td className="px-2.5 py-2 font-bold text-slate-800 border-r border-slate-100 whitespace-nowrap">
                                  {L('ปกติ (ไร้ Outlier)', 'Normal (No Outlier)')}
                                </td>
                                <td className="px-2 py-2 font-mono text-[10px] sm:text-[11px] text-slate-600 border-r border-slate-100">
                                  49.99, 50.00, 50.00, 50.01, 50.02
                                </td>
                                <td className="px-2 py-2 font-mono text-center font-bold text-slate-800 border-r border-slate-100 whitespace-nowrap">
                                  50.004 mm
                                </td>
                                <td className="px-2 py-2 font-mono text-center font-bold text-emerald-800 border-r border-slate-100 whitespace-nowrap">
                                  50.000 mm
                                </td>
                                <td className="px-2.5 py-2 text-[10px] sm:text-[11px] text-slate-600">
                                  {L('ค่าใกล้เคียงกันมาก ข้อมูลสมมาตร', 'Very close; symmetric distribution')}
                                </td>
                              </tr>
                              <tr className="bg-rose-50/40 hover:bg-rose-50/70">
                                <td className="px-2.5 py-2 font-bold text-rose-900 border-r border-rose-100 whitespace-nowrap">
                                  {L('มี Outlier 1 ชิ้น', 'With 1 Outlier')}
                                </td>
                                <td className="px-2 py-2 font-mono text-[10px] sm:text-[11px] text-slate-600 border-r border-rose-100">
                                  49.99, 50.00, 50.00, 50.01,{' '}
                                  <strong className="text-rose-700 font-bold">50.50</strong>
                                </td>
                                <td className="px-2 py-2 font-mono text-center font-bold text-rose-700 border-r border-rose-100 whitespace-nowrap">
                                  50.100 mm <span className="text-[9px] block text-rose-600 font-semibold">{L('(เพี้ยน!)', '(Skewed!)')}</span>
                                </td>
                                <td className="px-2 py-2 font-mono text-center font-bold text-emerald-800 border-r border-rose-100 whitespace-nowrap">
                                  50.000 mm <span className="text-[9px] block text-emerald-700 font-semibold">{L('(นิ่ง!)', '(Robust!)')}</span>
                                </td>
                                <td className="px-2.5 py-2 text-[10px] sm:text-[11px] text-slate-700">
                                  <strong className="text-emerald-900 font-bold">{L('Median ทนทานต่อค่าโดด', 'Median resists outliers')}</strong>{' '}
                                  {L('เหมาะกับข้อมูลเบ้ เช่น Lead Time / Cycle Time', '— ideal for skewed data like Lead Time / Cycle Time')}
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col justify-start">
                    <OutlierMeanMedianLab
                      title={L('แบบจำลองผลกระทบของ Outlier ต่อค่าเฉลี่ยและค่ามัธยฐาน', 'Simulator: Outlier Impact on Mean & Median')}
                      showMedian
                    />
                  </div>
                </div>
              ) : screen.screenId === 'M1L3-S03' ? (
                <ModeVisualCard />
              ) : screen.screenId === 'M1L3-S04' ? (
                <DispersionUnifiedCard audioTime={sceneTime} />
              ) : screen.screenId === 'M1L3-S05' ? (
                <div className="flex h-full min-h-0 w-full flex-col gap-3">
                  {cleanMarkdown && (
                    <div className="w-full shrink-0">
                      <MarkdownContent markdown={cleanMarkdown} />
                    </div>
                  )}
                  <div className="flex min-h-0 w-full flex-1 flex-col">
                    <AssetViewer assetIds={screen.assetIds} screenId={screen.screenId} step={activeStep} />
                  </div>
                </div>
              ) : screen.screenId === 'M1L4-S01' ? (
                <div className="flex flex-col gap-2 h-full w-full">
                  <div className="w-full shrink-0 [&_p]:mb-0 [&_ul]:my-0 [&_li]:my-0 text-xs sm:text-sm">
                    {cleanMarkdown && <MarkdownContent markdown={cleanMarkdown} />}
                  </div>
                  <div className="w-full grow min-h-0 [&_tbody_tr]:!h-[18px] [&_tbody_tr]:!leading-[18px] [&_thead_th]:!py-0.5">
                    <Workshop2DataPreview rows={moduleData.workshops.dimensionsAndDefects ?? []} />
                  </div>
                </div>
              ) : screen.screenId === 'M1L4-S02' ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start h-full w-full">
                  <div className="lg:col-span-5">
                    {cleanMarkdown && <MarkdownContent markdown={cleanMarkdown} />}
                  </div>
                  <div className="lg:col-span-7">
                    <HistogramChart audioTime={audioTime} audioDuration={audioDuration} />
                  </div>
                </div>
              ) : screen.screenId === 'M1L4-S03' ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start h-full w-full">
                  <div className="lg:col-span-5">
                    {cleanMarkdown && <MarkdownContent markdown={cleanMarkdown} />}
                  </div>
                  <div className="lg:col-span-7">
                    <BoxPlotChart rows={moduleData.workshops.dimensionsAndDefects ?? []} />
                  </div>
                </div>
              ) : screen.screenId === 'M1L4-S04' ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start h-full w-full">
                  <div className="lg:col-span-5">
                    {cleanMarkdown && <MarkdownContent markdown={cleanMarkdown} />}
                  </div>
                  <div className="lg:col-span-7">
                    <ParetoChart rows={moduleData.workshops.dimensionsAndDefects ?? []} />
                  </div>
                </div>
              ) : screen.screenId === 'M1L4-S05' ? (
                (() => {
                  const s05Lines = (cleanMarkdown ?? '').split('\n');
                  const tableStartIdx = s05Lines.findIndex((line) => line.trimStart().startsWith('|'));
                  const splitIdx = tableStartIdx >= 0 ? tableStartIdx : 2;
                  const s05Intro = s05Lines.slice(0, splitIdx).join('\n').trim();
                  const s05Details = s05Lines.slice(splitIdx).join('\n').trim();
                  return (
                    <div className="flex flex-col gap-2 h-full w-full min-h-0">
                      {s05Intro && (
                        <div className="w-full shrink-0 [&_p]:mb-0.5 [&_ul]:my-0 [&_li]:my-0 text-xs sm:text-sm">
                          <MarkdownContent markdown={s05Intro} />
                        </div>
                      )}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch w-full grow min-h-0">
                        <div className="lg:col-span-5 [&_div.my-2\.5]:!mt-0 [&_div.my-2\.5]:!mb-1.5 [&_th]:!px-2 [&_th]:!py-1.5 [&_th]:!text-xs [&_td]:!px-2 [&_td]:!py-1 [&_td]:!text-xs [&_td]:!leading-tight [&_p]:mb-0 [&_li]:text-xs [&_li]:leading-snug">
                          {s05Details && <MarkdownContent markdown={s05Details} />}
                        </div>
                        <div className="lg:col-span-7 h-full min-h-0 flex flex-col [&>div]:!p-3 [&>div]:!space-y-2 [&>div>p]:!p-2 [&>div>p]:!text-xs [&>div>p]:!leading-snug">
                          <ScatterPlotChart rows={moduleData.workshops.dimensionsAndDefects ?? []} />
                        </div>
                      </div>
                    </div>
                  );
                })()
              ) : screen.screenId === 'M1L4-S06' ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch h-full w-full min-h-0">
                  <div className="lg:col-span-5">
                    {cleanMarkdown && <MarkdownContent markdown={cleanMarkdown} />}
                  </div>
                  <div className="lg:col-span-7 h-full min-h-0 flex flex-col">
                    <RunChart rows={moduleData.workshops.dimensionsAndDefects ?? []} />
                  </div>
                </div>
              ) : screen.screenId === 'M4L4-S06' ? (
                <div className="flex w-full min-w-0 flex-col gap-3">
                  <AstM4018WorkshopAnimation rows={((moduleData.workshops as unknown as { capabilitySubgroups?: WorkshopRow[] } | undefined)?.capabilitySubgroups ?? [])} />
                  {cleanMarkdown && (
                    <div className="w-full rounded-lg border border-slate-200 bg-slate-50/90 px-3 py-2 text-xs leading-relaxed [&_p]:!mb-1 [&_ul]:!my-1 [&_li]:!my-0.5">
                      <MarkdownContent markdown={cleanMarkdown} />
                    </div>
                  )}
                </div>
              ) : screen.screenId === 'M7L1-S04' ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 items-start w-full">
                  <div className="lg:col-span-5 min-w-0 [&_figure]:!p-2 [&_figure]:!space-y-1 [&_figcaption]:!text-[10.5px] [&_figcaption]:!leading-tight">
                    <AssetViewer assetIds={screen.assetIds} screenId={screen.screenId} step={activeStep} />
                  </div>
                  <div className="lg:col-span-7 min-w-0 flex flex-col gap-1.5">
                    {cleanMarkdown && (
                      <div className="w-full rounded-lg border border-slate-200 bg-slate-50/90 px-2.5 py-1 text-[10.5px] leading-tight [&_p]:!mb-0 [&_ul]:!my-0 [&_li]:!my-0 [&_li]:!text-[10.5px] [&_li]:!leading-tight [&_.katex-display]:!my-0.5 [&_.katex]:!text-[11px]">
                        <MarkdownContent markdown={cleanMarkdown} />
                      </div>
                    )}
                    <div className="w-full">
                      <InteractiveRouter screen={screen} moduleData={moduleData} stepIndex={0} />
                    </div>
                  </div>
                </div>
              ) : M7_SINGLE_PAGE_SCREENS.has(screen.screenId) ? (
                <div className="flex flex-col gap-1.5 w-full">
                  {cleanMarkdown && (
                    <div
                      className={`w-full rounded-lg border border-slate-200 bg-slate-50/90 px-2.5 py-1 leading-tight [&_p]:!mb-0 [&_ul]:!my-0 [&_ol]:!my-0 [&_li]:!my-0 [&_li]:!leading-tight ${
                        screen.screenId === 'M7L3-S04' || screen.screenId === 'M7L4-S04' || screen.screenId === 'M7L4-S06'
                          ? 'text-[10.5px] [&_li]:!text-[10.5px]'
                          : 'text-xs'
                      }`}
                    >
                      <MarkdownContent markdown={cleanMarkdown} />
                    </div>
                  )}
                  <div className="w-full">
                    <InteractiveRouter screen={screen} moduleData={moduleData} stepIndex={0} />
                  </div>
                </div>
              ) : (screen.screenId === 'M2L2-S01' || SINGLE_PAGE_LAB_SCREENS.has(screen.screenId)) ? (
                <div className="flex flex-col gap-3 w-full">
                  <div className="w-full">
                    <InteractiveRouter screen={screen} moduleData={moduleData} stepIndex={0} />
                  </div>
                  {cleanMarkdown && (
                    <div className="w-full rounded-lg border border-slate-200 bg-slate-50/90 px-3 py-2 text-xs leading-relaxed [&_p]:!mb-0 [&_ul]:!my-0 [&_li]:!my-0">
                      <MarkdownContent markdown={cleanMarkdown} />
                    </div>
                  )}
                </div>
              ) : screen.screenId === 'M2L2-S02' ? (
                <div className="flex h-full min-h-0 w-full flex-col gap-3">
                  {cleanMarkdown && (
                    <div className="w-full shrink-0 rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-2.5 text-sm [&_p]:!mb-1 [&_ul]:!my-0 [&_li]:!my-1">
                      <MarkdownContent markdown={cleanMarkdown} />
                    </div>
                  )}
                  <div className="flex min-h-0 w-full flex-1 flex-col">
                    <AssetViewer assetIds={screen.assetIds} screenId={screen.screenId} step={activeStep} />
                  </div>
                </div>
              ) : screen.screenId === 'M2L2-S04' ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch w-full">
                  <div className="lg:col-span-6 flex flex-col [&>div]:h-full [&_figure]:h-full [&_figure]:flex [&_figure]:flex-col [&_figure]:justify-between [&_figure>div]:flex-1">
                    <AssetViewer
                      assetIds={screen.assetIds}
                      screenId={screen.screenId}
                      step={activeStep}
                      audioTime={audioTime}
                      audioDuration={audioDuration}
                    />
                  </div>
                  <div className="lg:col-span-6 flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-3 [&_div.my-2\.5]:!my-1 [&_th]:!px-2.5 [&_th]:!py-1.5 [&_th]:!text-xs [&_td]:!px-2.5 [&_td]:!py-1 [&_td]:!text-xs [&_td]:!leading-snug [&_p]:!mb-0.5 [&_ul]:!my-0.5 [&_li]:!text-xs [&_li]:!leading-snug">
                    {cleanMarkdown && <MarkdownContent markdown={cleanMarkdown} />}
                  </div>
                </div>
              ) : screen.screenId === 'M2L3-S03' ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start w-full">
                  <div className="lg:col-span-5 [&_.katex-display]:my-3 [&_.katex-display]:rounded-xl [&_.katex-display]:border [&_.katex-display]:border-sky-200 [&_.katex-display]:bg-sky-50/70 [&_.katex-display]:py-2.5 [&_.katex-display]:text-center">
                    {cleanMarkdown && <MarkdownContent markdown={cleanMarkdown} />}
                  </div>
                  <div className="lg:col-span-7">
                    <ZScoreCalculator compact={true} />
                  </div>
                </div>
              ) : screen.screenId === 'M2L3-S05' || screen.screenId === 'M2L3-S06' ? (
                (() => {
                  const md = cleanMarkdown ?? '';
                  const p0Idx = md.indexOf('$$\nP(X=0)');
                  const p1Idx = md.indexOf('$$\nP(X=1)');
                  if (p0Idx >= 0 && p1Idx > p0Idx) {
                    const topPart = md.slice(0, p0Idx).trim();
                    const col0Part = md.slice(p0Idx, p1Idx).trim();
                    const col1Part = md.slice(p1Idx).trim();
                    return (
                      <div className="flex flex-col gap-2.5 w-full max-w-5xl mx-auto">
                        <div className="rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-2.5 shadow-2xs [&_p]:!mb-1 [&_.katex-display]:!my-1.5 [&_.katex-display]:rounded-lg [&_.katex-display]:border [&_.katex-display]:border-sky-200 [&_.katex-display]:bg-white [&_.katex-display]:py-1.5 [&_.katex-display]:px-3">
                          <MarkdownContent markdown={topPart} />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 items-stretch">
                          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 px-4 py-2.5 shadow-2xs flex flex-col justify-between [&_p]:!mb-1 [&_ul]:!my-0.5 [&_.katex-display]:!my-1.5 [&_.katex-display]:rounded-lg [&_.katex-display]:border [&_.katex-display]:border-emerald-200 [&_.katex-display]:bg-white [&_.katex-display]:py-1.5 [&_.katex-display]:px-2">
                            <MarkdownContent markdown={col0Part} />
                          </div>
                          <div className="rounded-xl border border-sky-200 bg-sky-50/50 px-4 py-2.5 shadow-2xs flex flex-col justify-between [&_p]:!mb-1 [&_ul]:!my-0.5 [&_.katex-display]:!my-1.5 [&_.katex-display]:rounded-lg [&_.katex-display]:border [&_.katex-display]:border-sky-200 [&_.katex-display]:bg-white [&_.katex-display]:py-1.5 [&_.katex-display]:px-2">
                            <MarkdownContent markdown={col1Part} />
                          </div>
                        </div>
                      </div>
                    );
                  }
                  return (
                    <div className="flex flex-col justify-start w-full max-w-4xl mx-auto rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-xs [&_.katex-display]:my-2 [&_.katex-display]:rounded-xl [&_.katex-display]:border [&_.katex-display]:border-sky-200 [&_.katex-display]:bg-white [&_.katex-display]:py-2 [&_.katex-display]:px-3">
                      {cleanMarkdown && <MarkdownContent markdown={cleanMarkdown} />}
                    </div>
                  );
                })()
              ) : screen.screenId === 'M2L4-S07' ? (
                <div className="flex flex-col gap-4 w-full">
                  <div className="w-full">
                    <AssetViewer assetIds={screen.assetIds} screenId={screen.screenId} step={activeStep} />
                  </div>
                  {cleanMarkdown && (
                    <div className="w-full">
                      <MarkdownContent markdown={cleanMarkdown} />
                    </div>
                  )}
                </div>
              ) : STACKED_VISUAL_SCREENS.has(screen.screenId) && hasVisibleAsset ? (
                <div className="flex w-full flex-col justify-start gap-4">
                  <div className="w-full min-w-0">
                    <AssetViewer assetIds={screen.assetIds} screenId={screen.screenId} step={activeStep} />
                  </div>
                  {cleanMarkdown && (
                    <div className="w-full min-w-0">
                      <MarkdownContent markdown={cleanMarkdown} />
                    </div>
                  )}
                </div>
              ) : (
                <div
                  className={
                    hasVisibleAsset && cleanMarkdown
                      ? 'grid grid-cols-1 lg:grid-cols-12 gap-5 items-center h-full'
                      : 'flex flex-col justify-start h-full min-h-0 w-full max-w-6xl mx-auto'
                  }
                >
                  {hasVisibleAsset && (
                    <div className={cleanMarkdown ? 'lg:col-span-5' : 'w-full h-full min-h-0 flex flex-col'}>
                      <AssetViewer assetIds={screen.assetIds} screenId={screen.screenId} step={activeStep} />
                    </div>
                  )}
                  {cleanMarkdown && (
                    <div className={hasVisibleAsset ? 'lg:col-span-7' : 'w-full'}>
                      <MarkdownContent markdown={cleanMarkdown} />
                    </div>
                  )}
                  {PHASE2_SIMULATOR_SCREENS.has(screen.screenId) && (
                    <div className="mt-4 w-full rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-bold text-amber-900">
                      {uiT('ตัวจำลองจะมาในเฟส 2')}
                    </div>
                  )}
                </div>
              )
            ) : (
              <div className="min-h-full flex flex-col justify-start py-1">
                <InteractiveRouter
                  screen={screen}
                  moduleData={moduleData}
                  stepIndex={currentSlide.interactiveStep ?? 0}
                />
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Clean Bottom Footer Navigation */}
      <footer className="shrink-0 z-30 border-t border-slate-200 bg-white px-4 py-2 shadow-sm">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {screen.prevScreenId ? (
                <a
                  href={withBase(`/${moduleSlug}/${screen.prevScreenId}`)}
                  className="rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-50"
                >
                  {uiT('← หน้าก่อนหน้า')}
                </a>
              ) : (
                <a
                  href={withBase('/')}
                  className="rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-50"
                >
                  {uiT('← หน้าแรก')}
                </a>
              )}

              {slides.length > 1 && slideIdx > 0 && (
                <button
                  type="button"
                  onClick={() => goToSlide(slideIdx - 1)}
                  className="flex items-center gap-1 rounded-lg border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-bold text-sky-800 hover:bg-sky-100"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>{uiT('ส่วนก่อนหน้า')}</span>
                </button>
              )}
            </div>

            {WORKSHOP_CSV_SCREENS.has(screen.screenId) && (
              <button
                type="button"
                onClick={() => setDrawer((d) => (d === 'workshop' ? 'none' : 'workshop'))}
                className="flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-900 hover:bg-amber-100"
              >
                <Database className="h-3.5 w-3.5" />
                <span>Workshop Data (CSV)</span>
              </button>
            )}

            <div className="flex items-center gap-2">
              {slides.length > 1 && slideIdx < slides.length - 1 && (
                <button
                  type="button"
                  onClick={() => goToSlide(slideIdx + 1)}
                  className="flex items-center gap-1.5 rounded-lg bg-sky-700 px-3.5 py-1.5 text-xs sm:text-sm font-bold text-white hover:bg-sky-700 shadow-sm transition"
                >
                  <span>{uiT('ดูส่วนถัดไป ({0}/{1})', slideIdx + 2, slides.length)}</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              )}

              {slides.length > 1 && slideIdx < slides.length - 1 ? (
                <button
                  type="button"
                  disabled
                  title={uiT('กรุณาเปิดดูหรือทำกิจกรรมให้ครบทุกส่วนก่อน (กำลังดูส่วนที่ {0} จาก {1})', slideIdx + 1, slides.length)}
                  className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 px-3.5 py-1.5 text-xs sm:text-sm font-bold text-slate-500 cursor-not-allowed select-none"
                >
                  <span>{uiT('หน้าถัดไป →')}</span>
                </button>
              ) : screen.nextScreenId ? (
                <a
                  href={withBase(`/${moduleSlug}/${screen.nextScreenId}`)}
                  className="rounded-lg bg-sky-700 px-3.5 py-1.5 text-xs sm:text-sm font-bold text-white hover:bg-sky-700 shadow-sm transition"
                >
                  {uiT('หน้าถัดไป →')}
                </a>
              ) : (
                <a
                  href={withBase('/')}
                  className="rounded-lg bg-emerald-700 px-3.5 py-1.5 text-xs sm:text-sm font-bold text-white hover:bg-emerald-700 shadow-sm transition"
                >
                  {uiT('จบ Module {0} ✓', moduleNum)}
                </a>
              )}
            </div>
          </div>
        </footer>

      {/* Slide-over Drawers */}
      {drawer !== 'none' && (
        <div className="fixed inset-0 z-50 flex justify-end @@K0@@">
          <div className="h-full w-full max-w-xl overflow-y-auto bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
              <h2 className="text-lg font-extrabold text-slate-900">
                {drawer === 'resources' && `Cheat Sheet & Glossary (Module ${moduleNum})`}
                {drawer === 'workshop' && `Workshop Raw CSV Data (Module ${moduleNum})`}
                {drawer === 'nav' && uiT('สารบัญหน้าจอ Module {0} ({1} Screens)', moduleNum, moduleData.totalScreens)}
              </h2>
              <button
                type="button"
                onClick={() => setDrawer('none')}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                aria-label="Close drawer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {drawer === 'resources' && (
              <MarkdownContent
                markdown={
                  captionLang === 'en'
                    ? (moduleData.resourcesMarkdownEn || moduleData.resourcesMarkdown)
                    : moduleData.resourcesMarkdown
                }
              />
            )}

            {drawer === 'nav' && (
              <div className="space-y-4">
                {moduleData.lessons.map((l) => (
                  <div key={l.id} className="space-y-1.5">
                    <div className="text-xs font-extrabold uppercase text-sky-800">
                      {l.id}: {l.title}
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                      {l.screens.map((sid) => (
                        <a
                          key={sid}
                          href={withBase(`/${moduleSlug}/${sid}`)}
                          className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold ${
                            sid === screen.screenId
                              ? 'border-sky-600 bg-sky-50 text-sky-900'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {sid}
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {drawer === 'workshop' && (
              <div className="space-y-4 text-xs">
                {moduleData.workshops?.ctqBore ? (
                  <>
                    <p className="text-slate-600">
                      {uiT('ข้อมูลโรงงานจริงจาก {0} ({1} ตัวอย่าง):', 'workshop_m2_ctq_parts.csv', moduleData.workshops.ctqBore.length)}
                    </p>
                    <div className="overflow-x-auto rounded-lg border border-slate-200">
                      <table className="w-full text-left border-collapse">
                        <thead className="bg-slate-100">
                          <tr>
                            <th className="p-2">Part</th>
                            <th className="p-2">Subgroup</th>
                            <th className="p-2">Time</th>
                            <th className="p-2">Bore (mm)</th>
                            <th className="p-2">Defects</th>
                            <th className="p-2">Visual</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {moduleData.workshops.ctqBore.map((r) => (
                            <tr key={r.Part_ID} className={r.Subgroup_ID === 'SG-09' ? 'bg-rose-50/70' : ''}>
                              <td className="p-2 font-mono">{r.Part_ID}</td>
                              <td className="p-2 font-semibold">{r.Subgroup_ID}</td>
                              <td className="p-2 text-slate-500">{r.Timestamp}</td>
                              <td className="p-2 font-mono font-bold">{r.Bore_Diameter_mm}</td>
                              <td className="p-2 font-mono">{r.Surface_Defect_Count}</td>
                              <td className="p-2 font-bold">{r.Visual_Pass_Fail}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </>
                ) : moduleData.workshops?.dimensionsAndDefects ? (
                  <>
                    <p className="text-slate-600">
                      {uiT('ข้อมูลโรงงานจริงจาก {0} ({1} ตัวอย่าง):', 'workshop_m1_dimensions_and_defects.csv', 30)}
                    </p>
                    <div className="overflow-x-auto rounded-lg border border-slate-200">
                      <table className="w-full text-left border-collapse">
                        <thead className="bg-slate-100">
                          <tr>
                            <th className="p-2">#</th>
                            <th className="p-2">MC</th>
                            <th className="p-2">Temp</th>
                            <th className="p-2">OD (mm)</th>
                            <th className="p-2">Defect</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {moduleData.workshops.dimensionsAndDefects.map((r) => (
                            <tr key={r.Sample_No}>
                              <td className="p-2 font-mono">{r.Sample_No}</td>
                              <td className="p-2">{r.Machine}</td>
                              <td className="p-2">{r.Mold_Temp_C}°C</td>
                              <td className="p-2 font-mono font-bold">{r.Shaft_Diameter_mm}</td>
                              <td className="p-2">{r.Defect_Type}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </>
                ) : (
                  (() => {
                    const csvNames: Record<string, string> = {
                      machineAvsB: 'workshop_m3_machine_a_vs_b.csv',
                      capabilitySubgroups: 'workshop_m4_capability_subgroups.csv',
                      controlChartSubgroups: 'workshop_m5_control_chart_subgroups.csv',
                      attributeInspection: 'workshop_m6_attribute_inspection.csv',
                      scenarios10Cases: 'workshop_m6_scenarios_10_cases.csv',
                      controlPlanLine: 'workshop_m7_control_plan_line.csv',
                      defectPareto: 'workshop_m8_defect_pareto.csv',
                      oocCaseStudy: 'workshop_m8_ooc_case_study.csv',
                      gageRrStudy: 'workshop_m9_gage_rr_study.csv',
                      case1MachiningXbarR: 'case1_machining_xbar_r.csv',
                      case2AssemblyImrTorque: 'case2_assembly_imr_torque.csv',
                      case3DefectPuChart: 'case3_defect_p_u_chart.csv',
                      case4PpapReleasePpk: 'case4_ppap_release_ppk.csv',
                    };
                    const entries = Object.entries(
                      (moduleData.workshops ?? {}) as Record<string, Array<Record<string, string>> | undefined>
                    ).filter(([, rows]) => Array.isArray(rows) && rows.length > 0);
                    return entries.map(([wsKey, rows]) => {
                      const list = rows ?? [];
                      const cols = Object.keys(list[0] ?? {});
                      const fileName = csvNames[wsKey] ?? `${wsKey}.csv`;
                      return (
                        <div key={wsKey} className="space-y-2">
                          <p className="text-slate-600">
                            {uiT('ข้อมูลโรงงานจริงจาก {0} ({1} ตัวอย่าง):', fileName, list.length)}
                          </p>
                          <div className="overflow-x-auto rounded-lg border border-slate-200">
                            <table className="w-full text-left border-collapse">
                              <thead className="bg-slate-100">
                                <tr>
                                  {cols.map((col) => (
                                    <th key={col} className="p-2 whitespace-nowrap">
                                      {col}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-100">
                                {list.map((r, rIdx) => (
                                  <tr key={rIdx}>
                                    {cols.map((col) => (
                                      <td key={col} className="p-2 font-mono">
                                        {r[col]}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      );
                    });
                  })()
                )}
              </div>
            )}
          </div>
        </div>
      )}
      </div>
</div>
    </LanguageProvider>
  );
};
