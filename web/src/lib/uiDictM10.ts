// Module 10 UI dictionary (TH -> EN) for Module10Visuals.tsx and AssetViewer.tsx (AST-M10-*).
export const UI_DICT_M10: Record<string, string> = {
  // AssetViewer.tsx MODULE10_VISUAL_MAP captions
  'เครื่องมือ Module 1–9 รวมพลังสู่ 4 กรณีศึกษา AIAG ของ Module 10':
    'Module 1–9 tools combined into the 4 AIAG case studies of Module 10',
  'โจทย์ Case 1: เพลากลึง CNC 30.000 ± 0.050 mm · n = 5 × 20 กลุ่ม → X̄-R Chart':
    'Case 1 Brief: CNC turned shaft 30.000 ± 0.050 mm · n = 5 × 20 subgroups → X̄-R Chart',
  'Case 1: ลิมิตจาก SG-01..15 · SG-16..20 ไหลทะลุ UCL_X ขณะ R ยังนิ่ง (Tool Wear Drift)':
    'Case 1: Limits from SG-01..15 · SG-16..20 drift above UCL_X while R stays stable (Tool Wear Drift)',
  'Case 1 OCAP: X̄ หลุด UCL_X แม้ยังไม่หลุด USL → เปลี่ยนเม็ดมีด และตั้ง Tool Life Counter':
    'Case 1 OCAP: X̄ exceeds UCL_X even though within USL → Replace insert and set Tool Life Counter',
  'โจทย์ Case 2: ขันสกรูอัตโนมัติ 25.0 ± 3.0 Nm · PLC อ่านทุกชิ้น n = 1 → I-MR Chart':
    'Case 2 Brief: Automated screwdriving 25.0 ± 3.0 Nm · PLC reads every part n = 1 → I-MR Chart',
  'Case 2: ลิมิตจาก PT-01..20 · PT-21..25 ต่ำกว่า LCL_I และ MR พุ่งที่รอยต่อ':
    'Case 2: Limits from PT-01..20 · PT-21..25 drop below LCL_I and MR spikes at the transition',
  'Case 2: ยังไม่หลุด LSL แต่ต่ำกว่า LCL_I → เปลี่ยน Clutch และตั้ง PLC Auto-Interlock':
    'Case 2: Still above LSL but below LCL_I → Replace clutch and set PLC Auto-Interlock',
  'โจทย์ Case 3: 20 Lots ขนาดไม่เท่ากัน · p (ชิ้นเสีย) เทียบ u (จุดตำหนิต่อหน่วย)':
    'Case 3 Brief: 20 unequal-size lots · p (defective units) vs u (defects per unit)',
  'Case 3: p Chart และ u Chart ลิมิตขั้นบันไดตาม nᵢ · LOT-13 หลุดฝั่ง p · LOT-17 หลุดฝั่ง u':
    'Case 3: p Chart and u Chart step limits by nᵢ · LOT-13 OOC on p · LOT-17 OOC on u',
  'LOT-17: ชิ้นเสียแค่ 3 ชิ้น (p ปกติ) แต่จุดตำหนิ 18 จุด ทำให้ u Chart ร้องเตือน':
    'LOT-17: Only 3 defective units (p normal), but 18 defects trigger a u Chart alarm',
  'โจทย์ Case 4: PPAP Run-at-Rate · Bracket Width 50.000 ± 0.100 mm · 20 × 5 = 100 ชิ้น':
    'Case 4 Brief: PPAP Run-at-Rate · Bracket Width 50.000 ± 0.100 mm · 20 × 5 = 100 parts',
  '3 ด่านบังคับก่อนปล่อย Cpk(AIAG): MSA · Stability · Normality':
    '3 mandatory gates before releasing Cpk(AIAG): MSA · Stability · Normality',
  'Case 4: Cpk(AIAG) = min(Cpu, Cpl) = 2.44 ≥ 1.67 → เสนอขออนุมัติ PPAP':
    'Case 4: Cpk(AIAG) = min(Cpu, Cpl) = 2.44 ≥ 1.67 → Submit for PPAP approval',
  'แผนที่ความรู้ครบ 10 Modules จากพื้นฐานสถิติถึง 4 กรณีศึกษา AIAG':
    'Complete 10-Module knowledge map from statistical foundations to 4 AIAG case studies',
  'การ์ดสรุปสูตร 4 เคส: X̄-R · I-MR · p/u · Cpk(AIAG)':
    '4-Case Formula Summary Card: X̄-R · I-MR · p/u · Cpk(AIAG)',
  'ตัวอย่างใบประกาศ Certificate of Completion ที่จะได้รับเมื่อผ่าน Final Exam':
    'Sample Certificate of Completion awarded upon passing the Final Exam',

  // Module10Visuals.tsx
  'เครื่องมือจากโมดูล 1 ถึง 9 รวมเข้าสู่โมดูล 10 ที่มี 4 กรณีศึกษา งานกลึง งานประกอบ งานคุมของเสีย และงานอนุมัติ PPAP':
    'Tools from Modules 1 to 9 converge into Module 10 with 4 case studies: machining, assembly, defect control, and PPAP approval',
  'เครื่องมือที่สะสมมา (Module 1–9)': 'Accumulated Tools (Module 1–9)',
  'ข้อกำหนดสมมติของโจทย์': 'Assumed problem specification',
  'การ์ดโจทย์เคส 1 เพลากลึงซีเอ็นซี สเปก 30.000 บวกลบ 0.050 มิลลิเมตร เก็บห้าชิ้นทุกสามสิบนาที ยี่สิบกลุ่ม':
    'Case 1 brief card: CNC turned shaft, spec 30.000 plus or minus 0.050 mm, 5 parts every 30 minutes, 20 subgroups',
  'MSA ผ่าน Gage R&R': 'MSA Passed Gage R&R',
  'ไมโครมิเตอร์ 0.001 mm': 'Micrometer 0.001 mm',
  'ไม่มีไฟล์ผล MSA ของ Case 1 ในชุดข้อมูล': 'No MSA result file for Case 1 in the dataset',
  'แผนสุ่ม: n = {0} ชิ้นต่อเนื่อง ทุก 30 นาที': 'Sampling plan: n = {0} consecutive parts every 30 min',
  '{0} Subgroups = {1} ชิ้น → ใช้ ': '{0} Subgroups = {1} parts → Use ',
  'X̄ Chart เคส 1 ยี่สิบกลุ่ม ลิมิตจากช่วงเสถียร {0} ถึง {1} แล้วกลุ่ม {2} ถึง {3} ไหลขึ้นทะลุ UCL':
    'Case 1 X̄ Chart, 20 subgroups, limits from stable baseline {0} to {1}, then {2} to {3} drift above UCL',
  'X̄ Chart (mm) · ลิมิตจาก {0}..{1}': 'X̄ Chart (mm) · Limits from {0}..{1}',
  'R Chart เคส 1 ทุกกลุ่มยังอยู่ในเส้นควบคุม': 'Case 1 R Chart: all subgroups remain within control limits',
  'R Chart (mm) · ยังนิ่งอยู่ในลิมิต': 'R Chart (mm) · Stable within limits',
  '{0}..{1} X̄ {2} → {3} mm ทะลุ UCL_X · R ยังอยู่ในลิมิต':
    '{0}..{1} X̄ {2} → {3} mm exceeds UCL_X · R remains within limits',
  'ช่วงเสถียร: σ̂within = R̄ / {0} = {1} mm → ': 'Baseline: σ̂within = R̄ / {0} = {1} mm → ',
  'เปลี่ยนเม็ดมีดกลึง (Tool Insert) ตาม OCAP': 'Replace turning insert (Tool Insert) per OCAP',
  'ลง Event Log': 'Record Event Log',
  'ตั้ง Tool Life Counter เปลี่ยนมีดเชิงป้องกัน': 'Set Tool Life Counter for preventive insert change',
  'ค่า X̄ {0} หลุด UCL_X {1} แล้ว แต่ยังไม่หลุด USL {2}':
    'X̄ value {0} is above UCL_X {1}, but still within USL {2}',
  'ยังไม่หลุด USL แต่ ': 'Still within USL, but ',
  'X̄ หลุด UCL_X แล้ว': 'X̄ is above UCL_X',
  ' → ทำตาม OCAP ทันที': ' → Execute OCAP immediately',
  'Tool Life Counter: เปลี่ยนมีดก่อนถึง {0}': 'Tool Life Counter: change insert before {0}',
  'เขียว = จุดตั้งรอบเปลี่ยนมีด (ก่อน Subgroup ที่ {0}) · แดง = {1}..{2} ที่หลุด UCL_X':
    'Green = scheduled insert change point (before Subgroup {0}) · Red = {1}..{2} above UCL_X',
  'การ์ดโจทย์เคส 2 สถานีขันสกรูอัตโนมัติ สเปก 25.0 บวกลบ 3.0 นิวตันเมตร พีแอลซีอ่านค่าทุกชิ้น':
    'Case 2 brief card: automated screwdriving station, spec 25.0 plus or minus 3.0 Nm, PLC reads every part',
  'ทำไมเลือก I-MR Chart': 'Why choose I-MR Chart',
  'PLC อ่านค่าทุกชิ้น (n = 1) · {0} จุดต่อเนื่อง ({1}..{2})':
    'PLC reads every part (n = 1) · {0} consecutive points ({1}..{2})',
  'I Chart เคส 2 ยี่สิบห้าจุด ลิมิตจาก {0} ถึง {1} แล้ว {2} ถึง {3} ตกต่ำกว่า LCL':
    'Case 2 I Chart, 25 points, limits from {0} to {1}, then {2} to {3} drop below LCL',
  'I Chart (Nm) · ลิมิตจาก {0}..{1}': 'I Chart (Nm) · Limits from {0}..{1}',
  'MR Chart เคส 2 ค่า MR ที่ {0} พุ่งเป็น {1} เกิน UCL_MR':
    'Case 2 MR Chart: MR at {0} spikes to {1}, exceeding UCL_MR',
  ' ต่ำกว่า LCL_I ({0}) {1} จุดติด · MR ที่ {2} = {3} > {4}':
    ' below LCL_I ({0}) for {1} consecutive points · MR at {2} = {3} > {4}',
  'CSV ไม่ได้บันทึกสาเหตุ ต้องยืนยันหน้างาน': 'CSV did not record root cause; must verify on the shop floor',
  'ค่าแรงบิดต่ำสุด {0} ยังไม่หลุด LSL {1} แต่ต่ำกว่า LCL_I {2}':
    'Minimum torque {0} is still above LSL {1}, but below LCL_I {2}',
  'ยังไม่หลุด LSL ({0})': 'Still above LSL ({0})',
  ' → ถ้าไม่มี SPC ไลน์จะปล่อยงานต่อจนสกรูคลาย':
    ' → Without SPC, the line would keep shipping until screws loosen',
  'สาเหตุที่เป็นไปได้:': 'Possible root cause:',
  ' Clutch ของปืนขันสกรูสึก → เปลี่ยนชุด Clutch': ' Screwgun clutch worn → Replace clutch assembly',
  'กรณีศึกษาสมมติ': 'Hypothetical case study',
  ' ค่า I < LCL_I ({0}) → หยุดสายพานทันที': ' I < LCL_I ({0}) → Stop line immediately',
  'ขนาดล็อต {0} ล็อต ตั้งแต่ {1} ถึง {2} ชิ้น ไม่เท่ากัน รวม {3} ชิ้น':
    'Lot sizes for {0} lots, ranging from {1} to {2} parts (unequal), total {3} parts',
  'nᵢ = {0}–{1} ชิ้น (ไม่เท่ากัน)': 'nᵢ = {0}–{1} parts (unequal)',
  '{0} Lots · ∑n = {1} ชิ้น': '{0} Lots · ∑n = {1} parts',
  ' = สัดส่วน ': ' = proportion of ',
  'ชิ้นเสีย': 'Defective Units',
  ' (Defective Units) ต่อ Lot': ' per Lot',
  ' = ค่าเฉลี่ย ': ' = average ',
  'จุดตำหนิ': 'Total Defects per Unit',
  ' (Total Defects per Unit) ต่อ Lot': ' per Lot',
  'p Chart ยี่สิบล็อต ลิมิตขั้นบันไดตามขนาดล็อต {0} หลุด UCL_p':
    'p Chart, 20 lots, step limits by lot size; {0} exceeds UCL_p',
  'u Chart · ū = {0} จุด/ชิ้น': 'u Chart · ū = {0} defects/unit',
  'u Chart ยี่สิบล็อต ลิมิตขั้นบันไดตามขนาดล็อต {0} หลุด UCL_u':
    'u Chart, 20 lots, step limits by lot size; {0} exceeds UCL_u',
  '{0} {1} เทียบ UCL {2}': '{0} {1} vs UCL {2}',
  '{0} · ตรวจ n = {1} ชิ้น': '{0} · Inspected n = {1} parts',
  'ชิ้นเสีย ': 'Defective units ',
  ' ชิ้น → p = {0}/{1} = ': ' units → p = {0}/{1} = ',
  'ปกติ ✓': 'Normal ✓',
  'p (ชิ้นเสีย)': 'p (Defective)',
  'จุดตำหนิรวม ': 'Total defects ',
  ' จุด บน {0} ชิ้นนั้น → u = {1}/{2} = ': ' defects on those {0} units → u = {1}/{2} = ',
  'u (จุดตำหนิ/ชิ้น)': 'u (Defects/unit)',
  'ชนิดตำหนิไม่ระบุในชุดข้อมูล': 'Defect types not specified in the dataset',
  'แยก ': 'Separate ',
  ' (ชิ้นเสีย) ออกจาก ': ' (Defective unit) from ',
  ' (จุดตำหนิ) → u Chart จับปัญหาที่จุดตำหนิต่อหน่วยสูงได้ไวกว่า p Chart อย่างเดียว':
    ' (Defect) → u Chart detects high defects-per-unit faster than p Chart alone',
  '{0} กลุ่มย่อย กลุ่มละ {1} ชิ้น รวม {2} ชิ้น': '{0} subgroups of {1} parts each, total {2} parts',
  '{0} Subgroups × {1} = {2} ชิ้น': '{0} Subgroups × {1} = {2} parts',
  'ผ่านตามรายงาน MSA แยก — ไม่มีไฟล์ผล MSA ในชุดข้อมูลของ Case 4':
    'Passed per separate MSA report — no MSA result file in Case 4 dataset',
  'ยังไม่มีการทดสอบ normality ในชุดข้อมูล': 'Normality test not yet included in the dataset',
  'สามด่านบังคับก่อนปล่อยค่า Cpk(AIAG) ด่านเอ็มเอสเอ ด่านความเสถียร และด่านการแจกแจงปกติ':
    'Three mandatory gates before releasing Cpk(AIAG): MSA gate, Stability gate, and Normality gate',
  ' X̄-R ทั้ง {0} กลุ่ม = ': ' X̄-R all {0} subgroups = ',
  'X̄ Chart เคส 4 ทั้ง {0} กลุ่มอยู่ในเส้นควบคุม': 'Case 4 X̄ Chart: all {0} subgroups are within control limits',
  ' {0} ชิ้นแจกแจงใกล้ปกติ (Skew ≈ −0.13, Kurtosis ≈ 0.25)':
    ' {0} parts are approximately normally distributed (Skew ≈ −0.13, Kurtosis ≈ 0.25)',
  'ข้อมูลประกอบ ไม่ใช้ตัดสินงานยานยนต์': 'Reference only, not used for automotive acceptance',
  'สเกลดัชนี Cpk(AIAG) เดียว ค่า {0} เทียบเกณฑ์ AIAG 1.67 และ JEDEC 1.50':
    'Single Cpk(AIAG) index scale: {0} vs AIAG 1.67 and JEDEC 1.50 thresholds',
  'Cpk(AIAG) (σ̂within) — ดัชนีเดียวบนสเกลนี้': 'Cpk(AIAG) (σ̂within) — single index on this scale',
  'เกณฑ์ JEDEC {0} · AIAG {1}': 'JEDEC {0} · AIAG {1} threshold',
  '{0}: SD ทั้งชุด {1} mm → {2} (ไม่อยู่บนสเกล Cpk(AIAG))':
    '{0}: Overall SD {1} mm → {2} (not on Cpk(AIAG) scale)',
  'พื้นฐานสถิติ': 'Statistical Foundations',
  'แผนที่ความรู้สิบโมดูล จากพื้นฐานสถิติ ถึงสี่กรณีศึกษาของโมดูล 10':
    'Ten-module knowledge map from statistical foundations to the four case studies of Module 10',
  'ยินดีด้วย! เชื่อมครบทั้ง 10 Modules': 'Congratulations! All 10 Modules Connected',
  'ลิมิตจากช่วงเสถียร (Phase I) เท่านั้น': 'Limits from stable baseline (Phase I) only',
  'ลิมิตขั้นบันไดตาม nᵢ · LCL < 0 → 0': 'Step limits by nᵢ · LCL < 0 → 0',
  'เกณฑ์ AIAG ≥ {0} · JEDEC ≥ {1}': 'AIAG ≥ {0} · JEDEC ≥ {1}',
  'เกณฑ์ AIAG ≥ 1.67 · JEDEC ≥ 1.50': 'AIAG ≥ 1.67 · JEDEC ≥ 1.50',
  'การ์ดสรุปสูตรทั้งสี่เคส เอ็กซ์บาร์อาร์ ไอเอ็มอาร์ พีและยู และซีพีเค เอไอเอจี':
    'Four-case formula summary card: X̄-R, I-MR, p and u, and Cpk(AIAG)',
  'ตัวอย่างใบประกาศ (ไม่ใช่เอกสารรับรองจริง)': 'Sample Certificate (Not an official certificate)',
  'ตัวอย่างใบประกาศนียบัตร Certificate of Completion หลักสูตร SPC and Manufacturing Statistics ไม่ใช่เอกสารรับรองจริง':
    'Sample Certificate of Completion for SPC and Manufacturing Statistics — not an official certificate',
  'ชื่อผู้เรียน': 'Learner Name',
  'Module 1–10 · ผ่าน Final Exam': 'Module 1–10 · Passed Final Exam',
  'ตัวอย่าง · ไม่ใช่เอกสารรับรองจริง': 'Sample · Not an official certificate',
  'เลือกจุด {0} ค่า {1}': 'Select point {0}, value {1}',
  'Case 1: Machining X̄-R + Cpk(AIAG) (สเปก 30.000 ± 0.050 mm)': 'Case 1: Machining X̄-R + Cpk(AIAG) (Spec 30.000 ± 0.050 mm)',
  'ลิมิตคำนวณจาก 15 subgroup แรก (Phase I) · A2=0.577, D4=2.114': 'Limits from first 15 subgroups (Phase I) · A2=0.577, D4=2.114',
  'X̄ Chart (คลิกจุดที่หลุด UCL)': 'X̄ Chart (click points above UCL)',
  'R Chart (ไม่มีจุด OOC)': 'R Chart (0 OOC points)',
  '1. ข้อสรุปใดถูกต้อง?': '1. Which statement is correct?',
  'ต้องกำจัด Special Cause (SG-16…20) และทำให้เสถียรก่อน จึงใช้ Cp/Cpk(AIAG) ตัดสินได้': 'Eliminate Special Cause (SG-16…20) and stabilize first before using Cp/Cpk(AIAG)',
  'Cpk(AIAG) คำนวณได้แล้ว ปล่อยผ่านได้เลย': 'Cpk(AIAG) is already calculated, release as is',
  'Cp/Cpk(AIAG) ต่ำกว่า 1.67 จึงต้องปรับเครื่อง': 'Cp/Cpk(AIAG) is below 1.67, adjust machine',
  'ใช้ Cpk(JEDEC) แทน Cp/Cpk(AIAG) ได้ทันที': 'Use Cpk(JEDEC) instead of Cp/Cpk(AIAG) immediately',
  '2. มาตรการ OCAP ที่เหมาะสมคือข้อใด?': '2. Which OCAP action is appropriate?',
  'หยุด/กักของ ตรวจ 100% และตรวจมีดกลึงพร้อมชดเชย offset (แนวโน้มไต่ขึ้น)': 'Stop/quarantine, 100% inspect, and check tool wear with offset compensation (upward trend)',
  'เพิ่มความถี่การสุ่มอย่างเดียว': 'Increase sampling frequency only',
  'ลด n จาก 5 เป็น 3': 'Reduce n from 5 to 3',
  'ปล่อยไปเพราะค่ายังอยู่ในสเปก': 'Let it run since values are within spec',
  'ตรวจคำตอบ Case 1': 'Check Case 1 Answers',
  'ยังคลิกจุด OOC บนกราฟ X̄ ไม่ครบ (ตรวจ 5 จุดที่เกิน UCL: SG-16 ถึง SG-20)': 'Select all 5 OOC points above UCL on X̄ chart (SG-16 to SG-20)',
  'ข้อสรุปยังไม่ถูกต้อง: ต้องกำจัด Special Cause และทำให้เสถียรก่อนจึงใช้ Cp/Cpk(AIAG) ตัดสินได้': 'Incorrect conclusion: eliminate Special Cause and stabilize first before using Cp/Cpk(AIAG)',
  'มาตรการ OCAP ยังไม่ตรง: แนวโน้มไต่ขึ้นต้องหยุด/กักของ ตรวจ 100% และตรวจมีดกลึงพร้อมชดเชย offset': 'Incorrect OCAP: upward trend requires stop/quarantine, 100% inspection, and tool offset check',
  'ผ่านครบทั้ง 3 ขั้น! บันทึกคะแนน +15 pts แล้ว': 'All 3 steps passed! +15 pts saved',
  'ค่าอ้างอิงเท่านั้น (ยังไม่เสถียร ห้ามใช้ตัดสิน): Cp = {0} · Cpk(AIAG) = {1} (overall SD = {2}) · +15 pts': 'Reference only (unstable, do not use for decision): Cp = {0} · Cpk(AIAG) = {1} (overall SD = {2}) · +15 pts',
  'Case 2: Assembly I-MR Torque + PLC Interlock (สเปก 25.0 ± 3.0 Nm)': 'Case 2: Assembly I-MR Torque + PLC Interlock (Spec 25.0 ± 3.0 Nm)',
  'ลิมิตจาก PT-01…PT-20 (Phase I) · แสดงผลทศนิยม 2 ตำแหน่ง': 'Limits from PT-01…PT-20 (Phase I) · 2 decimal places displayed',
  'I Chart (คลิกจุด OOC)': 'I Chart (click OOC points)',
  'MR Chart (คลิกจุด MR Spike)': 'MR Chart (click MR spike)',
  '3. เลือกค่าตั้ง PLC Interlock Trip Point:': '3. Select PLC Interlock Trip Point:',
  'ยืนยัน Interlock': 'Confirm Interlock',
  'ขั้นที่ 1 ยังไม่ถูก: คลิกจุดที่ต่ำกว่า LCL บน I Chart (PT-21 ถึง PT-25)': 'Step 1 incomplete: click points below LCL on I Chart (PT-21 to PT-25)',
  'ขั้นที่ 2 ยังไม่ถูก: คลิกจุดที่ MR กระโดดเกิน UCL บน MR Chart (PT-21)': 'Step 2 incomplete: click MR spike above UCL on MR Chart (PT-21)',
  'ขั้นที่ 3 ยังไม่ถูก: LSL 22.0 ช้าเกินไป เพราะกระบวนการหลุดการควบคุมตั้งแต่ก่อนถึงสเปก ต้องตั้งที่ I LCL 24.19': 'Step 3 incorrect: LSL 22.0 is too late; process is OOC before spec limit — set at I LCL 24.19',
  'ยืนยัน PLC Interlock สำเร็จ (+15 pts): ตั้งจุดตัดที่ I LCL 24.19 Nm': 'PLC Interlock confirmed (+15 pts): trip point set at I LCL 24.19 Nm',
  'Case 3: p & u Chart (Pooled p̄ = {0}, ū = {1})': 'Case 3: p & u Chart (Pooled p̄ = {0}, ū = {1})',
  'p Chart — สัดส่วนชิ้นงานเสีย (คลิก LOT ที่เกิน UCL_p)': 'p Chart — Defective fraction (click LOT above UCL_p)',
  'u Chart — ตำหนิต่อหน่วย (คลิก LOT ที่เกิน UCL_u)': 'u Chart — Defects per unit (click LOT above UCL_u)',
  'การตีความความแตกต่างระหว่าง LOT-13 และ LOT-17:': 'Interpretation of difference between LOT-13 and LOT-17:',
  'LOT-13 คือสัดส่วนชิ้นงานเสียสูง (defective units) ส่วน LOT-17 คือจำนวนตำหนิต่อชิ้นสูง (defects) ทั้งที่จำนวนชิ้นเสียปกติ → สาเหตุและมาตรการคนละแบบ': 'LOT-13 has high defective-unit rate (p) while LOT-17 has high defects per unit (u) with normal defective count → different root causes and actions',
  'ทั้งสองล็อตคือปัญหาเดียวกัน': 'Both lots are the same problem',
  'LOT-17 ไม่เป็นไรเพราะจำนวนชิ้นเสียปกติ': 'LOT-17 is fine because defective-unit count is normal',
  'ต้องเปลี่ยนไปใช้ X̄-R chart': 'Must switch to X̄-R chart',
  'ตรวจคำตอบ Case 3': 'Check Case 3 Answers',
  'กรุณาสลับไปดู u Chart ด้วย เพื่อเปรียบเทียบทั้งสองกราฟ': 'Please switch to u Chart as well to compare both charts',
  'ยังคลิกจุด OOC บน p Chart ไม่ถูกต้อง (ต้องคลิก LOT-13)': 'Incorrect OOC selection on p Chart (select LOT-13)',
  'ยังคลิกจุด OOC บน u Chart ไม่ถูกต้อง (ต้องคลิก LOT-17)': 'Incorrect OOC selection on u Chart (select LOT-17)',
  'คำอธิบายยังไม่ถูก: LOT-13 เสียทั้งชิ้นสูง (p) ส่วน LOT-17 มีจำนวนตำหนิต่อชิ้นสูง (u) ทั้งที่ชิ้นเสียปกติ': 'Incorrect interpretation: LOT-13 is high defective units (p), LOT-17 is high defects per unit (u)',
  'ถูกต้องครบถ้วน! พบ LOT-13 (p) และ LOT-17 (u) · +15 pts': 'All correct! Found LOT-13 (p) and LOT-17 (u) · +15 pts',
  'Case 4: Capstone PPAP Release (สเปก 50.000 ± 0.100 mm)': 'Case 4: Capstone PPAP Release (Spec 50.000 ± 0.100 mm)',
  '{0} OOC (X̄ UCL {1} · LCL {2} · R UCL {3})': '{0} OOC (X̄ UCL {1} · LCL {2} · R UCL {3})',
  'X̄ Mini Chart — PPAP Stability Check': 'X̄ Mini Chart — PPAP Stability Check',
  '1. ยืนยันค่า Cpk(AIAG) (within-subgroup, σ̂w = {0}):': '1. Confirm Cpk(AIAG) (within-subgroup, σ̂w = {0}):',
  '2.47 ใช้ overall SD (Cpk(JEDEC)) สำหรับอ้างอิงเท่านั้น เกณฑ์ PPAP ต้องใช้ Cpk(AIAG) (within-subgroup) = 2.44': '2.47 uses overall SD (Cpk(JEDEC)) for reference only; PPAP requires within-subgroup Cpk(AIAG) = 2.44',
  'ค่า Cpk(AIAG) ยังไม่ตรง (คำนวณ min(Cpu, Cpl) จาก σ̂w = R̄/2.326)': 'Cpk(AIAG) value does not match (compute min(Cpu, Cpl) from σ̂w = R̄/2.326)',
  '2. ตรวจครบ 3 Gates:': '2. Verify all 3 Gates:',
  'MSA %GRR < 10% (ผ่านจากข้อมูลเคส)': 'MSA %GRR < 10% (passed per case brief)',
  'Stability 0 OOC (คำนวณจริง)': 'Stability 0 OOC (computed)',
  'Cpk(AIAG) ≥ 1.67 (เกณฑ์โรงงาน AIAG)': 'Cpk(AIAG) ≥ 1.67 (AIAG plant target)',
  'ส่งขออนุมัติ PPAP Release': 'Submit PPAP Release Request',
  'ส่งขออนุมัติแล้ว · ผ่านเงื่อนไข · +15 pts': 'Request submitted · Criteria met · +15 pts',
  'Case 4 · สเปก 50.000 ± 0.100 mm · Cpk(AIAG) = {0} · 3/3 Gates ผ่านเงื่อนไข': 'Case 4 · Spec 50.000 ± 0.100 mm · Cpk(AIAG) = {0} · 3/3 Gates met',
};
