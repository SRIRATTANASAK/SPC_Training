# Module 3 Full Lesson Content (Web & MDX Ready — 27 Screens)

**Module 3: Confidence and Hypothesis Testing (กลยุทธ์การสุ่ม ช่วงความเชื่อมั่น และการทดสอบสมมติฐาน)**  
เอกสารนี้คือ **เนื้อหาบนหน้าจอฉบับสมบูรณ์ (On-Screen Teaching Copy)** สำหรับนักพัฒนาเว็บนำไปสร้างหน้าเว็บ/สไลด์ (MDX/React) คู่กับเสียงบรรยายใน [02_voiceover_th_en.md](02_voiceover_th_en.md) และตัวจำลองใน [04_interactive_logic.md](04_interactive_logic.md)

---

# LESSON M3-L1: Sampling Strategy (`3.1`)

## M3L1-S01 — Welcome & Why Sampling Strategy Matters
`<Asset id="AST-M3-001" />`
- **การสุ่มผิดวิธี ทำให้ข้อมูลหลอกเราทั้งไลน์:** จาก Module 2 เรารู้ว่าการสุ่มช่วยประหยัดเวลาและค่าใช้จ่าย แต่ถ้าเก็บข้อมูลผิดวิธี ข้อมูลที่ได้จะหลอกเราทั้งไลน์
- **เรียน 4 เรื่อง:** เก็บข้อมูล → ช่วงความเชื่อมั่น → ทดสอบสมมติฐาน → ลงมือทดสอบ

## M3L1-S02 — Three Steps of Data Collection for SPC
`<Asset id="AST-M3-002" />`
- **ขั้น 1:** กำหนด Rational Subgroup ก่อน (เลือกหน่วยที่จะนำมาไว้ในกลุ่มเดียวกัน)
- **ขั้น 2:** เลือกเทคนิคการสุ่ม (Simple Random, Systematic, Stratified, Cluster)
- **ขั้น 3:** กำหนดขนาดกลุ่มและความถี่ (เช่น 5 ชิ้นทุก 1 ชั่วโมง)

## M3L1-S03 — Rational Subgroup (heart of SPC)
`<Asset id="AST-M3-003" />`
- **นิยามของ Shewhart:** หยิบชิ้นงานที่ผลิตต่อเนื่องติดกันในเวลาสั้นๆ (`n = 4–5` ชิ้นเป็นค่าทั่วไป ไม่ใช่ข้อบังคับ)
- **ภายในกลุ่มต้องนิ่ง:** มีแต่ Common Cause (ห้ามเอาของ 2 เครื่องหรือคนละกะมารวมกัน)
- **ระหว่างกลุ่มต้องกว้าง:** จับ Special Cause (Tool Wear, เปลี่ยน Lot, อุณหภูมิไหล) ได้ชัดเจน

## M3L1-S04 — Sampling Techniques: five usable methods
`<Asset id="AST-M3-004" />` `<Interactive id="INT-M3-L1-01" />`
- **5 เทคนิคที่ใช้กับ SPC ได้:** Simple Random, Systematic, Stratified, Cluster, Multi-stage
- **Simple Random · Systematic:** สุ่มเท่ากันทุกชิ้น vs สุ่มทุกช่วงคงที่ (ระวังรอบเครื่องจักรตรงกับรอบเก็บ)
- **Stratified · Cluster / Multi-stage:** เก็บครบทุกกลุ่มย่อย (Cavity/กะ) vs เก็บเป็นชุด (เช่น 2 จาก 6 พาเลท)
- **Non-probability 4 วิธี:** ไม่ควรใช้กับ SPC เพราะผลอาจเอนเอียง

## M3L1-S05 — Subgroup Size, Number and Frequency
`<Asset id="AST-M3-005" />`
- **ขนาดกลุ่ม `n` เพิ่ม → ขีดจำกัดแคบลง:** จับการเปลี่ยนแปลงเล็กๆ ได้ไวขึ้น แลกกับค่าใช้จ่ายในการวัด
- **โดยทั่วไป 25 กลุ่มขึ้นไป (รวมราว 100 ค่าขึ้นไป):** เพื่อให้สาเหตุสำคัญมีโอกาสปรากฏครบ
- **ความถี่ตามความเร็วที่กระบวนการเปลี่ยน:** เปลี่ยนเร็วเก็บถี่ขึ้น (การคำนวณ `n` ตามสูตรดูที่บทช่วงความเชื่อมั่น `M3L2-S03`)

