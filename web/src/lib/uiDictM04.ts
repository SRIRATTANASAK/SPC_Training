export const UI_DICT_M04: Record<string, string> = {
  // AssetViewer.tsx — MODULE4_VISUAL_MAP captions
  'Stable ≠ Capable: กระบวนการที่นิ่งแต่อาจยังไม่เข้าสเปก':
    'Stable ≠ Capable: A stable process may still fail to meet specifications',
  'Voice of Process (VOP): ความกว้างธรรมชาติ ±3σ = 6σ':
    'Voice of Process (VOP): Natural spread ±3σ = 6σ',
  'Voice of Customer (VOC): ขอบเขต LSL – Target – USL':
    'Voice of Customer (VOC): LSL – Target – USL boundaries',
  'VOP vs VOC 4-Quadrant Matrix: สถานะเสถียร × ความสามารถ':
    'VOP vs VOC 4-Quadrant Matrix: Stability × Capability',
  'Goalpost vs Taguchi Loss: ขั้นบันได 0/1 เทียบพาราโบลาขาดทุนรอบ Target':
    'Goalpost vs Taguchi Loss: 0/1 step vs parabolic loss around Target',
  'Bilateral vs Unilateral: 2 ด้านใช้ Cp+Cpk(AIAG) · ด้านเดียวใช้ Cpl หรือ Cpu':
    'Bilateral vs Unilateral: 2-sided uses Cp+Cpk(AIAG) · 1-sided uses Cpl or Cpu',
  'Normal Distribution เส้นเดียว: VOC (USL/LSL) · VOP (μ±3σ) · ±6σ และ UCL/LCL ของค่าเฉลี่ยกลุ่มที่แคบกว่า √n เท่า':
    'Single Normal Distribution: VOC (USL/LSL) · VOP (μ±3σ) · ±6σ and subgroup-mean UCL/LCL narrower by √n',
  'Cp (Potential Capability): วัดเฉพาะความกว้างไม่สนจุดกึ่งกลาง':
    'Cp (Potential Capability): Measures spread width only, ignoring center',
  'จำลองผลของจุดกึ่งกลางต่อค่า Cpk(AIAG) = min(Cpl, Cpu)':
    'Simulate the effect of centering on Cpk(AIAG) = min(Cpl, Cpu)',
  'นิยามดัชนี Cp / Cpk(AIAG) / Pp / Cpk(JEDEC): within-sample เทียบ total variation และสูตรสำหรับข้อมูลไม่ปกติ':
    'Definitions of Cp / Cpk(AIAG) / Pp / Cpk(JEDEC): within-sample vs total variation and non-normal formulas',
  'เปรียบเทียบ σ̂_within (R̄/d₂) กับ s_overall (SD รวมทุกจุด)':
    'Comparing σ̂_within (R̄/d₂) vs s_overall (overall SD across all points)',
  'Pp & Cpk(JEDEC) วินิจฉัย 3 เคส: Cpk(AIAG)≈Cpk(JEDEC) · Cpk(AIAG)>>Cpk(JEDEC) · Cp>>Cpk(AIAG)':
    'Pp & Cpk(JEDEC) 3-Case Diagnosis: Cpk(AIAG)≈Cpk(JEDEC) · Cpk(AIAG)>>Cpk(JEDEC) · Cp>>Cpk(AIAG)',
  'Capability → PPM บันได 6 ขั้น: 0.67 ถึง 2.00 (รวมขั้น 1.50 → 6.8 PPM)':
    'Capability → PPM 6-Step Ladder: 0.67 to 2.00 (including 1.50 → 6.8 PPM)',
  'แอนิเมชันการคำนวณ Cp, Cpk(AIAG), Pp, Cpk(JEDEC) ทีละ 6 ขั้นตอน':
    'Step-by-step animation calculating Cp, Cpk(AIAG), Pp, and Cpk(JEDEC) in 6 steps',
  '3 ด่านก่อนอ้าง Capability: MSA ผ่าน (%GRR ≤ 10%, ndc ≥ 5) → แผนภูมิเสถียร → ข้อมูลปกติ':
    '3 Gates Before Claiming Capability: MSA Pass (%GRR ≤ 10%, ndc ≥ 5) → Stable Chart → Normal Data',
  '%GRR ≤ 10% และ ndc ≥ 5': '%GRR ≤ 10% and ndc ≥ 5',
  'ตารางเกณฑ์ของโรงงาน: Cpk(AIAG) ≥ 1.67 · Cpk(JEDEC) ≥ 1.50':
    'Factory Criteria Table: Cpk(AIAG) ≥ 1.67 · Cpk(JEDEC) ≥ 1.50',
  'ข้อกำหนดหลักของมาตรฐาน JEDEC JESD557C':
    'Key Requirements of the JEDEC JESD557C Standard',
  'Cpk(AIAG) vs Cpk(JEDEC): นิยาม σ (R̄/d₂ เทียบ SD ข้อมูลดิบ)':
    'Cpk(AIAG) vs Cpk(JEDEC): σ definitions (R̄/d₂ vs overall raw-data SD)',
  'แอนิเมชันเฉลย Workshop: เปรียบเทียบก่อนและหลังตัด SG-07':
    'Workshop Solution Animation: Comparing before and after removing out-of-control subgroups',

  // Batch2Layouts.tsx — Module 4 helpers & QUADRANT_EXTRA
  'หมายเหตุ': 'Note',
  'นิ่งและเข้าสเปก — คุมด้วย SPC ปกติ': 'Stable and in-spec — maintain with routine SPC',
  'นิ่งแต่สเปกแคบกว่า 6σ — ต้องลด Variation หรือปรับ Center': 'Stable, but Spec is narrower than 6σ — reduce variation or re-center',
  'ยังเข้าสเปกแต่แกว่งไม่นิ่ง — ต้องกำจัด Special Cause ก่อน': 'Still in-spec but unstable — eliminate Special Causes first',
  'ทั้งไม่นิ่งและหลุดสเปก — หยุดและ Containment ทันที': 'Both unstable and out-of-spec — stop and contain immediately',
  '1. Stable + Capable (เป้าหมาย)': '1. Stable + Capable (Target)',
  '4. Unstable + Incapable (วิกฤต)': '4. Unstable + Incapable (Critical)',

  // Module4Visuals.tsx
  'Stable แต่ Not Capable': 'Stable but Not Capable',
  'VOP กว้างเกิน VOC': 'VOP wider than VOC',
  'กระบวนการนิ่ง (In Control) แต่ความแปรปรวนกว้างเกินสเปก จึงยังมีของเสียหลุดออกนอก USL/LSL':
    'Process is stable (In Control), but variation is wider than Spec, so defects still fall outside USL/LSL.',
  'Stable และ Capable': 'Stable and Capable',
  'VOP อยู่สบายใน VOC': 'VOP fits comfortably in VOC',
  'กระบวนการนิ่งและแคบพอ ชิ้นงานทั้งหมดอยู่ภายในขอบเขตสเปกอย่างปลอดภัย':
    'Process is stable and narrow enough; all parts stay safely inside the specification limits.',
  'Voice of Process (VOP): เสียงจากกระบวนการจริง (±3σ = 6σ)':
    'Voice of Process (VOP): True process voice (±3σ = 6σ)',
  'ความกว้างธรรมชาติ = 6σ (99.73%)': 'Natural spread = 6σ (99.73%)',
  'Voice of Customer (VOC): ขอบเขตที่ลูกค้ายอมรับได้ (LSL – Target – USL)':
    'Voice of Customer (VOC): Customer-accepted boundaries (LSL – Target – USL)',
  'Stable + Capable (เป้าหมาย)': 'Stable + Capable (Target)',
  'Unstable + Incapable (วิกฤต)': 'Unstable + Incapable (Critical)',
  'Cp = (USL − LSL) / 6σ̂ — วัดเฉพาะ "ความกว้าง" (ไม่สนจุดกึ่งกลาง)':
    'Cp = (USL − LSL) / 6σ̂ — measures spread width only (ignores center)',
  'กราฟ Cp: ความกว้างสเปก VOC (USL − LSL) เทียบความกว้างกระบวนการ VOP (6σ̂)':
    'Cp chart: Spec width VOC (USL − LSL) vs process spread VOP (6σ̂)',
  'VOC = USL − LSL (ความกว้างสเปก · ตัวตั้ง)': 'VOC = USL − LSL (Spec width · numerator)',
  '(ความกว้างกระบวนการ · ตัวหาร)': '(Process spread · denominator)',
  'เส้นแดงตั้ง = ขอบสเปก LSL / USL (ขอบเขตที่ลูกค้ายอมรับ)':
    'Vertical red lines = Spec limits LSL / USL (customer-accepted bounds)',
  'เส้นแดงนอน = VOC = USL − LSL → ความกว้างสเปก (ตัวตั้ง)':
    'Horizontal red line = VOC = USL − LSL → Spec width (numerator)',
  'เส้นโค้งม่วง = การกระจายตัวจริงของข้อมูลจากกระบวนการ':
    'Purple curve = Actual distribution of process data',
  'เส้นม่วงนอน = VOP = 6σ̂ → ความกว้างกระบวนการ (ตัวหาร)':
    'Horizontal purple line = VOP = 6σ̂ → Process spread (denominator)',
  'Cp = แดง ÷ ม่วง — ถ้าสเปกกว้างกว่ากระบวนการ Cp จะมากกว่า 1':
    'Cp = Red ÷ Purple — if Spec is wider than process spread, Cp > 1',
  'จำลองผลของการเลื่อนจุดกึ่งกลาง (Off-Center) ต่อค่า Cpk(AIAG)':
    'Simulate the effect of off-centering on Cpk(AIAG)',
  'ค่าเฉลี่ย X̄ = {0}': 'Mean X̄ = {0}',
  'Cpl (ฝั่งซ้าย)': 'Cpl (Left side)',
  'Cpu (ฝั่งขวา)': 'Cpu (Right side)',
  'ตัวอย่าง σ within: วัดความกว้างภายในแต่ละกลุ่มย่อย แล้วเฉลี่ย':
    'σ within example: measures spread inside each subgroup, then averages',
  'ตัวอย่าง s overall: วัดความกว้างของข้อมูลทุกจุดรวมกัน รวมการเลื่อนระหว่างกลุ่ม':
    's overall example: measures spread of all points combined, including shifts between subgroups',
  'กลุ่ม {0}': 'Subgroup {0}',
  'วัดความกว้างภายในแต่ละกลุ่ม แล้วเฉลี่ย': 'Measure within-subgroup spread, then average',
  'วัดความกว้างของทุกจุดรวมกัน': 'Measure total spread of all points combined',
  'จุดที่ Engineer มักงง: σ̂_within (R̄/d2) vs s_overall (รวมทุกจุด)':
    'Common Confusion: σ̂_within (R̄/d2) vs s_overall (all points combined)',
  'สลับตัวอย่างข้อมูล: มีหรือไม่มี Shift ระหว่างกลุ่มย่อย':
    'Toggle example data: with or without Shift between subgroups',
  'จำลอง: มี Shift ระหว่างกลุ่ม': 'Simulate: Shift between subgroups',
  'จำลอง: ไม่มี Shift (นิ่ง)': 'Simulate: No Shift (Stable)',
  '1. σ̂_within = R̄ / d₂ (ใช้คำนวณ Cp, Cpk(AIAG))': '1. σ̂_within = R̄ / d₂ (used for Cp, Cpk(AIAG))',
  'วัดความแปรปรวน': 'Measures variation',
  '"ภายในแต่ละกลุ่มย่อย"': '"within each subgroup"',
  'เท่านั้น จึงสะท้อนศักยภาพที่ดีที่สุดของเครื่องจักร': 'only, reflecting the machine\'s best potential.',
  'σ̂_within ≈ 0.050 (คงที่แม้กลุ่มย่อยจะเลื่อน)': 'σ̂_within ≈ 0.050 (constant even when subgroups shift)',
  '2. s_overall = SD ของข้อมูลดิบทั้งหมด (ใช้คำนวณ Pp, Cpk(JEDEC))': '2. s_overall = Overall SD of all raw data (used for Pp, Cpk(JEDEC))',
  'รวมความแปรปรวน': 'Includes variation',
  '"ภายในกลุ่ม + ระหว่างกลุ่ม (Shift/Drift)"': '"within subgroups + between subgroups (Shift/Drift)"',
  'ที่ลูกค้าได้รับจริง': 'actually experienced by the customer.',
  's_overall ≈ 0.095 (ใหญ่ขึ้นเพราะมี Shift!)': 's_overall ≈ 0.095 (inflated by Shift!)',
  's_overall ≈ 0.052 (ใกล้เคียง σ̂_within)': 's_overall ≈ 0.052 (close to σ̂_within)',
  'ตัวอย่าง Cpk(AIAG) ใกล้เคียง Cpk(JEDEC): เส้นโค้งภายในกลุ่มและรวมทุกจุดกว้างเท่ากัน':
    'Cpk(AIAG) ≈ Cpk(JEDEC) example: within-subgroup and overall curves have equal width',
  'ตัวอย่าง Cpk(AIAG) มากกว่า Cpk(JEDEC): ค่าเฉลี่ยของกลุ่มเลื่อนไปมา ทำให้โค้งรวมกว้างกว่าโค้งภายในกลุ่ม':
    'Cpk(AIAG) >> Cpk(JEDEC) example: subgroup means drift, making the overall curve wider than within-subgroup',
  'ตัวอย่าง Cp มากกว่า Cpk(AIAG): โค้งแคบแต่ค่าเฉลี่ยเบี้ยวเข้าใกล้ USL':
    'Cp >> Cpk(AIAG) example: narrow curve but mean is skewed close to USL',
  'within แคบ (กลุ่มเลื่อน)': 'within is narrow (subgroups shift)',
  'overall กว้าง → Cpk(JEDEC) ต่ำ': 'overall is wide → Cpk(JEDEC) drops',
  'กึ่งกลางสเปก': 'Spec midpoint',
  'เบี้ยว': 'Off-center',
  'Cp 2.00 แต่ Cpk(AIAG) 0.67': 'Cp 2.00 but Cpk(AIAG) 0.67',
  'ข้อกำหนดโรงงาน: Cpk(AIAG) ใช้ σ̂_within ส่วน Cpk(JEDEC) ใช้ s_overall':
    'Factory convention: Cpk(AIAG) uses σ̂_within, while Cpk(JEDEC) uses s_overall',
  'กรณี Cpk(AIAG) ≈ Cpk(JEDEC)': 'Case: Cpk(AIAG) ≈ Cpk(JEDEC)',
  'กระบวนการเสถียร ไม่มี Shift/Drift ระหว่างกลุ่มย่อย — ใช้ Cpk(AIAG) รายงานได้มั่นใจ':
    'Process is stable with no between-subgroup Shift/Drift — Cpk(AIAG) can be reported confidently.',
  'กรณี Cpk(AIAG) >> Cpk(JEDEC)': 'Case: Cpk(AIAG) >> Cpk(JEDEC)',
  'เครื่องจักรดี (Cpk(AIAG) สูง) แต่มี Shift/Drift ระหว่างล็อตหรือกะ (Cpk(JEDEC) ต่ำ) — ต้องแก้ Special Cause ก่อน!':
    'Machine is good (high Cpk(AIAG)), but Shift/Drift exists across lots/shifts (low Cpk(JEDEC)) — fix Special Causes first!',
  'กรณี Cp >> Cpk(AIAG)': 'Case: Cp >> Cpk(AIAG)',
  'Cp 2.00 แต่ Cpk(AIAG) 0.67 — ความกว้างผ่าน แต่จุดกึ่งกลางเบี้ยว ต้องจัด Center กระบวนการก่อน':
    'Cp 2.00 but Cpk(AIAG) 0.67 — spread passes, but mean is off-center; re-center the process first.',
  'แอนิเมชันการคำนวณทีละขั้นตอน (n = 5, d₂ = 2.326)':
    'Step-by-step Calculation Animation (n = 5, d₂ = 2.326)',
  'ขั้นที่ 1: ข้อมูลตั้งต้น': 'Step 1: Initial Data',
  'n = 5, d₂ = 2.326, USL = 10.15, LSL = 9.85, X̄̄ = 10.0182, R̄ = 0.0623, s_overall = 0.0383 (20 กลุ่มย่อย × 5 ชิ้น)':
    'n = 5, d₂ = 2.326, USL = 10.15, LSL = 9.85, X̄̄ = 10.0182, R̄ = 0.0623, s_overall = 0.0383 (20 subgroups × 5 parts)',
  'ขั้นที่ 2: หา σ̂_within': 'Step 2: Calculate σ̂_within',
  'σ̂_within = R̄ / d₂ = 0.0623 / 2.326 = 0.0268': 'σ̂_within = R̄ / d₂ = 0.0623 / 2.326 = 0.0268',
  'ขั้นที่ 3: คำนวณ Cp': 'Step 3: Calculate Cp',
  'Cp = (USL − LSL) / (6 × σ̂_within) = 0.30 / (6 × 0.0268) = 1.87':
    'Cp = (USL − LSL) / (6 × σ̂_within) = 0.30 / (6 × 0.0268) = 1.87',
  'ขั้นที่ 4: คำนวณ Cpk(AIAG)': 'Step 4: Calculate Cpk(AIAG)',
  'Cpu = (10.15 − 10.0182) / (3 × 0.0268) = 1.64 | Cpl = (10.0182 − 9.85) / (3 × 0.0268) = 2.09 → Cpk(AIAG) = 1.64':
    'Cpu = (10.15 − 10.0182) / (3 × 0.0268) = 1.64 | Cpl = (10.0182 − 9.85) / (3 × 0.0268) = 2.09 → Cpk(AIAG) = 1.64',
  'ขั้นที่ 5: คำนวณ Pp': 'Step 5: Calculate Pp',
  'Pp = (USL − LSL) / (6 × s_overall) = 0.30 / (6 × 0.0383) = 1.31':
    'Pp = (USL − LSL) / (6 × s_overall) = 0.30 / (6 × 0.0383) = 1.31',
  'ขั้นที่ 6: คำนวณ Cpk(JEDEC) และวินิจฉัย': 'Step 6: Calculate Cpk(JEDEC) & Diagnose',
  'Cpk(JEDEC) = (10.15 − 10.0182) / (3 × 0.0383) = 1.15 | 20 กลุ่ม < 25 กลุ่มที่แนะนำ → รายงานเป็นค่าเบื้องต้น (Preliminary) · Cpk(JEDEC) ต่ำกว่า Cpk(AIAG) แปลว่ามี Drift':
    'Cpk(JEDEC) = (10.15 − 10.0182) / (3 × 0.0383) = 1.15 | 20 subgroups < 25 recommended → report as Preliminary · Cpk(JEDEC) < Cpk(AIAG) indicates Drift',
  'ผู้ผลิตกำหนด Target เองตามระดับความสำคัญ (โรงงานกำหนด ≥ 1.50)':
    'Manufacturers set Target by criticality (Factory sets ≥ 1.50)',
  'คำนวณเส้นควบคุมจาก SD ของค่าเฉลี่ยกลุ่มย่อย':
    'Control limits calculated from SD of subgroup means',
  '3. นิยาม σ ของ Cp/Cpk(JEDEC)': '3. σ Definition for Cp/Cpk(JEDEC)',
  'ใช้ ST = SD ของข้อมูลดิบทั้งหมด':
    'Uses ST = SD of all raw data',
  '4. OCAP เมื่อออกนอกควบคุม': '4. OCAP When Out of Control',
  'ต้องมี Out-of-Control Action Plan สืบสาเหตุและแก้ไขทันที':
    'Requires an Out-of-Control Action Plan to investigate and fix immediately',
  'แบบ Goalpost (ขั้นบันได 0/1)': 'Goalpost View (0/1 Step)',
  'กราฟ Goalpost: ในสเปกไม่มีความสูญเสีย นอกสเปกสูญเสียเต็มที่':
    'Goalpost chart: zero loss inside Spec, full loss outside Spec',
  'ในสเปก = ดีเท่ากันหมด (0 Loss)': 'Inside Spec = Equally Good (0 Loss)',
  'แบบ Goalpost: ขอแค่ไม่หลุด LSL/USL ถือว่าเท่ากันทั้งหมด แต่ไม่สะท้อนคุณภาพจริงเมื่อเข้าใกล้ขอบสเปก':
    'Goalpost view: any part inside LSL/USL is treated as equal, ignoring quality degradation near Spec limits.',
  'แบบ Taguchi (พาราโบลาขาดทุน)': 'Taguchi Loss (Parabolic Loss)',
  'กราฟ Taguchi: ความสูญเสียเพิ่มขึ้นแบบกำลังสองเมื่อห่างจาก Target':
    'Taguchi chart: quality loss increases quadratically away from Target',
  'ยิ่งห่าง Target ยิ่งสูญเสีย': 'Farther from Target = Greater Loss',
  'แบบ Taguchi: ความสูญเสียเพิ่มขึ้นแบบกำลังสองเมื่อห่างจาก Target เป้าหมายจึงคือ On-Target with Minimum Variance':
    'Taguchi view: loss increases quadratically away from Target; the goal is On-Target with Minimum Variance.',
  '2 ด้าน (Bilateral)': '2-Sided (Bilateral)',
  'ความยาวพิน 10.00 ± 0.15 mm': 'Pin length 10.00 ± 0.15 mm',
  'มีทั้ง LSL และ USL': 'Has both LSL and USL',
  'ใช้ Cp + Cpk(AIAG)': 'Uses Cp + Cpk(AIAG)',
  '1 ด้าน ล่าง (LSL only)': '1-Sided Lower (LSL only)',
  'มีเฉพาะ LSL (ยิ่งมากยิ่งดี)': 'Has LSL only (higher is better)',
  'ใช้ Cpl เท่านั้น (Cpk(AIAG) = Cpl)': 'Uses Cpl only (Cpk(AIAG) = Cpl)',
  '1 ด้าน บน (USL only)': '1-Sided Upper (USL only)',
  'มีเฉพาะ USL (ยิ่งน้อยยิ่งดี)': 'Has USL only (lower is better)',
  'ใช้ Cpu เท่านั้น (Cpk(AIAG) = Cpu)': 'Uses Cpu only (Cpk(AIAG) = Cpu)',
  'ภาพสเปก {0}': 'Spec diagram: {0}',
  'ใช้ไม่ได้ (ไม่มีขอบ 2 ด้าน)': 'Not applicable (no 2-sided limits)',
  'คำนวณได้': 'Calculable',
  'กราฟ Normal เส้นเดียว: VOC คือ USL/LSL, VOP คือ μ±3σ, เส้น ±6σ และ UCL/LCL ของค่าเฉลี่ยกลุ่มที่แคบกว่า √n เท่า':
    'Single Normal curve: VOC is USL/LSL, VOP is μ±3σ, ±6σ lines, and subgroup-mean UCL/LCL narrower by √n',
  'UCL/LCL ของค่าเฉลี่ยกลุ่ม x̄ (n = {0})': 'UCL/LCL of subgroup mean x̄ (n = {0})',
  '= ±3σ/√n = ±{0}σ (แคบกว่า √n เท่า)': '= ±3σ/√n = ±{0}σ (narrower by √n)',
  'ใช้กับ x̄ เท่านั้น ไม่ใช่ชิ้นงานเดี่ยว': 'Applies to x̄ only, not individual parts',
  'Normal Distribution เส้นเดียว: VOC · VOP · ±6σ': 'Single Normal Distribution: VOC · VOP · ±6σ',
  'VOC (เสียงลูกค้า)': 'VOC (Voice of Customer)',
  '= USL/LSL ใช้ตัดสินชิ้นงานรายชิ้น · ตำแหน่งในภาพเป็นตัวอย่าง':
    '= USL/LSL used to judge individual parts · positions shown are illustrative',
  'VOP (เสียงกระบวนการ)': 'VOP (Voice of Process)',
  '= μ ± 3σ ช่วงธรรมชาติของชิ้นงานเดี่ยว': '= μ ± 3σ natural spread of individual parts',
  '= ถ้า USL/LSL อยู่ที่ ±6σ จะได้ Cp = (USL−LSL)/6σ = 2.00':
    '= if USL/LSL sit at ±6σ, then Cp = (USL−LSL)/6σ = 2.00',
  'บันได Capability → PPM (กดดูทีละขั้น)': 'Capability → PPM Ladder (click each step)',
  '1.50 (6.8 PPM) = เกณฑ์ของโรงงาน เซมิคอนดักเตอร์/อิเล็กทรอนิกส์':
    '1.50 (6.8 PPM) = Factory criterion for Semiconductor/Electronics',
  '1.67 (0.57 PPM) = เกณฑ์ของโรงงาน ยานยนต์/งานทั่วไป':
    '1.67 (0.57 PPM) = Factory criterion for Automotive/General',
  'ภาพตัวอย่างระบบวัด: ความคลาดเคลื่อนจากการวัดต้องต่ำกว่า 10 เปอร์เซ็นต์':
    'Measurement system example: measurement error must be below 10 percent',
  'ภาพตัวอย่าง Control Chart ที่เสถียร จุดอยู่ภายในเส้น UCL และ LCL':
    'Stable Control Chart example: all points inside UCL and LCL',
  'ภาพตัวอย่างข้อมูลปกติ รูประฆังสมมาตร':
    'Normal data example: symmetric bell curve',
  '3 ด่านก่อนอ้าง Capability': '3 Gates Before Claiming Capability',
  'ปลดล็อกด่านถัดไป หรือเริ่มปลดล็อกใหม่': 'Unlock next gate or reset gates',
  'เริ่มปลดล็อกใหม่': 'Reset Gates',
  'ปลดล็อกด่านถัดไป': 'Unlock Next Gate',
  'Control Chart เสถียร ไม่มี Special Cause': 'Control Chart is stable, no Special Cause',
  'ข้อมูลปกติ p ≥ 0.05': 'Normal data p ≥ 0.05',
  'ยังไม่ครบทุกด่าน — ห้ามรายงาน Cp/Cpk(AIAG)': 'Not all gates passed — do not report Cp/Cpk(AIAG)',
  'ครบทั้ง 3 ด่าน — รายงาน Capability ได้': 'All 3 gates passed — ready to report Capability',
  'เกณฑ์ของโรงงานตามอุตสาหกรรม': 'Factory Criteria by Industry',
  'ยานยนต์ / งานทั่วไป · AIAG': 'Automotive / General · AIAG',
  'σ = R̄/d₂ (ภายในกลุ่ม)': 'σ = R̄/d₂ (within-subgroup)',
  'เซมิคอนดักเตอร์ · JEDEC': 'Semiconductor · JEDEC',
  'σ = SD ข้อมูลดิบทั้งชุด': 'σ = overall raw-data SD',
  'Cp/Cpk(AIAG) ใช้ σ̂_within = R̄/d₂': 'Cp/Cpk(AIAG) uses σ̂_within = R̄/d₂',
  'วัดความแปรปรวนภายในกลุ่มย่อย': 'Measures within-subgroup variation',
  'Cp/Cpk(JEDEC) ใช้ ST = SD ข้อมูลดิบ': 'Cp/Cpk(JEDEC) uses ST = overall raw-data SD',
  'ต้องระบุนิยาม σ ที่ใช้': 'Must state σ definition used',
  'ใช้ within-sample variation · ข้อมูลระยะสั้น': 'Uses within-sample variation · short-term data',
  'ใช้ total variation · ข้อมูลระยะยาว': 'Uses total variation · long-term data',
  'ใช้ within-sample variation': 'Uses within-sample variation',
  'ใช้ total variation': 'Uses total variation',
  'หรือ': 'or',
  'SD ของข้อมูลดิบทั้งหมด': 'SD of all raw data',
  'นิยามดัชนีความสามารถ Cp / Cpk(AIAG) / Pp / Cpk(JEDEC)': 'Capability Index Definitions: Cp / Cpk(AIAG) / Pp / Cpk(JEDEC)',
  'สูตร (raw data):': 'Formula (raw data):',
  'Sigma ที่ใช้:': 'Sigma used:',
  'เมื่อใช้ sample averages:': 'Using sample averages:',
  'สูตร (raw data)': 'Formula (raw data)',
  'Sigma ที่ใช้': 'Sigma used',
  'สูตรเมื่อใช้ sample averages': 'Formula using sample averages',
  'Cpk(JEDEC) / Pp สำหรับข้อมูลไม่ปกติ (ใช้เปอร์เซ็นไทล์):': 'Cpk(JEDEC) / Pp for non-normal data (percentile-based):',
  'ขนาดตัวอย่าง': 'sample size',
  'ค่าเฉลี่ย': 'mean',
  'ค่าเฉลี่ยพิสัย': 'average range',
  'ค่าเฉลี่ย SD': 'average SD',
  'sigma ประมาณของกระบวนการ': 'estimated process sigma',
  'sigma ประมาณของค่าเฉลี่ยตัวอย่าง': 'estimated sigma of sample means',

  // Module4Simulators.tsx
  'VOP อยู่ใน VOC (Cpk(AIAG) = {0})': 'VOP inside VOC (Cpk(AIAG) = {0})',
  'VOP ล้น VOC! (Cpk(AIAG) = {0})': 'VOP exceeds VOC! (Cpk(AIAG) = {0})',
  'กราฟ Normal Distribution ของกระบวนการเทียบกับขอบเขต LSL และ USL แสดงพื้นที่ที่หลุดสเปกเป็นสีแดง':
    'Process Normal Distribution chart against LSL and USL showing out-of-spec area in red',
  'พื้นที่สีแดง = ชิ้นงานที่หลุด LSL/USL · สีฟ้า = อยู่ในสเปก (ปรับสเกลแนวตั้งให้เห็นรูปร่าง พื้นที่รวมใต้กราฟเท่ากับ 100% เสมอ)':
    'Red area = out-of-spec parts · Blue = in-spec (vertical scale adjusted for visibility; total area always equals 100%)',
  'ปรับค่าเฉลี่ย X̄ ของกระบวนการ': 'Adjust process mean X̄',
  'ความแปรปรวน σ = {0} (6σ = {1})': 'Variation σ = {0} (6σ = {1})',
  'ปรับค่าเบี่ยงเบนมาตรฐาน σ ของกระบวนการ': 'Adjust process standard deviation σ',
  'เกณฑ์โรงงาน 1.67 / 1.50': 'Factory criteria 1.67 / 1.50',
  'อยู่ในสเปก': 'In-Spec',
  'หลุดสเปก (PPM)': 'Out-of-Spec (PPM)',
  'ต่ำกว่า LSL {0} · เกิน USL {1}': 'Below LSL {0} · Above USL {1}',
  'ช่วงกระบวนการ': 'Process Range',
  'Cp สูงแต่ Cpk(AIAG) ต่ำ — ความกว้างผ่าน แต่ค่าเฉลี่ยเบี่ยงจากกึ่งกลาง ต้องจัด Center':
    'High Cp but low Cpk(AIAG) — spread passes, but mean is off-center; re-centering required',
  'ทั้ง Cp และ Cpk(AIAG) ต่ำ — ต้องลดความแปรปรวน (σ) ก่อน':
    'Both Cp and Cpk(AIAG) are low — reduce variation (σ) first',
  'Cpk(AIAG) ผ่านเกณฑ์ แต่ยังต่ำกว่า Cp — จัด Center ให้ใกล้กึ่งกลางจะได้ค่าเพิ่ม':
    'Cpk(AIAG) passes criterion, but is still below Cp — centering closer to midpoint will improve it',
  'Cp = Cpk(AIAG) — ค่าเฉลี่ยอยู่กึ่งกลางพอดี': 'Cp = Cpk(AIAG) — mean is at the exact midpoint',
  'ฝั่ง USL (Cpu)': 'USL side (Cpu)',
  'ฝั่ง LSL (Cpl)': 'LSL side (Cpl)',
  'สมดุลทั้งสองฝั่ง': 'Balanced on both sides',
  'ขอบล่างของสเปก LSL': 'Lower specification limit LSL',
  'ขอบบนของสเปก USL': 'Upper specification limit USL',
  'ค่าเฉลี่ยของกระบวนการ X̄': 'Process mean X̄',
  'ค่าเบี่ยงเบนมาตรฐานภายในกลุ่ม σ̂ within': 'Within-subgroup standard deviation σ̂ within',
  'ภาพร่างโค้ง Normal ของกระบวนการระหว่างเส้น LSL และ USL':
    'Normal curve sketch of the process between LSL and USL',
  'กำลังดู: Cp วัดความกว้างสเปกเทียบ 6σ̂ (ไม่สนตำแหน่ง Mean) · Cpk(AIAG) = min(Cpu, Cpl) วัดฝั่งที่ใกล้ขอบสเปกที่สุด — ตอนนี้ฝั่งที่จำกัดคือ':
    'Viewing: Cp compares Spec width to 6σ̂ (ignoring Mean) · Cpk(AIAG) = min(Cpu, Cpl) measures the tighter side — currently limited by',
  'ศักยภาพ (ไม่ดู Mean)': 'Potential (ignores Mean)',
  'AIAG ≥ 1.67 (ยานยนต์/ทั่วไป): {0}': 'AIAG ≥ 1.67 (Automotive/General): {0}',
  'JEDEC ≥ 1.50 (เซมิฯ/อิเล็กทรอนิกส์): {0}': 'JEDEC ≥ 1.50 (Semi/Electronics): {0}',
  'ใช้ได้': 'Pass',
  'ต้องจัด Center / ลด σ': 'Re-center / reduce σ',
  'เทียบ Cpk(AIAG) ที่ปัด 2 ตำแหน่ง ({0}) กับเกณฑ์ของโรงงาน · ตัวเลขทั้งหมดคำนวณด้วยสูตรเดิมของหน้านี้':
    'Comparing Cpk(AIAG) rounded to 2 decimals ({0}) against factory criteria · all values use the page\'s original formulas',
  'เสถียรและอยู่กึ่งกลางสเปก': 'Stable and centered in Spec',
  'เครื่องดีแต่ Off-Center': 'Good machine, but Off-Center',
  'มี Shift/Drift ระหว่างกลุ่ม': 'Shift/Drift between subgroups',
  'ทั้ง Cp, Cpk(AIAG), Pp, Cpk(JEDEC) ใกล้เคียงกันและสูง แปลว่านิ่งและอยู่กึ่งกลางดีมาก':
    'Cp, Cpk(AIAG), Pp, and Cpk(JEDEC) are all close and high, meaning very stable and well-centered.',
  'Cp สูงแต่ Cpk(AIAG) ต่ำ แปลว่าความแปรปรวนแคบแต่ค่าเฉลี่ยหลุดจากจุดกึ่งกลาง (Off-Center)':
    'High Cp but low Cpk(AIAG) means narrow variation, but the mean is off-center.',
  'Cpk(AIAG) สูงกว่า Cpk(JEDEC) มาก แปลว่าภายในกลุ่มนิ่ง แต่ระหว่างกลุ่มมี Shift/Drift':
    'Cpk(AIAG) much higher than Cpk(JEDEC) means stable within subgroups, but Shift/Drift between subgroups.',
  'กราฟ Normal และเส้นสเปก LSL USL ของเคส {0}': 'Normal curve and LSL/USL limits for case {0}',
  'กราฟ Normal เทียบสเปก: {0}': 'Normal curve vs Spec: {0}',
  '— σ ภายในกลุ่ม': '— σ within-subgroup',
  '- - σ รวมทุกกลุ่ม (กว้างกว่า)': '- - σ overall (wider)',
  'วินิจฉัยอาการกระบวนการจาก Cp / Cpk(AIAG) / Pp / Cpk(JEDEC) (ข้อ {0}/{1})':
    'Diagnose Process Behavior from Cp / Cpk(AIAG) / Pp / Cpk(JEDEC) (Case {0}/{1})',
  'ข้อถัดไป': 'Next Case',
  'ถูกต้องค่ะ! ': 'Correct! ',
  'ยังไม่ตรงค่ะ — ': 'Not quite — ',
  'Control Chart ยังไม่เสถียร (มีจุดหลุดเส้น) จึงยังสรุปความสามารถไม่ได้ ต้องหา Special Cause ก่อน':
    'Control Chart is unstable (out-of-control points), so capability cannot be concluded yet; find Special Causes first.',
  '{0} = {1} ≥ เกณฑ์ {2} {3} (เกินเกณฑ์ {4})': '{0} = {1} ≥ {2} criterion {3} (margin +{4})',
  '{0} = {1} < เกณฑ์ {2} {3} (ขาดอีก {4})': '{0} = {1} < {2} criterion {3} (short by {4})',
  'กลุ่มย่อย {0} ≥ 25 เพียงพอสำหรับสรุปผลถาวร': '{0} subgroups ≥ 25, sufficient for permanent conclusion',
  'กลุ่มย่อย {0} < 25 เป็นได้เพียงค่าเบื้องต้น (Preliminary) ต้องเก็บข้อมูลเพิ่ม':
    '{0} subgroups < 25, preliminary only — collect more data',
  'ลงนามปล่อยงานได้': 'Ready to sign off and release',
  'กักล็อตไว้ก่อน: แก้สาเหตุ/เก็บข้อมูลเพิ่มแล้วตัดสินใหม่':
    'Hold lot: fix root cause / collect more data and re-evaluate',
  'ไม่ปล่อยงาน: ทำ Containment และปรับปรุงกระบวนการก่อนศึกษาใหม่':
    'Reject release: execute Containment and improve process before re-studying',
  'ผ่าน': 'Pass',
  'กัก': 'Hold',
  '← ต่อจากหน้า M4L4-S04: Cpk(JEDEC) เทียบ Cpk(AIAG)': '← Continued from M4L4-S04: Cpk(JEDEC) vs Cpk(AIAG)',
  'หน้าถัดไป → M4L4-S06: Workshop คำนวณจากข้อมูลจริง': 'Next → M4L4-S06: Real-Data Workshop',
  'Release Gate: ตัดสินใจปล่อยงานจริงตามเกณฑ์โรงงาน': 'Release Gate: Production Release Decision by Factory Criteria',
  'สถานการณ์: คุณเป็นวิศวกรปล่อยงาน ล็อตรอ sign-off อยู่ ใช้ผล Process Study ที่ได้ตัดสินว่าจะ':
    'Scenario: You are the release engineer with a lot awaiting sign-off. Use the Process Study results to decide whether to',
  'ปล่อยงาน,': 'release,',
  'ไว้ก่อน หรือ': 'the lot, or',
  'ปรับค่าด้านล่างแล้วดูเหตุผลที่คำนวณได้': 'Adjust the values below to see the calculated reasoning.',
  'อุตสาหกรรม': 'Industry',
  'เลือกเกณฑ์อุตสาหกรรม': 'Select industry criterion',
  'สถานะ Control Chart': 'Control Chart status',
  'Stable (นิ่ง)': 'Stable',
  'Unstable (หลุด)': 'Unstable',
  'จำนวนกลุ่มย่อย': 'Number of subgroups',
  'ค่า {0}': '{0} value',
  'ผลการตัดสิน: {0}': 'Decision: {0}',
  'ขั้นต่อไป: {0}': 'Next step: {0}',

  // WorkshopAnimation.tsx
  'ไม่พบข้อมูล CSV ของ Workshop': 'Workshop CSV data not found',
  'ค่าเฉลี่ยรวม X̿': 'Grand Average X̿',
  'หาค่าเฉลี่ยของแต่ละกลุ่มย่อย แล้วเฉลี่ยทุกกลุ่มอีกครั้ง':
    'Calculate each subgroup mean, then average across all subgroups.',
  'พิสัยเฉลี่ย R̄ และ σ̂ (within)': 'Average Range R̄ and σ̂ (within)',
  'หาพิสัย (สูง−ต่ำ) ของแต่ละกลุ่ม เฉลี่ยเป็น R̄ แล้วหารด้วย d2 ได้ σ̂':
    'Find each subgroup range (max − min), average to R̄, then divide by d2 for σ̂.',
  'ส่วนเบี่ยงเบนมาตรฐานรวม s (overall)': 'Overall Standard Deviation s (overall)',
  'ใช้ข้อมูลดิบทุกชิ้นคำนวณ s ซึ่งรวมความแปรปรวนระหว่างกลุ่มด้วย':
    'Use all raw data points to compute s, including between-subgroup variation.',
  'Cp: ความกว้างสเปกเทียบ 6σ̂': 'Cp: Spec Width vs 6σ̂',
  'เทียบความกว้างสเปกกับความกว้างของกระบวนการ (ไม่สนใจว่าอยู่กลางหรือไม่)':
    'Compare Spec width against process spread (ignoring centering).',
  'Cpk(AIAG): วัดจากค่าเฉลี่ยไปด้านที่ใกล้สเปกที่สุด': 'Cpk(AIAG): Distance from Mean to Nearest Spec Limit',
  'ใช้ระยะถึงขอบสเปกที่ใกล้กว่า หารด้วย 3σ̂':
    'Divide the distance to the nearer Spec limit by 3σ̂.',
  'Pp: เหมือน Cp แต่ใช้ s (overall)': 'Pp: Like Cp, Using s (overall)',
  'ใช้ความแปรปรวนระยะยาว s แทน σ̂': 'Use long-term variation s instead of σ̂.',
  'Cpk(JEDEC): เหมือน Cpk(AIAG) แต่ใช้ s (overall)': 'Cpk(JEDEC): Like Cpk(AIAG), Using s (overall)',
  'ค่าสุดท้ายที่ใช้ตัดสินสมรรถนะระยะยาว': 'Final index for judging long-term performance.',
  'ด้าน {0}': '{0} side',
  'Workshop: คำนวณทีละขั้นจากข้อมูลจริง ({0} กลุ่มย่อย × 5 ชิ้น)':
    'Workshop: Step-by-Step Calculation from Real Data ({0} subgroups × 5 parts)',
  'เลือกชุดข้อมูลที่ใช้คำนวณ': 'Select dataset for calculation',
  'ใช้ข้อมูลดิบทั้ง 20 กลุ่ม': 'Use all 20 raw subgroups',
  'ข้อมูลดิบ (20 กลุ่ม)': 'Raw Data (20 subgroups)',
  'ใช้ข้อมูลหลังตัด 6 กลุ่มที่หลุดเส้นควบคุม เหลือ 14 กลุ่ม':
    'Use data after removing 6 out-of-control subgroups (14 remaining)',
  'หลังตัด 6 กลุ่ม (เหลือ 14)': 'After Removing 6 Subgroups (14 left)',
  'ลำดับ 7 ขั้นตอนการคำนวณ': '7 calculation steps',
  'ไปขั้นที่ {0}: {1}': 'Go to step {0}: {1}',
  'ภาพประกอบขั้นที่ {0}: {1}': 'Illustration for step {0}: {1}',
  'ขั้นที่ {0}: {1}': 'Step {0}: {1}',
  'แถบสีเหลือง = X̿ ± s  (s = {0})': 'Yellow band = X̿ ± s  (s = {0})',
  'พิสัยของแต่ละกลุ่มย่อย (SG-01 → SG-20)': 'Range of each subgroup (SG-01 → SG-20)',
  'กลุ่มย่อย SG-01 → SG-20 (สีจาง = ถูกตัดออก)': 'Subgroups SG-01 → SG-20 (faded = removed)',
  'ใกล้สุด {0}': 'Nearest {0}',
  'กว้างสเปก {0}': 'Spec width {0}',
  'ขั้นที่ {0} / 7 — {1}': 'Step {0} / 7 — {1}',
  'ค่าที่คำนวณได้ตามลำดับ': 'Calculated values in sequence',
  'หยุดเล่นอัตโนมัติ': 'Pause autoplay',
  'เล่นอัตโนมัติทีละขั้น': 'Autoplay step by step',
  '⏸ หยุด': '⏸ Pause',
  '▶ เล่น': '▶ Play',
  'ย้อนกลับไปขั้นก่อนหน้า': 'Back to previous step',
  '◀ ย้อนกลับ': '◀ Back',
  'ไปขั้นถัดไป': 'Next step',
  'ขั้นถัดไป ▶': 'Next ▶',
  'รีเซ็ตกลับไปขั้นที่ 1': 'Reset to step 1',
  '↺ รีเซ็ต': '↺ Reset',
  'ตั้งค่าลดการเคลื่อนไหวเปิดอยู่: ปิดการเล่นอัตโนมัติ ใช้ปุ่ม "ขั้นถัดไป" แทน':
    'Reduced motion is enabled: autoplay disabled, use "Next" instead.',
  'ข้อมูลดิบมี 6 กลุ่มที่หลุดเส้นควบคุม ({0}) จึงยังสรุปความสามารถถาวรไม่ได้':
    'Raw data have 6 out-of-control subgroups ({0}), so permanent capability cannot be concluded yet.',
  'หลังตัด 6 กลุ่มเหลือ 14 กลุ่ม (น้อยกว่า 25) จึงเป็นค่าเบื้องต้น (Preliminary) เท่านั้น':
    'After removing 6 subgroups, 14 remain (< 25), so these are preliminary values only.',

  // module-04.json visualParams (GenericVisuals)
  '-semiconductor ผ่านที่ 1.50 (JEDEC)': 'Semiconductor passes at 1.50 (JEDEC)',
  '1 ด้าน': '1-Sided',
  '100 ชิ้น': '100 parts',
  '2 ด้าน': '2-Sided',
  '20 ซับกรุ๊ป · กลุ่มละ 5 ชิ้น': '20 subgroups · 5 parts each',
  'Control Chart นิ่ง': 'Control Chart stable',
  'Control chart ไม่นิ่ง': 'Control Chart unstable',
  'Cp = (USL - LSL) / 6s    s = SD ของข้อมูลดิบทั้งหมด': 'Cp = (USL - LSL) / 6s    s = overall raw-data SD',
  'Cp สูง': 'High Cp',
  'Cpk(AIAG) 1.00 → ประมาณ 2,700 ppm': 'Cpk(AIAG) 1.00 → approx. 2,700 ppm',
  'Cpk(AIAG) 1.33 → ประมาณ 63 ppm': 'Cpk(AIAG) 1.33 → approx. 63 ppm',
  'Cpk(AIAG) กับ Cpk(JEDEC) พอ ๆ กัน': 'Cpk(AIAG) and Cpk(JEDEC) are similar',
  'Cpk(AIAG) สูงลิ่ว': 'Very high Cpk(AIAG)',
  'Cpk(AIAG) เฉพาะช่วงเสถียร · 14 กลุ่ม · ค่าเบื้องต้น': 'Cpk(AIAG) for stable span · 14 subgroups · preliminary',
  'Cpk(AIAG) · sigma ภายในกลุ่ม': 'Cpk(AIAG) · within-subgroup sigma',
  'Cpk(JEDEC) · SD ของข้อมูลทั้งชุด': 'Cpk(JEDEC) · overall raw-data SD',
  'Cpl หรือ Cpu เท่านั้น': 'Cpl or Cpu only',
  'MSA แม่นพอ': 'MSA accurate enough',
  'Normality ผ่าน': 'Normality passes',
  'Cpk(JEDEC) ต่ำเตี้ย': 'Very low Cpk(JEDEC)',
  'Cpk(JEDEC) ร่วงเหลือ 1.15': 'Cpk(JEDEC) drops to 1.15',
  'SD ของข้อมูลดิบ': 'Overall raw-data SD',
  'mm · ซับกรุ๊ปละ 5 ชิ้น · d2 = 2.326': 'mm · 5 parts/subgroup · d2 = 2.326',
  's = SD(ทุกชิ้นรวมกัน)': 's = SD (all parts combined)',
  's overall (รวมการไหล)': 's overall (includes drift)',
  'sigma within (ระยะสั้น)': 'sigma within (short-term)',
  'sigma within กับ s overall': 'sigma within vs s overall',
  'sigma ภายในกลุ่ม': 'within-subgroup sigma',
  'กลางช่วง': 'Mid-range',
  'กะดึก SG15-20 ไหลขึ้น 0.060 mm': 'Night shift SG15-20 drifted up 0.060 mm',
  'ของลูกค้า': 'Customer\'s',
  'ของเครื่องจักร': 'Machine\'s',
  'ของเสียต่อล้านชิ้น': 'Defects per million parts',
  'ขาดทุนกลาง': 'Moderate loss',
  'ขาดทุนน้อย': 'Low loss',
  'ขาดทุนมาก': 'High loss',
  'ข้อมูลชุดนั้นเท่านั้น': 'That dataset only',
  'ความสามารถ': 'Capability',
  'ความเสถียร': 'Stability',
  'ความแปรปรวนระยะสั้นในซับกรุ๊ป': 'Short-term within-subgroup variation',
  'คำนวณ Cp': 'Calculate Cp',
  'คำนวณ Cpk(AIAG)': 'Calculate Cpk(AIAG)',
  'คำนวณ Pp และ Cpk(JEDEC)': 'Calculate Pp and Cpk(JEDEC)',
  'ค่าคงที่ สม่ำเสมอ': 'Constant and steady',
  'ค่าที่ได้ใช้คำนวณ Cpk(JEDEC)': 'Used to calculate Cpk(JEDEC)',
  'ชี้ว่ามีการไหลข้ามกลุ่ม': 'Indicates drift across subgroups',
  'ดัชนีสมรรถนะระยะยาว': 'Long-term performance index',
  'ดูความนิ่งในแต่ละซับกรุ๊ป': 'Check stability within each subgroup',
  'ดูเผิน ๆ เก่งมาก': 'Looks very capable at first glance',
  'ต่ำกว่าเกณฑ์ = ไม่ผ่าน': 'Below criterion = Fail',
  'ต้องกักและคัดกรองของ': 'Must contain and sort parts',
  'ต้องดูตำแหน่งด้วย': 'Must check center position too',
  'ต้องระบุนิยามที่ใช้ทุกครั้งเมื่อรายงาน': 'Must state definition used in every report',
  'ต้องรีบจับ Special Cause': 'Must catch Special Cause promptly',
  'ถ้าค่ากลางไม่ตรงเป้า': 'If the mean is off-target',
  'ที่ Cpk(AIAG) 1.67 · ทุก 0.33 ลดของเสียราว 10 เท่า': 'At Cpk(AIAG) 1.67 · every +0.33 cuts defects ~10x',
  'ปัดทศนิยม 2 ตำแหน่งก่อนเทียบ': 'Round to 2 decimals before comparing',
  'ผู้ผลิตกำหนดเป้าตามความสำคัญของคุณลักษณะ': 'Manufacturer sets target by criticality',
  'ยังรายงานว่า Capability': 'Still report Capability',
  'ยังหลุดสเปกได้': 'Can still fail Spec',
  'ยานยนต์/ทั่วไป ผ่านที่ 1.67 (AIAG)': 'Automotive/General passes at 1.67 (AIAG)',
  'ระบุนิยาม sigma ทุกครั้งที่รายงาน': 'State sigma definition in every report',
  'ระยะยาว': 'Long-term',
  'ระยะสั้น': 'Short-term',
  'วัดจากค่าเฉลี่ยถึงขอบที่ใกล้กว่า': 'Measured from mean to nearer limit',
  'ศักยภาพ': 'Potential',
  'ศักยภาพสูงสุด': 'Maximum potential',
  'ศักยภาพสูงสุดเมื่อตั้งกลางเป๊ะ': 'Max potential when centered',
  'หาสาเหตุที่แท้จริงในข้อมูล': 'Find root cause in the data',
  'ออกนอกการควบคุม → มี OCAP': 'Out of control → requires OCAP',
  'อ่าน Cpk(AIAG) ด้วย': 'Read Cpk(AIAG) too',
  'อ่านว่าเสถียรดี': 'Reads as stable',
  'เกณฑ์ 1.67': 'Criterion 1.67',
  'เกณฑ์ผ่าน': 'Pass criterion',
  'เก่ง แต่ไม่เสถียร': 'Capable, but unstable',
  'เครื่องนิ่งแล้ว': 'Machine is stable',
  'เครื่องเดินนิ่ง': 'Machine runs steadily',
  'เทียบเกณฑ์ 1.67': 'Compare vs 1.67',
  'เสถียร แต่อว้าง': 'Stable, but too wide',
  'เส้นควบคุม = SD ของค่าเฉลี่ยกลุ่ม': 'Control limits = SD of subgroup means',
  'เส้นสเปกลูกค้า → ใช้ตัดสินชิ้นงาน': 'Customer Spec lines → judge individual parts',
  'เอาไปตั้งเป็น Control Limit → ผิด': 'Using as Control Limit → Wrong',
  'แต่ยังหลุดสเปกได้': 'Yet still out of Spec',
  'แย่ทั้งคู่': 'Bad on both',
  'และสืบหาสาเหตุ': 'And investigate root cause',
  'แล้วทำแผนแก้ไข': 'Then execute Corrective Action Plan',
  'ใกล้ Target': 'Near Target',
  'ใกล้ขอบสเปก': 'Near Spec limit',
  'ไม่ผ่าน': 'Fail',
  'ไม่เกิน Cp': 'Never exceeds Cp',
};
