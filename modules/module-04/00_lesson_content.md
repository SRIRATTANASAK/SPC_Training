# Module 4 Full Lesson Content (Web & MDX Ready — 27 Screens)

**Module 4: Process Variation and Capability (จุดเชื่อมก่อนเข้า SPC — VOP/VOC, Cp/Cpk(AIAG)/Pp/Cpk(JEDEC), AIAG/VDA & JEDEC JESD557C) (เกณฑ์ผ่าน Cpk(AIAG)/Cpk(JEDEC): เกณฑ์ของโรงงาน)**  
เอกสารนี้คือ **เนื้อหาบนหน้าจอฉบับสมบูรณ์ (On-Screen Teaching Copy)** สำหรับนักพัฒนาเว็บนำไปสร้างหน้าเว็บ/สไลด์ (MDX/React) คู่กับเสียงบรรยายใน [02_voiceover_th_en.md](02_voiceover_th_en.md) และตัวจำลองใน [04_interactive_logic.md](04_interactive_logic.md)

---

# LESSON M4-L1: Understanding Process Variation — VOP vs VOC (`4.1`)

## M4L1-S01 — Welcome & Capability Bridge ("Stable ≠ Capable!")
`<Asset id="AST-M4-001" />`
- **จุดเชื่อมก่อนเข้า SPC:** กระบวนการที่ "นิ่ง/เสถียร (Stable)" ไม่ได้แปลว่า "ได้ตามสเปกลูกค้า (Capable)" เสมอไป!
- **วัตถุประสงค์การเรียนรู้ประจำ Module 4:**
  1. แยกแยะ **Voice of Process (VOP)** ออกจาก **Voice of Customer (VOC)**
  2. เข้าใจ **USL, LSL, Target** ทั้งแบบ 2 ด้าน (Bilateral) และ 1 ด้าน (Unilateral)
  3. คำนวณและตีความ **$C_p, C_{pk(AIAG)}, P_p, C_{pk(JEDEC)}$** พร้อมวินิจฉัยความต่างของ $\hat{\sigma}_{\text{within}}$ กับ $s_{\text{overall}}$
  4. ใช้เกณฑ์ผ่านของโรงงานตามอุตสาหกรรม (ยานยนต์/งานทั่วไป: Cpk(AIAG) ≥ 1.67 · เซมิคอนดักเตอร์/อิเล็กทรอนิกส์: Cpk(JEDEC) ≥ 1.50) ในการตรวจรับและ Release กระบวนการ และเข้าใจนิยาม σ ของ **JEDEC `JESD557C`**

## M4L1-S02 — Voice of Process (VOP)
`<Asset id="AST-M4-002" />`
- **นิยาม:** เสียงจริงของกระบวนการผลิต — สิ่งที่เครื่องจักร **ทำได้จริง** ในหน้างาน
- **ตัวแทนทางคณิตศาสตร์:** จุดศูนย์กลาง ($\mu$) และความกว้างธรรมชาติ ($\pm 3\sigma$ หรือ **`6σ`** ที่ครอบคลุมผลผลิต `99.73%`)
- **ที่มา:** กำหนดโดย 5M1E (เครื่องจักร, Tooling, วัตถุดิบ, พนักงาน, วิธีทำ, ระบบวัด, สภาพแวดล้อม)

## M4L1-S03 — Voice of Customer (VOC)
`<Asset id="AST-M4-003" />`
- **นิยาม:** เสียงความต้องการของลูกค้า — ขอบเขตที่แบบวิศวกรรม (Drawing) และลูกค้า **ยอมรับได้**
- **ตัวแทน:** **Target (Nominal)**, **USL** (ขอบบน), และ **LSL** (ขอบล่าง) → ความกว้าง Tolerance = `USL − LSL`
- **กฎเหล็ก:** VOP คือ "พฤติกรรมของเครื่อง" ส่วน VOC คือ "ความต้องการของลูกค้า" ทั้งสองอย่างแยกขาดจากกัน (ห้ามเอา Spec ลูกค้ามาตั้งเป็น Control Limit!)

## M4L1-S04 — VOP vs VOC 4-Quadrant Matrix
`<Asset id="AST-M4-004" />`

