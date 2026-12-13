// Module 1 UI dictionary (TH -> EN) for VariationExplorer4M1E, DataClassificationLab, and ChartSelectionMatrix.
export const UI_DICT_M01: Record<string, string> = {
  // VariationExplorer4M1E.tsx
  'Machine (MC-B): แกนหมุนสึกหรอ ทำให้ Mean เลื่อน +0.04 mm และ SD เพิ่มเท่าตัว':
    'Machine (MC-B): Spindle wear shifts Mean +0.04 mm and doubles SD',
  'Material (Lot-2): ความแข็งวัตถุดิบไม่สม่ำเสมอ เพิ่ม SD +0.015 mm':
    'Material (Lot-2): Inconsistent material hardness adds SD +0.015 mm',
  'Manpower/Environment (Night): อุณหภูมิและความล้าช่วงกะดึกขยับ Mean +0.01 mm':
    'Manpower/Environment (Night): Night-shift temperature and fatigue shift Mean +0.01 mm',
  'สภาวะมาตรฐาน (Baseline): Common Cause Variation ตามธรรมชาติ คุมอยู่กลาง Target':
    'Baseline: Natural Common Cause Variation centered on Target',
  'ทดลองเปลี่ยนปัจจัย: {0}/2': 'Factors tested: {0}/2',
  ' ✓ ผ่านเกณฑ์ (+5 pts)': ' ✓ Passed (+5 pts)',

  // DataClassificationLab.tsx
  'กระบวนการ & ข้อมูลหน้างาน': 'Process & Shop-Floor Data',
  'ตัวอย่างค่าที่วัด/นับได้': 'Sample Measured/Counted Values',
  '-- เลือก --': '-- Select --',
  'ตรวจคำตอบ Workshop 1': 'Check Workshop 1 Answers',
  'Category: {0} / {1} ถูกต้อง': 'Category: {0} / {1} correct',
  'Scale: {0} / {1} ถูกต้อง': 'Scale: {0} / {1} correct',

  // ChartSelectionMatrix.tsx
  'ต้องการดูรูปร่างและการกระจายตัวของขนาดเพลากลึง 30 ตัวอย่างเทียบกับสเปก LSL / USL':
    'Want to see the distribution shape and spread of 30 turned-shaft samples against LSL / USL',
  'แสดงเป็นแท่งความถี่ต่อเนื่องเพื่อดูลักษณะการกระจายตัว':
    'Displays contiguous frequency bars to show distribution shape',
  'ต้องการจัดลำดับความสำคัญของปัญหาของเสีย (Defect) เพื่อเลือกแก้ไข 20% แรกที่จะลดปัญหาได้ถึง 80%':
    'Want to prioritize defect problems to fix the top 20% that cut defects by 80%',
  'แท่งเรียงจากมากไปน้อยพร้อมเส้นร้อยละสะสม Cumulative %':
    'Bars sorted highest to lowest with a Cumulative % line',
  'ต้องการตรวจสอบความสัมพันธ์ระหว่าง อุณหภูมิแม่พิมพ์ (°C) กับ ขนาดชิ้นงาน (mm) ว่าสัมพันธ์เชิงเส้นหรือไม่':
    'Want to check whether mold temperature (°C) and part dimension (mm) have a linear relationship',
  'พล็อตจุดคู่ตัวแปรต้น X กับตัวแปรผล Y เพื่อดูสหสัมพันธ์ (r)':
    'Plots (X, Y) pairs to examine correlation (r)',
  'ต้องการเปรียบเทียบความนิ่งของการกระจายตัวระหว่างเครื่องจักร MC-A และ MC-B พร้อมดักจับจุด Outlier โดดเดี่ยว':
    'Want to compare spread consistency between Machine MC-A and MC-B and spot isolated Outliers',
  'ใช้กล่องสี่เหลี่ยมแสดง Q1, Median, Q3 พร้อมหนวดยื่นหา Min, Max และจุด Outlier':
    'Uses a box showing Q1, Median, Q3 with whiskers to Min, Max and Outlier points',
  'ต้องการติดตามว่าขนาดเพลาที่ผลิตค่อยๆ ไหลเลื่อนสูงขึ้น (Upward Drift) ตามลำดับเวลาทำงานตั้งแต่เช้าถึงบ่ายหรือไม่':
    'Want to track whether produced shaft diameters gradually drift upward (Upward Drift) from morning to afternoon',
  'พล็อตข้อมูลตามลำดับเวลาการผลิต (Time Order) เพื่อดูพฤติกรรมแนวโน้ม':
    'Plots data in production Time Order to reveal trend behavior',
  'Workshop 2 (ส่วนที่ 1)': 'Workshop 2 (Part 1)',
  'แบบทดสอบเลือกใช้กราฟแสดงผลข้อมูล (5 สถานการณ์พร้อมภาพประกอบ)':
    'Chart Selection Quiz (5 scenarios with illustrations)',
  'คะแนน: {0} / 10': 'Score: {0} / 10',
  'เลือกชนิดกราฟให้ตรงกับแต่ละสถานการณ์ แล้วกด "{0}"':
    'Select the matching chart type for each scenario, then click "{0}"',
  'ข้อ {0}. {1}': 'Q{0}. {1}',
  '✓ ถูกต้อง! เป็นการประยุกต์ใช้ {0}': '✓ Correct! This applies {0}',
  '✕ เฉลย: {0} ({1})': '✕ Answer: {0} ({1})',
  'ทำใหม่อีกครั้ง': 'Try Again',

  // CopqCalculator.tsx
  'COPQ Calculator (THB / เดือน)': 'COPQ Calculator (THB / month)',
  '✓ Low Impact — ควบคุมได้ดี แต่ยังลดต่อได้':
    '✓ Low Impact — well controlled, still room to reduce',
  '⚠ Moderate Loss — สูญเสียเทียบเท่าค่าจ้างพนักงาน 1–3 คน/เดือน':
    '⚠ Moderate Loss — equals the wages of 1–3 employees per month',
  '✕ Critical Profit Leak — ต้องรีบทำ SPC & Root Cause ทันที!':
    '✕ Critical Profit Leak — start SPC and root-cause work now',
  'Scrap Cost (งานทิ้ง/เดือน)': 'Scrap Cost (scrapped parts / month)',
  'Rework Cost (งานซ่อม/เดือน)': 'Rework Cost (reworked parts / month)',
  'Sorting Cost (ค่าคัดแยก 100%/เดือน)': 'Sorting Cost (100% sorting / month)',
  'Warranty & Claim (เคลมลูกค้า/เดือน)': 'Warranty & Claim (customer claims / month)',
  'Preset: โรงงานคุมดี': 'Preset: well-controlled plant',
  'Preset: วิกฤตของเสีย': 'Preset: defect crisis',
  'THB / เดือน': 'THB / month',
  'สะสมต่อปี:': 'Per year:',
  'THB / ปี': 'THB / year',

  // StatMatchGame.tsx
  'Mean (ค่าเฉลี่ย)': 'Mean',
  'Median (มัธยฐาน)': 'Median',
  'Mode (ฐานนิยม)': 'Mode',
  'Range (พิสัย)': 'Range',
  'Variance (ความแปรปรวน)': 'Variance',
  'ผลรวมข้อมูลทั้งหมดหารด้วยจำนวนตัวอย่าง — บอก Process Centering แต่วิ่งตาม Outlier':
    'Sum of all values divided by the number of samples — shows process centering but is pulled by outliers',
  'ค่าตรงกลางเมื่อเรียงข้อมูลจากน้อยไปมาก — ทนทานต่อ Outlier และข้อมูลเบ้':
    'The middle value when data are sorted — resistant to outliers and skewed data',
  'ค่าที่เกิดซ้ำบ่อยที่สุด — ใช้จับสัญญาณ Bimodal (ข้อมูล 2 แหล่งปนกัน) ได้':
    'The most frequent value — reveals a bimodal signal (two sources mixed together)',
  'ค่าสูงสุดลบค่าต่ำสุด (Max − Min) — คำนวณเร็วหน้างานสำหรับกลุ่มเล็ก n ≤ 10':
    'Maximum minus minimum (Max − Min) — quick on the floor for small groups, n ≤ 10',
  'ค่าเฉลี่ยกำลังสองของระยะห่างจาก Mean (หาร n − 1) — มีหน่วยเป็นกำลังสอง':
    'Average squared distance from the Mean (divided by n − 1) — in squared units',
  'รากที่สองของ Variance — หน่วยเดียวกับชิ้นงานจริง ใช้สร้างกฎ ±3σ':
    'Square root of Variance — same unit as the part, used for the ±3σ rule',
  '(SD / Mean) × 100% — ใช้เทียบความนิ่งข้ามขนาดหรือข้ามหน่วย':
    '(SD / Mean) × 100% — compares stability across sizes or units',
  'เกณฑ์ผ่าน: ≥ 6/7 (85%)': 'Pass mark: ≥ 6/7 (85%)',
  '-- เลือกคำศัพท์ --': '-- select a term --',
  'ตรวจคำตอบ Match Game': 'Check Match Game answers',
  'ได้': 'Score',
  '/ 7': '/ 7',
  '✓ ผ่านเกณฑ์!': '✓ Passed!',
  'ลองทบทวนอีกครั้งนะคะ': 'Review once more',

  // FactoryDashboardWorkshop.tsx
  'Q1: จาก Box Plot เปรียบเทียบ เครื่องจักรใดมีความแปรปรวนสูงกว่าและเกิดจุด Outlier (50.14 mm)?':
    'Q1: From the box plots, which machine has the larger spread and shows an outlier (50.14 mm)?',
  'B) MC-B (SD = 0.030 mm, มี Outlier 50.14 mm)':
    'B) MC-B (SD = 0.030 mm, with an outlier at 50.14 mm)',
  'C) ทั้งสองเครื่องนิ่งเท่ากัน': 'C) Both machines are equally stable',
  'D) สรุปไม่ได้จาก Box Plot': 'D) Cannot be concluded from a box plot',
  'กล่องของ MC-B กว้างกว่าและเลื่อนสูงขึ้น (Median = 50.04 mm) พร้อมจุด Outlier ที่ 50.14 mm':
    'The MC-B box is wider and shifted higher (Median = 50.04 mm), with an outlier at 50.14 mm',
  'Q2: จาก Pareto Chart การแก้ไข Defect 2 อันดับแรกข้อใดจะช่วยลดจำนวนจุดเสียได้ถึง 86.7% (กฎ 80/20)?':
    'Q2: From the Pareto chart, fixing which top-2 defects removes 86.7% of defect points (80/20 rule)?',
  'Scratch (60.0%) และ Burr (26.7%) รวมกันคิดเป็น 86.7% ของจุดเสียทั้งหมด 15 จุด':
    'Scratch (60.0%) plus Burr (26.7%) make up 86.7% of all 15 defect points',
  'Q3: จาก Scatter Plot และ Run Chart แนวโน้มขนาดเพลาที่ไหลสูงขึ้นช่วงบ่ายสัมพันธ์กับตัวแปรใดมากที่สุด?':
    'Q3: From the scatter plot and run chart, the afternoon upward drift in shaft size is most related to which variable?',
  'A) ความสัมพันธ์เชิงลบกับอุณหภูมิแม่พิมพ์': 'A) A negative relationship with mold temperature',
  'B) ความสัมพันธ์เชิงบวกแข็งแรงกับอุณหภูมิแม่พิมพ์ (Mold_Temp_C, r = +0.9949)':
    'B) A strong positive relationship with mold temperature (Mold_Temp_C, r = +0.9949)',
  'C) ไม่มีความสัมพันธ์ใดๆ (r ≈ 0)': 'C) No relationship at all (r ≈ 0)',
  'D) เกิดจากการคัดงานเสียทิ้ง (Cliff shape)': 'D) Caused by scrapping bad parts (cliff shape)',
  'เมื่อ Mold_Temp_C สูงขึ้นจาก 179°C เป็น 192°C ขนาดเพลาขยายใหญ่ขึ้นตาม (r = +0.9949)':
    'As Mold_Temp_C rises from 179°C to 192°C, the shaft grows larger (r = +0.9949)',
  'ดูตารางข้อมูลจริง': 'See the real data table:',
  'ตัวอย่าง (จาก workshop_m1_dimensions_and_defects.csv)':
    'samples (from workshop_m1_dimensions_and_defects.csv)',
  ' · ไม่มี Outlier': ' · no outliers',
  'คำถามวินิจฉัยจาก Workshop 2 (3 ข้อ)': 'Workshop 2 diagnostic questions (3 items)',
  'คำอธิบาย:': 'Explanation:',
  'ตรวจคำตอบ Workshop 2': 'Check Workshop 2 answers',
};
