# Module 9 Voice Over Script Package (Thai Primary + TTS-Ready + EN Reference)

**Module:** Module 9 — MSA Connection to SPC (`Why MSA Before SPC`, `Gage R&R`, `Bias / Linearity / Stability` & Report Workshop)  
**Total Audio Tracks:** 30 Tracks (`AUD-M9L1-S01` .. `AUD-M9L4-S09`)  
**Dual Format Ready:** Display Script (TH) สำหรับนักพากย์/Sync Animation + TTS Clean Script (TH) ปลอดสัญลักษณ์ พร้อมป้อน AI Thai TTS ทันที

---

## LESSON M9-L1: Why MSA Before SPC

### AUD-M9L1-S01 (25 sec) — Welcome: Is Your Control Chart Lying?
- **Display Script (TH):**  
  ยินดีต้อนรับสู่ Module 9 ! [PAUSE-1] [ANIM: msa_hero] เคยสงสัยไหมว่าทำไมบางครั้ง Control Chart ถึงร้องเตือนมั่ว หรือค่า $C_{pk}$ ตกต่ำทั้งที่เครื่องจักรยังดีอยู่? คำตอบมักซ่อนอยู่ใน **ระบบการวัด หรือ MSA** กฎเหล็กคือต้องตรวจ MSA ให้ผ่านก่อนเชื่อถือกราฟ SPC เสมอ
- **TTS Clean Script (TH):**  
  ยินดีต้อนรับสู่ โมดูล เก้า, เคยสงสัยไหมว่าทำไมบางครั้ง คอนโทรล ชาร์ท ถึงร้องเตือนมั่ว หรือค่า ซีพีเค ตกต่ำทั้งที่เครื่องจักรยังดีอยู่ คำตอบมักซ่อนอยู่ใน ระบบการวัด หรือ เอ็มเอสเอ กฎเหล็กคือต้องตรวจ เอ็มเอสเอ ให้ผ่านก่อนเชื่อถือกราฟ เอสพีซี เสมอ
- **EN Reference:**  
  Welcome to Module Nine: MSA Connection to SPC. Have you ever wondered why a Control Chart sometimes triggers false alarms or shows low Cpk(AIAG) even when the machine is healthy? The answer often hides in the measurement system, or MSA. The golden rule is to always pass MSA before trusting your SPC charts.

### AUD-M9L1-S02 (40 sec) — The Observed Variance Equation
- **Display Script (TH):**  
  ตัวเลขทุกตัวที่เราอ่านจากเครื่องวัด ไม่ใช่ขนาดจริงของชิ้นงานร้อยเปอร์เซ็นต์ [ANIM: variance_stack] แต่มาจาก **ความแปรปรวนจริงของชิ้นงาน บวกกับ ความแปรปรวนของเครื่องวัด** ถ้าความแปรปรวนของเครื่องวัดใหญ่เกินไป มันจะทำให้เส้นควบคุมถ่างออก เกิด False OOC และกดค่า **`Cpk(AIAG)` จริงให้ดูต่ำลง** จนไม่ผ่านเกณฑ์ Cpk(AIAG) ของโรงงานได้เลย
- **TTS Clean Script (TH):**  
  ตัวเลขทุกตัวที่เราอ่านจากเครื่องวัด ไม่ใช่ขนาดจริงของชิ้นงานร้อยเปอร์เซ็นต์ แต่มาจาก ความแปรปรวนจริงของชิ้นงาน บวกกับ ความแปรปรวนของเครื่องวัด ถ้าความแปรปรวนของเครื่องวัดใหญ่เกินไป มันจะทำให้เส้นควบคุมถ่างออก เกิด ฟอลส์ โอโอซี และกดค่า ซีพีเค จริงให้ดูต่ำลง จนไม่ผ่านเกณฑ์ ซีพีเค ของโรงงานได้เลย
- **EN Reference:**  
  Every number we read from a gage is not one hundred percent the true part dimension, but comes from true part variation plus gage variation. If gage variation is too large, it widens control limits, causes false out-of-control signals, and artificially deflates true Cpk(AIAG) so it can even fall below the factory Cpk(AIAG) criterion.

### AUD-M9L1-S03 (40 sec) — Cpk(AIAG) Distortion & 10-to-1 Resolution Rule
- **Display Script (TH):**  
  ลองดูตัวอย่างตัวเลข [ANIM: cpk_distortion] ถ้า `%GRR` สูงถึง 70 เปอร์เซ็นต์ ค่า $C_{pk}$ ที่วัดได้จะหดหายไปเกือบ **30 เปอร์เซ็นต์** เลยทีเดียว! [PAUSE-1] และอย่าลืมกฎ **10 ต่อ 1**: ความละเอียดของเครื่องวัดต้องละเอียดอย่างน้อย **1 ใน 10 ของ Tolerance** เช่น Tolerance 0.10 มิลลิเมตร ห้ามใช้เวอร์เนียร์ 0.05 มิลลิเมตรเด็ดขาด
