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
  'เลือกชนิดกราฟให้ตรงกับแต่ละสถานการณ์ แล้วกด "ตรวจคำตอบ"':
    'Select the matching chart type for each scenario, then click "Check Answers"',
  'ข้อ {0}. {1}': 'Q{0}. {1}',
  '✓ ถูกต้อง! เป็นการประยุกต์ใช้ {0}': '✓ Correct! This applies {0}',
  '✕ เฉลย: {0} ({1})': '✕ Answer: {0} ({1})',
  'ทำใหม่อีกครั้ง': 'Try Again',
};