| สถานะการผลิต | เสถียร (Stable — Common Cause เท่านั้น) | ไม่เสถียร (Unstable — มี Special Cause) |
|---|---|---|
| **Capable (VOP แคบกว่า VOC)** | **1. Ideal State:** ส่งของดีต่อเนื่อง พร้อมลดการตรวจ | **3. Brink of Chaos:** วันนี้อาจฟลุ๊ครอด แต่พรุ่งนี้หลุด Spec ได้ทุกเมื่อ |
| **Incapable (VOP กว้างกว่า/เบี้ยว)** | **2. Predictable Scrap:** ผลิตของเสียสม่ำเสมอ! ต้องปรับปรุงระบบ/ลด $\sigma$ | **4. Firefighting:** แย่ที่สุด! ทั้งไม่นิ่งและตก Spec — ต้องดับไฟหา Special Cause ทันที |

## M4L1-S05 — Lesson 1 Knowledge Check (`KC-M4-L1`)
- ทบทวน 2 ข้อ (`M4-Q001`, `M4-Q006`) จาก [06_assessment_bank.md](06_assessment_bank.md)

---

# LESSON M4-L2: Specification vs Process (`4.2`)

## M4L2-S01 — USL, LSL & Target Anatomy
`<Asset id="AST-M4-005" />`
- **Target (Nominal):** ค่าเป้าหมายในอุดมคติที่ชิ้นงานทำงานได้ดีที่สุด (เช่น `10.00 mm`)
- **LSL (Lower Specification Limit):** ค่าต่ำสุดที่ลูกค้ายอมรับ (เช่น `9.85 mm`)
- **USL (Upper Specification Limit):** ค่าสูงสุดที่ลูกค้ายอมรับ (เช่น `10.15 mm`)
- **Taguchi Loss Function Insight:** แม้ชิ้นงานที่ `10.14 mm` ยังไม่ตก Spec แต่เริ่มสร้างความสูญเสียเชิงคุณภาพมากกว่าชิ้นงานที่ `10.00 mm` แล้ว — เป้าหมายสมัยใหม่จึงเน้น **On-Target with Minimum Variance** ไม่ใช่แค่ "อยู่ภายใน Spec ก็พอ"

## M4L2-S02 — Bilateral (2-Sided) vs Unilateral (1-Sided) Specifications
`<Asset id="AST-M4-006" />`
- **Two-Sided Spec (มีทั้ง LSL และ USL):** เช่น ความยาวพิน `10.00 ± 0.15 mm`, เส้นผ่านศูนย์กลางเพลา → คำนวณได้ทั้ง $C_p$ และ $C_{pk(AIAG)}$
- **One-Sided Spec (มีขอบเดียว):**
  - *มีเฉพาะ `LSL` (ยิ่งมากยิ่งดี):* แรงดึง Wire Bond Pull Force ($\ge 5.0\text{ gf}$), แรงเฉือน Die Shear → มีเฉพาะ **$C_{pl}$ (`Cpk(AIAG) = Cpl`)** ไม่มี $C_p$!
  - *มีเฉพาะ `USL` (ยิ่งน้อยยิ่งดี):* ความเรียบผิว Flatness ($\le 0.05\text{ mm}$), ค่ากระแสรั่วไหล Leakage Current → มีเฉพาะ **$C_{pu}$ (`Cpk(AIAG) = Cpu`)** ไม่มี $C_p$!

## M4L2-S03 — Spec Limits vs Natural Spread vs Control Limits
`<Asset id="AST-M4-007" />`
- **Specification Limits (`USL/LSL`):** เส้นของลูกค้า (VOC) ใช้ตัดสินชิ้นงานรายชิ้น (Pass / Fail)
- **Natural Process Limits (`μ ± 3σ`):** เส้นของกระบวนการรายชิ้น (VOP)
- **Control Limits (`UCL/LCL`):** เส้นสถิติของ **Subgroup Mean ($\bar{X}$)** บน Control Chart ซึ่งแคบกว่าชิ้นงานเดี่ยว $\sqrt{n}$ เท่า (เชื่อมต่อสู่ Module 5!)

## M4L2-S04 — Interactive VOP-Inside-VOC Explorer
`<Interactive id="INT-M4-L2-01" />`
- ปรับตำแหน่ง Mean ($\mu$) และความกว้าง SD ($\sigma$) ของเครื่องจักรภายในกรอบ `LSL = 9.85, Target = 10.00, USL = 10.15` เพื่อสังเกต `% Tolerance Used = (6σ / (USL - LSL)) × 100%` และพื้นที่หลุด Spec
- เมื่อ Mean อยู่ตรงกลาง งานยานยนต์และงานทั่วไปที่ต้องการ `Cpk(AIAG) 1.67` ควรใช้ `% Tolerance Used` ไม่เกิน `60%` ส่วนงานเซมิคอนดักเตอร์ที่ต้องการ `1.50` ไม่เกินประมาณ `66.7%`