- **TTS Clean Script (TH):**  
  ลองดูตัวอย่างตัวเลข ถ้า เปอร์เซ็นต์ จีอาร์อาร์ สูงถึง เจ็ดสิบ เปอร์เซ็นต์ ค่า ซีพีเค ที่วัดได้จะหดหายไปเกือบ สามสิบ เปอร์เซ็นต์ เลยทีเดียว, และอย่าลืมกฎ สิบ ต่อ หนึ่ง ความละเอียดของเครื่องวัดต้องละเอียดอย่างน้อย หนึ่งในสิบ ของ ทอเลอแรนซ์ เช่น ทอเลอแรนซ์ ศูนย์จุดหนึ่งศูนย์ มิลลิเมตร ห้ามใช้เวอร์เนียร์ ศูนย์จุดศูนย์ห้า มิลลิเมตรเด็ดขาด
- **EN Reference:**  
  Let us look at a numerical example. If percent GRR reaches seventy percent, the measured Cpk(AIAG) can shrink by nearly thirty percent. And do not forget the ten-to-one rule: gage resolution must be at least one-tenth of tolerance. For example, with a tolerance of zero point one zero millimeters, never use a zero point zero five millimeter vernier caliper.

### AUD-M9L1-S04 (30 sec) — Interactive Gage R&R Impact Simulator
- **Display Script (TH):**  
  ลองเลื่อน Slider เพิ่มค่า `%Repeatability` และ `%Reproducibility` ด้านล่าง เพื่อดูกราฟ Control Chart เกิด False Signal และค่า `Cpk(AIAG)` ถูกกดต่ำลงแบบ Real-time
- **TTS Clean Script (TH):**  
  ลองเลื่อน สไลเดอร์ เพิ่มค่า เปอร์เซ็นต์ รีพีททะบิลิตี้ และ เปอร์เซ็นต์ รีโพรดิวซิบิลิตี้ ด้านล่าง เพื่อดูกราฟ คอนโทรล ชาร์ท เกิด ฟอลส์ ซิกแนล และค่า ซีพีเค ถูกกดต่ำลงแบบ เรียลไทม์
- **EN Reference:**  
  Adjust Repeatability and Reproducibility sliders below to watch false out-of-control signals appear and observed Cpk(AIAG) drop in real time.

### AUD-M9L1-S05 (20 sec) — Lesson 1 Knowledge Check
- **Display Script (TH):**  
  เช็คความเข้าใจเรื่องผลกระทบของ MSA ต่อ Control Chart และกฎ 10 ต่อ 1 จำนวน 2 ข้อ
- **TTS Clean Script (TH):**  
  เช็คความเข้าใจเรื่องผลกระทบของ เอ็มเอสเอ ต่อ คอนโทรล ชาร์ท และกฎ สิบ ต่อ หนึ่ง จำนวน สอง ข้อ
- **EN Reference:**  
  Answer two review questions on the impact of MSA on Control Charts and the ten-to-one resolution rule.

## LESSON M9-L2: Gage R&R (`Repeatability`, `Reproducibility`, `%GRR`, `ndc`)

### AUD-M9L2-S01 (40 sec) — Repeatability (`EV`) vs Reproducibility (`AV`)
- **Display Script (TH):**  
  Gage R&R แยกความแปรปรวนออกเป็น 2 ตัว [ANIM: ev_vs_av] ตัวแรก **Repeatability หรือ `EV`** คือ **คนเดิม เกจเดิม ชิ้นเดิม** วัดซ้ำแล้วค่าแกว่ง สะท้อนคุณภาพตัวเครื่องวัด [PAUSE-1] ตัวที่สอง **Reproducibility หรือ `AV`** คือ **คนวัดต่างกัน** แต่วัดชิ้นเดียวกันแล้วค่าเฉลี่ยต่างกัน สะท้อนความต่างของวิธีจับหรือแรงกด
- **TTS Clean Script (TH):**  
  เกจ อาร์แอนด์อาร์ แยกความแปรปรวนออกเป็น สอง ตัว ตัวแรก รีพีททะบิลิตี้ หรือ อีวี คือ คนเดิม เกจเดิม ชิ้นเดิม วัดซ้ำแล้วค่าแกว่ง สะท้อนคุณภาพตัวเครื่องวัด, ตัวที่สอง รีโพรดิวซิบิลิตี้ หรือ เอวี คือ คนวัดต่างกัน แต่วัดชิ้นเดียวกันแล้วค่าเฉลี่ยต่างกัน สะท้อนความต่างของวิธีจับหรือแรงกด
- **EN Reference:**  
  Gage R and R separates variation into two components. First, Repeatability, or EV, measures variation when the same appraiser uses the same gage on the same part repeatedly, reflecting gage quality. Second, Reproducibility, or AV, measures average differences when different appraisers measure the same part, reflecting differences in holding technique or measuring force.

### AUD-M9L2-S02 (35 sec) — Standard `10 × 3 × 3` Study
- **Display Script (TH):**  
  มาตรฐาน **AIAG MSA** นิยมเก็บข้อมูลแบบ **`10 × 3 × 3`** [ANIM: study_matrix] คือใช้ **10 ชิ้นงาน** ที่กระจายตัวแทนช่วงผลิตจริง, **3 คนวัด**, วัดคนละ **3 รอบ** รวม **90 การวัด** โดยต้อง **ปิดเบอร์ชิ้นงานและสุ่มลำดับ (Blind & Randomized)** เพื่อไม่ให้คนวัดจำค่าเดิมได้
