import React, { useState } from 'react';
import { X } from 'lucide-react';
import { CopqIcebergSvg, EmpiricalRuleBellSvg, NoirScaleCards, AstM1018ScaleComparisonSvg } from './Module1Visuals';
import {
  AstM2001VariationHero,
  AstM2002CommonCauseWave,
  AstM2003SpecialVsTampering,
  AstM2006InspectionRiskMatrix,
  AstM2007WhySamplingCards,
  AstM2008PopulationVsSample,
  AstM2009DistributionRoadmap,
  AstM2010NormalBellCurve,
  AstM2012NormalityQQComparison,
  AstM2015SubgroupSamplingFlow,
  AstM2016CltShapeMorph,
  AstM2017IndividualVsXbarSpread,
  AstM2018SubgroupSensitivity,
  AstM2019WorkshopSolutionDashboard,
} from './Module2Visuals';
import {
  AstM4001StableVsCapable,
  AstM4003VopCurve,
  AstM4004VocSpec,
  AstM4005QuadrantMatrix,
  AstM4005GoalpostTaguchi,
  AstM4006BilateralUnilateral,
  AstM4007ThreeLimitsStack,
  AstM4008CpGraphic,
  AstM4009CpkInteractive,
  AstM4010SigmaWithinVsOverall,
  AstM4011PpPpkDiagnosis,
  AstM4012PpmLadder,
  AstM4013WorkedAnimation,
  AstM4014PrerequisiteGates,
  AstM4015FactoryCriteria,
  AstM4016JedecKeyPoints,
  AstM4017AiagVsJedec,
  AstM4018WorkshopAnimation,
  AstM4019CapabilityIndices,
} from './Module4Visuals';
import {
  AstM5005ChartAnatomy,
  AstM5006ControlVsSpec,
  AstM5007LimitCalc,
  AstM5010ShiftTrend,
  AstM5011CyclicMixture,
  AstM5015WeRules,
  AstM5021ChartSelection,
  AstM5001CapabilityToControl,
  AstM5002Shewhart1924,
  AstM5003PreventionVsDetection,
  AstM5004AiagJedec,
  AstM5008Phase1VsPhase2,
  AstM5009GoldenReadingOrder,
  AstM5012Stratification,
  AstM5013Tampering,
  AstM5014ZoneLogic,
  AstM5016NelsonRules58,
  AstM5017OocToOcap,
  AstM5018WorkshopSolution,
  AstM5019SummaryBridgeM6,
  type VisualProps,
} from './Module5Visuals';
import { AstM6003IMR, AstM6004XbarR } from './Module6Visuals';
import * as M6 from './Module6Visuals';
import * as M7 from './Module7Visuals';
import * as M8 from './Module8Visuals';
import * as M9 from './Module9Visuals';
import * as M10 from './Module10Visuals';
import * as M3 from './Module3Visuals';
import { withBase } from '../../lib/base';
import { useLang } from '../../lib/langContext';
import { uiT } from '../../lib/uiI18n';

interface Props {
  assetIds: string[];
  screenId: string;
  step?: number;
  audioTime?: number;
  audioDuration?: number;
}

const MODULE2_VISUAL_MAP: Record<
  string,
  { Component: React.FC<{ audioTime?: number; audioDuration?: number }>; caption: string }
> = {
  'AST-M2-001': {
    Component: AstM2001VariationHero,
    caption: 'จากความแปรปรวนของขนาดชิ้นงาน (Histogram) สู่โค้งความน่าจะเป็น (Probability Curve)',
  },
  'AST-M2-002': {
    Component: AstM2002CommonCauseWave,
    caption: 'Common Cause Variation: ความแปรปรวนตามธรรมชาติที่แกว่งตัวสม่ำเสมอในกรอบควบคุม',
  },
  'AST-M2-003': {
    Component: AstM2003SpecialVsTampering,
    caption: 'เปรียบเทียบสัญญาณ Special Cause (Spike/Shift) กับผลเสียของการปรับเครื่องมั่ว (Tampering)',
  },
  'AST-M2-006': {
    Component: AstM2006InspectionRiskMatrix,
    caption: 'เมทริกซ์ความเสี่ยงการตรวจสอบ 2×2: False Alarm (Type I - α) ปะทะ Escape (Type II - β)',
  },
  'AST-M2-007': {
    Component: AstM2007WhySamplingCards,
    caption: '3 เหตุผลหลักที่ต้องสุ่มตัวอย่าง: การทดสอบทำลายสภาพ, ความเร็ว/ต้นทุน และความล้าจากการตรวจ 100%',
  },
  'AST-M2-008': {
    Component: AstM2008PopulationVsSample,
    caption: 'เปรียบเทียบการสุ่มตัวอย่างที่เป็นตัวแทนที่ดีของประชากร กับการสุ่มเฉพาะผิวบนที่เกิดความเอนเอียง (Bias)',
  },
  'AST-M2-009': {
    Component: AstM2009DistributionRoadmap,
    caption: 'แผนผังเชื่อมโยงการแจกแจง Normal, Binomial และ Poisson สู่การเลือก Control Chart',
  },
  'AST-M2-010': {
    Component: AstM2010NormalBellCurve,
    caption: 'การแจกแจงปกติ (Normal Distribution): สมมาตรที่ Mean = Median = Mode และพื้นที่ ±1σ, ±2σ, ±3σ และ ±6σ',
  },
  'AST-M2-012': {
    Component: AstM2012NormalityQQComparison,
    caption: 'การตรวจสอบ Normality ด้วย Q-Q Plot และ p-value เปรียบเทียบข้อมูลเกาะเส้นตรงกับข้อมูลเบ้ขวา (Flatness)',
  },
  'AST-M2-015': {
    Component: AstM2015SubgroupSamplingFlow,
    caption: 'การสุ่มกลุ่มย่อย n = 5 ชิ้นเพื่อคำนวณค่าเฉลี่ย X̄ และสร้าง Sampling Distribution of the Mean',
  },
  'AST-M2-016': {
    Component: AstM2016CltShapeMorph,
    caption: 'ทฤษฎีบทขีดจำกัดกลาง (CLT): เมื่อ n ใหญ่พอ การแจกแจงของค่าเฉลี่ย X̄ จะเข้าใกล้ Normal (n = 1 → 5 → 30)',
  },
  'AST-M2-017': {
    Component: AstM2017IndividualVsXbarSpread,
    caption: 'เปรียบเทียบความกว้างโค้งชิ้นงานเดี่ยว (σ) กับโค้งค่าเฉลี่ยกลุ่มย่อย (σ/√n) และคำเตือนห้ามนำ USL/LSL มาเทียบกับ X̄',
  },
  'AST-M2-018': {
    Component: AstM2018SubgroupSensitivity,
    caption: 'การเปรียบเทียบระยะการเลื่อนของค่าเฉลี่ย 1σ บนกราฟรายชิ้น (1.00 SE) กับกราฟ X̄ เมื่อ n = 5 (2.24 SE)',
  },
  'AST-M2-019': {
    Component: AstM2019WorkshopSolutionDashboard,
    caption: 'แผนภาพสรุปผลเฉลย Workshop: เปรียบเทียบข้อมูลทั้งหมด (n = 50) กับช่วงเสถียรหลังตัด SG-09 (n = 45)',
  },
};