## M3L1-S06 — Lesson 1 Knowledge Check (`KC-M3-L1`)
- ทบทวน 4 ข้อ (`M3-Q001`, `M3-Q006`, `M3-Q061`, `M3-Q062`) จาก [06_assessment_bank.md](06_assessment_bank.md)

---

# LESSON M3-L2: Confidence Interval (`3.2`)

## M3L2-S01 — Point Estimate vs Interval Estimate
`<Asset id="AST-M3-005" />`
- **Point Estimate:** ตัวเลขเดียวที่ได้จากตัวอย่าง เช่น แรงดึงเฉลี่ยของ `MC-A` = `119.50 N`
- **ปัญหา:** ถ้าสุ่มใหม่อีก 20 ชิ้น ค่าเฉลี่ยคงไม่เท่า `119.50 N` เป๊ะ จึงต้องสร้าง **Interval Estimate (ช่วงความเชื่อมั่น)** เพื่อบอกช่วงที่เชื่อมั่นว่าค่าจริงของประชากร ($\mu$) ซ่อนอยู่ เช่น เก็บตัวอย่าง `n = 20` ชิ้น ได้ค่าเฉลี่ย `119.50 N` และ `s = 1.581 N` → ช่วงความเชื่อมั่น `95%` ของ $\mu$ คือ **`[118.76, 120.24] N`**

## M3L2-S02 — Confidence Level & Correct Interpretation
`<Asset id="AST-M3-006" />`
$$\text{CI} = \bar{x} \pm t_{\alpha/2, \, n-1} \left(\frac{s}{\sqrt{n}}\right)$$

- **Confidence Level (`90% / 95% / 99%`):** มาตรฐานอุตสาหกรรมนิยมใช้ **`95%`** ($\alpha = 0.05$)
- **การตีความที่ถูกต้อง:** *"หากเราสุ่มตัวอย่างซ้ำ 100 ชุด แล้วสร้างช่วง CI ขึ้นมา 100 ช่วง จะมีประมาณ 95 ช่วงที่ครอบคลุมค่าเฉลี่ยประชากร ($\mu$) ของกระบวนการ"*
- **ทำไมใช้ t-distribution แทน Z?** เพราะหน้างานจริงเรามักไม่รู้ $\sigma$ ของประชากร ต้องใช้ $s$ จากตัวอย่าง จึงต้องใช้ $t$-value ที่หางกว้างกว่าเล็กน้อย (เมื่อ $n$ ใหญ่ $t$ จะลู่เข้า $Z = 1.96$)

## M3L2-S03 — Margin of Error & Sample Size Planning
`<Asset id="AST-M3-007" />`
$$\text{Margin of Error (ME)} = t_{\alpha/2, \, n-1} \cdot \frac{s}{\sqrt{n}}, \qquad n = \left(\frac{Z_{\alpha/2} \cdot \sigma}{E}\right)^2$$
- **เงื่อนไขการใช้สูตร:** สูตร ME ใช้ $t$ กับ $s$ เมื่อเก็บข้อมูลตัวอย่างแล้ว ส่วนสูตร $n = (Z \cdot \sigma / E)^2$ ใช้ตอนวางแผนก่อนสุ่ม โดยประมาณ $\sigma$ จากข้อมูลเดิมหรือเกณฑ์ของกระบวนการ

- **ปัจจัย 3 ตัวที่ทำให้ช่วง CI แคบลง (แม่นยำขึ้น):**
  1. เพิ่มขนาดตัวอย่าง **`n`** *(ลด ME ตาม $1/\sqrt{n}$ — อยากลด ME ครึ่งหนึ่ง ต้องเพิ่ม $n$ ถึง **4 เท่า**!)*
  2. ลดความแปรปรวนกระบวนการ **`s`**
  3. ลด Confidence Level (เช่น `99%` → `95%` จะแคบลง แต่ความมั่นใจลดลง)