- **TTS Clean Script (TH):**  
  มาตรฐาน เอไอเอจี เอ็มเอสเอ นิยมเก็บข้อมูลแบบ สิบ คูณ สาม คูณ สาม คือใช้ สิบ ชิ้นงาน ที่กระจายตัวแทนช่วงผลิตจริง สาม คนวัด วัดคนละ สาม รอบ รวม เก้าสิบ การวัด โดยต้อง ปิดเบอร์ชิ้นงานและสุ่มลำดับ หรือ ไบลด์ แอนด์ แรนดอมไมซ์ เพื่อไม่ให้คนวัดจำค่าเดิมได้
- **EN Reference:**  
  A standard AIAG MSA study uses a ten by three by three design: ten parts representing the actual production range, three appraisers, and three trials each, totaling ninety measurements. The parts must be blind and randomized so appraisers cannot remember prior readings.

### AUD-M9L2-S03 (45 sec) — Key Formulas: `%GRR`, `%Tolerance` & `ndc`
- **Display Script (TH):**  
  ตัวชี้วัดสำคัญมี 3 ตัว [ANIM: grr_formulas] หนึ่ง **`%GRR` เทียบ Study Variation** ใช้ดูว่าเกจดีพอสำหรับ **ทำ SPC** หรือไม่ สอง **`%Tolerance`** ใช้ดูว่าเกจดีพอสำหรับ **คัด Spec** หรือไม่ และสาม **`ndc`** คือจำนวนกลุ่มข้อมูลที่เครื่องวัดแยกแยะได้ ซึ่งต้องไม่น้อยกว่า 5 ถ้ามีทั้ง **`%Tolerance`** และ **`%GRR` เทียบ Study Variation** โรงงานยึด **`%Tolerance`** ตัดสิน
- **TTS Clean Script (TH):**  
  ตัวชี้วัดสำคัญมี สาม ตัว หนึ่ง เปอร์เซ็นต์ จีอาร์อาร์ เทียบ สตัดดี้ แวริเอชั่น ใช้ดูว่าเกจดีพอสำหรับ ทำ เอสพีซี หรือไม่ สอง เปอร์เซ็นต์ ทอเลอแรนซ์ ใช้ดูว่าเกจดีพอสำหรับ คัด สเปก หรือไม่ และสาม เอ็นดีซี คือจำนวนกลุ่มข้อมูลที่เครื่องวัดแยกแยะได้ ซึ่งต้องไม่น้อยกว่า ห้า ถ้ามีทั้ง เปอร์เซ็นต์ ทอเลอแรนซ์ และ เปอร์เซ็นต์ จีอาร์อาร์ เทียบ สตัดดี้ แวริเอชั่น โรงงานยึด เปอร์เซ็นต์ ทอเลอแรนซ์ ตัดสิน
- **EN Reference:**  
  Evaluate three key metrics: percent GRR of Study Variation for SPC suitability, percent Tolerance for part acceptance, and ndc for distinct category resolution, which must be at least five. When both percent Tolerance and percent GRR of Study Variation are available, the plant uses percent Tolerance to decide.

### AUD-M9L2-S04 (40 sec) — AIAG Acceptance Criteria
- **Display Script (TH):**  
  เกณฑ์ตัดสินระบบวัดจำง่ายมาก [ANIM: aiag_criteria] ไม่เกิน **`10%`** ผ่าน, มากกว่า **`10%` ถึง `30%`** ใช้ได้แต่ต้องระวังและให้ Management ทวนสอบ, มากกว่า **`30%`** ห้ามใช้ ให้ติดป้ายและนำออกจากไลน์ [PAUSE-1] และ **`ndc`** ต้องมากกว่าหรือเท่ากับ **`5`** ต้องผ่านทั้งสองเกณฑ์ ผ่านตัวใดตัวหนึ่งไม่ได้
- **TTS Clean Script (TH):**  
  เกณฑ์ตัดสินระบบวัดจำง่ายมาก ไม่เกิน สิบ เปอร์เซ็นต์ ผ่าน, มากกว่า สิบ เปอร์เซ็นต์ ถึง สามสิบ เปอร์เซ็นต์ ใช้ได้แต่ต้องระวังและให้ แมเนจเมนต์ ทวนสอบ, มากกว่า สามสิบ เปอร์เซ็นต์ ห้ามใช้ ให้ติดป้ายและนำออกจากไลน์ และ เอ็นดีซี ต้องมากกว่าหรือเท่ากับ ห้า ต้องผ่านทั้งสองเกณฑ์ ผ่านตัวใดตัวหนึ่งไม่ได้
- **EN Reference:**  
  The measurement system criteria are easy to remember: ten percent or less passes; over ten percent up to thirty percent is usable with caution and requires Management verification; over thirty percent must not be used, so tag it out and remove it from the line; and ndc must be five or more. Both criteria must pass. Passing only one of them is not acceptable.

### AUD-M9L2-S05 (35 sec) — Diagnosing `EV > AV` vs `AV > EV`
- **Display Script (TH):**  
  เมื่อผลไม่ผ่าน ให้ดูว่าใครใหญ่กว่ากัน [ANIM: ev_av_fix] ถ้า **`EV` ใหญ่กว่า `AV`** แปลว่าตัวเกจหรือ Fixture หลวม ต้องซ่อมหรือเปลี่ยนเกจที่ละเอียดขึ้น แต่ถ้า **`AV` ใหญ่กว่า `EV`** แปลว่าคนวัดต่างกัน ต้องปรับ WI วิธีจับ หรือเปลี่ยนมาใช้ **Ratchet Stop Micrometer**
