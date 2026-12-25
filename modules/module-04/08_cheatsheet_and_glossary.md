# Module 4 Quick Reference: Formula Cheat Sheet & Glossary

เอกสารสรุปสำหรับปุ่ม **`Resources`** ประจำ Module 4 (Process Variation, Capability Indices, AIAG/VDA & JEDEC JESD557C) (เกณฑ์ผ่าน Cpk(AIAG)/Cpk(JEDEC): เกณฑ์ของโรงงาน)

---

## 1. ความแตกต่างหลัก: VOP vs VOC & 3 เส้นควบคุม

| แนวคิด | ใครเป็นผู้กำหนด | สูตร / ความหมาย | ใช้ตัดสินอะไร |
|---|---|---|---|
| **VOC (Specification Limits)** | ลูกค้า / แบบ Drawing | `LSL, Target, USL` (Tolerance = `USL − LSL`) | **ชิ้นงานรายชิ้น** (Pass / Fail) |
| **VOP (Natural Spread)** | เครื่องจักร / 5M1E | $\mu \pm 3\sigma = 6\sigma$ (`99.73%`) | สมรรถนะจริงของเครื่อง |
| **Control Limits (`UCL/LCL`)** | สถิติจาก Subgroup บน SPC Chart | $\bar{\bar{x}} \pm A_2\bar{R}$ (แคบกว่า `6σ` ชิ้นเดี่ยว) | **ความเสถียรของค่าเฉลี่ย $\bar{X}$** |

> **กฎทอง:** ห้ามนำ `USL/LSL` ของลูกค้ามาตั้งเป็น Control Limits บน Control Chart เด็ดขาด!

---

## 2. สรุปสูตร $C_p, C_{pk(AIAG)}, P_p, C_{pk(JEDEC)}$ (และ Spec 1 ด้าน vs 2 ด้าน)

| ดัชนี | สูตร (Two-Sided Spec) | ตัวหาร $\sigma$ | วัดอะไร | Spec 1 ด้าน |
|---|---|---|---|---|
| **$C_p$** | $\dfrac{\text{USL} - \text{LSL}}{6\hat{\sigma}_{\text{within}}}$ | $\hat{\sigma}_{\text{within}} = \dfrac{\bar{R}}{d_2}$ | **ศักยภาพสูงสุด** (ไม่สน Center!) | **ไม่มีค่า $C_p$** (`N/A`) |
| **$C_{pk(AIAG)}$** | $\min\left(\dfrac{\text{USL} - \bar{\bar{x}}}{3\hat{\sigma}_{\text{within}}},\; \dfrac{\bar{\bar{x}} - \text{LSL}}{3\hat{\sigma}_{\text{within}}}\right)$ | $\hat{\sigma}_{\text{within}} = \dfrac{\bar{R}}{d_2}$ | **ความสามารถจริงระยะสั้น** (ต้อง $\le C_p$ เสมอ) | ใช้ $C_{pl}$ (มีแค่ LSL) หรือ $C_{pu}$ (มีแค่ USL) |
| **$P_p$** | $\dfrac{\text{USL} - \text{LSL}}{6 s_{\text{overall}}}$ | $s_{\text{overall}} = \sqrt{\dfrac{\sum (x_i - \bar{\bar{x}})^2}{N - 1}}$ | **สมรรถนะระยะยาว** (รวม Shift/Drift ทั้งหมด) | **ไม่มีค่า $P_p$** (`N/A`) |
| **$C_{pk(JEDEC)}$** | $\min\left(\dfrac{\text{USL} - \bar{\bar{x}}}{3 s_{\text{overall}}},\; \dfrac{\bar{\bar{x}} - \text{LSL}}{3 s_{\text{overall}}}\right)$ | $s_{\text{overall}}$ | **สมรรถนะจริงระยะยาว** (ใช้ SD รวมทุกชิ้น) | ใช้ $P_{pl}$ หรือ $P_{pu}$ |

**ค่าคงที่ $d_2$ ที่ใช้บ่อย:** `n=2: 1.128` | `n=3: 1.693` | `n=4: 2.059` | **`n=5: 2.326`**

---

