import React from 'react';
import type { ModulePayload, ScreenItem } from '../../lib/types';
import { uiT } from '../../lib/uiI18n';
import { VariationExplorer4M1E } from './VariationExplorer4M1E';
import { CopqCalculator } from './CopqCalculator';
import { DataClassificationLab } from './DataClassificationLab';
import { OutlierMeanMedianLab } from './OutlierMeanMedianLab';
import { SigmaSimulator } from './SigmaSimulator';
import { StatMatchGame } from './StatMatchGame';
import { ChartSelectionMatrix } from './ChartSelectionMatrix';
import { FactoryDashboardWorkshop } from './FactoryDashboardWorkshop';
import { KnowledgeCheck } from './KnowledgeCheck';
import { FinalExam } from './FinalExam';
import { CommonSpecialClassifier } from './CommonSpecialClassifier';
import { SeriesFpySimulator } from './SeriesFpySimulator';
import { ZScoreCalculator } from './ZScoreCalculator';
import { DistributionExplorer } from './DistributionExplorer';
import { DistributionSelectionMatrix } from './DistributionSelectionMatrix';
import { CltSimulator } from './CltSimulator';
import { CtqBoreAnalyzer } from './CtqBoreAnalyzer';
import {
  VopInsideVocExplorer,
  CpVsCpkPlayground,
  CapabilityDiagnosticMatch,
  ReleaseGateSimulator,
} from './Module4Simulators';
import { StrategyMatcher, CiCaptureExplorer, PowerVisualizer, TestSelectionWizard, HypothesisTestLab } from './Module3Simulators';
import { LimitBuilder, PatternMatcher, RuleSelector, RuleTriggerLab, XbarRAnalyzer } from './Module5Simulators';
import {
  Case1MachiningDashboard,
  Case2AssemblyDashboard,
  Case3DefectDashboard,
  Case4PpapDashboard,
} from './Module10Simulators';
import {
  VariableChartEfficiencyLab,
  AttributeStaircaseCalculator,
  ChartSelectionWizard,
  Scenarios10Workshop,
  Attribute20LotsWorkshop,
} from './Module6Simulators';
import {
  GageRrImpactSimulator,
  RepeatabilityVsReproducibilityLab,
  BiasLinearityStabilityDiagnostic,
  GageRrReportWorkshop,
} from './Module9Simulators';
import {
  RationalSubgroupingPlan,
  SamplingRiskCalculator,
  CtqSubgroupPlanner,
  EscalationFlowchartSim,
  ControlPlanWorkshopPartA,
  ContainmentReactionWorkshopPartB,
} from './Module7Simulators';
import {
  OcapGateRouter,
  SevenQcToolsExplorer,
  Fishbone4M1EMBuilder,
  FiveWhyFaultTreeBuilder,
  Ocap7QcWorkshopPartA,
  FiveWhyPokaYokePdcaPartB,
} from './Module8Simulators';

// M3–M10 เฟส 1: หน้า Knowledge Check (หน้าจอ → บท) และหน้าสอบปลายโมดูล (spec_m3_10_web §3.5)
export const KC_SCREEN_LESSONS: Record<string, string> = {
  'M3L1-S06': 'M3-L1',
  'M3L2-S05': 'M3-L2',
  'M3L3-S07': 'M3-L3',
  'M5L1-S05': 'M5-L1',
  'M5L2-S06': 'M5-L2',
  'M5L3-S07': 'M5-L3',
  'M6L1-S08': 'M6-L1',
  'M6L2-S07': 'M6-L2',
  'M6L3-S05': 'M6-L3',
  'M9L1-S05': 'M9-L1',
  'M9L2-S10': 'M9-L2',
  'M9L3-S06': 'M9-L3',
  'M9L4-S07': 'M9-L4',
  'M4L1-S05': 'M4-L1',
  'M4L2-S05': 'M4-L2',
  'M4L3-S09': 'M4-L3',
  'M7L1-S06': 'M7-L1',
  'M7L2-S06': 'M7-L2',
  'M7L3-S05': 'M7-L3',
  'M8L1-S06': 'M8-L1',
  'M8L2-S07': 'M8-L2',
  'M8L3-S06': 'M8-L3',
  'M10L1-S06': 'M10-L1',
  'M10L2-S05': 'M10-L2',
  'M10L3-S05': 'M10-L3',
  'M10L4-S06': 'M10-L4',
};

export const EXAM_SCREEN_IDS: Record<string, string> = {
  'M3L4-S09': 'EXAM-M3',
  'M5L4-S10': 'EXAM-M5',
  'M6L4-S08': 'EXAM-M6',
  'M9L4-S09': 'EXAM-M9',
  'M4L4-S08': 'EXAM-M4',
  'M7L4-S09': 'EXAM-M7',
  'M8L4-S09': 'EXAM-M8',
  'M10L4-S08': 'EXAM-M10',
};