- **TTS Clean Script (TH):**  
  เมื่อผลไม่ผ่าน ให้ดูว่าใครใหญ่กว่ากัน ถ้า อีวี ใหญ่กว่า เอวี แปลว่าตัวเกจหรือ ฟิกซ์เจอร์ หลวม ต้องซ่อมหรือเปลี่ยนเกจที่ละเอียดขึ้น แต่ถ้า เอวี ใหญ่กว่า อีวี แปลว่าคนวัดต่างกัน ต้องปรับ ดับเบิลยูไอ วิธีจับ หรือเปลี่ยนมาใช้ แรตเชต สต็อป ไมโครมิเตอร์
- **EN Reference:**  
  When results fail, check which component is larger. If EV is greater than AV, the gage or fixture is loose and must be repaired or upgraded to a higher-resolution gage. If AV is greater than EV, appraisers differ, so standardize the holding work instruction or switch to a ratchet stop micrometer.

### AUD-M9L2-S06 (30 sec) — Interactive Repeatability vs Reproducibility Lab
- **Display Script (TH):**  
  ลองสลับดูอาการ `EV > AV` กับ `AV > EV` ใน Lab ด้านล่าง แล้วเลือกวิธีแก้ให้ `%GRR` ผ่านเกณฑ์
- **TTS Clean Script (TH):**  
  ลองสลับดูอาการ อีวี มากกว่า เอวี กับ เอวี มากกว่า อีวี ใน แล็บ ด้านล่าง แล้วเลือกวิธีแก้ให้ เปอร์เซ็นต์ จีอาร์อาร์ ผ่านเกณฑ์
- **EN Reference:**  
  Toggle between EV-dominant and AV-dominant scenarios below and apply the right corrective fix.

### AUD-M9L2-S07 (40 sec) — `X̄-R` vs `ANOVA` Calculation Methods
- **Display Script (TH):**  
  วิธีคำนวณ Gage R&R มี 2 แบบ [ANIM: xbar_r_vs_anova] **`X̄-R` Method** คำนวณมือง่าย ไว เหมาะกับ Quick Check หน้าไลน์ แต่แยก Interaction ไม่ได้ ส่วน **`ANOVA` Method** ใช้ซอฟต์แวร์คำนวณ แม่นยำกว่า แยก **`Part × Appraiser Interaction`** ได้ จึงเป็นวิธีที่ AIAG แนะนำหลักสำหรับรายงานส่งลูกค้า
- **TTS Clean Script (TH):**  
  วิธีคำนวณ เกจ อาร์แอนด์อาร์ มี สอง แบบ เอ็กซ์บาร์ อาร์ เมธอด คำนวณมือง่าย ไว เหมาะกับ ควิก เช็ก หน้าไลน์ แต่แยก อินเตอร์แอคชั่น ไม่ได้ ส่วน อะโนวา เมธอด ใช้ซอฟต์แวร์คำนวณ แม่นยำกว่า แยก พาร์ต คูณ แอปเพรเซอร์ อินเตอร์แอคชั่น ได้ จึงเป็นวิธีที่ เอไอเอจี แนะนำหลักสำหรับรายงานส่งลูกค้า
- **EN Reference:**  
  There are two Gage R and R calculation methods. Use the X-bar R method for quick shop-floor checks, though it cannot separate interaction. Choose the ANOVA method using software for higher accuracy and to separate part-by-appraiser interaction, making it AIAG's primary recommendation for customer reports.

### AUD-M9L2-S08 (40 sec) — Non-Destructive vs Destructive MSA
- **Display Script (TH):**  
  สำหรับ Variable MSA แบ่งเป็น 2 แบบ [ANIM: destructive_msa] **Non-Destructive** ชิ้นงานไม่เสีย วัดซ้ำชิ้นเดิมได้ ใช้ Crossed Study 10×3×3 ปกติ แต่ถ้าเป็น **Destructive** เช่น Pull Test ดึงขาด วัดซ้ำไม่ได้ ให้ใช้ **Nested Study** โดยสุ่มชิ้นงานจาก **Batch เดียวกันที่ผลิตต่อเนื่องติดกัน** แบ่งให้แต่ละคนวัด
- **TTS Clean Script (TH):**  
  สำหรับ แวริเอเบิล เอ็มเอสเอ แบ่งเป็น สอง แบบ นอนดีสตรักทีฟ ชิ้นงานไม่เสีย วัดซ้ำชิ้นเดิมได้ ใช้ ครอส สตัดดี้ สิบ คูณ สาม คูณ สาม ปะกะติ แต่ถ้าเป็น ดีสตรักทีฟ เช่น พูล เทสต์ ดึงขาด วัดซ้ำไม่ได้ ให้ใช้ เนสเต็ด สตัดดี้ โดยสุ่มชิ้นงานจาก แบตช์ เดียวกันที่ผลิตต่อเนื่องติดกัน แบ่งให้แต่ละคนวัด