const MODULE4_VISUAL_MAP: Record<string, { Component: React.FC; caption: string }> = {
  'AST-M4-001': { Component: AstM4001StableVsCapable, caption: 'Stable ≠ Capable: กระบวนการที่นิ่งแต่อาจยังไม่เข้าสเปก' },
  'AST-M4-002': { Component: AstM4003VopCurve, caption: 'Voice of Process (VOP): ความกว้างธรรมชาติ ±3σ = 6σ' },
  'AST-M4-003': { Component: AstM4004VocSpec, caption: 'Voice of Customer (VOC): ขอบเขต LSL – Target – USL' },
  'AST-M4-004': { Component: AstM4005QuadrantMatrix, caption: 'VOP vs VOC 4-Quadrant Matrix: สถานะเสถียร × ความสามารถ' },
  'AST-M4-005': { Component: AstM4005GoalpostTaguchi, caption: 'Goalpost vs Taguchi Loss: ขั้นบันได 0/1 เทียบพาราโบลาขาดทุนรอบ Target' },
  'AST-M4-006': { Component: AstM4006BilateralUnilateral, caption: 'Bilateral vs Unilateral: 2 ด้านใช้ Cp+Cpk(AIAG) · ด้านเดียวใช้ Cpl หรือ Cpu' },
  'AST-M4-007': { Component: AstM4007ThreeLimitsStack, caption: 'Normal Distribution เส้นเดียว: VOC (USL/LSL) · VOP (μ±3σ) · ±6σ และ UCL/LCL ของค่าเฉลี่ยกลุ่มที่แคบกว่า √n เท่า' },
  'AST-M4-008': { Component: AstM4008CpGraphic, caption: 'Cp (Potential Capability): วัดเฉพาะความกว้างไม่สนจุดกึ่งกลาง' },
  'AST-M4-009': { Component: AstM4009CpkInteractive, caption: 'จำลองผลของจุดกึ่งกลางต่อค่า Cpk(AIAG) = min(Cpl, Cpu)' },
  'AST-M4-019': { Component: AstM4019CapabilityIndices, caption: 'นิยามดัชนี Cp / Cpk(AIAG) / Pp / Cpk(JEDEC): within-sample เทียบ total variation และสูตรสำหรับข้อมูลไม่ปกติ' },
  'AST-M4-010': { Component: AstM4010SigmaWithinVsOverall, caption: 'เปรียบเทียบ σ̂_within (R̄/d₂) กับ s_overall (SD รวมทุกจุด)' },
  'AST-M4-011': { Component: AstM4011PpPpkDiagnosis, caption: 'Pp & Cpk(JEDEC) วินิจฉัย 3 เคส: Cpk(AIAG)≈Cpk(JEDEC) · Cpk(AIAG)>>Cpk(JEDEC) · Cp>>Cpk(AIAG)' },
  'AST-M4-012': { Component: AstM4012PpmLadder, caption: 'Capability → PPM บันได 6 ขั้น: 0.67 ถึง 2.00 (รวมขั้น 1.50 → 6.8 PPM)' },
  'AST-M4-013': { Component: AstM4013WorkedAnimation, caption: 'แอนิเมชันการคำนวณ Cp, Cpk(AIAG), Pp, Cpk(JEDEC) ทีละ 6 ขั้นตอน' },
  'AST-M4-014': { Component: AstM4014PrerequisiteGates, caption: '3 ด่านก่อนอ้าง Capability: MSA ผ่าน (%GRR ≤ 10%, ndc ≥ 5) → แผนภูมิเสถียร → ข้อมูลปกติ' },
  'AST-M4-015': { Component: AstM4015FactoryCriteria, caption: 'ตารางเกณฑ์ของโรงงาน: Cpk(AIAG) ≥ 1.67 · Cpk(JEDEC) ≥ 1.50' },
  'AST-M4-016': { Component: AstM4016JedecKeyPoints, caption: 'ข้อกำหนดหลักของมาตรฐาน JEDEC JESD557C' },
  'AST-M4-017': { Component: AstM4017AiagVsJedec, caption: 'Cpk(AIAG) vs Cpk(JEDEC): นิยาม σ (R̄/d₂ เทียบ SD ข้อมูลดิบ)' },
  'AST-M4-018': { Component: AstM4018WorkshopAnimation, caption: 'แอนิเมชันเฉลย Workshop: เปรียบเทียบก่อนและหลังตัด SG-07' },
};

