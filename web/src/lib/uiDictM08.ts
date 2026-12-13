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
  'Part B: Ppk และ Cpk คนละแถว ก่อน/หลังแก้ไข':
    'Part B: Ppk and Cpk on separate scales, Before vs After',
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
  'ปัญหาเรื้อรัง (Chronic Low Cpk) · หลายตัวแปร':
    'Chronic problems (Chronic Low Cpk) · multi-variable',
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
  'Cpk ถึงเกณฑ์โรงงาน (AIAG ≥ 1.67 · JEDEC ≥ 1.50)':
    'Cpk meets plant target (AIAG ≥ 1.67 · JEDEC ≥ 1.50)',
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
  'แถวดัชนี Ppk ก่อนแก้ {0} ช่วงเกิดเหตุ {1} หลังแก้ {2}':
    'Ppk scale: Before {0}, Incident {1}, After {2}',
  'แถว ① Ppk (s overall)': 'Scale ① Ppk (s overall)',
  'แถวดัชนี Cpk เฉพาะหลังแก้ {0}': 'Cpk scale: After-only {0}',
  'แถว ② Cpk (After เท่านั้น · σ̂ = R̄/d₂)':
    'Scale ② Cpk (After only · σ̂ = R̄/d₂)',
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
};