// หน้าตัวจำลองที่ยังไม่มีในเฟส 1 (แสดงเนื้อหา + ข้อความเฟส 2; spec_m3_10_web §3.6)
export const PHASE2_SIMULATOR_SCREENS = new Set<string>([]);

// SIM-PHASE2-2026-12-06: phase-2 simulators set 1 (removed from PHASE2_SIMULATOR_SCREENS above)
export const SIM_SET1_SCREENS = [
  'M3L1-S04', 'M3L2-S04', 'M3L3-S06', 'M3L4-S05', 'M3L4-S06',
  'M5L2-S05', 'M5L3-S06', 'M5L4-S04', 'M5L4-S06', 'M5L4-S07',
];

interface Props {
  screen: ScreenItem;
  moduleData: ModulePayload;
  stepIndex?: number;
}

export const InteractiveRouter: React.FC<Props> = ({ screen, moduleData, stepIndex = 0 }) => {
  const sid = screen.screenId;
  return (
    <div className="space-y-4">
      {/* Module 1 Interactives */}
      {sid === 'M1L1-S03' && <CopqCalculator />}
      {sid === 'M1L1-S04' && <VariationExplorer4M1E />}
      {sid === 'M1L1-S06' && <KnowledgeCheck lessonId="M1-L1" moduleId="M1" questions={moduleData.questions} />}

      {sid === 'M1L2-S04' && <DataClassificationLab rows={moduleData.workshops.classification ?? []} />}
      {sid === 'M1L2-S06' && <KnowledgeCheck lessonId="M1-L2" moduleId="M1" questions={moduleData.questions} />}

      {sid === 'M1L3-S01' && <OutlierMeanMedianLab title={uiT('แบบจำลองผลกระทบของ Outlier ต่อค่าเฉลี่ย')} />}
      {sid === 'M1L3-S02' && (
        <OutlierMeanMedianLab
          title={uiT('แบบจำลองผลกระทบของ Outlier ต่อค่าเฉลี่ยและค่ามัธยฐาน')}
          showMedian
        />
      )}
      {sid === 'M1L3-S06' && (stepIndex === 0 ? <SigmaSimulator /> : <StatMatchGame />)}
      {sid === 'M1L3-S07' && <KnowledgeCheck lessonId="M1-L3" moduleId="M1" questions={moduleData.questions} />}

      {sid === 'M1L4-S07' &&
        (stepIndex === 0 ? (
          <ChartSelectionMatrix />
        ) : (
          <FactoryDashboardWorkshop rows={moduleData.workshops.dimensionsAndDefects ?? []} />
        ))}
      {sid === 'M1L4-S08' && <FinalExam examId="EXAM-M1" moduleId="M1" questions={moduleData.questions} />}

      {/* Module 2 Interactives */}
      {sid === 'M2L1-S04' && <CommonSpecialClassifier />}
      {sid === 'M2L1-S05' && (
        <KnowledgeCheck
          lessonId="M2-L1"
          moduleId="M2"
          fixedQuestionIds={['M2-Q001', 'M2-Q005']}
          questions={moduleData.questions}
        />
      )}

      {sid === 'M2L2-S01' && <SeriesFpySimulator fpyOnly />}
      {sid === 'M2L2-S05' && <SeriesFpySimulator />}
      {sid === 'M2L2-S06' && (
        <KnowledgeCheck
          lessonId="M2-L2"
          moduleId="M2"
          fixedQuestionIds={['M2-Q012', 'M2-Q018']}
          questions={moduleData.questions}
        />
      )}

      {sid === 'M2L3-S03' && <ZScoreCalculator />}
      {sid === 'M2L3-S07' && <DistributionExplorer />}
      {sid === 'M2L3-S08' && <DistributionSelectionMatrix />}
      {sid === 'M2L3-S09' && (
        <KnowledgeCheck
          lessonId="M2-L3"
          moduleId="M2"
          fixedQuestionIds={['M2-Q026', 'M2-Q033', 'M2-Q040']}
          questions={moduleData.questions}
        />
      )}

      {sid === 'M2L4-S05' && <CltSimulator />}
      {sid === 'M2L4-S06' && <CtqBoreAnalyzer rows={moduleData.workshops.ctqBore ?? []} />}
      {sid === 'M2L4-S08' && <FinalExam examId="EXAM-M2" moduleId="M2" questions={moduleData.questions} />}

      {/* Module 4 Interactives */}
      {sid === 'M4L2-S04' && <VopInsideVocExplorer />}
      {sid === 'M4L3-S07' && <CpVsCpkPlayground />}
      {sid === 'M4L3-S08' && <CapabilityDiagnosticMatch />}
      {sid === 'M4L4-S05' && <ReleaseGateSimulator />}

      {/* Module 10 Interactives (Round 1) */}
      {sid === 'M10L1-S05' && <Case1MachiningDashboard rows={moduleData.workshops.case1MachiningXbarR ?? []} />}
      {sid === 'M10L2-S04' && <Case2AssemblyDashboard rows={moduleData.workshops.case2AssemblyImrTorque ?? []} />}
      {sid === 'M10L3-S04' && <Case3DefectDashboard rows={moduleData.workshops.case3DefectPuChart ?? []} />}
      {sid === 'M10L4-S04' && <Case4PpapDashboard rows={moduleData.workshops.case4PpapReleasePpk ?? []} />}

      {/* Module 6 Interactives (Round 2) */}
      {sid === 'M6L1-S07' && <VariableChartEfficiencyLab />}
      {sid === 'M6L2-S06' && <AttributeStaircaseCalculator rows={moduleData.workshops.attributeInspection ?? []} />}
      {sid === 'M6L3-S04' && <ChartSelectionWizard rows={moduleData.workshops.scenarios10Cases ?? []} />}
      {sid === 'M6L4-S01' && <Scenarios10Workshop rows={moduleData.workshops.scenarios10Cases ?? []} />}
      {sid === 'M6L4-S04' && <Attribute20LotsWorkshop rows={moduleData.workshops.attributeInspection ?? []} />}

      {/* Module 9 Interactives (Round 3) */}
      {sid === 'M9L1-S04' && <GageRrImpactSimulator rows={moduleData.workshops.gageRrStudy ?? []} />}
      {sid === 'M9L2-S06' && <RepeatabilityVsReproducibilityLab />}
      {sid === 'M9L3-S05' && <BiasLinearityStabilityDiagnostic />}
      {sid === 'M9L4-S03' && <GageRrReportWorkshop rows={moduleData.workshops.gageRrStudy ?? []} />}

      {/* Module 7 Interactives (Round 4) */}
      {sid === 'M7L1-S04' && <RationalSubgroupingPlan rows={moduleData.workshops.controlPlanLine ?? []} />}
      {sid === 'M7L1-S05' && <SamplingRiskCalculator rows={moduleData.workshops.controlPlanLine ?? []} />}
      {sid === 'M7L2-S05' && <CtqSubgroupPlanner rows={moduleData.workshops.controlPlanLine ?? []} />}
      {sid === 'M7L3-S04' && <EscalationFlowchartSim rows={moduleData.workshops.controlPlanLine ?? []} />}
      {sid === 'M7L4-S04' && <ControlPlanWorkshopPartA rows={moduleData.workshops.controlPlanLine ?? []} />}
      {sid === 'M7L4-S06' && <ContainmentReactionWorkshopPartB rows={moduleData.workshops.controlPlanLine ?? []} />}

      {/* Module 8 Interactives (Round 5) */}
      {sid === 'M8L1-S05' && <OcapGateRouter />}
      {sid === 'M8L2-S05' && (
        <SevenQcToolsExplorer
          oocRows={moduleData.workshops.oocCaseStudy ?? []}
          paretoRows={moduleData.workshops.defectPareto ?? []}
        />
      )}
      {sid === 'M8L2-S06' && <Fishbone4M1EMBuilder />}
      {sid === 'M8L3-S05' && <FiveWhyFaultTreeBuilder />}
      {sid === 'M8L4-S04' && <Ocap7QcWorkshopPartA oocRows={moduleData.workshops.oocCaseStudy ?? []} />}
      {sid === 'M8L4-S06' && <FiveWhyPokaYokePdcaPartB oocRows={moduleData.workshops.oocCaseStudy ?? []} />}

      {/* Module 3 & 5: phase-2 simulators set 1 (SIM-PHASE2-2026-12-06) */}
      {sid === 'M3L1-S04' && <StrategyMatcher />}
      {sid === 'M3L2-S04' && <CiCaptureExplorer />}
      {sid === 'M3L3-S06' && <PowerVisualizer />}
      {sid === 'M3L4-S05' && <TestSelectionWizard />}
      {sid === 'M3L4-S06' && <HypothesisTestLab />}
      {sid === 'M5L2-S05' && <LimitBuilder />}
      {sid === 'M5L3-S06' && <PatternMatcher />}
      {sid === 'M5L4-S04' && <RuleSelector />}
      {sid === 'M5L4-S06' && <RuleTriggerLab />}
      {sid === 'M5L4-S07' && <XbarRAnalyzer />}

      {/* Module 3–10: Knowledge Check & Final Exam (phase 1) */}
      {KC_SCREEN_LESSONS[sid] && (
        <KnowledgeCheck lessonId={KC_SCREEN_LESSONS[sid]} moduleId={moduleData.moduleId} questions={moduleData.questions} />
      )}
      {EXAM_SCREEN_IDS[sid] && (
        <FinalExam examId={EXAM_SCREEN_IDS[sid]} moduleId={moduleData.moduleId} questions={moduleData.questions} />
      )}
    </div>
  );
};
