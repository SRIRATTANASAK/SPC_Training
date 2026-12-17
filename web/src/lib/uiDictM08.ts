export const UI_DICT_M08: Record<string, string> = {
  // AssetViewer MODULE8_VISUAL_MAP captions (18)
  'จากสัญญาณ OOC บนกราฟหน้าไลน์ สู่ OCAP · 7 QC Tools · 5 Why · PDCA / 8D':
    'From shop-floor OOC alarm to OCAP · 7 QC Tools · 5 Why · PDCA / 8D',
  'OCAP 5 ประตู: ตรวจจับ → กักกัน → ทวนข้อมูลและเครื่องวัด → สืบต้นตอ → แก้ไขและปิดงาน':
    '5-Gate OCAP: Detect → Contain → Verify data & gage → Investigate root cause → Fix & close',
  'หมุน Offset ทันที (ผิด) เทียบ ทำตาม OCAP: หยุด กักกันย้อนหลัง วัดซ้ำ ดู Event Log':
    'Instant Offset tweak (wrong) vs following OCAP: stop, backtrack, re-measure, check Event Log',
  'ลายเซ็นบน Control Chart 5 แบบ → จุดตรวจแรกใน OCAP':
    '5 Control Chart signatures → first check in OCAP',
  'Control Chart บอก "เมื่อไร" · อีก 6 เครื่องมือช่วยหาว่า "ใคร / ทำไม" แล้วกลับมายืนยัน':
    'Control Chart tells "when" · 6 other tools find "who / why" and confirm back',
  'Stratification + Dual Pareto (จำนวนชิ้น / ต้นทุน COPQ) จาก CSV Workshop Module 8':
    'Stratification + Dual Pareto (defect count / COPQ cost) from Module 8 Workshop CSV',
  'Histogram ค่าดิบแยก Fixture จาก CSV และก้างปลา 6 หมวด':
    'Raw-value Histogram by Fixture from CSV and 6-category Fishbone',
  'Scatter: แรงดันแคลมป์ (สัมพันธ์แรง) เทียบ อุณหภูมิน้ำยา (ไม่สัมพันธ์) · Correlation ≠ Causation':
    'Scatter: Clamp pressure (strong) vs Coolant temp (unrelated) · Correlation ≠ Causation',
  'ภูเขาน้ำแข็งของสาเหตุ: Direct → Technical Root Cause → Systemic':
    'Iceberg of causes: Direct → Technical Root Cause → Systemic',
  '3-Legged 5 Why และ Therefore Test':
    '3-Legged 5 Why and Therefore Test',
  'Is / Is-Not Matrix และ Fault Tree (AND Gate / OR Gate)':
    'Is / Is-Not Matrix and Fault Tree (AND Gate / OR Gate)',
  'ลำดับความแข็งแกร่งของการแก้ไข: อบรม → ตรวจ 100% → Poka-Yoke':
    'Corrective action strength hierarchy: Retrain → 100% inspect → Poka-Yoke',
  'PDCA · Kaizen · DMAIC · 8D ใช้กับปัญหาแบบไหน':
    'PDCA · Kaizen · DMAIC · 8D — which problem fits each framework',
  'ปิดวงจร: X̄ ก่อน/หลังบนลิมิตเดิม และ 4 ด่านก่อนปิดงาน':
    'Closing the loop: Before/After X̄ on baseline limits and 4 closure gates',
  'การ์ดเคส Workshop: CNC Housing Bore ID (SG-01..24)':
    'Workshop case card: CNC Housing Bore ID (SG-01..24)',
  'กระดานหลักฐาน Part A: OOC 6 กลุ่ม · อนุกรม FIX-B · FIX-A นิ่ง · Scatter':
    'Part A evidence board: 6 OOC subgroups · FIX-B series · FIX-A stable · Scatter',
  'Part B: Cpk(JEDEC) และ Cpk(AIAG) คนละแถว ก่อน/หลังแก้ไข':
    'Part B: Cpk(JEDEC) and Cpk(AIAG) on separate scales, Before vs After',
  'สรุป Module 8 และสะพานสู่ Module 9 (MSA)':
    'Module 8 summary and bridge to Module 9 (MSA)',

  // V1 · M8L1-S01
  'กราฟหน้าไลน์มีจุดหลุดเกินเส้นควบคุมบน เป็นสัญญาณให้เริ่มแก้ปัญหา':
    'Shop-floor control chart with a point above the upper control limit signaling to start problem solving',
  'สัญญาณ OOC': 'OOC Signal',
  'Control Chart หน้าไลน์': 'Shop-Floor Control Chart',
  'Escalate ถึงวิศวกร: ต้องหาต้นตอ ไม่ใช่แค่ปิดเสียงเตือน':
    'Escalate to engineer: find the root cause, not just silence the alarm',

  // V2 · M8L1-S02
  'ระบุชนิดสัญญาณ (Rule 1 · Trend · R > UCL_R · Raw > Spec) + ลงเวลา':
    'Identify signal type (Rule 1 · Trend · R > UCL_R · Raw > Spec) + log timestamp',
  'Hold (แนวปฏิบัติ) ย้อนหลังถึง Last Good Subgroup (100% Backtrack)':
    'Hold (recommended practice) back to Last Good Subgroup (100% Backtrack)',
  'ตรวจการคีย์ · วัดชิ้นเดิมซ้ำ · ตรวจเครื่องวัด ก่อนแตะเครื่องจักร':
    'Check data entry · re-measure same part · check gage before touching the machine',
  '7 QC Tools + 5 Why + FTA หา Special Cause ตัวจริง':
    '7 QC Tools + 5 Why + FTA to find the true Special Cause',
  'แก้ต้นตอ + Poka-Yoke + Confirmation Run บน SPC + อัปเดต PFMEA / Control Plan':
    'Fix root cause + Poka-Yoke + SPC Confirmation Run + update PFMEA / Control Plan',
  'โครง 5 ประตูเป็นรูปแบบของหลักสูตร อ้างแนวคิดแผนปฏิบัติเมื่อหลุดการควบคุมของ JEDEC JESD557C §5.4':
    'The 5-gate structure is this course’s format, referencing the out-of-control action plan concept in JEDEC JESD557C §5.4',
  'แผนผัง OCAP 5 ประตู ตรวจจับ กักกัน ทวนข้อมูลและเครื่องวัด สืบต้นตอ แก้ไขและปิดงาน':
    '5-gate OCAP flowchart: detect, contain, verify data and gage, investigate root cause, fix and close',

  // V3 · M8L1-S03
  'หยุดเครื่อง': 'Stop machine',
  'กักกัน 100% Backtrack ถึง Subgroup ที่ดีล่าสุด (Hold Zone)':
    '100% Backtrack containment to Last Good Subgroup (Hold Zone)',
  'วัดชิ้นงานเดิมซ้ำ / ตรวจเครื่องวัด': 'Re-measure original part / check gage',
  'ดู Event Log & Stream ID (Coil · มีด · Cavity · Fixture)':
    'Check Event Log & Stream ID (Coil · tool · Cavity · Fixture)',
  'เทียบการหมุนออฟเซตทันทีซึ่งผิด กับขั้นตอน OCAP หยุด กักกันย้อนหลัง วัดซ้ำ และดูบันทึกเหตุการณ์':
    'Comparing wrong instant offset adjustment with OCAP steps: stop, backtrack contain, re-measure, and check event log',
  'หมุน Offset ทันที': 'Turn Offset Immediately',
  'เห็นจุดเกิน UCL → หมุน Tool Offset โดยไม่เช็กอะไร':
    'Point exceeds UCL → turn Tool Offset without checking anything',
  'ถ้าเหตุคือคีย์ผิดหรือแคลมป์หลวม → ทั้ง Mean และ Range พังหนักขึ้น (Tampering)':
    'If the cause is a typo or loose clamp → both Mean and Range worsen (Tampering)',
  '✓ ทำตาม OCAP ก่อนปรับเครื่อง': '✓ Follow OCAP Before Adjusting Machine',

  // V4 · M8L1-S04
  'Verify การวัด/คีย์ซ้ำ · เป่าทำความสะอาด Datum Pin':
    'Verify measurement/re-entry · blow clean Datum Pin',
  'Trend ≥ 6 จุด': 'Trend ≥ 6 pts',
  'ตรวจคมมีด (Tool Life) · อุณหภูมิน้ำยา · Clamp Pressure':
    'Check tool edge (Tool Life) · coolant temp · Clamp Pressure',
  'Shift (AIAG 7 จุด / ISQC 8 จุด)': 'Shift (AIAG 7 pts / ISQC 8 pts)',
  'ตรวจ Event Log: เปลี่ยน Coil/Lot · Shift Handover':
    'Check Event Log: Coil/Lot change · Shift Handover',
  'หยุดแก้ X̄ ก่อน! → แคลมป์หลวม · แยก Stream · เช็ก Gage':
    'Stop adjusting X̄ first! → Loose clamp · separate Stream · check Gage',
  'จับเวลาครบรอบ (Period) เทียบวงจรเครื่อง/สภาพแวดล้อม':
    'Measure cycle period and compare against machine/environment cycles',
  'ลายเซ็นบนกราฟควบคุม 5 แบบ และจุดตรวจแรกของแต่ละแบบ':
    'Five control chart signatures and the first check for each',

  // V5 · M8L2-S01
  'กราฟควบคุมอยู่ตรงกลาง ล้อมด้วยเครื่องมือ 6 อย่าง เช็กชีต แยกชั้น พาเรโต ฮิสโตแกรม ก้างปลา และสแคตเตอร์ แล้วย้อนกลับมายืนยันบนกราฟควบคุม':
    'Control chart in the center surrounded by 6 tools (check sheet, stratification, Pareto, histogram, fishbone, scatter) feeding back to confirm on the control chart',
  'บอก "เมื่อไร"': 'Tells "When"',
  'ย้อนกลับมายืนยันผลบน Control Chart': 'Confirm result back on Control Chart',

  // V6 · M8L2-S02
  'จาก CSV Workshop Module 8 · ตัวแรก (DEF-01 Bore Oversize) = {0}% ของจำนวน แต่ {1}% ของต้นทุน · 2 กราฟคนละแกน · เส้น 80% และหลัก 80/20 = ค่าประมาณเพื่อการสอน':
    'From Module 8 Workshop CSV · Top item (DEF-01 Bore Oversize) = {0}% of count but {1}% of cost · 2 charts with different axes · 80% line & 80/20 rule = illustrative rule of thumb',
  'Stratification จาก case-study (CSV Workshop Module 8)':
    'Stratification from case study (Module 8 Workshop CSV)',
  'จาก {0} กลุ่มที่ OOC': 'of {0} OOC subgroups',
  '{0} OOC จาก {1} กลุ่ม': '{0} OOC of {1} subgroups',
  'พาเรโตตามจำนวนชิ้นเสีย รวม {0} ชิ้น ตัวแรก {1} เปอร์เซ็นต์':
    'Pareto by defect count, total {0} parts, top item {1} percent',
  'Pareto ① จำนวนชิ้นเสีย (รวม {0} ชิ้น)':
    'Pareto ① Defect Count (Total {0} parts)',
  'พาเรโตตามต้นทุนความสูญเสีย รวม {0} บาท ตัวแรก {1} เปอร์เซ็นต์':
    'Pareto by loss cost, total {0} THB, top item {1} percent',
  'Pareto ② ต้นทุน COPQ (รวม {0} THB)':
    'Pareto ② COPQ Cost (Total {0} THB)',

  // V7 · M8L2-S03
  'เตรียมต่อ Module 9': 'Bridges to Module 9',
  'ทุกค่าดิบจาก CSV (24 กลุ่ม × 5) แยกตาม Fixture · bin 0.005 mm · FIX-A {0}–{1} · FIX-B {2}–{3} (เกิน USL {4} ค่า)':
    'All raw values from CSV (24 subgroups × 5) by Fixture · bin 0.005 mm · FIX-A {0}–{1} · FIX-B {2}–{3} ({4} values > USL)',
  'ฮิสโตแกรมค่าดิบจาก CSV แยกฟิกซ์เจอร์ เอ และบี ทับกัน ช่วงละ 0.005 มิลลิเมตร พร้อมเส้น USL':
    'Raw-value histogram from CSV comparing Fixture A and B in 0.005 mm bins with USL line',
  'Histogram Bore ID (mm) แยก Fixture': 'Histogram Bore ID (mm) by Fixture',
  'FIX-B เกิน {0} ค่า →': 'FIX-B > USL ({0} pts) →',
  'ก้างปลา 6 หมวด เครื่องจักร วัตถุดิบ วิธีการ คน การวัด และสภาพแวดล้อม ชี้ไปที่ปัญหารูเจาะโต':
    'Six-category Fishbone (Machine, Material, Method, Man, Measurement, Environment) pointing to oversize bore',
  'Fishbone 6 หมวด (4M1E + Measurement)': '6-Category Fishbone (4M1E + Measurement)',
  'ผล: Bore ID โตเกิน Spec': 'Effect: Bore ID Oversize (> Spec)',

  // V8 · M8L2-S04
  'Y = X̄ ราย subgroup (mm)': 'Y = Subgroup X̄ (mm)',
  'เกณฑ์ประมาณการที่ใช้สอน: |r| ≥ 0.80 สัมพันธ์เชิงเส้นแรง · |r| < 0.30 ไม่สัมพันธ์เชิงเส้น · 24 จุด = 24 subgroup จาก CSV':
    'Instructional rule of thumb: |r| ≥ 0.80 strong linear correlation · |r| < 0.30 no linear correlation · 24 pts = 24 CSV subgroups',
  'แรงดันแคลมป์เทียบเส้นผ่านศูนย์กลางรูเจาะ จุดเรียงเป็นเส้นลาดลง สัมพันธ์แรง':
    'Clamp pressure vs bore diameter showing a tight downward line with strong correlation',
  'อุณหภูมิน้ำยาหล่อเย็นเทียบเส้นผ่านศูนย์กลางรูเจาะ จุดกระจายเป็นเมฆ ไม่สัมพันธ์':
    'Coolant temperature vs bore diameter showing an unclustered cloud with no correlation',
  '— ทดสอบปรับ X จริง แล้วพิสูจน์ผลบน Control Chart':
    '— Test adjusting X physically and prove on the Control Chart',

  // V9 · M8L3-S01
  'รูเจาะโตเกิน Spec เพราะแคลมป์ Fixture B หลวม':
    'Bore oversize because Fixture B clamp is loose',
  'แก้แค่ขันน็อต/เปลี่ยนซีล → รั่วซ้ำอีก':
    'Only tighten bolt/replace seal → leaks again',
  'ซีลไฮดรอลิกเสื่อมก่อนกำหนดจากเศษโลหะ + ไม่มี Pressure Switch ตัดเมื่อแรงดัน < 55 bar':
    'Hydraulic seal degraded prematurely by metal chips + no Pressure Switch cutoff at < 55 bar',
  'PM Checklist ไม่มีรอบเปลี่ยนซีลเชิงป้องกัน + Control Plan ไม่แยกติดตามราย Fixture':
    'PM Checklist lacks preventive seal replacement + Control Plan does not track Fixtures separately',
  'ภูเขาน้ำแข็งสามระดับ อาการเหนือน้ำ ต้นเหตุทางเทคนิคและต้นเหตุเชิงระบบใต้น้ำ':
    'Three-level iceberg: surface symptom above water, technical and systemic root causes below',

  // V10 · M8L3-S02
  'ทำไมของเสียจึงเกิด?': 'Why did the defect occur?',
  'รูโต ← แคลมป์ FIX-B แรงดันตก ← ซีลไฮดรอลิกเสื่อมจากเศษโลหะ':
    'Oversize bore ← FIX-B clamp pressure drop ← hydraulic seal damaged by metal chips',
  'ทำไมระบบตรวจไม่เจอทันที?': 'Why did the system miss it?',
  'ไม่มี Pressure Switch / Interlock ตัดเครื่อง · SPC ไม่แยก Fixture':
    'No Pressure Switch / Interlock cutoff · SPC did not separate Fixtures',
  'ทำไมระบบบริหารปล่อยให้เกิด?': 'Why did management allow it?',
  'PM ไม่มีรอบเปลี่ยนซีล · Control Plan ไม่แยกติดตามราย Fixture':
    'No seal interval in PM · Control Plan did not track Fixtures separately',
  'คำตอบในแต่ละขาเป็นตัวอย่างจากเคส FIX-B ของ Module 8 (บทที่ M8L3-S01 / S03)':
    'Answers in each leg are examples from the Module 8 FIX-B case (M8L3-S01 / S03)',
  'ไฟว์วายสามขา เกิดได้อย่างไร ตรวจไม่เจอเพราะอะไร ระบบปล่อยผ่านเพราะอะไร และการทดสอบอ่านย้อนด้วยคำว่าดังนั้น':
    '3-Legged 5 Why (occurrence, detection, systemic) and backward Therefore Test',
  'Operator สะเพร่า': 'Careless Operator',
  'ห้ามเป็นคำตอบสุดท้าย ✕': 'Never the Final Answer ✕',
  'ขา {0}: {1} — {2}': 'Leg {0}: {1} — {2}',
  'อ่านย้อน Why 5 → Why 1 ด้วย "ดังนั้น… จึงเกิด…" — ถ้าเชื่อมเหตุผลไม่ได้ = ข้ามขั้นหรือเดา':
    'Read backward Why 5 → Why 1 using "Therefore… caused…" — if logic fails, a step was skipped or guessed',

  // V11 · M8L3-S03
  'รูเจาะโต + ชิ้นงานสั่น (X̄ และ R หลุด)': 'Oversize bore + part vibration (X̄ and R OOC)',
  'ไม่ใช่วัตถุดิบ/คน (Lot และ Operator เดียวกับ FIX-A)':
    'Not material/man (same Lot & Operator as FIX-A)',
  'กะบ่าย–ดึก หลังเดินเครื่องต่อเนื่อง': 'Afternoon–night shifts after continuous running',
  'ช่วงก่อนเกิดเหตุ (SG-01..04) ปกติ': 'Pre-incident period (SG-01..04) normal',
  '6 subgroup OOC บน FIX-B': '6 OOC subgroups on FIX-B',
  'FIX-A ไม่มี OOC': 'FIX-A has 0 OOC',
  'ตาราง ใช่ และ ไม่ใช่ สี่มิติ อะไร ที่ไหน เมื่อไร และขอบเขต':
    'Is / Is-Not 4-dimension table: What, Where, When, and Extent',
  'มิติ': 'Dim',
  'IS (ใช่)': 'IS',
  'IS NOT (ไม่ใช่)': 'IS NOT',
  'ฟอลต์ทรี แอนด์เกต ของเสียหลุดถึงลูกค้าเมื่อแรงดันตก ไม่มีอินเตอร์ล็อก และไม่แยกฟิกซ์เจอร์บนกราฟ เกิดพร้อมกัน':
    'FTA AND Gate: defects escape to customer when pressure drops, no interlock exists, and fixtures are unstratified together',
  'ต้องเกิดพร้อมกัน': 'All must occur',
  'Fixture B แรงดันตก': 'Fixture B pressure drop',
  'ไม่มี Interlock ตัดเครื่อง': 'No machine Interlock',
  'ไม่แยก Fixture บน SPC Chart': 'Fixtures not split on SPC',
  'ฟอลต์ทรี ออร์เกต มีดสึก แคลมป์ลื่น หรือออฟเซตผิด อย่างใดอย่างหนึ่งก็ทำให้รูเจาะผิดขนาด':
    'FTA OR Gate: tool wear, clamp slip, or wrong offset — any single one causes bore out-of-spec',
  'Bore ผิดขนาด': 'Bore Out-of-Spec',
  'อย่างใดอย่างหนึ่ง': 'Any one triggers',

  // V12 · M8L3-S04
  'อ่อนที่สุด (Weak)': 'Weakest (Weak)',
  'อบรมซ้ำ / เตือนพนักงาน / ติดป้าย "ห้ามลืม…"': 'Retrain / warn operator / post "Do not forget…"',
  'คนเหนื่อยและพลาดได้เสมอ': 'Humans get tired and always err',
  'ปานกลาง (Detection)': 'Moderate (Detection)',
  'ตรวจ 100% / Alarm Warning': '100% Inspection / Alarm Warning',
  'ของเสียเกิดแล้วค่อยคัดทิ้ง': 'Defects already made before sorting',
  'แข็งแกร่ง (Preventive Poka-Yoke)': 'Strongest (Preventive Poka-Yoke)',
  'Pressure Switch < 55 bar ตัด Cycle CNC อัตโนมัติ':
    'Pressure Switch < 55 bar auto-halts CNC Cycle',
  'เครื่องผลิตของเสียไม่ได้ตั้งแต่ต้น': 'Machine cannot make defects at the source',
  'บันไดความแข็งแกร่งของการแก้ไขสามขั้น จากอบรมและป้ายเตือน ไปตรวจร้อยเปอร์เซ็นต์ ถึงโปกะโยเกะตัดเครื่องเมื่อแรงดันต่ำกว่า 55 บาร์':
    'Three-tier corrective action ladder from retraining/warning to 100% inspection to Poka-Yoke cutoff below 55 bar',

  // V13 · M8L4-S01
  'Plan → Do → Check → Act (หมุนต่อเนื่อง)': 'Plan → Do → Check → Act (continuous)',
  'มาตรฐานงานหน้าไลน์ประจำวัน · ทดสอบการแก้ OOC เบื้องต้น':
    'Daily shop-floor standards · testing initial OOC fixes',
  'ปรับทีละนิดเร็ว ๆ ร่วมกันหน้างาน (Gemba)':
    'Fast, small incremental improvements on the floor (Gemba)',
  'ลด Muda · จัดสถานีวัด · Poka-Yoke เล็ก ๆ':
    'Reduce Muda · organize gage stations · small Poka-Yokes',
  'ปัญหาเรื้อรัง (Chronic Low Cpk(AIAG)) · หลายตัวแปร':
    'Chronic problems (Chronic Low Cpk(AIAG)) · multi-variable',
  'OOC รุนแรง / Customer Claim · กักกันด่วน + Horizontal Deployment':
    'Severe OOC / Customer Claim · urgent containment + Horizontal Deployment',
  'เปรียบเทียบกรอบปรับปรุงสี่แบบ พีดีซีเอ ไคเซ็น ดีเมก และเอตดี':
    'Comparing 4 improvement frameworks: PDCA, Kaizen, DMAIC, and 8D',
  'เหมาะกับ: {0}': 'Best for: {0}',

  // V14 · M8L4-S02
  'X̄ Chart SG-01..24 · ลิมิต baseline ชุดเดียว':
    'X̄ Chart SG-01..24 · single baseline limit set',
  'จุดแดง = OOC ({0} กลุ่ม) · After: {1} OOC':
    'Red dots = OOC ({0} subgroups) · After: {1} OOC',
  'อย่างน้อย 8–20 Subgroups (กฎของทีม) · Mean ชิด Target · 0 OOC':
    'At least 8–20 Subgroups (team rule) · Mean near Target · 0 OOC',
  'Cpk(AIAG) / Cpk(JEDEC) ถึงเกณฑ์โรงงาน (AIAG ≥ 1.67 · JEDEC ≥ 1.50)':
    'Cpk(AIAG) / Cpk(JEDEC) meets plant target (AIAG ≥ 1.67 · JEDEC ≥ 1.50)',
  'เฉพาะเมื่อลด Common Cause สำเร็จ (ห้ามขยายเส้นซ่อนปัญหา)':
    'Only when Common Cause is reduced (never widen limits to hide issues)',
  'PFMEA · Control Plan · WI · ขยายผล Poka-Yoke ไปเครื่องพี่น้อง':
    'PFMEA · Control Plan · WI · deploy Poka-Yoke to sister machines',
  'After R̄ = {0} = baseline R̄ {1} → ไม่วาดเส้นลิมิตใหม่ที่แคบลง · Phase I update เป็นเงื่อนไข (ถ้าลด Common Cause สำเร็จ)':
    'After R̄ = {0} = baseline R̄ {1} → no tighter limits drawn · Phase I update is conditional (if Common Cause is reduced)',
  'กราฟเอ็กซ์บาร์ก่อนแก้แกว่งหลุดเส้น หลังแก้กลับมานิ่งที่ค่ากลาง ใช้ลิมิตเดิมชุดเดียว':
    'X̄ chart swinging out of limits before fix and settling near center after fix using the same baseline limits',
  'ด่าน {0}: {1}': 'Gate {0}: {1}',

  // V15 · M8L4-S03
  'การ์ดเคสรูเจาะเฮาซิ่ง สเปก ค่า baseline ข้อมูล 24 กลุ่ม และการกักล็อต':
    'Housing bore case card: spec, baseline values, 24 subgroups, and lot hold',
  '{0} Subgroups × 5 = {1} ชิ้น (Before / OOC Incident / After PDCA)':
    '{0} Subgroups × 5 = {1} parts (Before / OOC Incident / After PDCA)',
  '(แนวปฏิบัติ) — กะดึกหลุดทั้ง UCL_X, UCL_R และ Raw > USL 40.050':
    '(recommended practice) — Night shift breached UCL_X, UCL_R, and Raw > USL 40.050',

  // V16 · M8L4-S05
  '② FIX-B ราย subgroup: แรงดันแคลมป์ (bar)':
    '② FIX-B by subgroup: Clamp pressure (bar)',
  'X̄ ของ subgroup เดียวกัน (mm)': 'X̄ of the same subgroup (mm)',
  '◯ {0} = OOC แรก': '◯ {0} = First OOC',
  'เลขล่าง = SG ของ FIX-B': 'Bottom numbers = FIX-B SG',
  'อนุกรมราย subgroup ของฟิกซ์เจอร์บี แรงดันแคลมป์ลดลงขณะที่ค่าเฉลี่ยรูเจาะเพิ่มขึ้น กลุ่ม SG-08 หลุดเป็นกลุ่มแรก':
    'FIX-B subgroup series: clamp pressure drops while bore mean rises; SG-08 breaches first',
  'กระดานหลักฐานบานที่ 1 subgroup ที่หลุดการควบคุมหกกลุ่ม':
    'Evidence panel 1: six out-of-control subgroups',
  '① OOC {0} กลุ่ม (FIX-B {1} · FIX-A {2})':
    '① {0} OOC Subgroups (FIX-B {1} · FIX-A {2})',
  'R ของ SG-15 = {0} · SG-16 = {1} > UCL_R {2} · Max Raw SG-16 = {3} > USL {4}':
    'R of SG-15 = {0} · SG-16 = {1} > UCL_R {2} · Max Raw SG-16 = {3} > USL {4}',
  'กระดานหลักฐานบานที่ 3 ฟิกซ์เจอร์เอ แรงดันนิ่งตลอดสามกะ':
    'Evidence panel 3: Fixture A pressure stable across all 3 shifts',
  '③ FIX-A นิ่งตลอด 3 กะ': '③ FIX-A Stable Across All 3 Shifts',
  'Clamp Pressure {0}–{1} bar · {2} กลุ่ม · OOC {3}':
    'Clamp Pressure {0}–{1} bar · {2} subgroups · OOC {3}',
  'กระดานหลักฐานบานที่ 4 ค่าสหสัมพันธ์ แรงดันแคลมป์สัมพันธ์แรงกับค่าเฉลี่ยและพิสัย อุณหภูมิน้ำยาไม่ใช่ต้นเหตุ':
    'Evidence panel 4: clamp pressure strongly correlates with mean and range; coolant temp is not the cause',
  '→ ไม่ใช่ต้นเหตุ': '→ Not the cause',

  // V17 · M8L4-S07
  'เกณฑ์ JEDEC 1.50 · AIAG 1.67': 'JEDEC 1.50 · AIAG 1.67',
  'แถวดัชนี Cpk(JEDEC) ก่อนแก้ {0} ช่วงเกิดเหตุ {1} หลังแก้ {2}':
    'Cpk(JEDEC) scale: Before {0}, Incident {1}, After {2}',
  'แถว ① Cpk(JEDEC) (s overall)': 'Scale ① Cpk(JEDEC) (s overall)',
  'แถวดัชนี Cpk(AIAG) เฉพาะหลังแก้ {0}': 'Cpk(AIAG) scale: After-only {0}',
  'แถว ② Cpk(AIAG) (After เท่านั้น · σ̂ = R̄/d₂)':
    'Scale ② Cpk(AIAG) (After only · σ̂ = R̄/d₂)',
  'ค่าเบื้องต้น / ข้อมูลตัวอย่าง ({0} กลุ่ม {1} ชิ้น)':
    'Preliminary / sample data ({0} subgroups, {1} parts)',
  'ตราสรุปของหลักสูตร ไม่ใช่ผลที่วัด':
    'Course summary badge, not a measured result',

  // V18 · M8L4-S08
  'OCAP 5 ด่าน': '5-Gate OCAP',
  'สรุปสี่กุญแจของ Module 8 และสะพานสู่ Module 9 การวิเคราะห์ระบบการวัด':
    'Module 8 four key takeaways and bridge to Module 9 Measurement System Analysis',
  'แท่งความแปรปรวนที่เห็นแตกเป็นส่วนของชิ้นงานและส่วนของเครื่องวัด เชิงแนวคิด ไม่มีสัดส่วน':
    'Observed variance bar split into part and gage components (conceptual, not to scale)',

  // Module8Simulators.tsx (Round 5)
  'นำทาง OCAP Gate 1–4 และ Containment (4 เคส)': 'Route OCAP Gates 1–4 & Containment (4 Cases)',
  '1. Spike จากคีย์เลขผิด': '1. Spike from Typo',
  '2. Trend มีดกลึง': '2. Tool Wear Trend',
  '3. R พุ่งจาก Fixture หลวม': '3. R Spike from Loose Fixture',
  '4. Raw Data > USL ซ้ำ': '4. Repeated Raw Data > USL',
  'Gate 1: ตอบสนองทันที': 'Gate 1: Immediate Action',
  'Gate 2: Containment': 'Gate 2: Containment',
  'Gate 3: Verify': 'Gate 3: Verify',
  'Gate 4: ทิศทางสาเหตุ': 'Gate 4: Root Cause Direction',
  'ตรวจ/ทวนข้อมูลก่อน': 'Verify/re-check data first',
  'หยุดตรวจเครื่องมือ': 'Stop & inspect tool',
  'ตรวจการยึดจับ/แรง Clamp': 'Check clamping / clamp force',
  'หยุดไลน์ทันที': 'Stop line immediately',
  'ไม่กักล็อต เก็บหลักฐาน 1 ชิ้น': 'Do not hold lot, keep 1-pc evidence',
  'กักกันตาม Containment ในแผน': 'Quarantine per Control Plan containment',
  'กักล็อตย้อนถึงจุดตรวจดีครั้งล่าสุด': 'Quarantine lot back to last good check',
  'ทวนค่ากับใบวัด': 'Cross-check with measurement sheet',
  'ดู R/แนวโน้มยืนยัน': 'Check R / trend to confirm',
  'ตรวจ Fixture ซ้ำ': 'Re-inspect Fixture',
  'ตรวจ 100%': '100% inspection',
  'ข้อมูล/บันทึก': 'Data / logging',
  'เครื่องมือสึก': 'Tool wear',
  'Fixture/ยึดจับ': 'Fixture / clamping',
  'วัสดุ/กระบวนการ + Material Review': 'Material / process + Material Review',
  'ถูกต้องครบทั้ง 4 เคส! นำทาง OCAP ตั้งแต่ Gate 1 ถึง Gate 4 สำเร็จ (+10 คะแนน)':
    'All 4 cases routed correctly from Gate 1 to Gate 4! (+10 points)',
  'ยังมี {0} เคสที่ยังไม่ครบหรือยังไม่ถูก กรุณาตรวจสอบ Gate 1–4 ทั้ง 4 เคส':
    '{0} case(s) incomplete or incorrect. Please check Gates 1–4 for all 4 cases.',
  'เจาะหลักฐานด้วย 7 QC Tools (24 Subgroups + Pareto)': '7 QC Tools Evidence Explorer (24 Subgroups + Pareto)',
  'จำนวน OOC แยกตาม Fixture จากข้อมูลจริง 24 แถว:': 'OOC count by Fixture from 24 real rows:',
  'Fixture ใดมีปัญหา:': 'Which Fixture has the issue:',
  'ควรเลือกแก้ข้อใดก่อน:': 'Which defect should be prioritized first:',
  'DEF-01 — กิน 56.0% ของจำนวนเสีย แต่เป็น 81.6% ของต้นทุน': 'DEF-01 — 56.0% of defect count but 81.6% of cost',
  'DEF-03 — 12.0% ของจำนวนเสีย': 'DEF-03 — 12.0% of defect count',
  'DEF-05 — ต้นทุนต่ำสุด (0.5%) จึงควรแก้ก่อน': 'DEF-05 — lowest cost (0.5%), fix first',
  'Histogram ของ Xbar_mm (24 Subgroups จริง):': 'Histogram of Xbar_mm (24 real subgroups):',
  'FIX-A เกาะกลุ่มแคบ (SD = 0) · FIX-B กระจายกว้าง (SD 0.0138) และค่าดิบสูงถึง 40.059 mm':
    'FIX-A is tight (SD = 0) · FIX-B is wide (SD 0.0138) with Max_Raw up to 40.059 mm',
  'ทั้งสอง Fixture กระจายเท่ากัน': 'Both Fixtures have equal spread',
  'FIX-A กระจายกว้างกว่า FIX-B': 'FIX-A is wider than FIX-B',
  'Scatter: Clamp_Pressure_Bar vs Max_Raw_mm (24 จุดจริง)': 'Scatter: Clamp_Pressure_Bar vs Max_Raw_mm (24 real points)',
  'แรง Clamp ต่ำ → ค่าที่วัดได้เกินพิกัด': 'Low Clamp pressure → measurement exceeds spec',
  'แรง Clamp สูง → ค่าที่วัดได้เกินพิกัด': 'High Clamp pressure → measurement exceeds spec',
  'ไม่มีความสัมพันธ์กัน': 'No correlation',
  'ถูกต้องครบทั้ง 4 เครื่องมือ! (+10 คะแนน)': 'All 4 tools answered correctly! (+10 points)',
  'ยังมีบางคำตอบไม่ถูกต้อง กรุณาตรวจสอบทั้ง 4 แท็บ (Stratify, Pareto, Histogram, Scatter)':
    'Some answers are incorrect. Please check all 4 tabs (Stratify, Pareto, Histogram, Scatter).',
  'จัดกลุ่มสาเหตุ 8 รายการลงก้างปลา 6 หมวด (4M1E+M)': 'Classify 8 Causes into 6 Fishbone Categories (4M1E+M)',
  'ซีลไฮดรอลิกแคลมป์รั่ว': 'Hydraulic clamp seal leak',
  'เกจเทียบไม่ตรง (calibration หมดอายุ)': 'Comparator gage out of calibration',
  'พนักงานกะดึกปรับ Offset มั่ว': 'Night-shift operator randomly adjusted offset',
  'ความชื้นห้องสูง': 'High room humidity',
  'ขั้นตอนขัน Clamp ไม่ระบุแรงกด': 'Clamp tightening SOP lacks force spec',
  'วัสดุซีลต่างล็อต (ยี่ห้อเปลี่ยน)': 'Seal material lot/brand changed',
  'แผ่น Shim บางกว่าสเปก': 'Shim plate thinner than spec',
  'ไม่มีอุปกรณ์วัดแรงกดที่จุดติดตั้ง': 'No clamp-force gage at station',
  'เลือกหมวดสำหรับ {0}': 'Select category for {0}',
  '-- หมวด --': '-- Category --',
  'ผ่าน! จัดกลุ่มสาเหตุถูกต้อง {0}/8 รายการ (+10 คะแนน)': 'Passed! {0}/8 causes classified correctly (+10 points)',
  'จัดกลุ่มถูก {0}/8 รายการ (ต้องถูกอย่างน้อย 7/8)': '{0}/8 causes correct (need at least 7/8)',
  'ต่อห่วงโซ่ 5 Why, ตรวจ Therefore Test และ Fault Tree': '5 Why Chain, Therefore Test & Fault Tree Builder',
  '1. เลือกห่วงโซ่ 5 Why ที่ถูกต้อง (3-Legged):': '1. Select the correct 5 Why chain (3-Legged):',
  'ชุด A: แรงดัน Clamp ตก → ซีลไฮดรอลิกรั่ว → ซีลเสื่อมจากความร้อนสะสม → ไม่มีระบบแรงดันสำรอง/ไม่มี Interlock → ระบบไม่บังคับหยุดเมื่อแรงดัน < 55 bar':
    'Set A: Clamp pressure drop → Hydraulic seal leak → Heat-aged seal → No backup pressure/interlock → System does not auto-stop below 55 bar',
  'ชุด B: แรงดัน Clamp ตก → พนักงานกะดึกไม่ตรวจ → ขาดการอบรม → ต้องอบรมใหม่ → ติดป้ายเตือนให้ตรวจทุกชั่วโมง':
    'Set B: Clamp pressure drop → Night shift skipped check → Lack of training → Retrain → Post hourly reminder sign',
  'ชุด C: แรงดัน Clamp ตก → เกจวัดไม่ตรง → ต้องสอบเทียบเกจ → ซื้อเกจใหม่ → บันทึกผลทุกกะ':
    'Set C: Clamp pressure drop → Gage inaccurate → Calibrate gage → Buy new gage → Log every shift',
  '2. ตรวจด้วย Therefore Test:': '2. Verify with Therefore Test:',
  'Therefore — เพราะเหตุต้องนำไปสู่ผลจริง ถ้าเหตุเกิดผลต้องเกิด':
    'Therefore — cause must logically produce the effect',
  'However — เหตุกับผลเกิดพร้อมกันก็พอ': 'However — cause and effect just happen together',
  'Meanwhile — เหตุและผลเกิดต่างเวลา ไม่ต้องสัมพันธ์กัน': 'Meanwhile — cause and effect happen at different times',
  '3. เหตุการณ์หลุดเกิดขึ้นเมื่อ แรงดัน Clamp ตก และ ตัววัดอ่านผิด เกิดพร้อมกัน:':
    '3. Escape occurs when Clamp pressure drop AND gage misread happen together:',
  'AND (ต้องเกิดทั้งสองพร้อมกัน)': 'AND (both must occur together)',
  'OR (เกิดอย่างใดอย่างหนึ่งก็หลุด)': 'OR (either one causes escape)',
  'NOT (ไม่ต้องเกิดทั้งสอง)': 'NOT (neither needs to occur)',
  'เลือก Poka-Yoke:': 'Select Poka-Yoke:',
  'Hydraulic Pressure Interlock < 55 bar (หยุดอัตโนมัติ)': 'Hydraulic Pressure Interlock < 55 bar (auto-stop)',
  'ติดป้ายเตือนให้ตรวจแรงดันทุกชั่วโมง': 'Post hourly pressure-check warning sign',
  'อบรมพนักงานใหม่': 'Retrain operators',
  'ถูกต้องครบทั้ง 3 ส่วน! 5 Why, Therefore Test และ Fault Tree AND + Poka-Yoke (+10 คะแนน)':
    'All 3 parts correct! 5 Why, Therefore Test, AND gate & Poka-Yoke (+10 points)',
  'ยังมีบางส่วนไม่ถูกต้อง กรุณาตรวจสอบห่วงโซ่ 5 Why, Therefore Test, เกต AND และ Poka-Yoke':
    'Some parts are incorrect. Check 5 Why chain, Therefore Test, AND gate, and Poka-Yoke.',
  'Workshop A: สืบสวน OCAP & 7 QC Tools (5 ขั้น)': 'Workshop A: OCAP & 7 QC Tools Investigation (5 Steps)',
  '1. ระบุ Subgroup ที่ OOC (จาก {0} ตัวจริง):': '1. Identify OOC Subgroups (from {0} real OOC rows):',
  'ชุด A: SG-08, SG-10, SG-12, SG-14, SG-15, SG-16': 'Set A: SG-08, SG-10, SG-12, SG-14, SG-15, SG-16',
  'ชุด B: SG-06, SG-08, SG-10, SG-12, SG-14, SG-15, SG-16': 'Set B: SG-06, SG-08, SG-10, SG-12, SG-14, SG-15, SG-16',
  'ชุด C: SG-08, SG-10, SG-12, SG-16': 'Set C: SG-08, SG-10, SG-12, SG-16',
  '2. Backtrack Containment:': '2. Backtrack Containment:',
  'กักกันย้อนถึง จุดตรวจดีครั้งล่าสุด = SG-05 และรวม SG-06 เป็นตัวสงสัยตัวแรก (กักกันแบบรวม SG-06 ด้วย)':
    'Quarantine back to last good check = SG-05 and include SG-06 as first suspect (inclusive of SG-06)',
  'กักกันย้อนถึง SG-05 (จุดตรวจดีครั้งล่าสุด) และรวม SG-06 เป็นตัวสงสัยตัวแรก':
    'Quarantine back to SG-05 (last good check) and include SG-06 as first suspect',
  'เริ่มกักกันที่ SG-08 (Subgroup แรกที่หลุด)': 'Start containment at SG-08 (first OOC subgroup)',
  'เริ่มกักกันที่ SG-16 (จุดที่หยุดไลน์)': 'Start containment at SG-16 (line stop point)',
  '3. Stratify ตาม Fixture:': '3. Stratify by Fixture:',
  '100% ของ OOC อยู่ที่ FIX-B (6/6)': '100% of OOC is on FIX-B (6/6)',
  'FIX-A กับ FIX-B พอ ๆ กัน': 'FIX-A and FIX-B are about equal',
  '100% อยู่ที่ FIX-A': '100% is on FIX-A',
  '4. Pareto COPQ:': '4. Pareto COPQ:',
  'DEF-01 — 56.0% ของจำนวนเสีย แต่ 81.6% ของต้นทุน': 'DEF-01 — 56.0% of defect count but 81.6% of cost',
  'DEF-05 — ต้นทุนต่ำสุด จึงควรแก้ก่อน': 'DEF-05 — lowest cost (0.5%) so fix it first',
  '5. Scatter r:': '5. Scatter r:',
  'ค่าจริง {0} (คำนวณจากข้อมูล 24 แถว)': 'Actual {0} (computed from 24 rows)',
  'ผ่านครบทั้ง 5 ขั้น! สืบสวน OOC, กักกันย้อนถึง SG-05, แยกชั้น FIX-B, Pareto DEF-01 และ r ≈ −0.98 (+15 คะแนน)':
    'All 5 steps passed! OOC, SG-05 containment, FIX-B, DEF-01 Pareto, and r ≈ -0.98 (+15 points)',
  'ยังมีบางขั้นไม่ถูกต้อง กรุณาตรวจสอบชุด OOC, จุดกักกัน SG-05, Fixture, Pareto และค่า r':
    'Some steps are incorrect. Check OOC set, SG-05 containment, Fixture, Pareto, and r.',
  'Workshop B: 5 Why, Poka-Yoke, Control Plan & Confirmation Run':
    'Workshop B: 5 Why, Poka-Yoke, Control Plan & Confirmation Run',
  '1. ต่อ 5 Why ของเคส FIX-B Clamp Leak:': '1. 5 Why for FIX-B Clamp Leak:',
  '2. เลือก Poka-Yoke ที่ถูกต้อง:': '2. Select the correct Poka-Yoke:',
  'Hydraulic Pressure Interlock < 55 bar': 'Hydraulic Pressure Interlock < 55 bar',
  '3. อัปเดต Control Plan:': '3. Update Control Plan:',
  'Stratify FIX-A / FIX-B (แยก subgroup ตาม Fixture)': 'Stratify FIX-A / FIX-B (separate subgroups by Fixture)',
  'รวมทุก Fixture เป็น subgroup เดียว': 'Combine all Fixtures into one subgroup',
  'ใช้ subgroup 5 ชิ้นต่อเนื่องแบบเดิมไม่ต้องแยก': 'Keep 5 consecutive pcs without stratifying',
  '4. ตรวจ Confirmation Run SG-17..24:': '4. Check Confirmation Run SG-17..24:',
  'อยู่ในควบคุม {0}/{1} · ค่าเฉลี่ย {2} mm · SD {3}': 'In control {0}/{1} · Mean {2} mm · SD {3}',
  'ยืนยันได้ — อยู่ในควบคุมครบ 8 กลุ่ม': 'Confirmed — all 8 subgroups in control',
  'ยืนยันไม่ได้ — ยังมีจุดหลุด': 'Not confirmed — still has OOC points',
  'ข้อมูลไม่พอสรุป': 'Insufficient data',
  'ผ่านครบทั้ง 4 ส่วน! ปิดวงจร PDCA พร้อม Poka-Yoke และ Confirmation Run 8/8 (+15 คะแนน)':
    'All 4 parts passed! PDCA closed with Poka-Yoke and 8/8 Confirmation Run (+15 points)',
  'ยังมีบางส่วนไม่ถูกต้อง กรุณาตรวจสอบ 5 Why, Poka-Yoke, Control Plan และ Confirmation Run':
    'Some parts are incorrect. Check 5 Why, Poka-Yoke, Control Plan, and Confirmation Run.',
};