## M4L2-S05 — Lesson 2 Knowledge Check (`KC-M4-L2`)
- ทบทวน 2 ข้อ (`M4-Q013`, `M4-Q018`)

---

# LESSON M4-L3: Process Capability Indices — $C_p, C_{pk(AIAG)}, P_p, C_{pk(JEDEC)}$ (`4.3`)

## M4L3-S01 — $C_p$ (Potential Capability)
`<Asset id="AST-M4-008" />`

$$C_p = \frac{\text{VOC}}{\text{VOP}} = \frac{\text{USL} - \text{LSL}}{6\hat{\sigma}_{\text{within}}}$$

- **ความหมาย:** วัด **"ศักยภาพสูงสุดที่เป็นไปได้"** โดยเทียบความกว้าง Spec กับความกว้างธรรมชาติ `6σ`
- **คำเตือนอันตราย:** **$C_p$ ไม่ดูตำแหน่ง Mean!** ถ้า $C_p = 2.00$ แต่เครื่องจักรตั้ง Offset ผิดไปจ่ออยู่บนเส้น `USL` ชิ้นงานจะเสียถึง **50%** ทั้งที่ $C_p$ ยังโชว์ `2.00` สวยหรู!

## M4L3-S02 — $C_{pk(AIAG)}$ (Actual Capability)
`<Asset id="AST-M4-009" />`

$$C_{pu} = \frac{\text{USL} - \bar{\bar{x}}}{3\hat{\sigma}_{\text{within}}}, \quad C_{pl} = \frac{\bar{\bar{x}} - \text{LSL}}{3\hat{\sigma}_{\text{within}}}, \quad C_{pk(AIAG)} = \min(C_{pu}, C_{pl})$$

- **ความหมาย:** วัดความสามารถที่ **แท้จริง** โดยคิดระยะห่างจาก Mean ไปยังขอบ Spec ฝั่งที่ **ใกล้ที่สุด**
- **กฎทอง:**
  - $C_{pk(AIAG)} \le C_p$ เสมอ ($C_{pk(AIAG)} = C_p$ เฉพาะเมื่อ Mean อยู่ตรงกลาง `(USL+LSL)/2` เป๊ะ)
  - ถ้า Mean เลยออกนอก Spec → $C_{pk(AIAG)}$ จะ **ติดลบ**!
  - Spec ด้านเดียว ใช้ $C_{pk(AIAG)} = C_{pu}$ หรือ $C_{pl}$ ตามด้านที่มีขอบ

## M4L3-S03 — $\hat{\sigma}_{\text{within}}$ vs $s_{\text{overall}}$ (หัวใจที่ Engineer มักงง!)
`<Asset id="AST-M4-010" />`

$$\hat{\sigma}_{\text{within}} = \frac{\bar{R}}{d_2} \;\; \text{หรือ} \;\; \frac{\bar{s}}{c_4}, \qquad s_{\text{overall}} = \sqrt{\frac{\sum_{i=1}^{N} (x_i - \bar{\bar{x}})^2}{N - 1}}$$

- **$\hat{\sigma}_{\text{within}}$ (Short-term / Potential Spread):** คำนวณจาก **ความแปรปรวนภายใน Subgroup** (`Rbar / d2`, ที่ `n=5` ใช้ `d2 = 2.326`) จึงไม่รวมการเลื่อนไหลข้ามชั่วโมงเข้าไว้ด้วย
- **$s_{\text{overall}}$ (Long-term / Overall Spread):** คำนวณจากข้อมูลทั้งหมดรวมกัน **รวมทั้งการไหลและ Special Cause ข้ามชั่วโมง/ข้ามกะ** ไว้ด้วย

## M4L3-S04 — $P_p$ & $C_{pk(JEDEC)}$ (Process Performance) และวิธีวินิจฉัยส่วนต่าง
`<Asset id="AST-M4-011" />`