## M3L2-S04 — Interactive Confidence Interval & Sample Size Explorer
`<Interactive id="INT-M3-L2-01" />`
- ปรับ `Confidence Level (90/95/99%)`, `Sample Size (n = 5..100)`, `SD (s)` และกดปุ่ม **"Simulate 20 Repeated Samples"** เพื่อดูจำนวนช่วงสีเขียวที่จับค่า $\mu$ จริงได้เทียบกับช่วงสีแดงที่พลาดเป้า (~5% ที่ 95% CI!)

## M3L2-S05 — Lesson 2 Knowledge Check (`KC-M3-L2`)
- ทบทวน 2 ข้อ (`M3-Q014`, `M3-Q020`)

---

# LESSON M3-L3: Hypothesis Testing (`3.3`)

## M3L3-S01 — Null ($H_0$) vs Alternative ($H_1$) Hypothesis
`<Asset id="AST-M3-008" />`
- **เปรียบเหมือนศาลยุติธรรม:** *"ผู้ต้องหาบริสุทธิ์ไว้ก่อน จนกว่าจะมีหลักฐานพิสูจน์ชัดว่าผิด"*
  - **$H_0$ (Null Hypothesis):** สมมติฐานตั้งต้นว่า **"ไม่มีความแตกต่าง / ไม่มีการเปลี่ยนแปลง"** (เช่น $\mu_A = \mu_B$, หรือ $\mu = 120.0\text{ N}$)
  - **$H_1$ (Alternative Hypothesis):** สมมติฐานแย้งที่วิศวกรต้องการพิสูจน์ (Two-sided: $\mu_A \ne \mu_B$ หรือ One-sided: $\mu_B > \mu_A$)
- **กฎทอง:** เราไม่มีวันพูดว่า *"Accept $H_0$"* — พูดได้เพียง **"Reject $H_0$"** (หลักฐานพอ) หรือ **"Fail to Reject $H_0$"** (หลักฐานยังไม่พอ)