// PILOT-VISUALS-2026-12-05: these components draw their own <figure> + Thai figcaption (kit/SvgFigure)
const MODULE5_VISUAL_MAP: Record<string, { Component: React.FC<VisualProps>; caption: string }> = {
  'AST-M5-005': { Component: AstM5005ChartAnatomy, caption: 'โครงสร้าง Control Chart: เส้น CL / UCL / LCL และแถบโซน C · B · A (แถบละ 1σ)' },
  'AST-M5-006': { Component: AstM5006ControlVsSpec, caption: 'Control Limits (เสียงของกระบวนการ) เทียบ Spec Limits (เสียงของลูกค้า) บนค่าชิ้นงานเดี่ยวชุดเดียวกัน' },
  'AST-M5-021': { Component: AstM5021ChartSelection, caption: 'แผนผังเลือก Control Chart: ชนิดข้อมูล ขนาดตัวอย่าง และการแจกแจง' },
  'AST-M5-007': { Component: AstM5007LimitCalc, caption: 'การคำนวณ UCL / CL / LCL ของกราฟ X̄ ด้วยค่าคงที่ A2 และ R̄' },
  'AST-M5-010': { Component: AstM5010ShiftTrend, caption: 'รูปแบบ Special Cause: (ก) Shift กระโดดเปลี่ยนระดับ (ข) Trend เอียงต่อเนื่อง' },
  'AST-M5-011': { Component: AstM5011CyclicMixture, caption: 'รูปแบบ Special Cause: (ก) Cyclic ขึ้นลงเป็นรอบ (ข) Mixture ข้อมูล 2 แหล่งปนกัน' },
  'AST-M5-015': { Component: AstM5015WeRules, caption: 'Western Electric Rules 1–4 บนแถบโซน C · B · A' },
  'AST-M5-001': { Component: AstM5001CapabilityToControl, caption: 'จาก Capability (M4) สู่ Real-Time Control (M5)' },
  'AST-M5-002': { Component: AstM5002Shewhart1924, caption: 'Walter Shewhart (1924): Common Cause vs Special Cause' },
  'AST-M5-003': { Component: AstM5003PreventionVsDetection, caption: 'Prevention (คุมกระบวนการ) vs Detection (ตรวจคัดทิ้ง)' },
  'AST-M5-004': { Component: AstM5004AiagJedec, caption: 'AIAG SPC Framework & JEDEC JESD557C (Cpk(AIAG) ≥ 1.67 · Cpk(JEDEC) ≥ 1.50)' },
  'AST-M5-008': { Component: AstM5008Phase1VsPhase2, caption: 'Phase I (Trial Limits) vs Phase II (Ongoing Control)' },
  'AST-M5-009': { Component: AstM5009GoldenReadingOrder, caption: 'Golden Reading Order: อ่านกราฟ R ก่อนอ่านกราฟ X̄' },
  'AST-M5-012': { Component: AstM5012Stratification, caption: 'Stratification (Hugging CL): จุดเกาะชิดเส้นกลาง CL ในโซน C' },
  'AST-M5-013': { Component: AstM5013Tampering, caption: 'Over-Control (Tampering): การปรับเครื่องเกินจำเป็นทำให้ความผันผวนขยายตัว' },
  'AST-M5-014': { Component: AstM5014ZoneLogic, caption: 'Zone Logic: 68.26% (C) · 95.44% (B+C) · 99.73% (A+B+C)' },
  'AST-M5-016': { Component: AstM5016NelsonRules58, caption: 'Nelson Rules 5–8 และวิธีลด False Alarm Fatigue' },
  'AST-M5-017': { Component: AstM5017OocToOcap, caption: 'จาก OOC Signal สู่ OCAP (เชื่อมต่อ Module 8)' },
  'AST-M5-018': { Component: AstM5018WorkshopSolution, caption: 'Workshop Solution: Phase I vs Revised Limits' },
  'AST-M5-019': { Component: AstM5019SummaryBridgeM6, caption: 'สรุป Module 5 และสะพานสู่ Module 6 (X̄–R, X̄–s, I–MR)' },
};

const MODULE6_VISUAL_MAP: Record<string, { Component: React.FC<VisualProps>; caption: string }> = {
  'AST-M6-003': { Component: AstM6003IMR, caption: 'I-MR Chart: กราฟค่าเดี่ยว (I) คู่กับกราฟผลต่างจุดติดกัน (MR) บนแกนเวลาเดียวกัน' },
  'AST-M6-004': { Component: AstM6004XbarR, caption: 'X̄-R Chart: กราฟค่าเฉลี่ยกลุ่มย่อย (X̄) คู่กับกราฟช่วงกว้าง (R) ขนาดกลุ่ม n = 5' },
  // M6-VISUALS-2026-12-05 (AST-M6-003/004 above are the live pilot)
  'AST-M6-001': { Component: M6.AstM6001WrongChart, caption: 'เลือกกราฟผิด: np บนขนาดตรวจที่เปลี่ยนทุกวัน เตือนหลอกและซ่อนของเสีย เทียบ p Chart' },
  'AST-M6-002': { Component: M6.AstM6002VariableBranches, caption: 'Variable Data และคำถามเดียว: Subgroup Size n → I-MR / X̄-R / X̄-S' },
  'AST-M6-005': { Component: M6.AstM6005XbarS, caption: 'n = 15: R ใช้แค่ 2 จุด แต่ S ใช้ทุกจุด' },
  'AST-M6-006': { Component: M6.AstM6006Constants, caption: 'ตารางค่าคงที่ n = 2, 4, 5, 10, 15 และ B₃ ตาม n' },
  'AST-M6-007': { Component: M6.AstM6007AttributeWhy, caption: 'Variable เทียบ Attribute: ชนิดการวัดและจำนวนตัวอย่าง (เชิงคุณภาพ)' },
  'AST-M6-008': { Component: M6.AstM6008DefectiveVsDefect, caption: '1 ชิ้นมี 5 จุดตำหนิ = 1 Defective แต่ = 5 Defects' },
  'AST-M6-009': { Component: M6.AstM6009PvsNp, caption: 'p Chart (n เปลี่ยน ลิมิตขั้นบันได) เทียบ np Chart (n คงที่)' },
  'AST-M6-010': { Component: M6.AstM6010CvsU, caption: 'c Chart (หน่วยคงที่) เทียบ u Chart (หน่วยเปลี่ยน ลิมิตขั้นบันได)' },
  'AST-M6-011': { Component: M6.AstM6011ZeroBound, caption: 'Zero-Bound: LCL ดิบที่ติดลบ ปัดเป็น 0 บนกราฟ' },
  'AST-M6-012': { Component: M6.AstM6012DecisionTree, caption: 'Decision Tree 3 ขั้น เลือกได้ครบ 7 กราฟ' },
  'AST-M6-013': { Component: M6.AstM6013Matrix, caption: 'Selection Matrix ของ 7 Control Charts' },
  'AST-M6-014': { Component: M6.AstM6014Mistakes, caption: '5 ความผิดพลาดในการเลือกกราฟ: ทำผิด → ควรเป็น' },
  'AST-M6-015': { Component: M6.AstM6015Scen1to5, caption: 'เฉลย Workshop Part A: SCEN-01 ถึง SCEN-05' },
  'AST-M6-016': { Component: M6.AstM6016Scen6to10, caption: 'เฉลย Workshop Part A: SCEN-06 ถึง SCEN-10' },
  'AST-M6-017': { Component: M6.AstM6017WorkshopB, caption: 'เฉลย Workshop Part B: p Chart และ u Chart ลิมิตขั้นบันได + Zero-Bound' },
  'AST-M6-018': { Component: M6.AstM6018ControlPlan, caption: 'Control Plan 7 ช่อง จาก CTQ ถึง Reaction Plan' },
  'AST-M6-019': { Component: M6.AstM6019Summary, caption: 'สรุป Module 6: 7 กราฟ และสะพานสู่ Module 7' },
};