$$P_p = \frac{\text{USL} - \text{LSL}}{6 s_{\text{overall}}}, \qquad C_{pk(JEDEC)} = \min\left(\frac{\text{USL} - \bar{\bar{x}}}{3 s_{\text{overall}}}, \frac{\bar{\bar{x}} - \text{LSL}}{3 s_{\text{overall}}}\right)$$

| เปรียบเทียบ $C_{pk(AIAG)}$ vs $C_{pk(JEDEC)}$ | ความหมายเชิงวิศวกรรม | แนวทางแก้ไข |
|---|---|---|
| **$C_{pk(AIAG)} \approx C_{pk(JEDEC)}$** (ต่างกัน $< 10\%$) | กระบวนการ **เสถียร (Stable)** ไม่มี Shift/Drift ระหว่าง Subgroup | หากค่าต่ำให้ลด Common Cause หรือตั้ง Center ใหม่ |
| **$C_{pk(AIAG)} \gg C_{pk(JEDEC)}$** (เช่น `1.64` vs `1.15`) | กระบวนการ **ไม่เสถียร!** เครื่องดีภายในชั่วโมง แต่ **ไหล/กระโดดข้ามชั่วโมงหรือข้ามกะ** | จับ Special Cause ระหว่าง Subgroup ให้เจอ (เช่น คุมอุณหภูมิ/Tool Wear)! |
| **$C_p \gg C_{pk(AIAG)}$** | ความกว้างเครื่องแคบดีแล้ว แต่ **ตั้ง Center เบี้ยว** ไม่ตรง Target | ปรับ Centering (Offset) เข้าหา Target |

## M4L3-S05 — Capability to PPM & Sigma Level Conversion
`<Asset id="AST-M4-012" />`

| Capability ($C_{pk(AIAG)}$ Centered) | ความกว้างเทียบ Spec | % ชิ้นงานใน Spec | คาดการณ์ของเสีย (PPM — Parts Per Million) |
|---|---|---|---|
| `0.67` | `±2σ` | `95.45%` | `45,500 PPM` |
| `1.00` | `±3σ` | `99.73%` | `2,700 PPM` |
| **`1.33`** | **`±4σ`** | **`99.9937%`** | **`63 PPM`** |
| **`1.50`** | **`±4.5σ`** | **`99.9993%`** | **`6.8 PPM`** *(เกณฑ์โรงงาน: เซมิคอนดักเตอร์/อิเล็กทรอนิกส์)* |
| **`1.67`** | **`±5σ`** | **`99.99994%`** | **`0.57 PPM`** *(เกณฑ์โรงงาน: ยานยนต์/งานทั่วไป)* |
| `2.00` | `±6σ` | `99.9999998%` | `0.002 PPM` *(หรือ `3.4 PPM` เมื่อรวม Shift `1.5σ`)* |

## M4L3-S06 — Worked Step-by-Step Calculation (`n = 5, d2 = 2.326`)
`<Asset id="AST-M4-013" />`
- **โจทย์ตัวอย่าง (จากชุดข้อมูล Workshop):** Spec ความยาวพิน `10.00 ± 0.15 mm` (`LSL = 9.85, USL = 10.15`), เก็บ `20 Subgroups × 5 ชิ้น`:
  - $\bar{\bar{x}} = 10.0182\text{ mm}$, $\bar{R} = 0.0623\text{ mm}$, $s_{\text{overall}} = 0.0383\text{ mm}$
  1. $\hat{\sigma}_{\text{within}} = 0.0623 / 2.326 = 0.0268\text{ mm}$
  2. $C_p = (10.15 - 9.85) / (6 \times 0.0268) = \mathbf{1.87}$
  3. $C_{pu} = (10.15 - 10.0182) / (3 \times 0.0268) = \mathbf{1.64}$, $C_{pl} = (10.0182 - 9.85) / (3 \times 0.0268) = 2.09 \implies C_{pk(AIAG)} = \mathbf{1.64}$
  4. $P_p = 0.30 / (6 \times 0.0383) = \mathbf{1.31}$, $C_{pk(JEDEC)} = (10.15 - 10.0182) / (3 \times 0.0383) = \mathbf{1.15}$

## M4L3-S07 — Interactive Cp vs Cpk(AIAG) Live Playground
`<Interactive id="INT-M4-L3-01" />`
- เลื่อน Slider ปรับ `Mean` และ `SD` ในกรอบ `LSL = 9.85 .. USL = 10.15` ดู `Cp, Cpk(AIAG), Cpu, Cpl, PPM, Yield %` อัปเดตแบบ Real-time