## 3. ตารางวินิจฉัย $C_{pk(AIAG)}$ เทียบ $C_{pk(JEDEC)}$ และตาราง PPM

| รูปแบบผลลัพธ์ | ความหมายทางวิศวกรรม | วิธีแก้ไข |
|---|---|---|
| **$C_{pk(AIAG)} \approx C_{pk(JEDEC)}$ และ $C_{pk(AIAG)}$ ถึงเกณฑ์โรงงาน** (ยานยนต์/ทั่วไป $\ge 1.67$ · เซมิคอนดักเตอร์/อิเล็กทรอนิกส์ $\ge 1.50$) | กระบวนการ **เก่งพอ** (ความเสถียรยืนยันด้วย Control Chart) | รักษาเสถียรภาพด้วย SPC |
| **$C_{pk(AIAG)} \gg C_{pk(JEDEC)}$** | เครื่องดีในชั่วโมง แต่ **ไหล/กระโดดข้ามเวลา (Unstable!)** | จับ Special Cause ระหว่าง Subgroup ก่อน |
| **$C_p \gg C_{pk(AIAG)}$** | การกระจายแคบดีแล้ว แต่ **Center เบี้ยวจาก Target** | ปรับ Offset เข้าหา Target |
| **$C_p \approx C_{pk(AIAG)} < 1.00$** | อยู่ตรงกลางและเสถียรแล้ว แต่เครื่องกว้างเกินสเปก | ลด Variation ที่ 5M1E (ห้ามแค่ปรับ Offset) |

- **Capability ↔ PPM (Centered):** `1.00 ≈ 2,700 PPM` | `1.33 ≈ 63 PPM` | **`1.50 ≈ 6.8 PPM`** | **`1.67 ≈ 0.57 PPM`** | `2.00 ≈ 0.002 PPM (3.4 PPM w/ 1.5σ shift)`

---

## 4. เกณฑ์ผ่าน Cpk(AIAG)/Cpk(JEDEC) ของโรงงาน (ตามอุตสาหกรรม) และ 3 Gates

**3 ด่านบังคับก่อนรายงาน $C_{pk(AIAG)}$:** `1) MSA ผ่าน (%GRR ≤ 10%, ndc ≥ 5)` → `2) Control Chart เสถียร` → `3) Normality ผ่าน (p ≥ 0.05)`

| อุตสาหกรรม · มาตรฐาน | σ ที่ใช้ | ผ่าน (เขียว) | ไม่ผ่าน (แดง) |
|---|---|---|---|
| **ยานยนต์ / งานทั่วไป · AIAG** | $\bar{R}/d_2$ (ภายในกลุ่ม) | **$C_{pk} \ge 1.67$** | **`< 1.67`** → Containment + แผนแก้ไข |
| **เซมิคอนดักเตอร์ / อิเล็กทรอนิกส์ · JEDEC** | SD ของข้อมูลดิบทั้งชุด (`JESD557C` p.8) | **$C_{pk} \ge 1.50$** | **`< 1.50`** → Containment + แผนแก้ไข |

> **$C_{pk(JEDEC)}$ เทียบ $C_{pk(AIAG)}$:** ชื่อดัชนีเหมือนกันแต่นิยาม σ ต่างกัน — **JESD557C p.8:** `Cp/Cpk(JEDEC)` ใช้ `ST` = SD ของข้อมูลดิบทั้งหมด (ใกล้ `Pp/Cpk(JEDEC)` ของ AIAG) ต้องระบุนิยามเวลารายงาน
> p.6 ผู้ผลิตกำหนด `Cpk(JEDEC)` target เองตามความสำคัญ · p.7 mean chart ใช้ SD ของค่าเฉลี่ยกลุ่ม (p.14 วิธีทางเลือก) · p.9 ต้องมี OCAP และสืบสาเหตุ
> **เลือกเกณฑ์ตามอุตสาหกรรม:** ยานยนต์และงานทั่วไปใช้ Cpk(AIAG) (σ ภายในกลุ่ม R̄/d2) ≥ 1.67 ส่วนเซมิคอนดักเตอร์และอิเล็กทรอนิกส์ใช้ Cpk(JEDEC) (SD ของข้อมูลดิบทั้งชุด) ≥ 1.50 โดยใช้มาตรฐานเดียวตามอุตสาหกรรมของงาน ปัด Cpk(AIAG)/Cpk(JEDEC) เป็นทศนิยม 2 ตำแหน่งก่อนเทียบ ถ้าต่ำกว่าเกณฑ์คือไม่ผ่าน ต้องทำ Containment และแผนแก้ไข · ตัวเลขเป็นเกณฑ์ของโรงงาน ไม่ใช่ข้อความจาก AIAG SPC หรือ `JESD557C`