// M7-VISUALS-2026-12-05 (static, step-ready)
const MODULE7_VISUAL_MAP: Record<string, { Component: React.FC<VisualProps>; caption: string }> = {
  'AST-M7-001': { Component: M7.AstM7001LineOverview, caption: 'สายการผลิต 4 กระบวนการ + จุดควบคุม SPC หน้าไลน์ + ระบบตรวจ LPA' },
  'AST-M7-002': { Component: M7.AstM7002Roadmap, caption: 'แผนวางระบบ SPC 4 เฟส และด่านเครื่องมือวัด (%GRR) ก่อนเก็บข้อมูล' },
  'AST-M7-003': { Component: M7.AstM7003CtqFunnel, caption: 'กรวยคัด CTQ: จากจุดบนแบบจำนวนมาก เหลือ Critical Few ที่ควรทำ SPC' },
  'AST-M7-004': { Component: M7.AstM7004Sampling, caption: 'ข้อมูลชุดเดียว 2 วิธีหยิบ: ต่อเนื่อง เทียบ กระจาย และ Parts at Risk ตามช่วงตรวจ' },
  'AST-M7-005': { Component: M7.AstM7005Machining, caption: 'CNC: X̄-R พร้อมหมุดเปลี่ยน Insert และ Ra ที่คุมเฉพาะ UCL' },
  'AST-M7-006': { Component: M7.AstM7006Assembly, caption: 'Assembly: I-MR แรงบิดจาก PLC พร้อม interlock และ SMT ค่าเฉลี่ยต่อแผ่น' },
  'AST-M7-007': { Component: M7.AstM7007Injection, caption: 'แม่พิมพ์ 4 Cavity: ผสมกลุ่ม (ผิด) เทียบ แยกกราฟต่อ Cavity บนข้อมูลชุดเดียวกัน' },
  'AST-M7-008': { Component: M7.AstM7008Stamping, caption: 'Stamping: X̄-R มุมพับพร้อมหมุดเปลี่ยน Coil และ np Chart n = 100 คงที่' },
  'AST-M7-009': { Component: M7.AstM7009Wallpaper, caption: 'Wallpaper SPC 16:45 เทียบ Real-time พล็อตทันทีหลังวัด' },
  'AST-M7-010': { Component: M7.AstM7010ReactionPlan, caption: 'Reaction Plan: "แจ้งหัวหน้างาน" เทียบ 4 ขั้นที่มีเวลาและจำนวนชิ้นชัด' },
  'AST-M7-011': { Component: M7.AstM7011Escalation, caption: 'Escalation 3 Tier ตามเวลา (ตัวอย่างนโยบายโรงงาน)' },
  'AST-M7-012': { Component: M7.AstM7012LpaPyramid, caption: 'ปิรามิด LPA 3 ชั้น และความถี่การตรวจ' },
  'AST-M7-013': { Component: M7.AstM7013LpaChecklist, caption: 'เช็กลิสต์ LPA 6 ข้อสำหรับ SPC' },
  'AST-M7-014': { Component: M7.AstM7014ClosedLoop, caption: 'วงจรปิด PFMEA → Control Plan → SPC → LPA และการป้อนกลับรายไตรมาส' },
  'AST-M7-015': { Component: M7.AstM7015Dashboard, caption: 'แดชบอร์ด Control Plan 6 สถานีจาก CSV ของ Workshop' },
  'AST-M7-016': { Component: M7.AstM7016Sustain, caption: 'สรุปผลการตรวจแผนควบคุม และตัวอย่างลดปริมาณกักกัน 1,200 → 300 ชิ้น' },
  'AST-M7-017': { Component: M7.AstM7017Bridge, caption: 'สะพานสู่ Module 8: เครื่องมือแก้ปัญหาหลังจับสัญญาณ OOC ได้' },
};

// M8-VISUALS-2026-12-05 (static, step-ready; numbers computed from the Module 8 workshop CSV files)
const MODULE8_VISUAL_MAP: Record<string, { Component: React.FC<VisualProps>; caption: string }> = {
  'AST-M8-001': { Component: M8.AstM8001Hero, caption: 'จากสัญญาณ OOC บนกราฟหน้าไลน์ สู่ OCAP · 7 QC Tools · 5 Why · PDCA / 8D' },
  'AST-M8-002': { Component: M8.AstM8002OcapGates, caption: 'OCAP 5 ประตู: ตรวจจับ → กักกัน → ทวนข้อมูลและเครื่องวัด → สืบต้นตอ → แก้ไขและปิดงาน' },
  'AST-M8-003': { Component: M8.AstM8003VerifyFirst, caption: 'หมุน Offset ทันที (ผิด) เทียบ ทำตาม OCAP: หยุด กักกันย้อนหลัง วัดซ้ำ ดู Event Log' },
  'AST-M8-004': { Component: M8.AstM8004Signatures, caption: 'ลายเซ็นบน Control Chart 5 แบบ → จุดตรวจแรกใน OCAP' },
  'AST-M8-005': { Component: M8.AstM8005ToolsRing, caption: 'Control Chart บอก "เมื่อไร" · อีก 6 เครื่องมือช่วยหาว่า "ใคร / ทำไม" แล้วกลับมายืนยัน' },
  'AST-M8-006': { Component: M8.AstM8006DualPareto, caption: 'Stratification + Dual Pareto (จำนวนชิ้น / ต้นทุน COPQ) จาก CSV Workshop Module 8' },
  'AST-M8-007': { Component: M8.AstM8007HistFishbone, caption: 'Histogram ค่าดิบแยก Fixture จาก CSV และก้างปลา 6 หมวด' },
  'AST-M8-008': { Component: M8.AstM8008Scatter, caption: 'Scatter: แรงดันแคลมป์ (สัมพันธ์แรง) เทียบ อุณหภูมิน้ำยา (ไม่สัมพันธ์) · Correlation ≠ Causation' },
  'AST-M8-009': { Component: M8.AstM8009Iceberg, caption: 'ภูเขาน้ำแข็งของสาเหตุ: Direct → Technical Root Cause → Systemic' },
  'AST-M8-010': { Component: M8.AstM8010ThreeLegWhy, caption: '3-Legged 5 Why และ Therefore Test' },
  'AST-M8-011': { Component: M8.AstM8011IsIsNotFta, caption: 'Is / Is-Not Matrix และ Fault Tree (AND Gate / OR Gate)' },
  'AST-M8-012': { Component: M8.AstM8012PokaYoke, caption: 'ลำดับความแข็งแกร่งของการแก้ไข: อบรม → ตรวจ 100% → Poka-Yoke' },
  'AST-M8-013': { Component: M8.AstM8013Frameworks, caption: 'PDCA · Kaizen · DMAIC · 8D ใช้กับปัญหาแบบไหน' },
  'AST-M8-014': { Component: M8.AstM8014BeforeAfter, caption: 'ปิดวงจร: X̄ ก่อน/หลังบนลิมิตเดิม และ 4 ด่านก่อนปิดงาน' },
  'AST-M8-015': { Component: M8.AstM8015CaseCard, caption: 'การ์ดเคส Workshop: CNC Housing Bore ID (SG-01..24)' },
  'AST-M8-016': { Component: M8.AstM8016EvidenceBoard, caption: 'กระดานหลักฐาน Part A: OOC 6 กลุ่ม · อนุกรม FIX-B · FIX-A นิ่ง · Scatter' },
  'AST-M8-017': { Component: M8.AstM8017Closure, caption: 'Part B: Cpk(JEDEC) และ Cpk(AIAG) คนละแถว ก่อน/หลังแก้ไข' },
  'AST-M8-018': { Component: M8.AstM8018Bridge, caption: 'สรุป Module 8 และสะพานสู่ Module 9 (MSA)' },
};