## M4L3-S08 — Interactive Cp/Cpk(AIAG)/Pp/Cpk(JEDEC) Diagnostic Match
`<Interactive id="INT-M4-L3-02" />`
- วินิจฉัย 4 สถานการณ์จริงของโรงงานจากคู่ค่า `Cp, Cpk(AIAG), Pp, Cpk(JEDEC)`

## M4L3-S09 — Lesson 3 Knowledge Check (`KC-M4-L3`)
- ทบทวน 3 ข้อ (`M4-Q025`, `M4-Q033`, `M4-Q040`)

---

# LESSON M4-L4: AIAG/VDA & JEDEC JESD557C + Capability Workshop (`4.4`) (เกณฑ์ผ่าน Cpk(AIAG)/Cpk(JEDEC): เกณฑ์ของโรงงาน)

## M4L4-S01 — Prerequisite Gate Before Claiming Capability
`<Asset id="AST-M4-014" />`
- **กฎเหล็ก 3 ด่านก่อนรายงาน $C_p/C_{pk(AIAG)}$:**
  1. **MSA Ready:** ระบบวัดผ่าน Gage R&R (`%GRR ≤ 10%` และ `ndc >= 5` · ช่วง `> 10% – 30%` ต้องให้ Management ทวนสอบ) — มิฉะนั้น Measurement Error จะกด $C_{pk(AIAG)}$ ต่ำปลอม!
  2. **Statistical Stability:** ตรวจ Control Chart ก่อน! ถ้ายัง **Unstable** ยังไม่รายงานความสามารถ ($C_p/C_{pk(AIAG)}$) และรีบกำจัด Special Cause — ถ้าลูกค้าบังคับ ให้ติดป้ายว่าเป็น performance ของข้อมูลชุดนั้น ทำนายอนาคตไม่ได้ (AIAG p.132, p.127; ISQC p.363)
  3. **Normality Check:** ถ้าข้อมูลเบ้ (`p-value < 0.05`) ห้ามใช้สูตร $\bar{x} \pm 3\sigma$ ตรงๆ (ต้องใช้ Box-Cox/Johnson Transformation หรือ Percentile Non-normal Capability)

## M4L4-S02 — เกณฑ์ผ่าน Cpk(AIAG)/Cpk(JEDEC) ของโรงงานตามอุตสาหกรรม
`<Asset id="AST-M4-015" />`

| อุตสาหกรรม · มาตรฐาน | σ ที่ใช้คำนวณ Cpk(AIAG)/Cpk(JEDEC) | เกณฑ์ผ่านของโรงงาน | การดำเนินการเมื่อไม่ผ่าน |
|---|---|---|---|
| **ยานยนต์ / งานทั่วไป · AIAG** | σ ภายในกลุ่ม $\bar{R}/d_2$ | **$C_{pk} \ge 1.67$** ผ่าน · `< 1.67` ไม่ผ่าน | Containment + แผนแก้ไข (Corrective Action Plan) |
| **เซมิคอนดักเตอร์ / อิเล็กทรอนิกส์ · JEDEC** | SD ของข้อมูลดิบทั้งชุด (`JESD557C` p.8) | **$C_{pk} \ge 1.50$** ผ่าน · `< 1.50` ไม่ผ่าน | Containment + แผนแก้ไข (Corrective Action Plan) |

- **เลือกเกณฑ์ตามอุตสาหกรรม:** ยานยนต์และงานทั่วไปใช้ Cpk(AIAG) (σ ภายในกลุ่ม R̄/d2) ≥ 1.67 ส่วนเซมิคอนดักเตอร์และอิเล็กทรอนิกส์ใช้ Cpk(JEDEC) (SD ของข้อมูลดิบทั้งชุด) ≥ 1.50 โดยใช้มาตรฐานเดียวตามอุตสาหกรรมของงาน ปัด Cpk(AIAG)/Cpk(JEDEC) เป็นทศนิยม 2 ตำแหน่งก่อนเทียบ ถ้าต่ำกว่าเกณฑ์คือไม่ผ่าน ต้องทำ Containment และแผนแก้ไข · ตัวเลข `1.67` และ `1.50` เป็น **เกณฑ์ของโรงงาน** ไม่ใช่ข้อความจาก AIAG SPC หรือ `JESD557C`
- ก่อนใช้ $C_{pk}$ ตัดสิน ควรมีข้อมูลตั้งแต่ 25 กลุ่มย่อยขึ้นไป รวมประมาณ 100 ค่าขึ้นไป (AIAG p.57) และ Control Chart ต้องเสถียรก่อน (AIAG p.132)