---

## 5. อภิธานศัพท์ (Bilingual Glossary)

| Term (EN) | คำศัพท์ / ความหมาย (TH) |
|---|---|
| **Voice of Process (VOP)** | สมรรถนะธรรมชาติที่กระบวนการผลิตทำได้จริง ($\mu \pm 3\sigma = 6\sigma$) |
| **Voice of Customer (VOC)** | ขอบเขตสเปกที่ลูกค้าและแบบวิศวกรรมกำหนด (`USL, LSL, Target`) |
| **Taguchi Loss Function** | แนวคิดที่ว่าความสูญเสียทางคุณภาพเพิ่มขึ้นแบบกำลังสองเมื่อค่าเบี่ยงออกจาก Target แม้ยังไม่ตก Spec |
| **Unilateral Specification** | สเปกด้านเดียว (มีเฉพาะ LSL เช่น Pull Force หรือเฉพาะ USL เช่น Leakage) — ไม่สามารถคำนวณ $C_p$ ได้ |
| **Within-Subgroup Sigma ($\hat{\sigma}_{\text{within}}$)** | ความแปรปรวนระยะสั้นภายใน Subgroup ($\bar{R}/d_2$ หรือ $\bar{s}/c_4$) |
| **Overall SD ($s_{\text{overall}}$)** | ส่วนเบี่ยงเบนมาตรฐานรวมทุกชิ้นงาน ซึ่งรวมความแปรปรวนจาก Shift/Drift ข้ามเวลาไว้ด้วย |
| **Potential Capability ($C_p$)** | ศักยภาพความกว้างของกระบวนการเทียบ Spec โดยยังไม่คิดตำแหน่ง Center |
| **Actual Capability ($C_{pk(AIAG)}$)** | ความสามารถจริงระยะสั้นที่คิดทั้งความกว้างและระยะใกล้ขอบ Spec ฝั่งที่แย่ที่สุด |
| **Process Performance ($P_p, C_{pk(JEDEC)}$)** | สมรรถนะรวมระยะยาวของกระบวนการที่ใช้ $s_{\text{overall}}$ เป็นตัวหาร |
| **PPM / DPPM** | จำนวนชิ้นงานบกพร่องที่คาดว่าจะเกิดขึ้นต่อหนึ่งล้านชิ้น (Parts / Defects Per Million) |
| **PPAP Initial Process Study** | การศึกษาสมรรถนะเบื้องต้นก่อนอนุมัติผลิตจริงในอุตสาหกรรมยานยนต์ · หลักสูตรนี้ตัดสินด้วย $C_{pk}$ ตามเกณฑ์โรงงานของอุตสาหกรรมนั้น |
| **Factory Cpk(AIAG)/Cpk(JEDEC) Criteria (เกณฑ์ผ่านของโรงงาน)** | ยานยนต์/งานทั่วไป: Cpk(AIAG) $\ge 1.67$ · เซมิคอนดักเตอร์/อิเล็กทรอนิกส์: Cpk(JEDEC) $\ge 1.50$ · ปัด 2 ตำแหน่งก่อนเทียบ |
| **JEDEC `JESD557C` / `AEC-Q`** | มาตรฐานระบบ SPC (`JESD557C`) และคุณสมบัติชิ้นส่วนอิเล็กทรอนิกส์เกรดยานยนต์ (`AEC-Q`) |
| **OCAP / PAT / SBL / SYL** | แผนจัดการเมื่อหลุดควบคุมอัตโนมัติ (OCAP) และการคัดกรองทางสถิติในสายผลิตเซมิคอนดักเตอร์ (PAT, Bin/Yield Limits) |