// M9-VISUALS-2026-12-05 (static, step-ready)
const MODULE9_VISUAL_MAP: Record<string, { Component: React.FC<VisualProps>; caption: string }> = {
  'AST-M9-001': { Component: M9.AstM9001Hero, caption: 'เครื่องวัดส่งค่าที่แกว่งเข้า Control Chart · ต้องผ่านโล่ MSA ก่อนเชื่อกราฟ' },
  'AST-M9-002': { Component: M9.AstM9002VarianceStack, caption: 'σ²obs = σ²part + σ²gage และผลกระทบ 2 ต่อเมื่อ σgage ใหญ่เกินไป' },
  'AST-M9-003': { Component: M9.AstM9003CpkTenToOne, caption: '%GRR สูงทำ σobs พองและ Cpk(AIAG) หด · กฎ 10-to-1 เลือกความละเอียดเครื่องวัด' },
  'AST-M9-004': { Component: M9.AstM9004EvAv, caption: 'Repeatability (EV) เทียบ Reproducibility (AV) บนเป้า' },
  'AST-M9-005': { Component: M9.AstM9005StudyMatrix, caption: 'แผนการทดลอง 10 ชิ้น × 3 ผู้วัด × 3 รอบ = 90 การวัด แบบ Blind & Randomized' },
  'AST-M9-006': { Component: M9.AstM9006Formulas, caption: 'สูตร EV · AV · GRR · PV · TV และตัวชี้วัด %GRR · %Tolerance · ndc' },
  'AST-M9-007': { Component: M9.AstM9007TrafficLight, caption: 'เกณฑ์ MSA: ≤ 10% · > 10–30% · > 30% และ ndc ≥ 5' },
  'AST-M9-008': { Component: M9.AstM9008FixRouter, caption: 'EV > AV ซ่อมเกจ / Fixture · AV > EV ปรับวิธีจับ / Ratchet Stop' },
  'AST-M9-009': { Component: M9.AstM9009AccPrec, caption: 'Accuracy × Precision บนเป้า 4 ช่อง และลำดับการทำ MSA 4 ขั้น' },
  'AST-M9-010': { Component: M9.AstM9010Bias, caption: 'Bias = X̄obs − ค่าอ้างอิงของ Master → ต้อง Zero / Calibrate ใหม่' },
  'AST-M9-011': { Component: M9.AstM9011Linearity, caption: 'Linearity: Bias เทียบ Reference 5 ขนาด เส้นแบนดี เส้นเอียงแย่' },
  'AST-M9-012': { Component: M9.AstM9012Stability, caption: 'Stability: X̄-R Chart ของ Master Check Standard รายวัน' },
  'AST-M9-013': { Component: M9.AstM9013ReportPanels, caption: 'อ่านรายงาน Gage R&R 6 แผง: R ในลิมิต · Xbar นอกลิมิต' },
  'AST-M9-014': { Component: M9.AstM9014Brief, caption: 'โจทย์ Workshop: Pin OD 12.000 ± 0.100 mm · 10 × 3 × 3 = 90 การวัด' },
  'AST-M9-015': { Component: M9.AstM9015BeforeAfter, caption: 'Before (CSV) เทียบ After (ข้อมูลสมมติเพื่อการสอน) ของ Gage R&R' },
  'AST-M9-016': { Component: M9.AstM9016Kappa, caption: 'Attribute MSA: Kappa และการเตรียมชิ้นงาน 50 ชิ้น' },
  'AST-M9-017': { Component: M9.AstM9017Bridge, caption: 'สรุป Module 9 และสะพานสู่ 4 กรณีศึกษาของ Module 10' },
  'AST-M9-018': { Component: M9.AstM9018QuickRef, caption: 'การ์ดสรุปเกณฑ์ AIAG MSA ฉบับพกพา' },
  'AST-M9-019': { Component: M9.AstM9019XrVsAnova, caption: 'วิธีคำนวณ X̄-R เทียบ ANOVA · แยก Part × Appraiser Interaction' },
  'AST-M9-020': { Component: M9.AstM9020DestructiveSplit, caption: 'Non-Destructive (Crossed) เทียบ Destructive (Nested)' },
  'AST-M9-021': { Component: M9.AstM9021SpecialCases, caption: 'กรณีพิเศษ: ผู้วัดคนเดียว และเครื่องวัดอัตโนมัติ' },
};