- **EN Reference:**  
  Variable MSA has two types. Non-destructive tests repeat measurements on the same parts in a standard ten by three by three crossed study. Destructive tests like pull tests cannot re-measure the same part, so use a nested study by sampling parts from the same consecutively produced homogeneous batch and dividing them among appraisers.

### AUD-M9L2-S09 (40 sec) — Special Cases: `Appraiser = 1` & Automated Gage
- **Display Script (TH):**  
  ถ้ามี **Appraiser แค่ 1 คน** ทำ Gage R&R มาตรฐานไม่ได้ เพราะหา `AV` ไม่ได้ ให้แก้โดยทำ **Type 1 Gage Study** วัด Master ซ้ำ 50 ครั้งแทน [PAUSE-1] ส่วนกรณี **เครื่องวัดอัตโนมัติ** ที่คนแค่ Load งานแล้วกดปุ่ม ให้ทำ **EV Study** ของเครื่อง และลองสลับ 2–3 คนมา Load งานเพื่อพิสูจน์ว่าคนไม่มีผล
- **TTS Clean Script (TH):**  
  ถ้ามี แอปเพรเซอร์ แค่ หนึ่ง คน ทำ เกจ อาร์แอนด์อาร์ มาตรฐานไม่ได้ เพราะหา เอวี ไม่ได้ ให้แก้โดยทำ ไทป์ วัน เกจ สตัดดี้ วัด มาสเตอร์ ซ้ำ ห้าสิบ ครั้งแทน, ส่วนกรณี เครื่องวัดอัตโนมัติ ที่คนแค่ โหลด งานแล้วกดปุ่ม ให้ทำ อีวี สตัดดี้ ของเครื่อง และลองสลับ สอง ถึง สาม คนมา โหลด งานเพื่อพิสูจน์ว่าคนไม่มีผล
- **EN Reference:**  
  With only one appraiser, standard Gage R and R cannot be run because AV cannot be estimated—run a Type One Gage Study by measuring a master part fifty times instead. For automated gages where operators only load parts and press a button, run a machine EV study and have two to three operators load parts to prove human effect is negligible.

### AUD-M9L2-S10 (20 sec) — Lesson 2 Knowledge Check
- **Display Script (TH):**  
  ทบทวนความเข้าใจเรื่อง Gage R&R, `X̄-R` vs `ANOVA`, และ Destructive MSA จำนวน 2 ข้อ
- **TTS Clean Script (TH):**  
  ทบทวนความเข้าใจเรื่อง เกจ อาร์แอนด์อาร์ เอ็กซ์บาร์ อาร์ เทียบ อะโนวา และ ดีสตรักทีฟ เอ็มเอสเอ จำนวน สอง ข้อ
- **EN Reference:**  
  Complete two review questions on Gage R and R, X-bar R versus ANOVA, and destructive MSA.

## LESSON M9-L3: `Bias`, `Linearity` & `Stability`

### AUD-M9L3-S01 (35 sec) — Accuracy vs Precision
- **Display Script (TH):**  
  Gage R&R บอกแค่ว่าเกจวัด **เกาะกลุ่มกันไหม (Precision)** [ANIM: accuracy_precision] แต่ยังไม่บอกว่าวัด **ตรงความจริงไหม (Accuracy)** เราจึงต้องตรวจอีก 3 ตัวคือ **Bias, Linearity, และ Stability**
- **TTS Clean Script (TH):**  
  เกจ อาร์แอนด์อาร์ บอกแค่ว่าเกจวัด เกาะกลุ่มกันไหม หรือ พรีซิชั่น แต่ยังไม่บอกว่าวัด ตรงความจริงไหม หรือ แอคคิวราซี เราจึงต้องตรวจอีก สาม ตัวคือ ไบแอส ลิเนียริตี้ และ สเตบิลิตี้
- **EN Reference:**  
  Gage R and R evaluates precision only. To ensure true accuracy, you must also verify Bias, Linearity, and Stability.

### AUD-M9L3-S02 (35 sec) — Bias: Systematic Offset
- **Display Script (TH):**  
  **Bias** คือผลต่างระหว่าง **ค่าเฉลี่ยที่วัดได้** เทียบกับ **ค่าจริงของ Master Gage Block** [ANIM: bias_offset] ถ้าวัด Master ซ้ำ 10–15 ครั้งแล้ว `0` ไม่อยู่ในช่วงความเชื่อมั่น แปลว่าเกจมี Offset ต้อง **Zero หรือ Calibrate** ใหม่
- **TTS Clean Script (TH):**  
  ไบแอส คือผลต่างระหว่าง ค่าเฉลี่ยที่วัดได้ เทียบกับ ค่าจริงของ มาสเตอร์ เกจ บล็อก ถ้าวัด มาสเตอร์ ซ้ำ สิบ ถึง สิบห้า ครั้งแล้ว ศูนย์ ไม่อยู่ในช่วงความเชื่อมั่น แปลว่าเกจมี ออฟเซต ต้อง ซีโร่ หรือ คาลิเบรต ใหม่
- **EN Reference:**  
  Bias is the difference between the measured average and the true value of a master gage block. If measuring the master ten to fifteen times shows zero falls outside the confidence interval, the gage has an offset and must be zeroed or recalibrated.

