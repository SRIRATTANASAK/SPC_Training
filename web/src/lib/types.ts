export interface VoiceoverTrack {
  audioId: string;
  audioFile: string;
  duration: string;
  displayScriptTh: string;
  ttsCleanTh: string;
  enReference: string;
}

export interface SceneItem {
  index: number;
  id: string;
  at: number;
  duration: number;
  visual: string;
  visualParams?: Record<string, unknown>;
  caption: string;
  ttsCleanTh: string;
  displayScriptTh: string;
  enReference: string;
}

export interface ScreenItem {
  index: number;
  screenId: string;
  lessonId: string;
  lessonTitle: string;
  lessonTitleEn?: string;
  title: string;
  titleEn?: string;
  markdown: string;
  markdownEn?: string;
  interactiveIds: string[];
  assetIds: string[];
  voiceover: VoiceoverTrack;
  scenes?: SceneItem[];
  prevScreenId: string | null;
  nextScreenId: string | null;
}

export interface QuestionItem {
  id: string;
  lo: string;
  bloom: string;
  difficulty: string;
  type: string;
  question: string;
  questionEn?: string;
  choices: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  choicesEn?: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correct: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  explanationEn?: string;
}

export interface ClassificationRow {
  Item_ID: string;
  Process_Area: string;
  Description: string;
  Example_Values: string;
  Category_Variable_or_Attribute: string;
  Data_Type_Continuous_or_Discrete: string;
  Measurement_Scale: string;
  Rationale: string;
}

export interface DimensionDefectRow {
  Sample_No: string;
  Timestamp: string;
  Shift: string;
  Machine: string;
  Mold_Temp_C: string;
  Shaft_Diameter_mm: string;
  Defect_Count: string;
  Defect_Type: string;
  Inspection_Result: string;
}

export interface CtqBoreRow {
  Part_ID: string;
  Subgroup_ID: string;
  Sample_In_Subgroup: string;
  Timestamp: string;
  Shift: string;
  Operator: string;
  Bore_Diameter_mm: string;
  Surface_Defect_Count: string;
  Visual_Pass_Fail: string;
}

export interface ModulePayload {
  moduleId: string;
  moduleTitle: string;
  moduleTitleTh: string;
  totalScreens: number;
  lessons: { id: string; title: string; screens: string[] }[];
  screens: ScreenItem[];
  questions: QuestionItem[];
  workshops: {
    classification?: ClassificationRow[];
    dimensionsAndDefects?: DimensionDefectRow[];
    ctqBore?: CtqBoreRow[];
    case1MachiningXbarR?: Record<string, string>[];
    case2AssemblyImrTorque?: Record<string, string>[];
    case3DefectPuChart?: Record<string, string>[];
    case4PpapReleasePpk?: Record<string, string>[];
    attributeInspection?: Record<string, string>[];
    scenarios10Cases?: Record<string, string>[];
    gageRrStudy?: Record<string, string>[];
    controlPlanLine?: Record<string, string>[];
    oocCaseStudy?: Record<string, string>[];
    defectPareto?: Record<string, string>[];
  };
  resourcesMarkdown: string;
  resourcesMarkdownEn?: string;
}

export interface CourseProgressState {
  var_current_screen: string;
  var_completed_screens: string[];
  var_lesson_scores: { L1: number; L2: number; L3: number; L4: number };
  var_exam_score: number;
  var_exam_passed: boolean;
  captionLang: 'th' | 'en';
  showCaptions: boolean;
  autoPlay: boolean;
  audioSpeed: 1 | 1.25 | 1.5 | 2;
  audioVolume?: number;
  audioMuted?: boolean;
}