// M10-VISUALS-2026-12-05 (static, step-ready)
const MODULE10_VISUAL_MAP: Record<string, { Component: React.FC<VisualProps>; caption: string }> = {
  'AST-M10-001': { Component: M10.AstM10001Hero, caption: 'เครื่องมือ Module 1–9 รวมพลังสู่ 4 กรณีศึกษา AIAG ของ Module 10' },
  'AST-M10-002': { Component: M10.AstM10002Case1Brief, caption: 'โจทย์ Case 1: เพลากลึง CNC 30.000 ± 0.050 mm · n = 5 × 20 กลุ่ม → X̄-R Chart' },
  'AST-M10-003': { Component: M10.AstM10003XbarR, caption: 'Case 1: ลิมิตจาก SG-01..15 · SG-16..20 ไหลทะลุ UCL_X ขณะ R ยังนิ่ง (Tool Wear Drift)' },
  'AST-M10-004': { Component: M10.AstM10004Ocap, caption: 'Case 1 OCAP: X̄ หลุด UCL_X แม้ยังไม่หลุด USL → เปลี่ยนเม็ดมีด และตั้ง Tool Life Counter' },
  'AST-M10-005': { Component: M10.AstM10005Case2Brief, caption: 'โจทย์ Case 2: ขันสกรูอัตโนมัติ 25.0 ± 3.0 Nm · PLC อ่านทุกชิ้น n = 1 → I-MR Chart' },
  'AST-M10-006': { Component: M10.AstM10006Imr, caption: 'Case 2: ลิมิตจาก PT-01..20 · PT-21..25 ต่ำกว่า LCL_I และ MR พุ่งที่รอยต่อ' },
  'AST-M10-007': { Component: M10.AstM10007Interlock, caption: 'Case 2: ยังไม่หลุด LSL แต่ต่ำกว่า LCL_I → เปลี่ยน Clutch และตั้ง PLC Auto-Interlock' },
  'AST-M10-008': { Component: M10.AstM10008Case3Brief, caption: 'โจทย์ Case 3: 20 Lots ขนาดไม่เท่ากัน · p (ชิ้นเสีย) เทียบ u (จุดตำหนิต่อหน่วย)' },
  'AST-M10-009': { Component: M10.AstM10009Staircase, caption: 'Case 3: p Chart และ u Chart ลิมิตขั้นบันไดตาม nᵢ · LOT-13 หลุดฝั่ง p · LOT-17 หลุดฝั่ง u' },
  'AST-M10-010': { Component: M10.AstM10010Lot17, caption: 'LOT-17: ชิ้นเสียแค่ 3 ชิ้น (p ปกติ) แต่จุดตำหนิ 18 จุด ทำให้ u Chart ร้องเตือน' },
  'AST-M10-011': { Component: M10.AstM10011Case4Brief, caption: 'โจทย์ Case 4: PPAP Run-at-Rate · Bracket Width 50.000 ± 0.100 mm · 20 × 5 = 100 ชิ้น' },
  'AST-M10-012': { Component: M10.AstM10012Gates, caption: '3 ด่านบังคับก่อนปล่อย Cpk(AIAG): MSA · Stability · Normality' },
  'AST-M10-013': { Component: M10.AstM10013Scorecard, caption: 'Case 4: Cpk(AIAG) = min(Cpu, Cpl) = 2.44 ≥ 1.67 → เสนอขออนุมัติ PPAP' },
  'AST-M10-014': { Component: M10.AstM10014MasteryMap, caption: 'แผนที่ความรู้ครบ 10 Modules จากพื้นฐานสถิติถึง 4 กรณีศึกษา AIAG' },
  'AST-M10-015': { Component: M10.AstM10015FormulaCard, caption: 'การ์ดสรุปสูตร 4 เคส: X̄-R · I-MR · p/u · Cpk(AIAG)' },
  'AST-M10-016': { Component: M10.AstM10016Certificate, caption: 'ตัวอย่างใบประกาศ Certificate of Completion ที่จะได้รับเมื่อผ่าน Final Exam' },
};

// M3-VISUALS-2026-12-05 (static SVG, step-ready)
const MODULE3_VISUAL_MAP: Record<string, { Component: React.FC<VisualProps>; caption: string }> = {
  'AST-M3-001': { Component: M3.AstM3001PopulationSample, caption: 'ประชากร vs ตัวอย่าง: ค่าเฉลี่ยตัวอย่างต่างจากค่าจริงเพราะ sampling error' },
  'AST-M3-002': { Component: M3.AstM3002RandomSystematic, caption: 'ผังการสุ่ม 2 ตระกูล (Probability / Non-probability) และตำแหน่งของ Simple Random กับ Systematic' },
  'AST-M3-003': { Component: M3.AstM3003Stratified, caption: 'Stratified (แบ่งชั้นก่อนสุ่มตามสัดส่วน) เทียบ Cluster และ Multi-stage' },
  'AST-M3-005': { Component: M3.AstM3005PointInterval, caption: 'Point Estimate เทียบ Interval Estimate (95% CI) ของแรงดึง MC-A' },
  'AST-M3-006': { Component: M3.AstM3006CiCoverage, caption: 'ความหมายของ 95% CI: ตัวอย่างการจำลอง 1 รอบ 20 ช่วง' },
  'AST-M3-007': { Component: M3.AstM3007MeVsN, caption: 'Margin of Error ลดลงตาม 1/√n: เพิ่ม n 4 เท่า ME ลดครึ่ง' },
  'AST-M3-008': { Component: M3.AstM3008H0H1, caption: 'H₀ เทียบ H₁ และค่าวิกฤต' },
  'AST-M3-009': { Component: M3.AstM3009AlphaTails, caption: 'Alpha Risk: α รวม 0.05 แบ่งเป็นหางละ α/2 = 0.025' },
  'AST-M3-010': { Component: M3.AstM3010BetaPower, caption: 'β Risk และ Power: พื้นที่ใต้โค้ง H₁ ซ้าย/ขวาของค่าวิกฤต' },
  'AST-M3-011': { Component: M3.AstM3011PValue, caption: 'p-value สองด้าน = พื้นที่สองหางของโค้ง t' },
  'AST-M3-012': { Component: M3.AstM3012StatVsPractical, caption: 'นัยสำคัญทางสถิติ เทียบ นัยสำคัญทางวิศวกรรม' },
  'AST-M3-013': { Component: M3.AstM3013TestRoadmap, caption: 'แผนผังเลือกการทดสอบ + 3 ด่าน Assumption' },
  'AST-M3-014': { Component: M3.AstM3014OneSampleT, caption: '1-Sample T-Test ของ MC-A บนโค้ง t (df = 19)' },
  'AST-M3-015': { Component: M3.AstM3015IndependentPaired, caption: '2-Sample (อิสระ) เทียบ Paired T-Test' },
  'AST-M3-016': { Component: M3.AstM3016Anova, caption: 'ANOVA: ความแปรปรวนระหว่างกลุ่ม เทียบ ภายในกลุ่ม (4 Cavity)' },
  'AST-M3-017': { Component: M3.AstM3017WorkshopSolution, caption: 'เฉลย Workshop: 2-Sample T-Test ของ MC-B − MC-A' },
  'AST-M3-019': { Component: M3.AstM3019TestRoadmap, caption: 'แผนผังเลือกการทดสอบทางสถิติ: เปรียบเทียบความแตกต่าง และหาความสัมพันธ์' },
  'AST-M3-018': { Component: M3.AstM3018Bridge, caption: 'สรุป Module 3 และสะพานสู่ Module 4 (Process Capability)' },
};