### AUD-M9L3-S03 (40 sec) — Linearity: Bias Across Operating Range
- **Display Script (TH):**  
  **Linearity** คือการตรวจว่า **Bias คงที่ตลอดช่วงการใช้งาน** หรือไม่ [ANIM: linearity_slope] โดยใช้ Master อย่างน้อย **5 ขนาด** ตั้งแต่ค่าน้อยสุดถึงมากสุด ถ้ากราฟเอียงชัน แปลว่าวัดชิ้นเล็กแม่นแต่วัดชิ้นใหญ่เพี้ยน ต้องส่งซ่อมหรือสอบเทียบ
- **TTS Clean Script (TH):**  
  ลิเนียริตี้ คือการตรวจว่า ไบแอส คงที่ตลอดช่วงการใช้งาน หรือไม่ โดยใช้ มาสเตอร์ อย่างน้อย ห้า ขนาด ตั้งแต่ค่าน้อยสุดถึงมากสุด ถ้ากราฟเอียงชัน แปลว่าวัดชิ้นเล็กแม่นแต่วัดชิ้นใหญ่เพี้ยน ต้องส่งซ่อมหรือสอบเทียบ
- **EN Reference:**  
  Linearity checks whether bias stays constant across the operating range using at least five master sizes from smallest to largest. A steep slope means small parts read accurately while large parts drift off, requiring repair or calibration.

### AUD-M9L3-S04 (40 sec) — Stability: Consistency Over Time
- **Display Script (TH):**  
  **Stability** คือความนิ่งของเกจ **เมื่อเวลาผ่านไป** [ANIM: stability_chart] วิธีตรวจเท่มากคือเอา **Control Chart มาคุมเครื่องวัดเอง** โดยวัด Master Check Standard ทุกกะหรือทุกวัน ถ้าเกิดจุด OOC แปลว่าเกจเริ่ม Drift ต้องหยุดใช้ทันที
- **TTS Clean Script (TH):**  
  สเตบิลิตี้ คือความนิ่งของเกจ เมื่อเวลาผ่านไป วิธีตรวจเท่มากคือเอา คอนโทรล ชาร์ท มาคุมเครื่องวัดเอง โดยวัด มาสเตอร์ เช็ก สแตนดาร์ด ทุกกะหรือทุกวัน ถ้าเกิดจุด โอโอซี แปลว่าเกจเริ่ม ดริฟต์ ต้องหยุดใช้ทันที
- **EN Reference:**  
  Stability tracks gage consistency over time by using a control chart on the measuring instrument itself, measuring a master check standard every shift or day. Any out-of-control point means the gage is drifting and must be stopped from use immediately.

### AUD-M9L3-S05 (30 sec) — Interactive Bias, Linearity & Stability Diagnostic
- **Display Script (TH):**  
  ลองวินิจฉัยกราฟทั้ง 3 อาการและจับคู่วิธีแก้ไขที่ถูกต้องด้านล่าง
- **TTS Clean Script (TH):**  
  ลองวินิจฉัยกราฟทั้ง สาม อาการและจับคู่วิธีแก้ไขที่ถูกต้องด้านล่าง
- **EN Reference:**  
  Diagnose the three accuracy charts below and match each to its proper corrective action.

### AUD-M9L3-S06 (20 sec) — Lesson 3 Knowledge Check
- **Display Script (TH):**  
  เช็คความเข้าใจเรื่อง Bias, Linearity และ Stability จำนวน 2 ข้อ
- **TTS Clean Script (TH):**  
  เช็คความเข้าใจเรื่อง ไบแอส ลิเนียริตี้ และ สเตบิลิตี้ จำนวน สอง ข้อ
- **EN Reference:**  
  Answer two quick check questions on Bias, Linearity, and Stability.

## LESSON M9-L4: Gage R&R Report Workshop & Bridge to Module 10

### AUD-M9L4-S01 (40 sec) — Anatomy of 6-Panel Gage R&R Report
- **Display Script (TH):**  
  เวลาอ่าน **Gage R&R Report 6 ช่อง** จำหลักง่ายๆ [ANIM: report_6panel] หนึ่ง **`R` Chart** ต้องนิ่งอยู่ในเส้นควบคุม แต่สอง **`Xbar` Chart** ต้อง **หลุดออกนอกเส้น `UCL/LCL` ให้มากที่สุด** เพื่อพิสูจน์ว่าเกจแยกความต่างระหว่างชิ้นงานได้จริง!
- **TTS Clean Script (TH):**  
  เวลาอ่าน เกจ อาร์แอนด์อาร์ รีพอร์ต หก ช่อง จำหลักง่ายง่าย หนึ่ง อาร์ ชาร์ท ต้องนิ่งอยู่ในเส้นควบคุม แต่สอง เอ็กซ์บาร์ ชาร์ท ต้อง หลุดออกนอกเส้น ยูซีแอล แอลซีแอล ให้มากที่สุด เพื่อพิสูจน์ว่าเกจแยกความต่างระหว่างชิ้นงานได้จริง
- **EN Reference:**  
  When reading a six-panel Gage R and R report, the Range chart should stay in control while the X-bar chart should show points outside control limits to confirm part discrimination.

