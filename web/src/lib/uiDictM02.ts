export const UI_DICT_M02: Record<string, string> = {
  // KnowledgeCheck.tsx
  'ข้อ {0}.': 'Q{0}.',
  'เฉลย:': 'Explanation:',
  'ส่งคำตอบแบบทดสอบความเข้าใจ': 'Submit Knowledge Check',
  'คะแนนที่ได้: {0} / {1} ข้อ': 'Score: {0} / {1}',

  // FinalExam.tsx
  'แบบทดสอบปลายโมดูลที่ {0} (20 ข้อจากคลัง 60 ข้อ)': 'Module {0} Final Exam (20 items from 60-item bank)',
  'เกณฑ์ผ่าน: ≥ 80% (16 / 20 ข้อ) — หน้า {0} / {1}': 'Pass criteria: ≥ 80% (16 / 20 items) — Page {0} / {1}',
  'ตอบแล้ว {0} / {1} ข้อ': 'Answered {0} / {1}',
  'ผลคะแนน: {0} / {1} ({2}%) —': 'Score: {0} / {1} ({2}%) —',
  '✓ ผ่านเกณฑ์ Module {0}!': '✓ Passed Module {0}!',
  '✕ ยังไม่ถึง 80% ลองทบทวนบทที่พลาดนะคะ': '✕ Below 80% — review the missed lessons below',
  'ทำแบบทดสอบอีกครั้ง (สุ่มชุดใหม่)': 'Retake Exam (New Random Set)',
  'บทเรียนแนะนำให้ทบทวน:': 'Recommended lessons to review:',
  'ข้อที่ {0} จาก {1} ข้อ': 'Question {0} of {1}',
  'เฉลย ({0}):': 'Explanation ({0}):',
  '← ข้อก่อนหน้า': '← Previous Question',
  'ข้อถัดไป →': 'Next Question →',
  'ส่งข้อสอบ {0} ทั้ง 20 ข้อ': 'Submit {0} (All 20 Questions)',

  // ZScoreCalculator.tsx
  'คำนวณ Z-Score และพื้นที่ของเสียใต้โค้งปกติเทียบเกณฑ์ LSL / USL':
    'Calculate Z-Score and out-of-spec tail area under the Normal curve vs LSL / USL',
  'ค่าตัวอย่างตั้งต้น (Z = +2.00)': 'Default Example (Z = +2.00)',
  'จำลองกระบวนการตรงเป้า (Centered)': 'Simulate Centered Process',

  // CltSimulator.tsx
  'เลือกรูปทรงประชากรดิบ (σ = 0.0300 mm) แล้วปรับขนาดตัวอย่าง n เพื่อดูการแจกแจงของค่าเฉลี่ย X̄ ลู่เข้าสู่ Normal':
    'Choose a raw population shape (σ = 0.0300 mm) and adjust sample size n to watch the distribution of X̄ converge to Normal',
  'สุ่ม 500 กลุ่มใหม่ (Re-simulate)': 'Re-simulate 500 Subgroups',
  '1. เลือกรูปร่างประชากรตั้งต้น (Population Shape):': '1. Select Raw Population Shape:',
  'Right-Skewed (เบ้ขวา)': 'Right-Skewed',
  'Uniform (แบนราบ)': 'Uniform (Flat)',
  'Bimodal (2 ยอด)': 'Bimodal (2 Peaks)',
  'Normal (ระฆังคว่ำ)': 'Normal (Bell Curve)',
  '2. เลือกขนาดกลุ่มตัวอย่าง (Subgroup Size n):': '2. Select Subgroup Size (n):',
  'Sampling Distribution of X̄ (ประชากร:': 'Sampling Distribution of X̄ (Population:',
  '→ สุ่มกลุ่มละ': '→ drawing',
  'จำนวน 500 กลุ่ม)': '× 500 subgroups)',
  'ความแคบลง: √{0} = {1}×': 'Narrowing factor: √{0} = {1}×',

  // SeriesFpySimulator.tsx
  'เลื่อนปรับ Yield ของ 3 สถานีที่ต่ออนุกรมกัน (80%–100%): FPY = Y₁ × Y₂ × Y₃':
    'Adjust the Yield of 3 stations in series (80%–100%): FPY = Y₁ × Y₂ × Y₃',
  'ปรับ Yield ของ 3 สถานีที่ต่ออนุกรมกัน: FPY = Y₁ × Y₂ × Y₃':
    'Adjust the Yield of 3 stations in series: FPY = Y₁ × Y₂ × Y₃',
  'สูตรการคูณ (Multiplication Rule):': 'Multiplication Rule:',
  'Rolled FPY รวมทั้งสายการผลิต:': 'Overall Rolled FPY:',
  'ผ่านตั้งแต่รอบแรก: {0}%': 'First-pass good: {0}%',
  'ของเสีย/ซ่อมสะสม: {0}%': 'Cumulative scrap/rework: {0}%',
  'ชิ้นงานดี (จาก 10,000 ชิ้น)': 'Good units (out of 10,000)',
  '{0} ชิ้น': '{0} units',
  'ของเสีย/ต้องซ่อม (จาก 10,000 ชิ้น)': 'Defective/rework (out of 10,000)',
  'ประชากรจริง: μ = 20.000 mm, σ = 0.025 mm — สังเกตความคลาดเคลื่อน |x̄ − μ| เมื่อเพิ่ม n':
    'True population: μ = 20.000 mm, σ = 0.025 mm — observe |x̄ − μ| error as n increases',
  'ทดลองแล้ว {0} ขนาดตัวอย่าง': 'Tested {0} sample sizes',
  'แผนภาพเปรียบเทียบค่าเฉลี่ยตัวอย่าง (x̄) เทียบกับค่าเฉลี่ยประชากร (μ = 20.000 mm)':
    'Sample mean (x̄) vs population mean (μ = 20.000 mm)',
  'โหมดสุ่มผิดวิธี (Convenience Bias)': 'Biased sampling mode (Convenience Bias)',
  'สุ่มแบบไร้ความลำเอียง (Random n={0})': 'Unbiased random sampling (Random n={0})',

  // DistributionExplorer.tsx
  'สลับสำรวจการแจกแจงทั้ง 3 แบบหลัก (Normal, Binomial, Poisson) และปรับพารามิเตอร์แบบ Real-time':
    'Switch between the 3 core distributions (Normal, Binomial, Poisson) and adjust parameters in real time',
  'Mean (μ — ตำแหน่งศูนย์กลาง):': 'Mean (μ — center location):',
  'Std Dev (σ — ความกว้างกราฟ):': 'Std Dev (σ — curve spread):',
  'คุณสมบัติ Normal Distribution:': 'Normal Distribution Properties:',
  '• ช่วง ±1σ = [{0}, {1}] (68.27%)': '• ±1σ range = [{0}, {1}] (68.27%)',
  '• ช่วง ±2σ = [{0}, {1}] (95.45%)': '• ±2σ range = [{0}, {1}] (95.45%)',
  '• ช่วง ±3σ = [{0}, {1}] (99.73%)': '• ±3σ range = [{0}, {1}] (99.73%)',
  'แกน X (-8 ถึง +8) | μ = {0}, σ = {1}': 'X-axis (-8 to +8) | μ = {0}, σ = {1}',
  'Sample Size (n ชิ้น):': 'Sample Size (n units):',
  'Mean (μ = np):': 'Mean (μ = np):',
  'ชิ้น |': 'units |',
  'โอกาสไม่เจอของเสียเลย P(X = 0):': 'Zero-defect probability P(X = 0):',
  '✓ np ≥ 5 และ n(1−p) ≥ 5: เข้าใกล้ Normal Approximation':
    '✓ np ≥ 5 and n(1−p) ≥ 5: approaches Normal Approximation',
  'np < 5: กราฟยังเบ้ขวา (Discrete Binomial)': 'np < 5: still right-skewed (Discrete Binomial)',
  '{0} จุด/หน่วย': '{0} defects/unit',
  'โอกาสไร้ตำหนิ P(X = 0) = e⁻ᵞ:': 'Zero-defect probability P(X = 0) = e⁻ᵞ:',
  'โอกาสพบ ≥ 2 จุด P(X ≥ 2):': 'Probability of ≥ 2 defects P(X ≥ 2):',

  // DistributionSelectionMatrix.tsx
  'น้ำหนักเม็ดพลาสติกต่อชิ้น (g) วัดด้วยเครื่องชั่งละเอียด':
    'Plastic pellet weight per piece (g) measured with a precision scale',
  'ข้อมูลต่อเนื่องจากการวัดค่า (Variable) → ใช้ Normal และ X̄-R / X̄-S Chart':
    'Continuous measurement data (Variable) → use Normal and X̄-R / X̄-S Chart',
  "จำนวนชิ้นงานที่ 'ไม่ผ่าน' ในกล่อง 50 ชิ้น (Pass/Fail)":
    "Count of 'Fail' parts in a box of 50 parts (Pass/Fail)",
  'นับจำนวนชิ้นงานเสีย (Defective) จากตัวอย่างขนาด n คงที่ → ใช้ Binomial (P / NP Chart)':
    'Count of defective units from a fixed sample size n → use Binomial (P / NP Chart)',
  'จำนวนรอยขีดข่วนที่นับได้บนประตูรถยนต์ 1 บาน': 'Number of scratches counted on 1 car door',
  'นับจำนวนจุดตำหนิ (Defects) ต่อพื้นที่ 1 หน่วย → ใช้ Poisson (C / U Chart)':
    'Count of defects per unit area → use Poisson (C / U Chart)',
  'จำนวนล็อตที่ถูก Reject จากการตรวจรับสินค้า 30 ล็อต':
    'Number of rejected lots out of 30 incoming lots',
  'แต่ละล็อตมี 2 สถานะ (Accept/Reject) จาก 30 ล็อต → ใช้ Binomial Distribution':
    'Each lot has 2 states (Accept/Reject) out of 30 lots → use Binomial Distribution',
  'จำนวนฟองอากาศต่อแผ่นกระจก 1 ตารางเมตร': 'Number of air bubbles per 1 m² glass sheet',
  'นับจำนวนเหตุการณ์/ฟองอากาศต่อหน่วยพื้นที่ → ใช้ Poisson Distribution':
    'Count of events/bubbles per unit area → use Poisson Distribution',
  'อายุการใช้งานมีดกลึง (Tool Life) จนหัก ซึ่งมักเบ้ขวาชัดเจน':
    'Cutting tool life until breakage, which is typically right-skewed',
  'ข้อมูลอายุการใช้งาน/ความล้า (Life Data) มักเบ้ขวา (Weibull/Skewed) ห้ามเหมารวมเป็น Normal ตรงๆ':
    'Life/fatigue data is often right-skewed (Weibull/Skewed) — never assume Normal directly',
  'จับคู่โจทย์หน้างานโรงงาน 6 สถานการณ์ให้ตรงกับการแจกแจงความน่าจะเป็น (เกณฑ์ผ่าน ≥ 5/6)':
    'Match 6 shop-floor scenarios to the right probability distribution (pass ≥ 5/6)',
  'คะแนน: {0} / 6': 'Score: {0} / 6',
  '✓ ถูกต้อง:': '✓ Correct:',
  '✕ เฉลยคือ {0}:': '✕ Answer is {0}:',
  'ตรวจคำตอบทั้ง 6 สถานการณ์': 'Check All 6 Scenarios',
  '✓ ผ่านเกณฑ์ (≥ 5/6 ข้อ)': '✓ Passed (≥ 5/6)',
  'ลองทบทวนข้อที่ยังเลือกผิดนะคะ': 'Review the missed items and try again',

  // CommonSpecialClassifier.tsx
  'ความสั่นสะเทือนปกติของมอเตอร์ที่ยังอยู่ในค่ามาตรฐาน':
    'Normal motor vibration within standard limits',
  'เป็นความแปรปรวนตามธรรมชาติที่ฝังอยู่ในระบบเครื่องจักรปกติ':
    'Natural variation inherent in a normal machine system',
  'เม็ดมีดกลึง (Carbide Insert) แตกบิ่นกะทันหัน': 'Carbide turning insert chips/breaks suddenly',
  'มีสาเหตุเฉพาะเจาะจง (Assignable Cause) ทำให้ขนาดชิ้นงานกระโดดทันที':
    'Specific assignable cause that makes part dimensions jump immediately',
  'ความแปรปรวนความแข็งเล็กน้อยภายในวัตถุดิบ Lot เดียวกัน':
    'Minor hardness variation within the same raw material lot',
  'ความแตกต่างจุลภาคตามธรรมชาติของวัสดุในสเปกเดียวกัน':
    'Natural microscopic material variation within the same spec',
  'พนักงานใหม่กะดึกตั้งค่า Tool Offset ผิดไป +0.08 mm':
    'New night-shift operator sets Tool Offset wrong by +0.08 mm',
  'ความผิดพลาดจากการตั้งค่าเฉพาะครั้ง ทำให้ค่าเฉลี่ยเลื่อน (Shift)':
    'One-time setup error causing a mean shift',
  'ลมแอร์ในโรงงานเปลี่ยนอุณหภูมิเล็กน้อย ±0.5 °C ตลอดวัน':
    'Factory AC air temperature fluctuates slightly by ±0.5 °C throughout the day',
  'สภาพแวดล้อมปกติที่แกว่งตัวเล็กน้อยตลอดเวลา':
    'Normal ambient environment fluctuating slightly at all times',
  'น็อตยึด Fixture คลายตัวหลังเดินเครื่อง 14:00 น.':
    'Fixture mounting bolt loosens after 14:00 run',
  'อุปกรณ์จับยึดหลวมเป็นเหตุการณ์ผิดปกติที่ต้องหยุดขันยึดแก้ไข':
    'Loose fixture is an abnormal event requiring a stop to tighten and fix',
  'ค่าการอ่าน Micrometer ที่แกว่งตาม Repeatability ปกติ (±0.002 mm)':
    'Micrometer readings fluctuating within normal repeatability (±0.002 mm)',
  'ความคลาดเคลื่อนการวัดปกติตามความละเอียดเครื่องมือ':
    'Normal measurement variation within instrument resolution',
  'ไฟตกชั่วขณะทำให้หัวฉีดขึ้นรูปแรงดันตก 1 รอบ':
    'Brief power dip causes injection molding pressure to drop for 1 cycle',
  'เหตุการณ์ไฟตกชั่วคราวทำให้เกิดชิ้นงานผิดปกติ (Spike)':
    'Temporary power dip produces an abnormal part (Spike)',
  'Part A: จำแนก Common Cause vs Special Cause (8 สถานการณ์)':
    'Part A: Classify Common Cause vs Special Cause (8 Scenarios)',
  'เกณฑ์ผ่านกิจกรรม: ตอบถูกอย่างน้อย 6 / 8 ข้อ': 'Pass criteria: at least 6 / 8 correct',
  'คะแนน: {0} / 8': 'Score: {0} / 8',
  'ตรวจคำตอบทั้ง 8 ข้อ': 'Check All 8 Items',
  '✓ ผ่านเกณฑ์ Part A (≥ 6/8)': '✓ Passed Part A (≥ 6/8)',
  'ลองทบทวนข้อที่ยังผิดอีกครั้ง': 'Review the missed items and try again',
  'เมื่อเข้าใจความแตกต่างแล้ว Deming Funnel ด้านล่างจะจำลองให้เห็นว่า หากเราเข้าใจผิดคิดว่า Common Cause คือ Special Cause แล้วพยายามปรับเครื่องชดเชย (Tampering) จะส่งผลเสียต่อกระบวนการอย่างไร':
    'Once you see the difference, the Deming Funnel below simulates what happens when we mistake Common Cause for Special Cause and over-adjust (Tampering)',
  'เปรียบเทียบการปล่อยกรวยนิ่ง (Rule 1) vs การปรับชดเชยทุกครั้งตามจุดตกก่อนหน้า (Rule 2 Tampering)':
    'Compare leaving the funnel fixed (Rule 1) vs adjusting after every drop (Rule 2 Tampering)',
  'Rule 1: ห้ามปรับมั่ว (No Adjustment)': 'Rule 1: No Adjustment',
  'ตั้งกรวยตรงเป้าคงที่ (σ ≈ 1.00)': 'Keep funnel fixed on target (σ ≈ 1.00)',
  'Rule 2: ปรับแก้ตามจุดล่าสุด (Tampering)': 'Rule 2: Adjust to Last Drop (Tampering)',
  'ขยับกรวยสวนทางความคลาดเคลื่อน (σ ≈ 1.414)': 'Move funnel opposite to error (σ ≈ 1.414)',
  '≈ 2.00× (แย่ลง!)': '≈ 2.00× (Worse!)',
  '1.00× (ต่ำสุด)': '1.00× (Lowest)',
  'ปล่อยลูกแก้วชุดใหม่ (Re-drop 30 Marbles)': 'Re-drop 30 Marbles',
  '✓ ทดลองครบทั้ง Rule 1 & Rule 2 แล้ว': '✓ Tested both Rule 1 & Rule 2',
  'กดสลับดูทั้ง Rule 1 และ Rule 2': 'Toggle to test both Rule 1 and Rule 2',

  // CtqBoreAnalyzer.tsx
  'Q1: เมื่อวิเคราะห์ข้อมูลทั้งหมด 50 ชิ้น (Mean = 20.0102, SD = 0.0356) ค่า Z_USL (USL = 20.10) และโอกาสหลุด Spec รวมอยู่ที่ประมาณเท่าใด? (ตัวเลข OOS ที่คำนวณได้จากข้อมูลชุดนี้เป็นค่าเบื้องต้น ยังใช้ตัดสิน Capability ไม่ได้)':
    'Q1: Analyzing all 50 parts (Mean = 20.0102, SD = 0.0356), what are Z_USL (USL = 20.10) and total out-of-spec probability? (This OOS figure is preliminary and cannot be used to judge Capability)',
  'Z_USL = (20.10 - 20.0102) / 0.0356 = +2.52 (0.59%) รวมกับฝั่ง LSL (-3.10 = 0.10%) ได้ OOS ≈ 0.68% (≈ 6,808 PPM) · ตัวเลขนี้เป็น "ตัวอย่างว่าใช้ไม่ได้" จากข้อมูล 50 ชิ้นที่ยังมี Special Cause (SG-09) จึงห้ามใช้ตัดสิน Capability ต้องแยก SG-09 และทำให้กระบวนการเสถียรก่อน':
    'Z_USL = (20.10 - 20.0102) / 0.0356 = +2.52 (0.59%) plus LSL (-3.10 = 0.10%) gives OOS ≈ 0.68% (≈ 6,808 PPM) · This is a "counter-example" from 50 parts that still contain Special Cause (SG-09); isolate SG-09 and stabilize first before judging Capability',
  'Q2: เมื่อพล็อตค่าเฉลี่ยราย Subgroup (SG-01 ถึง SG-10) Subgroup ใดแสดงสัญญาณ Special Cause ชัดเจนที่สุด?':
    'Q2: When plotting subgroup means (SG-01 to SG-10), which subgroup shows the clearest Special Cause signal?',
  'C) SG-09 (20.094 mm — พุ่งสูงผิดปกติและมีชิ้นเกิน 20.10 mm)':
    'C) SG-09 (20.094 mm — abnormal spike with parts exceeding 20.10 mm)',
  'SG-09 เวลา 16:00 น. มีค่าเฉลี่ยพุ่งไปที่ 20.094 mm และมีชิ้นงานจริงทะลุ USL (20.11, 20.12 mm)':
    'SG-09 at 16:00 spikes to a mean of 20.094 mm with actual parts exceeding USL (20.11, 20.12 mm)',
  'Q3: เมื่อแยก SG-09 ออก (Baseline n=45) ได้ SD รายชิ้น = 0.0220 mm ตามกฎ CLT ค่า Standard Error (σ_x̄) ของ Subgroup ละ n = 5 ชิ้นจะเท่ากับเท่าใด?':
    'Q3: After excluding SG-09 (Baseline n=45), individual SD = 0.0220 mm. By CLT, what is the Standard Error (σ_x̄) for subgroups of n = 5?',
  'A) 0.0220 mm (เท่าเดิม)': 'A) 0.0220 mm (unchanged)',
  'ตามกฎ CLT: σ_x̄ = s / √n = 0.022035 / √5 ≈ 0.0099 mm': 'By CLT: σ_x̄ = s / √n = 0.022035 / √5 ≈ 0.0099 mm',
  'Q4: จากข้อมูลทั้งหมด 50 ชิ้น หากวัดในมุม Attribute จะได้ค่าประมาณ Binomial Fail Rate (p̂) และ Poisson Defect Rate (λ̂) เท่าใด?':
    'Q4: Across all 50 parts, what are the estimated Binomial Fail Rate (p̂) and Poisson Defect Rate (λ̂)?',
  'มีชิ้นงาน Visual Fail 4 ชิ้นจาก 50 ชิ้น (p̂ = 8.0%) และรวมจำนวนรอยตำหนิทั้งหมด 9 จุดจาก 50 ชิ้น (λ̂ = 0.18 defects/part)':
    '4 Visual Fail parts out of 50 (p̂ = 8.0%) and 9 total surface defects across 50 parts (λ̂ = 0.18 defects/part)',
  'สลับโหมดเพื่อเปรียบเทียบข้อมูลทั้งหมด (n=50) กับข้อมูล Baseline หลังตัด Special Cause SG-09 (n=45)':
    'Toggle mode to compare All Data (n=50) vs Baseline after removing Special Cause SG-09 (n=45)',
  'ตารางข้อมูลชิ้นงานจริง ({0} แถว • 10 Subgroups × 5 ชิ้น)':
    'Actual Part Data Table ({0} rows • 10 Subgroups × 5 parts)',
  'โหมดตัด SG-09 (เหลือ n = 45 ชิ้นในการคำนวณ)':
    'SG-09 Excluded Mode (n = 45 parts in calculation)',
  'ย่อเหลือ 5 คอลัมน์หลัก': 'Collapse to 5 Core Columns',
  'แสดงครบ 9 คอลัมน์': 'Show All 9 Columns',
  'แผงเครื่องมือช่วยคำนวณสถิติ (Calculation Helper Bar)': 'Calculation Helper Bar',
  'กดดึงค่าจากตารางเพื่อคำนวณ Mean, SD, Z, %OOS, SE (σ/√n), p̂ และ λ̂ แล้วส่งต่อไปยังขั้นถัดไป':
    'Pull values from the table to calculate Mean, SD, Z, %OOS, SE (σ/√n), p̂, and λ̂, then pass them to the next step',
  '1. ดึงค่าจากตารางเข้าเครื่องคิดเลข (คำนวณ Mean & SD)':
    '1. Pull Table Data into Calculator (Mean & SD)',
  '2. นำค่าไปใช้ต่อ (คำนวณ Z / OOS / SE / p̂, λ̂)':
    '2. Apply Values Next (Calculate Z / OOS / SE / p̂, λ̂)',
  '🔒 แผงสรุปผล KPI ด้านล่างจะแสดงผลเมื่อกดปุ่ม':
    '🔒 KPI summary cards below unlock after clicking',
  '“1. ดึงค่าจากตารางเข้าเครื่องคิดเลข”': '“1. Pull Table Data into Calculator”',
  'ก่อน แล้วจึงกดปุ่ม': 'first, then clicking',
  '“2. นำค่าไปใช้ต่อ”': '“2. Apply Values Next”',
  'ขั้นที่ 1: Mean (x̄) & SD (s)': 'Step 1: Mean (x̄) & SD (s)',
  'ขั้นที่ 2: Z-Score & Predicted OOS (PPM)': 'Step 2: Z-Score & Predicted OOS (PPM)',
  'ขั้นที่ 3: CLT Standard Error (s/√5) & Attribute (p̂, λ̂)':
    'Step 3: CLT Standard Error (s/√5) & Attribute (p̂, λ̂)',
  'ผลดึงข้อมูล ({0}):': 'Pulled Data ({0}):',
  '→ กดปุ่ม': '→ Click',
  '“นำค่าไปใช้ต่อ”': '“Apply Values Next”',
  'เพื่อส่งค่า x̄ และ s เข้าสูตร Z-Score': 'to pass x̄ and s into the Z-Score formula',
  'ส่งต่อค่า x̄ = {0}, s = {1} เข้าสูตร Z:': 'Passed x̄ = {0}, s = {1} into Z formula:',
  'พื้นที่หางนอกสเปก (คำนวณจาก Z ค่าเต็มไม่ปัดก่อน):':
    'Out-of-spec tail area (computed from unrounded Z):',
  '≈ 5.8 PPM (0.0006%) (ค่าประมาณจากแบบจำลอง Normal, n=45)':
    '≈ 5.8 PPM (0.0006%) (Normal model estimate, n=45)',
  '{0}% (≈ {1} PPM) — ❌ ตัวอย่างว่าใช้ไม่ได้ (ข้อมูลมี Special Cause SG-09)':
    '{0}% (≈ {1} PPM) — ❌ Counter-example: invalid (contains Special Cause SG-09)',
  'ส่งต่อค่า s = {0} เข้าสูตร CLT & Attribute (ชุดรวม n=50):':
    'Passed s = {0} into CLT & Attribute formulas (all n=50):',
  '• Binomial p̂ (รวม n=50) =': '• Binomial p̂ (all n=50) =',
  'Poisson λ̂ (รวม n=50) = {0}/50 =': 'Poisson λ̂ (all n=50) = {0}/50 =',
  'Predicted OOS': 'Predicted OOS',
  '(ตัวอย่างว่าใช้ไม่ได้)': '(Counter-example: invalid)',
  '(ค่าประมาณจากแบบจำลอง Normal, n=45)': '(Normal model estimate, n=45)',
  '❌ มี Special Cause SG-09': '❌ Special Cause SG-09 present',
  'Attribute p̂ / λ̂ (รวม n=50)': 'Attribute p̂ / λ̂ (all n=50)',
  'กราฟค่าเฉลี่ยรายกลุ่มย่อย (Subgroup Mean X̄: SG-01 ถึง SG-10, กลุ่มละ n=5)':
    'Subgroup Mean Chart (X̄: SG-01 to SG-10, n=5 per subgroup)',
  'คำถามวินิจฉัยผลจากข้อมูล CTQ 50 ชิ้น (เกณฑ์ผ่าน ≥ 3 / 4 ข้อ)':
    'Diagnostic Quiz on 50-Part CTQ Data (Pass ≥ 3 / 4)',
  'ตอบถูก {0} / 4': 'Correct {0} / 4',
  'ตรวจคำตอบ Workshop Module 2': 'Check Module 2 Workshop Answers',
  'ซ่อนเฉลยวิธีคิดทีละขั้น': 'Hide Step-by-Step Solution',
  'ดูเฉลยวิธีคิดทีละขั้น': 'Show Step-by-Step Solution',
  '✓ ผ่านเกณฑ์ Workshop (≥ 3/4 ข้อ)!': '✓ Passed Workshop (≥ 3/4)!',
  'ลองทบทวนตัวเลขบน Dashboard อีกครั้งนะคะ': 'Review the Dashboard numbers and try again',
  'เฉลยวิธีคิดทีละขั้น (Step-by-step Engineering Solution)': 'Step-by-step Engineering Solution',
  'ขั้นที่ 1: คำนวณภาพรวมทั้งหมด (n = 50 ชิ้น) — ตัวอย่างว่าใช้ไม่ได้เพราะมี Special Cause':
    'Step 1: Overall Calculation (n = 50 parts) — Counter-example: invalid due to Special Cause',
  'x̄ = 20.0102 mm, s = 0.0356 mm → Z_USL = (20.10 − 20.0102)/0.0356 = +2.52 (หางบน 0.59%), Z_LSL = (19.90 − 20.0102)/0.0356 = −3.10 (หางล่าง 0.10%) → รวมหางบน 0.59% + หางล่าง 0.10% ≈ 0.68% (เมื่อคำนวณจากค่า Z เต็มไม่ปัดก่อนจะได้ ≈ 6,808 PPM)':
    'x̄ = 20.0102 mm, s = 0.0356 mm → Z_USL = (20.10 − 20.0102)/0.0356 = +2.52 (upper tail 0.59%), Z_LSL = (19.90 − 20.0102)/0.0356 = −3.10 (lower tail 0.10%) → total 0.59% + 0.10% ≈ 0.68% (unrounded Z yields ≈ 6,808 PPM)',
  '*หมายเหตุวิศวกรรม: ค่า 0.68% นี้เป็น “ตัวอย่างว่าใช้ไม่ได้” เนื่องจากชุดข้อมูล n=50 มี Special Cause (SG-09) และไม่เป็น Normal (Shapiro-Wilk p = 0.0005)':
    '*Engineering note: This 0.68% figure is a “counter-example” because the n=50 dataset contains Special Cause (SG-09) and is Non-Normal (Shapiro-Wilk p = 0.0005)',
  'ขั้นที่ 2: ชี้เป้า Special Cause ราย Subgroup (SG-01 ถึง SG-10)':
    'Step 2: Pinpoint Special Cause by Subgroup (SG-01 to SG-10)',
  'กลุ่ม SG-01 ถึง SG-08 และ SG-10 มีค่าเฉลี่ย X̄ เกาะอยู่ที่':
    'Subgroups SG-01 to SG-08 and SG-10 have X̄ clustered around',
  'แต่ที่เวลา 16:00 น. (': 'but at 16:00 (',
  ') ค่าเฉลี่ยพุ่งขึ้นไปถึง': ') the mean spikes to',
  'และพบชิ้นงานจริงทะลุ USL 2 ชิ้น (20.11, 20.12 mm)':
    'with 2 actual parts exceeding USL (20.11, 20.12 mm)',
  'ขั้นที่ 3: วิเคราะห์ Baseline ช่วงเสถียร (ตัด SG-09 ออก เหลือ n = 45 ชิ้น) & กฎ CLT':
    'Step 3: Stable Baseline Analysis (SG-09 excluded, n = 45) & CLT',
  'x̄ = 20.0009 mm, s = 0.0220 mm → Z_USL = +4.50, Z_LSL = −4.58 → คาดการณ์ของเสียสองด้าน ≈ 5.8 PPM (0.0006%) (ค่าประมาณจากแบบจำลอง Normal, n=45, คำนวณจากค่า Z ไม่ปัดก่อน: หางบน 3.4 PPM + หางล่าง 2.3 PPM) • Standard Error: σ_x̄ = s / √5 = 0.0220 / 2.2361 = 0.0099 mm':
    'x̄ = 20.0009 mm, s = 0.0220 mm → Z_USL = +4.50, Z_LSL = −4.58 → predicted two-sided OOS ≈ 5.8 PPM (0.0006%) (Normal model estimate, n=45, unrounded Z: upper tail 3.4 PPM + lower tail 2.3 PPM) • Standard Error: σ_x̄ = s / √5 = 0.0220 / 2.2361 = 0.0099 mm',
  'ขั้นที่ 4: คำนวณพารามิเตอร์ Attribute (Binomial & Poisson จาก n = 50 ชิ้น)':
    'Step 4: Attribute Parameters (Binomial & Poisson from n = 50 parts)',

  // Module2Visuals.tsx
  'รู้ระดับความแปรปรวน = ทำนายความเสี่ยงของเสียได้ล่วงหน้า':
    'Knowing variation level = predicting defect risk in advance',
  'ขนาดรูเจาะ CNC Bore Diameter (mm) → พื้นที่ใต้โค้งนอก USL = โอกาสเกิดของเสีย':
    'CNC Bore Diameter (mm) → Area under curve beyond USL = Defect probability',
  'แรงสั่นสะเทือนตามธรรมชาติ': 'Natural machine vibration',
  'Spindle / Bearing ปกติ': 'Normal spindle / bearing',
  'อุณหภูมิห้องแกว่งเล็กน้อย': 'Minor room temperature drift',
  '±0.5 °C ตลอดกะทำงาน': '±0.5 °C across the shift',
  'ความแข็งวัตถุดิบใน Spec': 'Raw material hardness within Spec',
  'ความต่างระดับจุลภาคใน Lot': 'Micro-variation within lot',
  'ความละเอียดการอ่านค่า': 'Measurement resolution',
  'Gauge Repeatability ปกติ': 'Normal gauge repeatability',
  'แกว่งตัวสม่ำเสมอในกรอบธรรมชาติ — คาดเดาขอบเขตผลลัพธ์ได้ (Predictable)':
    'Fluctuates consistently within natural limits — predictable outcome',
  'เทียบ 2 กราฟแยกช่อง': 'Compare Both Charts',
  'เฉพาะ Special Cause': 'Special Cause Only',
  'เฉพาะ Tampering (ปรับมั่ว)': 'Tampering Only',
  '1. Special Cause Signal (มีดกลึงบิ่น / ตั้ง Offset ผิด)':
    '1. Special Cause Signal (Chipped insert / Wrong offset)',
  '🚨 จุดทะลุ UCL ชัดเจน → หยุดหา Root Cause':
    '🚨 Point clearly above UCL → Stop & find Root Cause',
  '2. Tampering Chaos (ปรับตั้งเครื่องชดเชยทุกชิ้น)':
    '2. Tampering Chaos (Over-adjusting every part)',
  '⚠️ แกว่งกว้างขึ้น (Variance 2 เท่า / SD ≈ 1.41×)':
    '⚠️ Wider swing (2× Variance / SD ≈ 1.41×)',
  'ชิ้นงานจริงดี (In Spec / In Control) แต่ระบบตรวจวัดหรือกราฟเตือนว่า "ไม่ผ่าน" ทำให้เสียต้นทุนคัดแยกหรือหยุดเครื่องโดยไม่จำเป็น':
    'Part is actually good (In Spec / In Control), but inspection or chart flags "Fail", wasting sorting/downtime cost',
  'ชิ้นงานจริงเสียหรือกระบวนการเลื่อน (Out of Spec / Shift) แต่ตรวจว่า "ผ่าน" ทำให้ของเสียหลุดไปหาลูกค้า อันตรายที่สุด!':
    'Part is actually defective or process shifted (Out of Spec / Shift), but passes inspection and escapes to customer — most dangerous!',
  'ชิ้นงานจริงดี และผลการตรวจตัดสินว่า "ผ่าน" อย่างถูกต้อง':
    'Part is actually good and correctly judged "Pass"',
  'ชิ้นงานจริงเสีย และระบบตรวจจับได้ว่า "ไม่ผ่าน" ทันท่วงที':
    'Part is actually defective and caught as "Fail" in time',
  'ตารางความเสี่ยงการตรวจสอบ 2×2 (Inspection Risk Matrix)':
    '2×2 Inspection Risk Matrix',
  'คลิกช่องเพื่อดูคำอธิบาย': 'Click a cell for details',
  'สภาพจริง \\ ผลตรวจ': 'Actual \\ Decision',
  'ตัดสินว่า “ผ่าน (Pass)”': 'Judged “Pass”',
  'ตัดสินว่า “ตก (Fail)”': 'Judged “Fail”',
  'ของจริง “ดี” (True Good)': 'True Good',
  'ความเชื่อมั่น (1 − α)': 'Confidence (1 − α)',
  'Type I: ทิ้งของดี / หยุดเครื่องฟรี': 'Type I: Scrap good / Unnecessary stop',
  'ของจริง “เสีย” (True Defect)': 'True Defect',
  'Type II: ของเสียหลุดไปลูกค้า!': 'Type II: Defects escape to customer!',
  'อำนาจตรวจจับ (1 − β)': 'Detection Power (1 − β)',
  'ภาพชิ้นงานถูกดึงจนขาดสองท่อน': 'Illustration of a part pulled until it snaps in two',
  'ภาพสายพานลำเลียงชิ้นงานจำนวนมากผ่านจุดตรวจ':
    'Illustration of a high-speed conveyor moving many parts past inspection',
  'ภาพดวงตาล้าตรวจชิ้นงานซ้ำ ๆ': 'Illustration of tired eyes inspecting parts repeatedly',
  'ดึงจนขาด': 'Pulled to break',
  'ใช้แล้วไม่เหลือขาย': 'Destroyed — none left to ship',
  'ไหลเร็ว วัดไม่ทัน': 'Too fast to measure all',
  'CMM วัดช้า · ต้นทุนสูง': 'CMM slow · High cost',
  'ตาล้า ของเสียหลุดรอด': 'Eye fatigue · Defects escape',
  'Destructive Testing (การทดสอบทำลายชิ้นงาน)': 'Destructive Testing',
  'ตรวจ 100% ไม่ได้เด็ดขาด': '100% inspection impossible',
  'เช่น ทดสอบดึงขาด (Tensile Pull Test), ผ่าเช็ครอยเชื่อมทะลุ, หรือกระแทกแตกหัก หากตรวจทุกชิ้นจะไม่มีสินค้าส่งลูกค้า':
    'E.g., Tensile Pull Test, weld cross-section, or impact test — inspecting 100% leaves zero parts to ship',
  'High Speed & Cost (ความเร็วและต้นทุนการวัด)': 'High Speed & Cost',
  '10,000 ชิ้น/ชม.': '10,000 parts/hr',
  'สายการผลิตความเร็วสูงไม่สามารถใช้ CMM หรือ Micrometer วัดละเอียดทุกชิ้นได้ทันเวลาและคุ้มต้นทุน':
    'High-speed lines cannot measure every part with CMM or Micrometer in time and cost-effectively',
  '100% Inspection Fatigue (ความล้าจากการตรวจ 100%)': '100% Inspection Fatigue',
  'จับได้เพียง ~80–85%*': 'Catches only ~80–85%*',
  'พนักงานตรวจด้วยสายตาซ้ำๆ เกิดความล้า ทำให้ของเสียยังหลุดรอด (*ค่าประมาณเพื่อการสอน ไม่ใช่ค่ามาตรฐานจากงานวิจัย)':
    'Human visual inspectors suffer fatigue, letting defects escape (*illustrative teaching estimate, not a research standard)',
  '3 เหตุผลหลักที่วิศวกรต้องใช้การสุ่มตัวอย่าง (Why Sampling?)':
    '3 Key Reasons Engineers Use Sampling (Why Sampling?)',
  '✓ สุ่มแบบตัวแทนที่ดี (Random)': '✓ Good Representative (Random)',
  '⚠️ สุ่มเฉพาะผิวบน (Biased)': '⚠️ Top-Layer Only (Biased)',
  'หยิบแต่ชั้นบน': 'Top layer only',
  'สุ่มกระจายทั่วถัง': 'Sampled throughout bin',
  '❌ เกิด Bias (เพิ่ม n ก็ไม่หาย!)': '❌ Biased (more n will not fix!)',
  '✓ x̄ เป็นตัวแทนที่ดีของ μ': '✓ x̄ represents μ well',
  'แผนผังเลือกการแจกแจงความน่าจะเป็นสู่ Control Chart':
    'Distribution-to-Control-Chart Selection Map',
  'ข้อมูลคุณภาพ': 'Quality Data',
  'วัดค่าต่อเนื่อง (mm, g, N·m)': 'Continuous measurement (mm, g, N·m)',
  'นับชิ้นเสีย Pass/Fail (Defective)': 'Count Pass/Fail units (Defective)',
  'นับจุดตำหนิต่อหน่วย (Defects)': 'Count defects per unit (Defects)',
  'ช่วง ±{0}σ ครอบคลุม {1} เปอร์เซ็นต์ของข้อมูล': 'Range ±{0}σ covers {1}% of data',
  'หางนอก ±6σ (สองข้างรวม) ≈ 0.002 ppm · ประมาณ 2 ใน 1 พันล้านชิ้น':
    'Tails beyond ±6σ (two-sided) ≈ 0.002 ppm · ~2 in 1 billion parts',
  'ตรงเป้า (μ₀, σ₀)': 'On Target (μ₀, σ₀)',
  'Shifted Mean (μ เลื่อน +1σ)': 'Shifted Mean (μ shifted +1σ)',
  'Widened Sigma (σ กว้างขึ้น)': 'Widened Sigma (σ widened)',
  '1. Bore Diameter (เกาะเส้นตรง)': '1. Bore Diameter (Follows straight line)',
  'ข้อมูลตัวอย่างสมมติเพื่อการสอน ไม่ใช่ผลจาก Workshop':
    'Illustrative teaching data, not Workshop results',
  'ค่าข้อมูลที่วัดได้ (Sample Quantile)': 'Measured Data (Sample Quantile)',
  'ยังไม่พบหลักฐานว่าไม่ปกติ': 'No evidence of non-normality',
  'ผลตรวจ (p = 0.42):': 'Test result (p = 0.42):',
  'ยังไม่พบหลักฐานว่าไม่ปกติ (ใช้สูตร Z / Cpk(AIAG) มาตรฐานได้เมื่อกระบวนการเสถียร)':
    'No evidence of non-normality (standard Z / Cpk(AIAG) formulas valid when stable)',
  '2. Flatness (ความเรียบผิว — เบ้ขวา)': '2. Flatness (Right-skewed)',
  'จุดโค้งหนีเส้นตรง (Non-Normal / Skewed)': 'Points curve away from line (Non-Normal / Skewed)',
  'ผลตรวจ Flatness (p < 0.005):': 'Flatness test (p < 0.005):',
  'ข้อมูลไม่ปกติ ห้ามใช้ตาราง Z แบบ Normal ตรงๆ!':
    'Non-Normal data — do not apply Normal Z-table directly!',
  'Binomial Distribution (n = 20 ชิ้น, p = 0.05)': 'Binomial Distribution (n = 20 parts, p = 0.05)',
  'ข้อคิดหน้างาน:': 'Shop-Floor Insight:',
  'แม้ล็อตมีของเสีย 5% แต่ถ้าสุ่มตรวจแค่ 20 ชิ้น มีโอกาสสูงถึง':
    'Even with 5% defects in a lot, sampling only 20 parts has a high',
  'ที่จะไม่เจอของเสียเลย (X = 0)!': 'chance of finding zero defects (X = 0)!',
  '0 จุด': '0 pts',
  '1 จุด': '1 pt',
  '2 จุด': '2 pts',
  '≥3 จุด': '≥3 pts',
  'Poisson Distribution (λ = 0.5 จุดตำหนิ/ชิ้น)': 'Poisson Distribution (λ = 0.5 defects/unit)',
  'พื้นที่ตรวจสอบ 1 หน่วย (เช่น แผง PCB / ผิวชิ้นงาน)':
    '1 inspection unit (e.g., PCB panel / part surface)',
  'นับจำนวนจุดตำหนิ (Defects per Unit)': 'Count Defects per Unit',
  'โอกาสไร้ตำหนิ': 'Zero-defect probability',
  '• โอกาสพบตั้งแต่ 2 จุดขึ้นไป': '• Probability of ≥ 2 defects',
  'กระบวนการสร้าง Sampling Distribution of the Mean (X̄)':
    'Building the Sampling Distribution of the Mean (X̄)',
  'หาค่าเฉลี่ย': 'Compute mean',
  'พล็อตกราฟของค่าเฉลี่ย X̄': 'Plot the distribution of X̄',
  'ฮิสโตแกรมของ': 'Histogram of',
  'แคบและสมมาตรกว่าข้อมูลรายชิ้น': 'is narrower and more symmetric than individual data',
  '1. Right-Skewed (เบ้ขวา)': '1. Right-Skewed',
  'เช่น Flatness, Roughness, Cycle Time': 'E.g., Flatness, Roughness, Cycle Time',
  '2. Uniform (แบนราบ)': '2. Uniform (Flat)',
  'โอกาสเกิดเท่ากันทุกค่าในช่วงสเปก': 'Equal probability across the range',
  '3. Bimodal (2 ยอด)': '3. Bimodal (2 Peaks)',
  'เช่น ผสมชิ้นงานจาก 2 เครื่องจักร/กะ': 'E.g., mixed parts from 2 machines/shifts',
  'Central Limit Theorem (CLT): 3 ประชากรตั้งต้น → ลู่เข้าสู่ Normal (500 Subgroups, Seed คงที่)':
    'Central Limit Theorem (CLT): 3 Raw Populations → Converging to Normal (500 Subgroups, Fixed Seed)',
  'คำนวณจากการสุ่มจริง 500 กลุ่มย่อย: เมื่อเพิ่มขนาดกลุ่มตัวอย่าง':
    'Computed from 500 simulated subgroups: as sample size increases',
  'ทุกการแจกแจงของ X̄ จะบีบแคบลงและลู่เข้าสู่โค้งปกติ':
    'every X̄ distribution narrows and converges to a Normal curve',
  '⏳ กำลังจำลอง n = 1 → 30...': '⏳ Simulating n = 1 → 30...',
  '▶ เล่น Animation (n = 1 → 30)': '▶ Play Animation (n = 1 → 30)',
  'สรุป CLT (กำลังดู n = {0}):': 'CLT Summary (viewing n = {0}):',
  'ที่ n = 1 กราฟยังคงรูปร่างดิบของประชากรเดิม (เบ้ขวา / แบนราบ / 2 ยอด)':
    'At n = 1, the histogram retains the raw population shape (Skewed / Uniform / Bimodal)',
  'ที่ n = 5 (ขนาดกลุ่มย่อยมาตรฐานโรงงาน) ทั้ง 3 กราฟเริ่มสมมาตรเข้าใกล้โค้งปกติ (เส้นสีทอง)':
    'At n = 5 (standard factory subgroup size), all 3 curves become symmetric and approach Normal (gold curve)',
  'ที่ n = {0} การแจกแจงของค่าเฉลี่ย X̄ ลู่เข้าสู่ Normal Distribution และบีบแคบลงตาม σ/√{0}':
    'At n = {0}, the distribution of X̄ converges to Normal and narrows by σ/√{0}',
  'ตัวหารความแคบ √{0} = {1}×': 'Narrowing divisor √{0} = {1}×',
  'โค้งชิ้นงานเดี่ยว (σ) vs โค้งค่าเฉลี่ยกลุ่มย่อย (σ_x̄ = σ/√n)':
    'Individual Curve (σ) vs Subgroup Mean Curve (σ_x̄ = σ/√n)',
  '⏳ กำลังเล่น...': '⏳ Playing...',
  '▶ Animation': '▶ Animation',
  'LSL (ชิ้นเดี่ยว)': 'LSL (Individual)',
  'USL (ชิ้นเดี่ยว)': 'USL (Individual)',
  'ชิ้นงานเดี่ยว X (กว้าง σ)': 'Individual X (spread σ)',
  'คำเตือนสำคัญ:': 'Critical Warning:',
  'ห้ามนำเส้น USL / LSL ของชิ้นงานเดี่ยวมาตีบนกราฟ X̄ เด็ดขาด! เพราะแม้จุด X̄ อยู่ในสเปก แต่หางของชิ้นงานเดี่ยว (เส้นประสีเทา) อาจทะลุ USL/LSL ไปแล้ว':
    'Never plot individual USL / LSL on an X̄ chart! Even if X̄ is inside spec, individual part tails (gray dashed curve) may already exceed USL/LSL',
  '3 เสาหลักทำไมโรงงานนิยม Subgroup n = 5 (2.24 SE vs 1.00 SE)':
    '3 Pillars: Why Factories Prefer Subgroup n = 5 (2.24 SE vs 1.00 SE)',
  '1. CLT ทำงาน:': '1. CLT Works:',
  'n = 4–5 เพียงพอให้ X̄ เข้าใกล้โค้งปกติ ใช้กฎ ±3σ_x̄ ได้':
    'n = 4–5 is enough for X̄ to approach Normal so ±3σ_x̄ rules apply',
  'Mean เลื่อน 1σ รายชิ้น = 2.24 SE บนกราฟ X̄':
    'A 1σ individual mean shift = 2.24 SE on the X̄ chart',
  '3. ปฏิบัติง่าย:': '3. Easy in Practice:',
  'หาร 5 คำนวณหน้างานง่าย และ n ≥ 4 เพียงพอให้ CLT ทำงาน':
    'Dividing by 5 is easy on the shop floor, and n ≥ 4 suffices for CLT',
  'μ₀ (เป้าหมายเดิม)': 'μ₀ (Original Target)',
  'μ₁ = μ₀ + 1σ (เลื่อน 1σ)': 'μ₁ = μ₀ + 1σ (+1σ Shift)',
  'รายชิ้น (σ = ระยะ Shift = 1.00 SE)': 'Individual (σ = Shift = 1.00 SE)',
  'หลักการทางสถิติ:': 'Statistical Principle:',
  'ค่าเฉลี่ยเลื่อน 1σ (ชิ้นเดี่ยว) = ห่างเส้นกลาง':
    'A 1σ mean shift (individual) = distance from centerline',
  'บนกราฟรายชิ้น แต่': 'on an individual chart, vs',
  'บนกราฟ X̄ (n=5) · SE = σ/√n': 'on an X̄ chart (n=5) · SE = σ/√n',
  '1. ภาพรวม Mean/SD': '1. Mean/SD Overview',
  'เมื่อรวม SG-09 (n=50) ค่าเฉลี่ยถูกดึงขึ้นเป็น 20.0102 mm และ SD กว้างถึง 0.0356 mm แต่เมื่อแยก SG-09 ออก (Baseline n=45) ค่าเฉลี่ยอยู่ที่ 20.0009 mm (ตรงเป้า 20.00) และ SD ลดลงเหลือเพียง 0.0220 mm':
    'With SG-09 included (n=50), mean is pulled up to 20.0102 mm and SD widens to 0.0356 mm. Removing SG-09 (Baseline n=45) restores mean to 20.0009 mm (on 20.00 target) and reduces SD to 0.0220 mm',
  '2. สัญญาณ Special Cause SG-09': '2. Special Cause Signal (SG-09)',
  'เวลา 16:00 น. (SG-09) ค่าเฉลี่ยกลุ่มย่อยพุ่งไปที่ 20.094 mm (ห่างเป้า +0.094 mm หรือ ≈ +9.4 เท่าของ Standard Error 0.0099 mm) พร้อมพบชิ้นงานจริงทะลุ USL 2 ชิ้น (20.11, 20.12 mm) และ Visual Fail 4 ชิ้น':
    'At 16:00 (SG-09), subgroup mean spikes to 20.094 mm (+0.094 mm from target, ≈ +9.4× Standard Error 0.0099 mm), with 2 parts exceeding USL (20.11, 20.12 mm) and 4 Visual Fails',
  '3. ค่าทำนาย OOS (กับดัก n=50)': '3. Predicted OOS (n=50 Trap)',
  'การนำข้อมูล n=50 ที่มี Special Cause ไปคำนวณ Z (+2.52 / -3.10) ได้ OOS = 0.68% (≈ 6,808 PPM) ซึ่งเป็น "ตัวอย่างว่าใช้ไม่ได้" เพราะกระบวนการไม่เสถียรและไม่เป็นการแจกแจงปกติ (Shapiro-Wilk p = 0.0005)':
    'Computing Z (+2.52 / -3.10) on unstable n=50 data gives OOS = 0.68% (≈ 6,808 PPM) — a "counter-example" because the process is unstable and non-normal (Shapiro-Wilk p = 0.0005)',
  '4. Baseline n=45 (ช่วงเสถียร)': '4. Baseline n=45 (Stable Period)',
  'เฉพาะช่วงเสถียร n=45 (Shapiro-Wilk p = 0.26) ได้ Z_USL = +4.50 และ Z_LSL = -4.58 คาดการณ์ของเสียสองด้านรวม ≈ 5.8 PPM (0.0006%) (ค่าประมาณจากแบบจำลอง Normal, n=45) และ Standard Error σ_x̄ = 0.0099 mm':
    'In the stable n=45 baseline (Shapiro-Wilk p = 0.26), Z_USL = +4.50 and Z_LSL = -4.58 give predicted two-sided OOS ≈ 5.8 PPM (0.0006%) (Normal model estimate, n=45) and Standard Error σ_x̄ = 0.0099 mm',
  '5. สรุปมาตรการทางวิศวกรรม': '5. Engineering Action Summary',
  'ห้ามปรับรื้อระบบเครื่องจักรทั้งหมดเพราะเห็น SD 0.0356 mm ในชุดรวม 50 ชิ้น! สิ่งที่ต้องทำคือสืบสวนหาสาเหตุเฉพาะจุด (Root Cause) ของ SG-09 เวลา 16:00 น. และใช้กราฟ X̄-R คุมไม่ให้เกิดซ้ำ':
    'Do not overhaul the entire machine just because combined SD is 0.0356 mm! Investigate the specific Root Cause of SG-09 at 16:00 and use an X̄-R chart to prevent recurrence',
  'แผนภาพเฉลยเชิงวิศวกรรม: เปรียบเทียบ All Data (n=50) vs Baseline (n=45)':
    'Engineering Solution Diagram: All Data (n=50) vs Baseline (n=45)',
  'แยกผลกระทบของ Special Cause (SG-09) ก่อนประเมินสมรรถนะกระบวนการ':
    'Isolate Special Cause (SG-09) impact before evaluating process capability',
  'ตัวชี้วัดทางสถิติ': 'Statistical Metric',
  'รวมทั้งหมด (All n = 50)': 'All Data (n = 50)',
  'ช่วงเสถียร (Baseline n = 45)': 'Stable Baseline (n = 45)',
  'สถานะเสถียรภาพ & Normality': 'Stability & Normality Status',
  '❌ มี Special Cause': '❌ Special Cause',
  '✓ เสถียร (ตัด SG-09) • p = 0.26 (ปกติ)': '✓ Stable (SG-09 removed) • p = 0.26 (Normal)',
  '❌ ตัวอย่างว่าใช้ไม่ได้ (ข้อมูลมี Special Cause SG-09 ห้ามนำมาทำนาย Capability)':
    '❌ Counter-example: invalid (contains Special Cause SG-09; do not predict Capability)',
  '0.0099 mm (SG-09 ห่างถึง +9.4σ_x̄)': '0.0099 mm (SG-09 is +9.4σ_x̄ away)',
  'กราฟ Subgroup Mean (X̄: SG-01 ถึง SG-10)': 'Subgroup Mean Chart (X̄: SG-01 to SG-10)',
  'จุด': 'Point',
  'SG-09 (16:00 น.)': 'SG-09 (16:00)',
  'พุ่งขึ้นไปที่': 'spikes to',
  'ขณะที่กลุ่มอื่นเกาะอยู่ที่ 19.994–20.004 mm': 'while other subgroups cluster at 19.994–20.004 mm',

  // AssetViewer.tsx — 14 AST-M2-* captions
  'จากความแปรปรวนของขนาดชิ้นงาน (Histogram) สู่โค้งความน่าจะเป็น (Probability Curve)':
    'From part dimension variation (Histogram) to Probability Curve',
  'Common Cause Variation: ความแปรปรวนตามธรรมชาติที่แกว่งตัวสม่ำเสมอในกรอบควบคุม':
    'Common Cause Variation: natural variation fluctuating consistently within control limits',
  'เปรียบเทียบสัญญาณ Special Cause (Spike/Shift) กับผลเสียของการปรับเครื่องมั่ว (Tampering)':
    'Comparing Special Cause signals (Spike/Shift) vs the harm of Tampering (over-adjustment)',
  'เมทริกซ์ความเสี่ยงการตรวจสอบ 2×2: False Alarm (Type I - α) ปะทะ Escape (Type II - β)':
    '2×2 Inspection Risk Matrix: False Alarm (Type I - α) vs Escape (Type II - β)',
  '3 เหตุผลหลักที่ต้องสุ่มตัวอย่าง: การทดสอบทำลายสภาพ, ความเร็ว/ต้นทุน และความล้าจากการตรวจ 100%':
    '3 key reasons for sampling: destructive testing, speed/cost, and 100% inspection fatigue',
  'เปรียบเทียบการสุ่มตัวอย่างที่เป็นตัวแทนที่ดีของประชากร กับการสุ่มเฉพาะผิวบนที่เกิดความเอนเอียง (Bias)':
    'Comparing representative random sampling vs biased top-layer-only sampling',
  'แผนผังเชื่อมโยงการแจกแจง Normal, Binomial และ Poisson สู่การเลือก Control Chart':
    'Roadmap linking Normal, Binomial, and Poisson distributions to Control Chart selection',
  'การแจกแจงปกติ (Normal Distribution): สมมาตรที่ Mean = Median = Mode และพื้นที่ ±1σ, ±2σ, ±3σ และ ±6σ':
    'Normal Distribution: symmetric at Mean = Median = Mode with ±1σ, ±2σ, ±3σ, and ±6σ areas',
  'การตรวจสอบ Normality ด้วย Q-Q Plot และ p-value เปรียบเทียบข้อมูลเกาะเส้นตรงกับข้อมูลเบ้ขวา (Flatness)':
    'Checking Normality with Q-Q Plot and p-value: straight-line data vs right-skewed Flatness',
  'การสุ่มกลุ่มย่อย n = 5 ชิ้นเพื่อคำนวณค่าเฉลี่ย X̄ และสร้าง Sampling Distribution of the Mean':
    'Sampling subgroups of n = 5 parts to compute X̄ and build the Sampling Distribution of the Mean',
  'ทฤษฎีบทขีดจำกัดกลาง (CLT): เมื่อ n ใหญ่พอ การแจกแจงของค่าเฉลี่ย X̄ จะเข้าใกล้ Normal (n = 1 → 5 → 30)':
    'Central Limit Theorem (CLT): as n grows, the distribution of X̄ approaches Normal (n = 1 → 5 → 30)',
  'เปรียบเทียบความกว้างโค้งชิ้นงานเดี่ยว (σ) กับโค้งค่าเฉลี่ยกลุ่มย่อย (σ/√n) และคำเตือนห้ามนำ USL/LSL มาเทียบกับ X̄':
    'Individual curve (σ) vs subgroup mean curve (σ/√n), and why USL/LSL must never be compared to X̄',
  'การเปรียบเทียบระยะการเลื่อนของค่าเฉลี่ย 1σ บนกราฟรายชิ้น (1.00 SE) กับกราฟ X̄ เมื่อ n = 5 (2.24 SE)':
    'Comparing a 1σ mean shift on an individual chart (1.00 SE) vs an X̄ chart at n = 5 (2.24 SE)',
  'แผนภาพสรุปผลเฉลย Workshop: เปรียบเทียบข้อมูลทั้งหมด (n = 50) กับช่วงเสถียรหลังตัด SG-09 (n = 45)':
    'Workshop Solution Summary: comparing All Data (n = 50) vs Stable Baseline after removing SG-09 (n = 45)',
};