const IMAGE_MAP: Record<string, { src: string; caption: string; captionEn: string }> = {
  'AST-M1-001': {
    src: withBase('/images/module-01/AST-M1-001.jpg'),
    caption: 'สายการผลิต CNC ยุคใหม่กับการติดตามค่าสถิติและ Variation แบบ Real-time',
    captionEn: 'Modern CNC production line with real-time statistical and variation monitoring',
  },
  'AST-M1-002': {
    src: withBase('/images/module-01/AST-M1-002.jpg'),
    caption: 'เปลี่ยนจากการจดบันทึกแบบเดิมสู่ Data-Driven Decision บนหน้าจอวิเคราะห์',
    captionEn: 'Shifting from manual paper logs to Data-Driven Decisions on analytics screens',
  },
  'AST-M1-006': {
    src: withBase('/images/module-01/AST-M1-006.jpg'),
    caption: 'Variable Data: การวัดค่าต่อเนื่องด้วย Micrometer, Torque Wrench และ Thermocouple',
    captionEn: 'Variable Data: Continuous measurements using Micrometer, Torque Wrench, and Thermocouple',
  },
  'AST-M1-007': {
    src: withBase('/images/module-01/AST-M1-007.jpg'),
    caption: 'Attribute Data: การตรวจสอบ Pass/Fail และ Go/No-Go Plug Gauge',
    captionEn: 'Attribute Data: Pass/Fail inspection and Go/No-Go Plug Gauge',
  },
};

const M1L1_S02_HOTSPOTS = [
  {
    idx: 1,
    x: '36%',
    y: '58%',
    calloutClass: 'left-3 top-3 sm:left-4 sm:top-4 w-52 sm:w-56',
    anchorX: '14%',
    anchorY: '12%',
    title: 'Hotspot 1: Trial & Error vs Root Cause',
    desc: 'กระดาษจดมือทำให้รู้ปัญหาช้า หลังผลิตของเสียไปแล้ว',
    descEn: 'Paper logs delay problem detection until after scrap is already produced',
  },
  {
    idx: 2,
    x: '72%',
    y: '34%',
    calloutClass: 'right-3 top-3 w-40 sm:w-44',
    anchorX: '86%',
    anchorY: '12%',
    title: 'Hotspot 2: Opinion vs Fact',
    desc: 'กราฟ Real-time เตือนทันทีเมื่อ Mean หรือ SD เริ่มขยับ',
    descEn: 'Real-time charts alert immediately when Mean or SD begins to shift',
  },
  {
    idx: 3,
    x: '75%',
    y: '66%',
    calloutClass: 'right-3 bottom-3 w-40 sm:w-44',
    anchorX: '86%',
    anchorY: '88%',
    title: 'Hotspot 3: Firefighting vs Prevention',
    desc: 'จัดอันดับต้นตอด้วยข้อมูลจริง ไม่เดาสุ่ม',
    descEn: 'Prioritize root causes with real data instead of guessing',
  },
];