### AUD-M9L4-S02 (35 sec) — Workshop Intro: Pin OD Gage R&R Study
- **Display Script (TH):**  
  มาลงมือทำ Workshop อ่านผล **Gage R&R ของงาน Pin OD (`12.000 ± 0.100 mm`)** จากข้อมูลจริง 90 การวัดในไฟล์ CSV กัน มาดูว่าทำไมรายงานถึงสอบตกและต้องแก้ตรงไหน!
- **TTS Clean Script (TH):**  
  มาลงมือทำ เวิร์กช็อป อ่านผล เกจ อาร์แอนด์อาร์ ของงาน พิน โอดี ขนาด สิบสองจุดศูนย์ศูนย์ศูนย์ บวกลบ ศูนย์จุดหนึ่งศูนย์ศูนย์ มิลลิเมตร จากข้อมูลจริง เก้าสิบ การวัดในไฟล์ ซีเอสวี กัน มาดูว่าทำไมรายงานถึงสอบตกและต้องแก้ตรงไหน
- **EN Reference:**  
  In this workshop, analyze ninety real Pin OD measurements of twelve point zero zero zero plus or minus zero point one zero zero millimeters in the CSV dataset to diagnose why the Gage R and R failed and how to fix it.

### AUD-M9L4-S03 (35 sec) — Interactive Workshop: Reading & Fixing the Report
- **Display Script (TH):**  
  ตรวจตัวเลข `%GRR`, `%Tolerance`, `ndc` และค่าเฉลี่ยของ Appraiser A, B, C ด้านล่าง เพื่อชี้ตัวการและเลือกวิธีแก้ที่ถูกต้อง
- **TTS Clean Script (TH):**  
  ตรวจตัวเลข เปอร์เซ็นต์ จีอาร์อาร์ เปอร์เซ็นต์ ทอเลอแรนซ์ เอ็นดีซี และค่าเฉลี่ยของ แอปเพรเซอร์ เอ บี ซี ด้านล่าง เพื่อชี้ตัวการและเลือกวิธีแก้ที่ถูกต้อง
- **EN Reference:**  
  Inspect percent GRR, percent Tolerance, ndc, and appraiser averages below to pinpoint the culprit and apply the fix.

### AUD-M9L4-S04 (35 sec) — Workshop Solution: Before vs After
- **Display Script (TH):**  
  เฉลยชัดเจน! [ANIM: workshop_grr_sol] ตัวเครื่องวัดแม่นยำมาก (`EV` ต่ำ) แต่ `AV` สูง เพราะค่าเฉลี่ยของ Appraiser B ต่ำกว่าคนอื่นราว `0.022 mm` ซึ่งสันนิษฐานว่า B กดไมโครมิเตอร์แรงเกินไป (ต้องวัดแรงกดยืนยัน) ทำให้ `%GRR` พุ่งถึง `51.25%` ส่วนตัวอย่างสมมติเพื่อการสอน ถ้าเปลี่ยนมาใช้ Ratchet Stop ค่า `%GRR` จะลดเหลือต่ำกว่า `8%` และ `ndc >= 15` ผ่านเกณฑ์ทุกตัว!
- **TTS Clean Script (TH):**  
  เฉลยชัดเจน ตัวเครื่องวัดแม่นยำมาก อีวี ต่ำ แต่ เอวี สูง เพราะค่าเฉลี่ยของ แอปเพรเซอร์ บี ต่ำกว่าคนอื่นราว ศูนย์จุดศูนย์สองสอง มิลลิเมตร ซึ่งสันนิษฐานว่า บี กดไมโครมิเตอร์แรงเกินไป ต้องวัดแรงกดยืนยัน ทำให้ เปอร์เซ็นต์ จีอาร์อาร์ พุ่งถึง ห้าสิบเอ็ดจุดสองห้า เปอร์เซ็นต์ ส่วนตัวอย่างสมมติเพื่อการสอน ถ้าเปลี่ยนมาใช้ แรตเชต สต็อป ค่า เปอร์เซ็นต์ จีอาร์อาร์ จะลดเหลือต่ำกว่า แปด เปอร์เซ็นต์ และ เอ็นดีซี มากกว่าหรือเท่ากับ สิบห้า ผ่านเกณฑ์ทุกตัว
- **EN Reference:**  
  The solution is clear. The gage itself is very repeatable, with low EV, but AV is high because Appraiser B's average is about zero point zero two two millimeters lower than the others, presumably from pressing the micrometer too hard, which must be confirmed by measuring the force. This drives percent GRR up to fifty-one point two five percent. In a hypothetical teaching example, switching to a ratchet stop would cut percent GRR below eight percent and raise ndc to at least fifteen, passing every criterion.

### AUD-M9L4-S05 (30 sec) — Attribute MSA (`Kappa`) Quick Note
- **Display Script (TH):**  
  สำหรับงานตรวจด้วยสายตา **Pass/Fail** เราใช้ **Attribute MSA (`Kappa`)** [ANIM: kappa_scale] โดยต้องได้ **`Kappa >= 0.75`** และมี **Visual Boundary Samples** เป็นตัวเทียบมาตรฐาน