## M4L4-S03 — JEDEC `JESD557C`: สิ่งที่มาตรฐานระบุ
`<Asset id="AST-M4-016" />`
- **JEDEC `JESD557C` (*Statistical Process Control Systems*):** ประเด็นที่ใช้ในหลักสูตรนี้
- **p.8 — นิยาม σ ของ $C_p/C_{pk}$:** ใช้ `ST` = SD ของข้อมูลดิบทั้งหมด (ใกล้ $P_p/P_{pk}$ ของ AIAG) ไม่ใช่ $\bar{R}/d_2$ และต้องระบุนิยามที่ใช้เมื่อรายงาน
- **p.6 — $C_{pk}$ target:** ผู้ผลิตกำหนดเองตามระดับความสำคัญของคุณลักษณะ · โรงงานกำหนด `≥ 1.50` สำหรับงานเซมิคอนดักเตอร์/อิเล็กทรอนิกส์ (ตัวเลขของโรงงาน ไม่ได้ระบุในมาตรฐาน)
- **p.7 — เส้นควบคุมของ mean chart:** ใช้ SD ของค่าเฉลี่ยกลุ่ม (p.14 ให้วิธีทางเลือก)
- **p.9 — เมื่อออกนอกการควบคุม:** ต้องมี **OCAP (Out-of-Control Action Plan)** สืบหาสาเหตุ และแก้ไขตามความเหมาะสม
- **ข้อมูลไม่ปกติ (p.8):** มาตรฐานระบุแนวทาง log-normal และ quantile — ตรวจ Normality ก่อนคำนวณเสมอ
- **สเปกด้านเดียว:** เช่น Wire Bond Pull (`LSL only → Cpl`), Leakage Current (`USL only → Cpu`)


## M4L4-S04 — $C_{pk}$ ของ JEDEC เทียบ AIAG: ชื่อเหมือนกัน นิยาม σ ต่างกัน
`<Asset id="AST-M4-017" />`

- **คำถามยอดฮิตของวิศวกร: "$C_{pk}$ ของ JEDEC ต่างจาก $C_{pk}$ ของ AIAG อย่างไร?"**
  - **ชื่อดัชนีเหมือนกัน แต่นิยาม σ ต่างกัน:** AIAG ใช้ $\hat{\sigma}_{\text{within}} = \bar{R}/d_2$ กับ $C_p/C_{pk}$ ส่วน **JESD557C p.8** ใช้ `ST` = SD ของข้อมูลดิบทั้งหมด (ใกล้ $P_p/P_{pk}$ ของ AIAG)
  - **เวลารายงาน:** ต้องระบุนิยาม σ ที่ใช้ (p.8) เพราะข้อมูลชุดเดียวกันอาจได้ค่า $C_{pk}$ ต่างกันตามนิยาม

| มิติเปรียบเทียบ | AIAG (Automotive) | JEDEC `JESD557C` |
|---|---|---|
| **σ ของ $C_p / C_{pk}$** | $\hat{\sigma}_{\text{within}} = \bar{R}/d_2$ | `ST` = SD ของข้อมูลดิบทั้งหมด (p.8) |
| **เกณฑ์ผ่าน $C_{pk}$ ของโรงงาน** | ยานยนต์/งานทั่วไป `≥ 1.67` | เซมิคอนดักเตอร์/อิเล็กทรอนิกส์ `≥ 1.50` (มาตรฐานให้ผู้ผลิตกำหนด target เอง p.6) |
| **เส้นควบคุม mean chart** | จาก $\bar{R}$ หรือ $\bar{S}$ ภายในกลุ่ม | SD ของค่าเฉลี่ยกลุ่ม (p.7; p.14 วิธีทางเลือก) |
| **ข้อมูลไม่ปกติ** | ตรวจ Normality / Transform ก่อนคำนวณ | log-normal และ quantile (p.8) |
| **เมื่อออกนอกการควบคุม / ไม่ผ่านเกณฑ์** | Containment + แผนแก้ไข | OCAP + สืบสาเหตุ + แก้ไขตามความเหมาะสม (p.9) |