## M3L3-S02 — Alpha Risk ($\alpha$, Type I Error)
`<Asset id="AST-M3-009" />`
- **นิยาม:** **ปฏิเสธ $H_0$ ทั้งที่ความจริง $H_0$ เป็นจริง** = **False Alarm (สัญญาณเตือนลวง / Producer's Risk)**
- **ตัวอย่างโรงงาน:** เครื่องจักรทั้ง 2 ตัวผลิตได้เท่ากันปกติ แต่ผลสุ่มบังเอิญเพี้ยนจนสรุปว่า "เครื่องต่างกัน" แล้วสั่งหยุดไลน์ปรับเครื่องฟรี
- มาตรฐานทั่วไปกำหนด $\alpha = 0.05$ (`5%` ความเสี่ยงที่จะเตือนผิดพลาด)

## M3L3-S03 — Beta Risk ($\beta$, Type II Error) & Statistical Power
`<Asset id="AST-M3-010" />`
- **นิยาม:** **ไม่ปฏิเสธ $H_0$ ทั้งที่ความจริง $H_0$ ผิด** = **Escape Risk (พลาดจับความผิดปกติไม่เจอ / Consumer's Risk)**
- **Statistical Power ($1 - \beta$):** ความสามารถของแบบทดสอบในการ **"ตรวจจับความต่างที่เกิดขึ้นจริงให้เจอ"** (มาตรฐานอุตสาหกรรมต้องการ Power **$\ge 80\%$**, $\beta \le 0.20$)
- **ทำอย่างไรให้ Power สูงขึ้นโดยไม่เพิ่ม $\alpha$:** **เพิ่มขนาดตัวอย่าง $n$** หรือลด Measurement Noise (อีกทางคือตั้งเป้าจับความต่างที่มีขนาดใหญ่ขึ้น) — $\alpha$ ยังคงตามค่าที่ตั้งไว้ล่วงหน้า

| ความจริงในโรงงาน | ตัดสิน: Fail to Reject $H_0$ | ตัดสิน: Reject $H_0$ |
|---|---|---|
| **$H_0$ จริง (ไม่ต่าง/ปกติ)** | ✓ ตัดสินถูก ($1 - \alpha$) | **✕ Type I Error ($\alpha$ — False Alarm)** |
| **$H_0$ เท็จ (ต่างจริง/มีปัญหา)** | **✕ Type II Error ($\beta$ — Missed Signal)** | ✓ ตัดสินถูก (**Power = $1 - \beta$**) |

## M3L3-S04 — Understanding p-value
`<Asset id="AST-M3-011" />`
- **นิยาม:** โอกาสที่จะได้ข้อมูลต่างเท่านี้ (หรือมากกว่า) **หากสมมติว่า $H_0$ เป็นจริง**
- **กติกาจำง่าย:** ***"If the p is low, the Null must go!"***
  - **`p-value < α` (เช่น `< 0.05`)** → **Reject $H_0$** (หลักฐานชัดว่าแตกต่างอย่างมีนัยสำคัญทางสถิติ)
  - **`p-value ≥ α` (เช่น `≥ 0.05`)** → **Fail to Reject $H_0$** (หลักฐานยังไม่พอสรุปว่าต่าง)

## M3L3-S04B — Borderline p-value: Two JMP Examples
- **โปรแกรมแสดง `p = 0.0500` เหมือนกัน แต่ตัดสินต่างกัน** (ใน JMP เครื่องหมาย `*` หมายถึง `p < 0.05`)
  - **ตัวอย่าง 1** เทียบค่าเฉลี่ยกับเป้า `181.65` (`n = 20`): ค่าเฉลี่ย `180.55`, CI95 = `179.45005` ถึง `181.64995` **ไม่รวมเป้า** → `p < 0.05` (`0.0500*`) → **Reject $H_0$**
  - **ตัวอย่าง 2** เทียบ 2 เครื่อง (เครื่องละ `n = 20`): ผลต่าง `-0.555`, CI95 = `-1.1101` ถึง `+0.00009` **รวม 0** → `p > 0.05` (`0.0500`) → **Fail to Reject $H_0$**
- **ทั้งสองผลก้ำกึ่ง ห้ามตัดสินจาก p-value อย่างเดียว:**
  1. ดูทศนิยมเพิ่ม และช่วงความเชื่อมั่น (CI95)
  2. ห้ามเปลี่ยน α หรือเปลี่ยนเป็นทดสอบทางเดียวหลังเห็นผล (ทั้งสองตัวอย่างมี `Prob < t = 0.0250`)
  3. ตรวจข้อมูลผิดปกติ และระบบวัด
  4. เทียบขนาดผลต่างกับสเปก
  5. ยืนยันด้วยข้อมูลชุดใหม่ โดยกำหนด `n` ล่วงหน้า
- **หมายเหตุ:** หลักสูตรนี้ใช้ `p < α` = Reject $H_0$ · บางโปรแกรม เช่น Minitab ใช้ `p ≤ α`

## M3L3-S05 — Statistical vs Practical Significance
`<Asset id="AST-M3-012" />`
- **คำเตือนสำหรับวิศวกร:** ถ้าเก็บตัวอย่างเยอะมาก เช่น `n = 10,000` ชิ้น ความต่างเพียง **`0.002 mm`** (สมมติ $\sigma \approx 0.06$ mm) ก็อาจได้ `p-value = 0.001` (Statistically Significant) ทั้งที่ในทางวิศวกรรมไม่มีผลต่อฟังก์ชันชิ้นงานเลย (Not Practically Significant) — **ต้องดู Confidence Interval ของความต่างร่วมกับ Specification เสมอ!**
- **ในทางกลับกัน:** ถ้ามีตัวอย่างเพียง `n = 5` ชิ้น แม้ความต่างจะถึง **`0.05 mm`** (สมมติ $\sigma \approx 0.06$ mm) จะได้ `p-value ≈ 0.062` (ยังไม่มีนัยสำคัญทางสถิติ)

## M3L3-S06 — Interactive Alpha–Beta–Power Visualizer
`<Interactive id="INT-M3-L3-01" />`
- **จุดสำคัญ:** α กับ β แลกกัน — ลด α อย่างเดียวจะทำให้ β สูงขึ้น เมื่อคง α ไว้ การเพิ่มขนาดตัวอย่าง (n) จะลด β และความต่างจริง (Δ) ที่ใหญ่ขึ้นก็จับได้ง่ายขึ้น โดย α ไม่เปลี่ยน

## M3L3-S07 — Lesson 3 Knowledge Check (`KC-M3-L3`)
- ทบทวน 3 ข้อ (`M3-Q027`, `M3-Q034`, `M3-Q039`)

---

# LESSON M3-L4: Practical Tests & Machine A vs B Workshop (`3.4`)

## M3L4-S01 — Practical Test Roadmap & Prerequisite Assumptions
`<Asset id="AST-M3-013" />`
- **ก่อนรัน T-Test หรือ ANOVA ต้องเช็ค 3 ข้อเสมอ:**
  1. **Independence:** ข้อมูลสุ่มอิสระ ไม่ปนกัน
  2. **Normality Check:** Anderson-Darling `p-value >= 0.05` (หรือถ้า $n$ ใหญ่ CLT ช่วยได้; หากเบ้มากใช้ Non-parametric เช่น Mann-Whitney / Kruskal-Wallis)
  3. **Equal Variance Check (สำหรับ 2-Sample / ANOVA):** Levene's / F-test `p-value >= 0.05` → ถ้าความแปรปรวนไม่เท่ากัน ใช้ **Welch's T-Test** (เป็นค่า Default ของ Minitab!)

## M3L4-S02 — 1-Sample T-Test
`<Asset id="AST-M3-014" />`

$$t = \frac{\bar{x} - \mu_0}{s / \sqrt{n}}, \qquad df = n - 1$$

- **ใช้เมื่อไร:** เทียบค่าเฉลี่ยของ **1 กระบวนการ** กับ **Target / Standard ($\mu_0$)**
- **ตัวอย่างหน้างาน (`MC-A` จาก Workshop):** เป้าหมาย `120.0 N`, วัด 20 ชิ้นได้ $\bar{x} = 119.50\text{ N}, s = 1.5808\text{ N}$
  - $t = \frac{119.50 - 120.00}{1.5808 / \sqrt{20}} = -1.415$ (`p = 0.173 >= 0.05`) → **Fail to Reject $H_0$** (ค่าเฉลี่ยยังไม่ต่างจากเป้า 120 N อย่างมีนัยสำคัญ)
  - เขตปฏิเสธ: $|t| > 2.093$ (`df = 19`, $\alpha = 0.05$ สองด้าน) ค่า $t = -1.415$ ไม่อยู่ในเขตนี้ จึงไม่ปฏิเสธ $H_0$

## M3L4-S03 — 2-Sample T-Test (vs Paired T-Test)
`<Asset id="AST-M3-015" />`

$$t = \frac{\bar{x}_1 - \bar{x}_2}{\sqrt{\frac{s_1^2}{n_1} + \frac{s_2^2}{n_2}}}$$

- **2-Sample T-Test (Independent):** เทียบ 2 กลุ่มอิสระกัน เช่น `Machine A` (20 ชิ้น) vs `Machine B` (อีก 20 ชิ้น)
- **ระวังแยกให้ออกกับ Paired T-Test:** ถ้าวัด **"ชิ้นงานชุดเดียวกัน"** ก่อน-หลังอบความร้อน หรือวัดชิ้นเดิมด้วย 2 เครื่องมือวัด → ต้องใช้ **Paired T-Test** (วิเคราะห์ผลต่างรายคู่ $d_i$) เพื่อตัดความแปรปรวนระหว่างชิ้นงานออก!

## M3L4-S04 — ANOVA Concept (Analysis of Variance)
`<Asset id="AST-M3-016" />`

$$F = \frac{\text{Variation Between Groups (MS}_{\text{between}}\text{)}}{\text{Variation Within Groups (MS}_{\text{within}}\text{)}}$$

- **ทำไมไม่ทำ 2-Sample T-Test หลายๆ คู่แทน ANOVA?** เพราะถ้ามี 4 แม่พิมพ์ (`Cavity 1–4`) ต้องจับคู่เทียบถึง 6 ครั้ง ทำให้ความเสี่ยง False Alarm รวมพุ่งจาก 5% เป็น **`1 - 0.95⁶ = 26.5%`**!
- **ANOVA** ทดสอบพร้อมกันทีเดียว ($H_0: \mu_1 = \mu_2 = \mu_3 = \mu_4$): ถ้า `p-value < 0.05` แปลว่า *มีอย่างน้อย 1 คู่ที่ต่างกัน* แล้วค่อยใช้ Post-hoc test (Tukey) ชี้เป้าว่าตัวไหนต่าง (และตรวจ Residual Diagnostics ด้วย)

## M3L4-S05 — Interactive Test Selection Wizard
`<Interactive id="INT-M3-L4-01" />`
- ฝึกเลือกเครื่องมือทดสอบ (`1-Sample T`, `2-Sample T`, `Paired T`, `One-Way ANOVA`, `Equal Variance / Non-parametric`) จากโจทย์โรงงาน 6 สถานการณ์

## M3L4-S06 — Workshop: เปรียบเทียบ Machine A vs Machine B
`<Interactive id="INT-M3-L4-02" />`
- **ไฟล์ข้อมูล:** [data/workshop_m3_machine_a_vs_b.csv](../../data/workshop_m3_machine_a_vs_b.csv) (`Pull_Force_N` ของ `MC-A` 20 ชิ้น vs `MC-B` 20 ชิ้น, Target = `120.0 N`, `LSL = 105.0 N`)
- **ภารกิจ 4 ขั้นตอน:**
  1. ตรวจ 95% CI ของ `MC-A` และ `MC-B` รวมถึงทำ **1-Sample T-Test** ของ `MC-A` เทียบเป้า `120.0 N`
  2. ตรวจ **Equal Variance (F-Test)** ระหว่าง `MC-A` และ `MC-B`
  3. รัน **2-Sample T-Test** ($H_0: \mu_A = \mu_B$) และอ่านค่า `t-stat`, `p-value`, และ `95% CI ของผลต่าง`
  4. สรุปการตัดสินใจเชิงวิศวกรรม (Statistical vs Practical Significance)

## M3L4-S07 — Workshop Step-by-Step Solution
`<Asset id="AST-M3-017" />`
- **`MC-A`:** Mean = `119.500 N`, SD = `1.581 N`, 95% CI = `[118.760, 120.240] N` → 1-Sample `t = -1.415, p = 0.173` (ตรงเป้า `120 N`)
- **`MC-B`:** Mean = `125.150 N`, SD = `1.290 N`, 95% CI = `[124.546, 125.754] N`
- **Variance Check:** `F = 1.501` (`< 2.53`, `p = 0.382 >= 0.05`) → ความแปรปรวนใกล้เคียงกัน
- **2-Sample T-Test (`MC-B - MC-A`):** ผลต่าง = **`+5.650 N`**, `t = 12.383`, `df = 38`, **`p < 0.0001`**, 95% CI ของผลต่าง = **`[4.726, 6.574] N`** → **Reject $H_0$** (`MC-B` แข็งแรงกว่า `MC-A` อย่างชัดเจนทั้งทางสถิติและทางวิศวกรรม แถม Cycle Time เร็วกว่าเล็กน้อย!)

## M3L4-S08 — Practical Summary & Bridge to Module 4
`<Asset id="AST-M3-018" />`
- ทบทวน Workflow: `Sample Strategy → CI → Assumptions Check → Hypothesis Test → Practical Action` และเชื่อมต่อไป **Module 4 (Process Capability: Cp/Cpk(AIAG)/Pp/Cpk(JEDEC))**

## M3L4-S09 — Module 3 Final Assessment (`EXAM-M3`)
- สอบประมวลผลสุ่ม **20 ข้อ** (`M3-Q001`–`M3-Q060`) | เกณฑ์ผ่าน **80% (`16/20`)**