- **TTS Clean Script (TH):**  
  สำหรับงานตรวจด้วยสายตา พาส เฟล เราใช้ แอตทริบิวต์ เอ็มเอสเอ แคปป้า โดยต้องได้ แคปป้า มากกว่าหรือเท่ากับ ศูนย์จุดเจ็ดห้า เตรียมชิ้นงาน ห้าสิบชิ้น พร้อมคำตัดสินอ้างอิง และให้ตรวจโดยไม่รู้คำตัดสินนั้น และมี วิชวล บาวน์ดารี แซมเพิลส์ เป็นตัวเทียบมาตรฐาน
- **EN Reference:**  
  For visual pass or fail inspections, use Attribute MSA Kappa, targeting at least zero point seven five. Prepare fifty parts with reference decisions, have them inspected blind, and use visual boundary samples as standards.

### AUD-M9L4-S06 (35 sec) — Summary & Bridge to Module 10
- **Display Script (TH):**  
  ยินดีด้วยที่จบ **Module 9**! [PAUSE-1] [ANIM: m9_m10_bridge] ตอนนี้เรามีครบทั้งสถิติ, Capability, Control Chart, Problem Solving, และระบบวัด MSA แล้ว ใน **Module 10 บทส่งท้าย** เราจะลงสนาม **4 กรณีศึกษาอุตสาหกรรมมาตรฐาน AIAG** แบบครบวงจร!
- **TTS Clean Script (TH):**  
  ยินดีด้วยที่จบ โมดูล เก้า, ตอนนี้เรามีครบทั้งสถิติ คาพาบิลิตี้ คอนโทรล ชาร์ท พรอบเบลม ซอล์ฟวิ่ง และระบบวัด เอ็มเอสเอ แล้ว ใน โมดูล สิบ บทส่งท้าย เราจะลงสนาม สี่ กรณีศึกษาอุตสาหกรรมมาตรฐาน เอไอเอจี แบบครบวงจร
- **EN Reference:**  
  Congratulations on completing Module Nine! We now have statistics, Capability, Control Charts, Problem Solving, and MSA measurement systems covered. Next in the final Module Ten, we enter the field across four full AIAG-based industrial case studies.

### AUD-M9L4-S07 (20 sec) — Lesson 4 Knowledge Check
- **Display Script (TH):**  
  ทบทวนความเข้าใจเรื่องการอ่าน Gage R&R Report และ Attribute Kappa จำนวน 2 ข้อ
- **TTS Clean Script (TH):**  
  ทบทวนความเข้าใจเรื่องการอ่าน เกจ อาร์แอนด์อาร์ รีพอร์ต และ แอตทริบิวต์ แคปป้า จำนวน สอง ข้อ
- **EN Reference:**  
  Complete two review questions on reading Gage R and R reports and Attribute Kappa.

### AUD-M9L4-S08 (20 sec) — Module 9 Resources & Quick Checklist
- **Display Script (TH):**  
  ทบทวนเกณฑ์ AIAG MSA 4th Edition ใน Cheat Sheet ให้พร้อมก่อนเข้าสู่แบบทดสอบปลาย Module 9
- **TTS Clean Script (TH):**  
  ทบทวนเกณฑ์ เอไอเอจี เอ็มเอสเอ โฟร์ธ เอดิชั่น ใน ชีท ชีท ให้พร้อมก่อนเข้าสู่แบบทดสอบปลาย โมดูล เก้า
- **EN Reference:**  
  Review the AIAG MSA Fourth Edition criteria in the Cheat Sheet before starting the Module Nine Final Assessment.

### AUD-M9L4-S09 (20 sec) — Module 9 Final Exam
- **Display Script (TH):**  
  พร้อมแล้วเริ่มทำแบบทดสอบปลาย Module 9 จำนวน 20 ข้อ เกณฑ์ผ่าน 80 เปอร์เซ็นต์ สู้ๆ !
- **TTS Clean Script (TH):**  
  พร้อมแล้วเริ่มทำแบบทดสอบปลาย โมดูล เก้า จำนวน ยี่สิบ ข้อ เกณฑ์ผ่าน แปดสิบ เปอร์เซ็นต์ สู้สู้
- **EN Reference:**  
  Begin the twenty-question Module Nine Final Assessment. Score at least eighty percent to pass. You can do it!

## Pronunciation Guide (คู่มือออกเสียงคำศัพท์เทคนิค Module 9 สำหรับ Thai TTS / นักพากย์)

| คำศัพท์บนหน้าจอ | คำอ่านภาษาไทยสำหรับ TTS | หมายเหตุ |
|---|---|---|
| `MSA` | เอ็มเอสเอ | Measurement System Analysis |
| `Gage R&R` | เกจ อาร์แอนด์อาร์ | Repeatability & Reproducibility |
| `Repeatability (EV)` | รีพีททะบิลิตี้ (อีวี) | Equipment Variation |
| `Reproducibility (AV)` | รีโพรดิวซิบิลิตี้ (เอวี) | Appraiser Variation |
| `ndc` | เอ็นดีซี | Number of Distinct Categories |
| `Bias / Linearity / Stability` | ไบแอส / ลิเนียริตี้ / สเตบิลิตี้ | ความแม่นยำเชิงตำแหน่งและเวลา |
| `Ratchet Stop` | แรตเชต สต็อป | กลไกคุมแรงกดไมโครมิเตอร์ |
| `Kappa` | แคปป้า | ดัชนีความสอดคล้อง Attribute MSA |