- **ผลตัดสินมีสองสถานะ:** ผ่าน (เขียว) เมื่อ Cpk(AIAG)/Cpk(JEDEC) ที่ปัด 2 ตำแหน่งแล้วถึงเกณฑ์ของอุตสาหกรรมนั้น (`≥ 1.67` หรือ `≥ 1.50`) · ไม่ผ่าน (แดง) เมื่อต่ำกว่า → Containment + แผนแก้ไข

## M4L4-S05 — Interactive Release Gate Decision Simulator
`<Interactive id="INT-M4-L4-01" />`
- สวมบทบาท Supplier Quality / Process Release Engineer ตัดสินผล Process Study 5 เคสจริงตามเกณฑ์ผ่านของโรงงาน

## M4L4-S06 — Workshop: คำนวณ $C_p / C_{pk(AIAG)} / P_p / C_{pk(JEDEC)}$ จากข้อมูลจริง
`<Interactive id="INT-M4-L4-02" />`
- **ไฟล์ข้อมูล:** [data/workshop_m4_capability_subgroups.csv](data/workshop_m4_capability_subgroups.csv) (`100` ชิ้น, `20 Subgroups × 5 ชิ้น`, Spec `10.00 ± 0.15 mm`)
- **ภารกิจ:** คำนวณ $\bar{\bar{x}}, \bar{R}, \hat{\sigma}_{\text{within}}, s_{\text{overall}}, C_p, C_{pk(AIAG)}, P_p, C_{pk(JEDEC)}$ และตัดสินตามเกณฑ์โรงงานของงานทั่วไป (งาน Stamping: Cpk(AIAG) `≥ 1.67`) พร้อมเปรียบเทียบช่วง Day/Early (`SG-01..14`) vs ช่วง Night Drift (`SG-15..20`)

## M4L4-S07 — Workshop Solution & Diagnosis
`<Asset id="AST-M4-018" />`
- **รวม 20 Subgroups:** `Cp = 1.87`, `Cpk(AIAG) = 1.64` vs `Pp = 1.31`, **`Cpk(JEDEC) = 1.15`** (ใช้วินิจฉัย Drift ไม่ใช่เกณฑ์ผ่าน) · ตัดสินด้วย Cpk(AIAG): `1.64 < 1.67` **ไม่ผ่าน** *(ข้อมูลยังไม่เสถียร — เป็น performance ของข้อมูลชุดนี้ ทำนายอนาคตไม่ได้)*
- **วินิจฉัย:** เครื่องจักรมีความสามารถภายในกลุ่มดีมาก (`Cp = 1.87`) แต่ช่วง `SG-15..20` ค่าเฉลี่ยไหลขึ้น `+0.060 mm` ทำให้ `s_overall` พุ่งจาก `0.0268` เป็น `0.0383` จน `Cpk(JEDEC)` ร่วงลงมาที่ `1.15`!
- **เมื่อแก้ Drift (ดูเฉพาะช่วงเสถียร `SG-01..14`):** `Cp = 1.83`, `Cpk(AIAG) = 1.83`, `Cpk(JEDEC) = 1.93` → Cpk(AIAG) `1.83 ≥ 1.67` แต่เป็น **ค่าเบื้องต้น** ยังไม่ใช้ตัดสินผ่าน ดูเฉลยละเอียดใน [07_workshop_guide.md](07_workshop_guide.md)
- **$\bar{X}$ Chart (เส้นจาก 20 กลุ่ม: `LCL 9.9822` – `UCL 10.0542`):** `SG-07` (`9.9696`) หลุด LCL และ `SG-15, 16, 18, 19, 20` หลุด UCL
- **เส้นจาก 14 กลุ่ม (`SG-01..14`):** `SG-07` อยู่ในเส้น แต่ 14 กลุ่มน้อยกว่า 25 กลุ่ม (AIAG p.57) → `Cpk(AIAG) 1.83` / `Cpk(JEDEC) 1.93` เป็น **ค่าเบื้องต้น**

## M4L4-S08 — Module 4 Final Assessment (`EXAM-M4`)
- สอบประมวลผลสุ่ม **20 ข้อ** จากคลัง [06_assessment_bank.md](06_assessment_bank.md) (`M4-Q001`–`M4-Q060`) | เกณฑ์ผ่าน **80% (`16/20`)**