export const AssetViewer: React.FC<Props> = ({ assetIds, screenId, step, audioTime, audioDuration }) => {
  const [activeHotspot, setActiveHotspot] = useState<number | null>(null);
  const lang = useLang();
  const L = (th: string, en: string) => (lang === 'en' ? en : th);

  if (!assetIds || assetIds.length === 0) return null;

  // Special 2-image enlarged layout for M1L1-S01
  if (screenId === 'M1L1-S01') {
    const pair = ['AST-M1-001', 'AST-M1-002'].map((id) => ({ id, ...IMAGE_MAP[id] }));
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
        {pair.map((item) => (
          <figure
            key={item.id}
            className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm flex flex-col"
          >
            <img
              src={item.src}
              alt={L(item.caption, item.captionEn)}
              className="h-[220px] sm:h-[260px] lg:h-[290px] w-full object-cover"
              loading="lazy"
            />
            <figcaption className="bg-white px-3 py-2 text-xs text-slate-800 text-center">
              {L(item.caption, item.captionEn)}
            </figcaption>
          </figure>
        ))}
      </div>
    );
  }

  const effectiveAssetIds =
    screenId === 'M2L1-S01'
      ? assetIds.filter((id) => id === 'AST-M2-001')
      : screenId === 'M3L1-S01'
        ? assetIds.filter((id) => id === 'AST-M3-001')
        : screenId === 'M6L1-S01' ? assetIds.filter((id) => id === 'AST-M6-001')
        : screenId === 'M7L1-S01' ? assetIds.filter((id) => id === 'AST-M7-001')
        : screenId === 'M8L1-S01' ? assetIds.filter((id) => id === 'AST-M8-001')
        : screenId === 'M9L1-S01' ? assetIds.filter((id) => id === 'AST-M9-001')
        : assetIds;

  const isSideBySideM2 = screenId === 'M2L1-S02' || screenId === 'M2L4-S03';
  const isFullStageM2 =
    screenId === 'M2L1-S01' ||
    screenId === 'M2L1-S02' ||
    screenId === 'M2L2-S02' ||
    screenId === 'M2L2-S03' ||
    screenId === 'M2L3-S01' ||
    screenId === 'M2L3-S02' ||
    screenId === 'M2L3-S04' ||
    screenId === 'M2L4-S01' ||
    screenId === 'M2L4-S02' ||
    screenId === 'M2L4-S03';

  return (
    <div
      className={
        isSideBySideM2
          ? 'grid grid-cols-1 lg:grid-cols-2 gap-3.5 items-stretch w-full h-full min-h-0'
          : isFullStageM2
            ? 'flex flex-col sm:h-full sm:min-h-0 w-full'
            : 'space-y-4 w-full'
      }
    >
      {effectiveAssetIds.map((id) => {
        if (IMAGE_MAP[id]) {
          const item = IMAGE_MAP[id];
          const isHotspotScreen = id === 'AST-M1-002' && screenId === 'M1L1-S02';
          const currentHs = M1L1_S02_HOTSPOTS.find((h) => h.idx === activeHotspot);

          return (
            <figure
              key={id}
              className="relative rounded-xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="relative flex justify-center bg-slate-50 rounded-t-xl overflow-visible">
                <img
                  src={item.src}
                  alt={L(item.caption, item.captionEn)}
                  className={`${
                    isHotspotScreen ? 'max-h-[260px] sm:max-h-[300px] lg:max-h-[330px]' : 'max-h-[220px] sm:max-h-[260px]'
                  } w-full object-cover rounded-t-xl`}
                  loading="lazy"
                />
                {isHotspotScreen && (
                  <div className="absolute inset-0">
                    {/* เส้นชี้จากจุดไปยังกล่องคำอธิบาย ใช้พิกัด % ชุดเดียวกับจุด */}
                    {currentHs && (
                      <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
                        <line
                          x1={currentHs.x}
                          y1={currentHs.y}
                          x2={currentHs.anchorX}
                          y2={currentHs.anchorY}
                          stroke="#0f172a"
                          strokeWidth="5"
                          strokeLinecap="round"
                        />
                        <line
                          x1={currentHs.x}
                          y1={currentHs.y}
                          x2={currentHs.anchorX}
                          y2={currentHs.anchorY}
                          stroke="#fbbf24"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    )}
                    {M1L1_S02_HOTSPOTS.map((hs) => {
                      const isActive = activeHotspot === hs.idx;
                      return (
                        <button
                          key={hs.idx}
                          type="button"
                          onClick={() => setActiveHotspot(hs.idx)}
                          onMouseEnter={() => setActiveHotspot(hs.idx)}
                          style={{ left: hs.x, top: hs.y }}
                          className={`absolute z-30 -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full text-xs font-extrabold transition cursor-pointer ${
                            isActive
                              ? 'bg-sky-500 text-white ring-4 ring-sky-300 scale-115 shadow-lg'
                              : 'bg-amber-400 text-slate-950 ring-4 ring-amber-300/60 hover:scale-110'
                          }`}
                          title={hs.title}
                        >
                          {hs.idx}
                        </button>
                      );
                    })}

                    {currentHs && (
                      <div
                        className={`absolute z-20 max-w-[85%] rounded-xl border border-amber-400 bg-white/95 p-3 text-left text-xs text-slate-900 shadow-2xl backdrop-blur transition-all ${currentHs.calloutClass}`}
                      >
                        <div className="flex items-center justify-between gap-2 border-b border-slate-300/80 pb-1.5">
                          <span className="font-extrabold text-amber-700 text-xs sm:text-sm">
                            {currentHs.title}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveHotspot(null);
                            }}
                            className="rounded p-0.5 text-slate-500 hover:text-white hover:bg-slate-100 transition"
                            title={L('ปิดคำอธิบาย', 'Close')}
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <div className="mt-1.5 text-xs leading-relaxed text-slate-800">
                          {L(currentHs.desc, currentHs.descEn)}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-2 rounded-b-xl bg-white px-3 py-1.5 text-xs text-slate-800">
                <span>{L(item.caption, item.captionEn)}</span>
                {isHotspotScreen && (
                  <span className="text-[11px] font-semibold text-amber-700">
                    {currentHs ? `${currentHs.title}` : L('กดหรือชี้ที่จุด 1, 2, 3 บนภาพเพื่อดูคำอธิบาย', 'Click or hover on points 1, 2, 3 to view details')}
                  </span>
                )}
              </figcaption>
            </figure>
          );
        }

        if (id === 'AST-M1-003') return <CopqIcebergSvg key={id} />;
        if (id === 'AST-M1-010') return <NoirScaleCards key={id} />;
        if (id === 'AST-M1-016') return <EmpiricalRuleBellSvg key={id} />;
        if (id === 'AST-M1-018') return <AstM1018ScaleComparisonSvg key={id} />;

        if (MODULE3_VISUAL_MAP[id]) {
          const { Component, caption } = MODULE3_VISUAL_MAP[id];
          return <Component key={id} caption={uiT(caption)} step={step} />;
        }

        if (MODULE7_VISUAL_MAP[id]) {
          const { Component, caption } = MODULE7_VISUAL_MAP[id];
          return <Component key={id} caption={uiT(caption)} step={step} />;
        }

        if (MODULE8_VISUAL_MAP[id]) {
          const { Component, caption } = MODULE8_VISUAL_MAP[id];
          return <Component key={id} caption={uiT(caption)} step={step} />;
        }
        if (MODULE9_VISUAL_MAP[id]) {
          const { Component, caption } = MODULE9_VISUAL_MAP[id];
          return <Component key={id} caption={uiT(caption)} step={step} />;
        }
        if (MODULE10_VISUAL_MAP[id]) {
          const { Component, caption } = MODULE10_VISUAL_MAP[id];
          return <Component key={id} caption={uiT(caption)} step={step} />;
        }

        if (MODULE5_VISUAL_MAP[id]) {
          const { Component, caption } = MODULE5_VISUAL_MAP[id];
          return <Component key={id} caption={uiT(caption)} step={step} />;
        }

        if (MODULE6_VISUAL_MAP[id]) {
          const { Component, caption } = MODULE6_VISUAL_MAP[id];
          return <Component key={id} caption={uiT(caption)} step={step} />;
        }

        const m2Entry = MODULE2_VISUAL_MAP[id];
        const m4Entry = MODULE4_VISUAL_MAP[id];
        if (m2Entry || m4Entry) {
          const caption = m2Entry ? m2Entry.caption : m4Entry.caption;
          if (id === 'AST-M2-019' && m2Entry) {
            return (
              <figure key={id} className="space-y-1.5 w-full">
                <m2Entry.Component />
                <figcaption className="rounded-lg bg-white px-3 py-1.5 text-xs text-slate-800 text-center">
                  {uiT(caption)}
                </figcaption>
              </figure>
            );
          }
          return (
            <figure
              key={id}
              className="flex flex-col justify-between gap-1 sm:h-full sm:min-h-0 w-full"
            >
              <div className="sm:flex-1 sm:min-h-0 flex flex-col [&>div]:flex-1 sm:[&>div]:min-h-0 [&>div]:flex [&>div]:flex-col [&>div]:justify-between [&>div]:!p-2.5 [&>div]:!space-y-1.5">
                {m2Entry ? (
                  <m2Entry.Component audioTime={audioTime} audioDuration={audioDuration} />
                ) : (
                  <m4Entry.Component />
                )}
              </div>
              <figcaption className="rounded-lg bg-white px-3 py-1 text-[11px] text-slate-800 text-center shrink-0">
                {uiT(caption)}
              </figcaption>
            </figure>
          );
        }

        return null;
      })}
    </div>
  );
};
