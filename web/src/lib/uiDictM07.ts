export const UI_DICT_M07: Record<string, string> = {
  // AssetViewer.tsx MODULE7_VISUAL_MAP (17 captions)
  'สายการผลิต 4 กระบวนการ + จุดควบคุม SPC หน้าไลน์ + ระบบตรวจ LPA':
    '4-process production line + shop-floor SPC control points + LPA audit system',
  'แผนวางระบบ SPC 4 เฟส และด่านเครื่องมือวัด (%GRR) ก่อนเก็บข้อมูล':
    '4-phase SPC deployment roadmap and measurement gage gate (%GRR) before data collection',
  'กรวยคัด CTQ: จากจุดบนแบบจำนวนมาก เหลือ Critical Few ที่ควรทำ SPC':
    'CTQ selection funnel: narrowing many drawing dimensions down to the Critical Few for SPC',
  'ข้อมูลชุดเดียว 2 วิธีหยิบ: ต่อเนื่อง เทียบ กระจาย และ Parts at Risk ตามช่วงตรวจ':
    'One dataset, 2 sampling methods: consecutive vs scattered, and Parts at Risk by inspection interval',
  'CNC: X̄-R พร้อมหมุดเปลี่ยน Insert และ Ra ที่คุมเฉพาะ UCL':
    'CNC: X̄-R with Insert change markers and Ra monitored on UCL only',
  'Assembly: I-MR แรงบิดจาก PLC พร้อม interlock และ SMT ค่าเฉลี่ยต่อแผ่น':
    'Assembly: PLC torque I-MR with interlock and SMT per-board mean',
  'แม่พิมพ์ 4 Cavity: ผสมกลุ่ม (ผิด) เทียบ แยกกราฟต่อ Cavity บนข้อมูลชุดเดียวกัน':
    '4-Cavity Mold: mixed subgroup (wrong) vs per-cavity charts on the same dataset',
  'Stamping: X̄-R มุมพับพร้อมหมุดเปลี่ยน Coil และ np Chart n = 100 คงที่':
    'Stamping: Bend-angle X̄-R with Coil change markers and fixed n = 100 np Chart',
  'Wallpaper SPC 16:45 เทียบ Real-time พล็อตทันทีหลังวัด':
    'Wallpaper SPC at 16:45 vs Real-time plotting immediately after measurement',
  'Reaction Plan: "แจ้งหัวหน้างาน" เทียบ 4 ขั้นที่มีเวลาและจำนวนชิ้นชัด':
    'Reaction Plan: "Notify Supervisor" vs 4-step plan with clear timing and part counts',
  'Escalation 3 Tier ตามเวลา (ตัวอย่างนโยบายโรงงาน)':
    'Time-bound 3-Tier Escalation (sample plant policy)',
  'ปิรามิด LPA 3 ชั้น และความถี่การตรวจ':
    '3-Layer LPA Pyramid and audit cadence',
  'เช็กลิสต์ LPA 6 ข้อสำหรับ SPC':
    '6-point LPA checklist for SPC',
  'วงจรปิด PFMEA → Control Plan → SPC → LPA และการป้อนกลับรายไตรมาส':
    'Closed-loop PFMEA → Control Plan → SPC → LPA with quarterly feedback',
  'แดชบอร์ด Control Plan 6 สถานีจาก CSV ของ Workshop':
    '6-station Control Plan dashboard from the Workshop CSV',
  'สรุปผลการตรวจแผนควบคุม และตัวอย่างลดปริมาณกักกัน 1,200 → 300 ชิ้น':
    'Control Plan audit summary and containment reduction example: 1,200 → 300 pcs',
  'สะพานสู่ Module 8: เครื่องมือแก้ปัญหาหลังจับสัญญาณ OOC ได้':
    'Bridge to Module 8: problem-solving tools after catching an OOC signal',

  // V1 · M7L1-S01 · AST-M7-001
  'สายการผลิต 4 กระบวนการ มีจุดควบคุม SPC และระบบตรวจ LPA ครอบอยู่':
    '4-process production line covered by SPC control points and LPA audits',
  'กระบวนการ {0}': 'Process {0}',
  'SPC หน้าไลน์: วัด → พล็อต → ตอบสนอง': 'Shop-Floor SPC: Measure → Plot → React',
  'ตรวจซ้ำหลายชั้น ให้ระบบไม่เสื่อม': 'multi-layered recurring audits to keep the system from decaying',

  // V2 · M7L1-S02 · AST-M7-002
  'MSA / Gage R&R · เลือกชนิด Control Chart': 'MSA / Gage R&R · Select Control Chart type',
  'Rational Subgroup + ความถี่': 'Rational Subgroup + Frequency',
  'แผนวางระบบ SPC 4 เฟส พร้อมด่านเครื่องมือวัด Gage R&R':
    '4-phase SPC deployment plan with Gage R&R measurement gate',
  'ด่านเครื่องมือวัด (%GRR) — ไม่ใช่เกณฑ์ Cp/Cpk(AIAG)':
    'Measurement Gage Gate (%GRR) — not a Cp/Cpk(AIAG) criterion',
  '≤ 10% ใช้ได้': '≤ 10% Acceptable',
  '> 10–30% ใช้ได้แต่ต้องระวัง': '> 10–30% Use with Caution',
  '> 30% ห้ามใช้': '> 30% Do Not Use',
  'ndc ≥ 5': 'ndc ≥ 5',
  'เสถียรก่อน แล้วจึง Cp/Cpk(AIAG)': 'Stability First, Then Cp/Cpk(AIAG)',

  // V3 · M7L1-S03 · AST-M7-003
  'Unstable / High-Variation: Cpk(AIAG) / Cpk(JEDEC) ต่ำกว่า 1.67 หรือ 1.50 = เข้าเกณฑ์ทบทวน':
    'Unstable / High-Variation: Cpk(AIAG) / Cpk(JEDEC) below 1.67 or 1.50 = Review Trigger',
  'กับดัก: เปิด SPC 40 จุดในเครื่องเดียว': 'Trap: Opening 40 SPC charts on 1 machine',
  'กับดัก: เปิด SPC 40 จุดในเครื่องเดียว → Pencil-Whipping':
    'Trap: Opening 40 SPC charts on 1 machine → Pencil-Whipping',
  'กรวยคัด CTQ จาก 40 จุดบนแบบเหลือเฉพาะจุดสำคัญ Critical Few ด้วยเกณฑ์ CC SC PFMEA และ Cpk(AIAG)':
    'CTQ funnel filtering 40 drawing points down to the Critical Few using CC/SC, PFMEA, and Cpk(AIAG) criteria',
  'คัดให้งานวัดคุมได้จริง': 'Filtered so shop-floor measurement is practical',

  // V4 · M7L1-S04 · AST-M7-004
  'ข้อมูลกระบวนการชุดเดียว 2 วิธีหยิบ หยิบต่อเนื่องชิ้น 101 ถึง 105 เทียบหยิบกระจายทั้งชั่วโมง':
    'One process stream, 2 sampling methods: consecutive parts 101–105 vs scattered across the hour',
  'ชิ้นงานชุดเดียว 08:00–09:00 (ชิ้น {0}–{1})': 'Single part stream 08:00–09:00 (parts {0}–{1})',
  'มีดสึก → ค่าไหลขึ้นช้า ๆ': 'Tool wear → slow upward drift',
  '● ต่อเนื่อง 08:00 ชิ้น 101–105: R = {0}': '● Consecutive 08:00 parts 101–105: R = {0}',
  '● กระจาย 08:10…08:59: R = {0}': '● Scattered 08:10…08:59: R = {0}',
  'Parts at Risk = Line Speed × Interval / 60 (STN-40 จาก CSV: {0} pcs/hr)':
    'Parts at Risk = Line Speed × Interval / 60 (STN-40 from CSV: {0} pcs/hr)',
  'ทุก 120 นาที': 'Every 120 min',
  'ทุก {0} นาที': 'Every {0} min',

  // V5 · M7L2-S01 · AST-M7-005
  'Shaft OD (n = 5): X̿ = {0} · R̄ = {1} · UCL/LCL = X̿ ± A₂R̄ · Trend ขึ้นต่อเนื่อง {2} จุด ก่อนเปลี่ยน Insert':
    'Shaft OD (n = 5): X̿ = {0} · R̄ = {1} · UCL/LCL = X̿ ± A₂R̄ · Upward trend for {2} points before Insert change',
  'Ra (n = 5): X̿ = {0} · R̄ = {1} · LCL ดิบ = X̿ − A₂R̄ = ':
    'Ra (n = 5): X̿ = {0} · R̄ = {1} · Raw LCL = X̿ − A₂R̄ = ',
  'LCL ไม่ถูกวาด / ไม่ตั้งกฎ < LCL': 'LCL not drawn / no < LCL rule',
  ' คุมเฉพาะ UCL': ' monitor UCL only',
  'X bar chart เส้นผ่านศูนย์กลางเพลา ค่าไหลขึ้นตามมีดสึก และหมุดเปลี่ยน Insert':
    'X-bar chart of shaft OD showing tool-wear drift and Insert change marker',
  'เปลี่ยน Insert': 'Insert Change',
  'Trend {0} จุด': 'Trend {0} pts',
  'R chart เส้นผ่านศูนย์กลางเพลา': 'R chart of shaft OD',
  'X bar chart ความหยาบผิว Ra คุมเฉพาะ UCL เพราะ LCL ดิบติดลบ':
    'X-bar chart of surface roughness Ra monitoring UCL only because raw LCL is negative',
  'X̄ Chart — Ra (µm) · UCL เท่านั้น': 'X̄ Chart — Ra (µm) · UCL Only',

  // V6 · M7L2-S02 · AST-M7-006
  'นับจุดบัดกรีเสียเมื่อยอดแผงเปลี่ยน → u Chart (ลิมิตขั้นบันได)':
    'Count solder defects when board volume varies → u Chart (staircase limits)',
  'I chart แรงบิดจาก PLC ทุกชิ้น จุดหลุดหนึ่งจุด interlock หยุดหนึ่งชิ้น':
    'I chart of 100% PLC torque where 1 OOC point triggers a 1-part interlock',
  'I Chart — Torque (N·m) อ่าน 100% จาก PLC': 'I Chart — Torque (N·m) 100% PLC Read',
  'interlock กักกัน {0} ชิ้น': 'interlock holds {0} pc',
  'แผงวงจร 1 แผ่น วัด 16 จุด': '1 PCB measured at 16 sites',
  'SMT 16 จุด/แผ่น: ① ค่าเฉลี่ยต่อแผ่น → ': 'SMT 16 sites/board: ① Per-board mean → ',
  '② ความแปรปรวนภายในแผ่น → ': '② Within-board variation → ',
  'chart แยก': 'separate chart',
  ' (ไม่ใช่ subgroup ของ X̄-S)': ' (not an X̄-S subgroup)',

  // V7 · M7L2-S03 · AST-M7-007
  'ข้อมูลชุดเดียวกัน (8 ชม. × 4 cavity × 4 ช็อต): ผสม 1 ช็อต/cavity → R̄ = {0} ลิมิตกว้าง ±{1} · แยก cavity → R̄ = {2}':
    'Same dataset (8 hr × 4 cavities × 4 shots): mixed 1 shot/cavity → R̄ = {0} wide limits ±{1} · per-cavity → R̄ = {2}',
  'ผิด หยิบ cavity 1 ถึง 4 อย่างละชิ้นรวมเป็นกลุ่มเดียว ลิมิตถ่างกว้าง จุดเกาะเส้นกลาง':
    'Wrong: mixing 1 part each from cavities 1–4 into one subgroup widens limits and hugs centerline',
  'ผสม Cavity 1–4 เป็น 1 Subgroup (n = 4)': 'Mixed Cavity 1–4 into 1 Subgroup (n = 4)',
  'ผิด ✕': 'Wrong ✕',
  'ถูก กราฟแยก cavity {0} กลุ่มละ 4 ช็อตต่อเนื่อง':
    'Right: separate chart for cavity {0} with 4 consecutive shots per subgroup',
  'Cavity {0} — แยกกราฟ (n = 4)': 'Cavity {0} — Separate Chart (n = 4)',

  // V8 · M7L2-S04 · AST-M7-008
  'np (n = {0} คงที่): np̄ = {1} · UCL = {2} · LCL ดิบ = np̄ − 3√(np̄(1 − p̄)) = ':
    'np (fixed n = {0}): np̄ = {1} · UCL = {2} · Raw LCL = np̄ − 3√(np̄(1 − p̄)) = ',
  ' < 0 → ปัดเป็น ': ' < 0 → clamped to ',
  'X bar chart มุมพับ หมุดเปลี่ยน coil และค่าอยู่ด้านเดียวของเส้นกลางต่อเนื่อง':
    'X-bar chart of bend angle with coil change marker and consecutive one-sided run',
  'เปลี่ยน Coil': 'Coil Change',
  'Shift {0} จุด (กฎ {1})': 'Shift {0} pts (Rule {1})',
  'np chart ครีบคม ตรวจคงที่ {0} ชิ้น LCL ดิบติดลบจึงปัดเป็นศูนย์':
    'np chart of burr rejects at fixed {0} parts with negative raw LCL clamped to zero',
  'np Chart — Burr Go/No-Go (n = {0} คงที่)': 'np Chart — Burr Go/No-Go (fixed n = {0})',

  // V9 · M7L3-S01 · AST-M7-009
  'นาฬิกาเทียบ Wallpaper SPC พล็อตตอน 16:45 กับ Real-time วัดแล้วพล็อตภายใน 1 นาที':
    'Clocks comparing Wallpaper SPC plotted at 16:45 vs Real-time plotted within 1 minute',
  'พล็อตทีเดียว 16:45': 'Plotted once at 16:45',
  'เครื่องเพี้ยน 09:00': 'Machine drifts at 09:00',
  '→ ของเสียทั้งวัน': '→ Scrap all day',
  '09:00 วัดเสร็จ': '09:00 Measured',
  'พล็อตทันที': 'Plotted immediately',
  'ภายใน 1 นาที': 'Within 1 minute',
  'วัดเสร็จ → พล็อต → อ่านกฎ ก่อนเดินเครื่องต่อ':
    'Measure → Plot → Check Rules before resuming production',

  // V10 · M7L3-S02 · AST-M7-010
  'หยุด/Pause จ่ายชิ้นงาน': 'Stop/Pause part output',
  'วัดซ้ำจุดเดิมภายใน 2 นาที': 'Re-measure same feature within 2 minutes',
  'กักกันย้อนหลังถึง Subgroup ที่ดีล่าสุด (สูงสุด 60 ชิ้น)':
    'Quarantine back to last good Subgroup (max 60 pcs)',
  'ตรวจคมมีด/เปลี่ยน Insert ตาม WI-CNC-05':
    'Inspect cutting edge / replace Insert per WI-CNC-05',
  'เทียบ Reaction Plan แบบแจ้งหัวหน้างาน กับแบบมืออาชีพ 4 ขั้นที่มีเวลาและจำนวนชิ้นชัด':
    'Comparing "Notify Supervisor" vs a professional 4-step Reaction Plan with clear timing and part counts',
  '✕ ใช้ไม่ได้จริง (Vague)': '✕ Non-Actionable (Vague)',
  '"แจ้งหัวหน้างาน (Notify Supervisor)" · ไม่ระบุจำนวนชิ้น · ปรับ Offset มั่วแม้อยู่ในลิมิต':
    '"Notify Supervisor" · part count unspecified · random offset tweaks inside limits',
  '✓ ชัดเจน (Actionable & Time-Bound)': '✓ Clear (Actionable & Time-Bound)',
  'ห้ามปรับ Offset ใน Common Cause — ปรับเฉพาะเมื่อ OOC พร้อมบันทึก Log':
    'Never adjust Offset for Common Cause — adjust only on OOC with Event Log',

  // V11 · M7L3-S03 · AST-M7-011
  '0–15 นาที': '0–15 min',
  'Pause · Verify การวัด · กักกัน · ตรวจ Condition / Event Log':
    'Pause · Verify measurement · Quarantine · Check Condition / Event Log',
  '15–60 นาที': '15–60 min',
  'OOC ซ้ำ/แก้ไม่จบ → พารามิเตอร์, Setup, Fixture, Sort 100%':
    'Repeat/unresolved OOC → Parameters, Setup, Fixture, 100% Sort',
  '> 60 นาที': '> 60 min',
  'Hold Lot (แนวปฏิบัติ OCAP ไม่ใช่ข้อกำหนดมาตรฐาน) · MRB / 8D':
    'Hold Lot (OCAP plant practice, not a standard requirement) · MRB / 8D',
  'เวลาแต่ละ Tier เป็นตัวอย่างนโยบายโรงงาน ปรับตามกำลังคนได้':
    'Tier times are sample plant policy and can be adjusted to staffing',
  'บันไดยกระดับปัญหา 3 ชั้น 0 ถึง 15 นาที 15 ถึง 60 นาที และเกิน 60 นาที':
    '3-Tier escalation ladder: 0–15 min, 15–60 min, and > 60 min',

  // V12 · M7L4-S01 · AST-M7-012
  'รายเดือน': 'Monthly',
  'รายสัปดาห์': 'Weekly',
  'ทุกวัน/ทุกกะ': 'Daily / Every Shift',
  'ปิรามิด LPA 3 ชั้น หัวหน้างานทุกวัน ผู้จัดการรายสัปดาห์ ผู้บริหารรายเดือน ตรวจจุดละ 5 ถึง 10 นาทีที่ Gemba':
    '3-Layer LPA Pyramid: Supervisor daily, Manager weekly, Leadership monthly (5–10 min per station at Gemba)',
  'ตรวจจุดละ 5–10 นาที ที่หน้างานจริง (Gemba)':
    '5–10 min per station on the actual shop floor (Gemba)',

  // V13 · M7L4-S02 · AST-M7-013
  'จุดล่าสุดพล็อตตรงเวลา?': 'Latest point plotted on time?',
  'หยิบต่อเนื่อง ไม่ผสม ไม่ Cherry-pick?': 'Consecutive sampling, no mixing, no Cherry-picking?',
  'รู้ Rule 1 + กฎเสริมที่เปิดอยู่?': 'Knows Rule 1 + active optional rules?',
  'เปลี่ยนมีด/Coil ถูกจดตรงใบ Log?': 'Tool/Coil changes logged matching logbook?',
  'Containment + แก้สาเหตุ + ลงนาม?': 'Containment + Root-cause fix + Sign-off?',
  'รหัสตรง Control Plan · สติกเกอร์ยังไม่หมดอายุ?':
    'ID matches Control Plan · Calibration sticker unexpired?',
  'คลิปบอร์ด 6 ข้อตรวจ LPA สำหรับ SPC': '6-point LPA clipboard for SPC',

  // V14 · M7L4-S03 · AST-M7-014
  'วงจรปิด PFMEA ไป Control Plan ไป SPC ไป LPA และลูกศรป้อนกลับจาก LPA ไป PFMEA และ Control Plan รายไตรมาส':
    'Closed-loop PFMEA to Control Plan to SPC to LPA with quarterly feedback from LPA to PFMEA and Control Plan',
  'ป้อนกลับ': 'Quarterly',
  'รายไตรมาส': 'Feedback',
  'ลูกศรป้อนกลับมีเส้นเดียว: LPA ส่งความถี่ OOC กลับไปปรับ PFMEA / Control Plan ทุกไตรมาส':
    'Single feedback loop: LPA feeds OOC frequency back to update PFMEA / Control Plan every quarter',

  // V15 · M7L4-S05 · AST-M7-015
  'UCL เท่านั้น (LCL < 0 ไม่ Valid)': 'UCL Only (LCL < 0 Not Valid)',
  'ห้ามผสม Cavity': 'Never Mix Cavities',
  'แผง': 'boards',
  'ชิ้น': 'pcs',
  '20–50 แผง (เปลี่ยน)': '20–50 boards (varying)',
  'แดชบอร์ดแผนควบคุม 6 สถานี กราฟ ขนาดตัวอย่าง ช่วงตรวจ ปริมาณกักกัน และธงเตือน':
    '6-station Control Plan dashboard: chart, sample size, interval, containment volume, and alert flags',
  'Containment = Line_Rate × Interval / 60 คำนวณจาก CSV ตรงกับคอลัมน์ Containment_Max_Pcs ทุกแถว':
    'Containment = Line_Rate × Interval / 60 computed from CSV, matching Containment_Max_Pcs in every row',
  'n / ช่วงตรวจ': 'n / Interval',
  'ธง': 'Flag',
  '{0} / {1} นาที': '{0} / {1} min',
  'ช่วงตรวจ {0} นาที': 'Interval {0} min',

  // V16 · M7L4-S07 · AST-M7-016
  'สรุปแผนควบคุม 5 ด้าน ครบ 6 จาก 6 สถานีตามบท และตัวอย่างลดปริมาณกักกันจาก 1200 เหลือ 300 ชิ้น':
    'Summary of 5 Control Plan audit areas across 6/6 stations and containment reduction example 1,200 → 300 pcs',
  'ด้านที่ตรวจในบท — บทระบุว่าครบ 6/6 สถานี (ข้อความในบท ไม่ใช่ผลที่วัด)':
    'Lesson-checked areas — lesson states 6/6 stations complete (lesson text, not measured output)',
  'ตัวอย่างที่คำนวณจากโจทย์ Workshop Part B':
    'Example calculated from Workshop Part B',
  'STN-40 Stamping {0} pcs/hr: ตรวจทุก 120 นาที = ':
    'STN-40 Stamping {0} pcs/hr: every 120 min = ',
  ' ชิ้น → ทุก {0} นาที = ': ' pcs → every {0} min = ',
  ' ชิ้น (ลด ': ' pcs (cut ',

  // V17 · M7L4-S08 · AST-M7-017
  'OCAP เต็มรูปแบบ': 'Full OCAP',
  'สะพานจาก Module 7 สู่ Module 8 แก้ปัญหาด้วย OCAP 7 QC Tools 5 Why Fishbone Fault Tree และ PDCA Kaizen DMAIC':
    'Bridge from Module 7 to Module 8 solving issues with OCAP, 7 QC Tools, 5 Why, Fishbone, Fault Tree, and PDCA/Kaizen/DMAIC',
  ' ระบบ SPC บนสายการผลิตจับสัญญาณ OOC ได้แล้ว':
    ' Shop-floor SPC system is ready to catch OOC signals',

  // Module7Simulators.tsx (Round 4)
  '+10 คะแนน': '+10 points',
  '+15 คะแนน': '+15 points',
  'ยังไม่ได้เลือก': 'Not selected',
  '{0} boards': '{0} boards',
  'Tier {0}': 'Tier {0}',
  'Tier:': 'Tier:',
  'เลือก Tier:': 'Select Tier:',
  '{0} Tier {1}': '{0} Tier {1}',
  'ออกแบบแผน Rational Subgrouping และความถี่สุ่ม (STN-40)': 'Design Rational Subgrouping & Sampling Frequency Plan (STN-40)',
  '1. เลือกวิธีหยิบตัวอย่าง (5 ชิ้นต่อกลุ่ม):': '1. Select sampling method (5 pcs per subgroup):',
  'Consecutive 5 pcs (ต่อเนื่อง ณ เวลาเดียวกัน)': 'Consecutive 5 pcs (at the same point in time)',
  '1 pc per 10 min (กระจายข้ามชั่วโมง)': '1 pc per 10 min (scattered across the hour)',
  '2. เลือกช่วงเวลาสุ่มสำหรับ STN-40 ({0} pcs/hr):': '2. Select sampling interval for STN-40 ({0} pcs/hr):',
  '{0} min ({1} ชิ้น)': '{0} min ({1} pcs)',
  '{0} นาที ({1} ชิ้น)': '{0} min ({1} pcs)',
  'Parts at Risk:': 'Parts at Risk:',
  'กรุณาเลือกวิธีหยิบตัวอย่างและช่วงเวลาสุ่มให้ครบก่อนตรวจ': 'Please select both sampling method and interval before checking.',
  'ถูกต้อง! หยิบ 5 ชิ้นต่อเนื่อง ณ เวลาเดียวกัน และสุ่มทุก 30 นาที (กักกันไม่เกิน 300 ชิ้น) (+10 คะแนน)':
    'Correct! Consecutive 5 pcs at the same time and 30 min interval (containment ≤ 300 pcs) (+10 points)',
  'ถ้าเลือกกระจายข้ามชั่วโมง ค่า R จะปนความแปรปรวนข้ามเวลา ทำให้เส้นควบคุมกว้างจนมองไม่เห็นปัญหา':
    'Scattered sampling mixes time-to-time variation into R, widening control limits and hiding problems.',
  'ต้องกักกันไม่เกิน 300 ชิ้น': 'Containment must be at most 300 pcs.',
  'เครื่องคำนวณความถี่สุ่มและความเสี่ยงกักกัน': 'Sampling Frequency & Containment Risk Calculator',
  'ความเร็วไลน์ (pcs/hr)': 'Line Speed (pcs/hr)',
  'ความเร็วไลน์ {0} pcs/hr': 'Line Speed {0} pcs/hr',
  'ช่วงเวลาสุ่ม (นาที)': 'Sampling Interval (min)',
  'ช่วงเวลาสุ่ม {0} นาที': 'Sampling Interval {0} min',
  'วิธีหยิบ:': 'Sampling Method:',
  'Consecutive 5 pcs': 'Consecutive 5 pcs',
  'Mixed-time / Mixed-cavity': 'Mixed-time / Mixed-cavity',
  'Parts at Risk': 'Parts at Risk',
  'เสี่ยงต่ำ (≤ 300 ชิ้น)': 'Low Risk (≤ 300 pcs)',
  'เสี่ยงปานกลาง (301–900 ชิ้น)': 'Medium Risk (301–900 pcs)',
  'เสี่ยงสูง (> 900 ชิ้น)': 'High Risk (> 900 pcs)',
  'ความกว้างเส้นควบคุม: {0}×': 'Control Limit Width: {0}×',
  'ค่าสมมติเพื่อการสอน': 'Teaching assumption only',
  'ยืนยันแผนสุ่ม': 'Confirm Sampling Plan',
  'ยืนยันแผนสุ่มสำเร็จ! หยิบต่อเนื่องและคุม Parts at Risk ≤ 300 ชิ้น (+10 คะแนน)':
    'Sampling plan confirmed! Consecutive sampling with Parts at Risk ≤ 300 pcs (+10 points)',
  'วิธีหยิบแบบผสมเวลา/คาวิตีทำให้เส้นควบคุมกว้างขึ้น 1.80 เท่า กรุณาเลือก Consecutive 5 pcs':
    'Mixed-time/cavity sampling widens control limits by 1.80x. Please select Consecutive 5 pcs.',
  'Parts at Risk เกิน 300 ชิ้น กรุณาลดช่วงเวลาสุ่มหรือปรับแผนให้ไม่เกิน 300 ชิ้น':
    'Parts at Risk exceeds 300 pcs. Please reduce the sampling interval or line speed.',
  'จับคู่ชนิด Control Chart และ Subgroup ทั้ง 4 สายการผลิต': 'Match Control Chart & Subgroup Strategy for 4 Production Lines',
  'สายการผลิต': 'Production Line',
  'Control Chart': 'Control Chart',
  'Subgroup Strategy': 'Subgroup Strategy',
  '-- เลือก Chart --': '-- Select Chart --',
  '-- เลือก Subgroup --': '-- Select Subgroup --',
  'เลือก Chart สำหรับ {0}': 'Select Chart for {0}',
  'เลือก Subgroup สำหรับ {0}': 'Select Subgroup for {0}',
  '5 ชิ้นต่อเนื่อง ณ เวลาเดียวกัน': '5 consecutive pcs at the same time',
  '1 ชิ้น (100% PLC read)': '1 pc (100% PLC read)',
  'แยก Cavity 1–4 ไม่รวมกลุ่มกัน': 'Stratified Cavity 1–4 (do not mix)',
  'n คงที่ 100 ชิ้นต่อรอบ': 'Fixed n = 100 pcs per check',
  'ถูกต้องครบทั้ง 4 สายการผลิต! (+10 คะแนน)': 'All 4 production lines matched correctly! (+10 points)',
  'ยังไม่ถูก {0} แถว: {1} — กรุณาตรวจสอบชนิดกราฟและกลยุทธ์ Subgroup':
    '{0} row(s) incorrect: {1} — please check Chart type and Subgroup strategy.',
  'จำลองการตัดสินใจตาม Escalation Flowchart (4 เหตุการณ์)': 'Escalation Flowchart Decision Simulator (4 Events)',
  '1. Single Measurement Typo': '1. Single Measurement Typo',
  'ตรวจทานค่าที่บันทึก/วัดซ้ำ ก่อนสรุปว่าหลุดควบคุม': 'Verify recorded value / re-measure before declaring OOC',
  'ปรับค่าในระบบให้อยู่ในเส้นควบคุม': 'Edit the value in the system to fit inside control limits',
  'กักล็อตทั้งหมดและหยุดสายทันที': 'Quarantine entire lot and stop the line immediately',
  '2. Tool Wear Resolved at Tier 1': '2. Tool Wear Resolved at Tier 1',
  'หยุด ตรวจสอบ/เปลี่ยน inserts แล้วกันของย้อนหลัง {0} ชิ้น (ตาม STN-10)':
    'Stop, inspect/replace inserts, and quarantine last {0} pcs (per STN-10)',
  'เดินเครื่องต่อจนจบกะแล้วค่อยตรวจ': 'Keep running until end of shift then inspect',
  'ยกระดับให้วิศวกรรมเข้ามาสอบสวนทั้งสาย': 'Escalate to Engineering to investigate the whole line',
  '3. Unresolved Parameter Drift → Tier 2': '3. Unresolved Parameter Drift → Tier 2',
  'ยกระดับให้วิศวกรรมกระบวนการสอบสวนสาเหตุและปรับพารามิเตอร์':
    'Escalate to Process Engineering to investigate root cause and adjust parameters',
  'ให้พนักงานหน้างานปรับเครื่องเองแล้วเดินต่อ': 'Let operator adjust machine freely and resume',
  'ปิดสายการผลิตและกักล็อตทั้งหมด': 'Shut down production line and quarantine entire lot',
  '4. Repeated Raw Data > USL → Lot Hold (แนวปฏิบัติ)': '4. Repeated Raw Data > USL → Lot Hold (Practice)',
  'กักล็อตทั้งหมด + เรียก Material Review Board / ระงับการผลิต':
    'Hold entire lot + convene Material Review Board / suspend production',
  'คัดเฉพาะชิ้นที่หลุดออกแล้วส่งที่เหลือ': 'Sort out only bad parts and ship the rest',
  'ขออนุมัติ Special Accept จากลูกค้าแล้วเดินต่อทันที': 'Request customer Special Accept and resume immediately',
  'ถูกต้องครบทั้ง 4 เหตุการณ์! (+10 คะแนน)': 'All 4 escalation events correct! (+10 points)',
  'ยังไม่ถูก {0} เหตุการณ์ กรุณาตรวจสอบ Tier และการกระทำให้ครบทุกข้อ':
    '{0} event(s) incorrect. Please check both Tier and Action for all events.',
  'Workshop Part A: ออกแบบ SPC Monitoring Plan 6 สถานี': 'Workshop Part A: Design SPC Monitoring Plan (6 Stations)',
  'Containment': 'Containment',
  'Chart': 'Chart',
  '-- Chart --': '-- Chart --',
  '-- Subgroup --': '-- Subgroup --',
  'แยกตาม Cavity (Cavity 1–4 ไม่รวมกลุ่ม)': 'Stratified by Cavity (Cavities 1–4 not mixed)',
  'n คงที่ 100 ชิ้นต่อรอบตรวจ': 'Fixed n = 100 pcs per check',
  '1 ชิ้น (ตรวจ 100% ด้วย PLC)': '1 pc (100% PLC inspection)',
  'n แปรผันต่อล็อต (บันทึก n_i ทุกครั้ง) — หน่วยเป็น board': 'Varying n per lot (record n_i) — unit: board',
  'Containment ที่คำนวณได้ = ค่าในไฟล์: ตรงกัน {0}/6': 'Computed Containment = CSV value: {0}/6 matched',
  'ผ่าน! แผน SPC Monitoring Plan ตรงตาม Control Plan ครบทั้ง 6 สถานี (+15 คะแนน)':
    'Passed! SPC Monitoring Plan matches Control Plan for all 6 stations (+15 points)',
  'ยังมี {0} สถานีที่ยังไม่ตรงตาม Control Plan กรุณาตรวจสอบอีกครั้ง':
    '{0} station(s) do not match the Control Plan yet. Please review.',
  'Workshop Part B: ลดความเสี่ยงกักกันและแก้ Reaction Plan': 'Workshop Part B: Reduce Containment Risk & Fix Reaction Plan',
  '1. ลดความเสี่ยง STN-40 ({0} pcs/hr) ให้ Parts at Risk ≤ 300 ชิ้น:':
    '1. Reduce STN-40 ({0} pcs/hr) risk so Parts at Risk ≤ 300 pcs:',
  '2. เลือกชุดลำดับ Reaction Plan ที่ถูกต้อง (1 จาก 3) และ Tier:':
    '2. Select the correctly ordered Reaction Plan set (1 of 3) and Tier:',
  'ขั้นที่ 4 เป็นแนวปฏิบัติเพิ่มเติม (ไม่อยู่ใน Control Plan)':
    'Step 4 is extra practice (not in Control Plan)',
  'ชุด A: หยุดเครื่อง → กันของย้อนหลังถึงจุดตรวจดีครั้งล่าสุด → ตรวจ Punch Clearance/ซ่อม → บันทึกผลและแจ้ง Tier 2 ถ้าเกิดซ้ำ':
    'Set A: Stop press → Quarantine back to last good audit → Inspect/fix Punch Clearance → Log & notify Tier 2 if recurring',
  'ชุด B: กันของย้อนหลัง → หยุดเครื่อง → แจ้ง Tier 2 → ตรวจ Punch Clearance':
    'Set B: Quarantine → Stop press → Notify Tier 2 → Inspect Punch Clearance',
  'ชุด C: ตรวจ Punch Clearance → หยุดเครื่อง → กันของย้อนหลัง → บันทึกผล':
    'Set C: Inspect Punch Clearance → Stop press → Quarantine → Log result',
  '3. จับผิด LPA เลือกเฉพาะข้อที่ผิด 2 ข้อ:': '3. Spot 2 wrong LPA practices:',
  'Wallpaper SPC — ติดกราฟไว้บนบอร์ดแต่ไม่มีใครใช้ตัดสินใจ':
    'Wallpaper SPC — charts posted on board but nobody uses them for decisions',
  'Mixed Cavity Subgroup — เอา Cavity 1–4 รวมเป็นกลุ่มเดียว':
    'Mixed Cavity Subgroup — mixing Cavities 1–4 into one subgroup',
  'บันทึกค่า n_i ทุกครั้งที่ขนาดล็อตเปลี่ยน (STN-60)': 'Record varying n_i whenever lot size changes (STN-60)',
  'ทวนสอบว่าหยิบ 5 ชิ้นต่อเนื่องจริง ไม่ใช่เลือกชิ้นสวย (STN-10)':
    'Verify 5 consecutive parts are actually taken, not cherry-picked (STN-10)',
  'ผ่านครบทั้ง 3 โจทย์! ลดความเสี่ยง STN-40 เหลือ 300 ชิ้น พร้อม Reaction Plan และจับผิด LPA ถูกต้อง (+15 คะแนน)':
    'All 3 tasks passed! STN-40 risk reduced to 300 pcs with correct Reaction Plan and LPA audit (+15 points)',
  'ยังมีบางข้อไม่ถูกต้อง กรุณาตรวจสอบช่วงสุ่ม (≤300 ชิ้น), ชุดลำดับ Reaction Plan + Tier 1 และข้อผิด LPA 2 ข้อ':
    'Some items are incorrect. Check interval (≤300 pcs), Reaction Plan set + Tier 1, and the 2 wrong LPA items.',
};
