# Module 2 Voice Over Script Package (Thai Primary + TTS-Ready + EN Reference)

**Module:** Module 2 — Probability and Distribution  
**Total Audio Tracks:** 26 Tracks (`AUD-M2L1-S01` .. `AUD-M2L4-S08`)  
**Dual Format Ready:** Display Script (TH) สำหรับนักพากย์/Sync Animation + TTS Clean Script (TH) ปราศจากสัญลักษณ์คณิตศาสตร์ พร้อมป้อนเข้า AI Thai TTS ทันที

---

## LESSON M2-L1: Concept of Variation

### AUD-M2L1-S01 (45 sec) — Welcome & Why Variation Matters for Probability
- **Display Script (TH):**  
  ยินดีต้อนรับเข้าสู่ Module ที่ 2 ความน่าจะเป็นและการแจกแจง ใน Module ที่ 1 เรารู้แล้วว่า ทุกกระบวนการมีความแปรปรวน, คำถามสำคัญต่อไปของวิศวกรคือ ความแปรปรวนนั้นบอกโอกาสเกิดของเสีย หรือ Probability ได้อย่างไร? และทำไมทฤษฎีสถิติจึงเป็นหัวใจของ SPC, ในบทเรียนนี้ คุณจะได้เรียนรู้ 4 หัวข้อสำคัญ, หนึ่ง แยกแยะ Common Cause ออกจาก Special Cause Variation, สอง คำนวณความน่าจะเป็นพื้นฐาน, First Pass Yield หรือ FPY และแยก Population ออกจาก Sample, สาม เลือกใช้และคำนวณการแจกแจง Normal, Binomial และ Poisson ให้ตรงกับงานโรงงาน, และสี่ Central Limit Theorem หรือ CLT หัวใจสำคัญที่ทำให้ Control Chart ใช้งานได้จริง
- **TTS Clean Script (TH):**  
  ยินดีต้อนรับเข้าสู่ Module ที่ 2 ความน่าจะเป็นและการแจกแจง, ใน Module ที่ 1 เรารู้แล้วว่า ทุกกระบวนการมีความแปรปรวน, คำถามสำคัญต่อไปของวิศวกรคือ ความแปรปรวนนั้นบอกโอกาสเกิดของเสีย หรือ Probability ได้อย่างไร, และทำไมทฤษฎีสถิติจึงเป็นหัวใจของ SPC, ในบทเรียนนี้ คุณจะได้เรียนรู้ 4 หัวข้อสำคัญ, หนึ่ง แยกแยะ Common Cause ออกจาก Special Cause Variation, สอง คำนวณความน่าจะเป็นพื้นฐาน, First Pass Yield หรือ FPY และแยก Population ออกจาก Sample, สาม เลือกใช้และคำนวณการแจกแจง Normal, Binomial และ Poisson ให้ตรงกับงานโรงงาน, และสี่ Central Limit Theorem หรือ CLT หัวใจสำคัญที่ทำให้ Control Chart ใช้งานได้จริง
- **EN Reference:**  
  Welcome to Module 2: Probability and Distribution. In Module 1, we learned that every process has variation. The crucial engineering question is: how does variation translate into defect probability, and why is statistical theory the core of SPC? In this module, you will master four key areas: distinguishing Common Cause from Special Cause Variation, calculating basic probability, First Pass Yield (FPY), and distinguishing Population from Sample, selecting and calculating Normal, Binomial, and Poisson distributions, and understanding the Central Limit Theorem (CLT) that makes SPC control charts work in practice.
### AUD-M2L1-S02 (75 sec) — Common Cause & Special Cause Variation (Tampering Trap)
- **Display Script (TH):**  
  บนหน้าจอเปรียบเทียบความแปรปรวน 2 ประเภทที่วิศวกรต้องแยกให้ออกขาด [PAUSE-1] [ANIM: steady_wave] แบบแรกคือ Common Cause Variation หรือเสียงรบกวนปกติของระบบ [PAUSE-1] เกิดจากปัจจัยเล็กๆ น้อยๆ นับไม่ถ้วนที่แฝงอยู่ในเครื่องจักร วัตถุดิบ และสภาพแวดล้อมตามธรรมชาติ [PAUSE-1] กราฟจะแกว่งสม่ำเสมอ คาดเดาได้ เรียกว่ากระบวนการมีเสถียรภาพ หรือ Stable [PAUSE-1] หากต้องการลดความแปรปรวนนี้ ต้องแก้ที่การปรับปรุงระบบโดยวิศวกร ไม่ใช่ให้ช่างไปคอยหมุนปรับเครื่องหน้างาน [PAUSE-1] แบบที่สองคือ Special Cause Variation หรือความแปรปรวนจากสาเหตุพิเศษ [PAUSE-1] [ANIM: spike_shift] เปรียบเสมือนสัญญาณเตือนภัย เช่น มีดกลึงบิ่น จิ๊กหลวม หรือวัตถุดิบผิดสเปก [PAUSE-1] กราฟจะกระโดดหรือมีแนวโน้มไหลชัดเจน กระบวนการจะไม่เสถียร หรือ Unstable ต้องรีบสืบหาสาเหตุตาม Out-of-Control Action Plan [PAUSE-1] และข้อควรระวังสำคัญคือ หลุมพราง Tampering [PAUSE-1] หากระบบมีเพียง Common Cause แต่เราเข้าใจผิดไปปรับเครื่องหน้างานมั่วๆ อาจทำให้ความแปรปรวนเพิ่มได้ถึง 2 เท่า คือแกว่งกว้างขึ้นราว 1.4 เท่า
- **TTS Clean Script (TH):**  
  บนหน้าจอเปรียบเทียบความแปรปรวน 2 ประเภทที่วิศวกรต้องแยกให้ออกขาด, แบบแรกคือ Common Cause Variation หรือเสียงรบกวนปะกะติของระบบ, เกิดจากปัจจัยเล็กๆ น้อยๆ นับไม่ถ้วนที่แฝงอยู่ในเครื่องจักร วัตถุดิบ และสภาพแวดล้อมตามธรรมชาติ, กราฟจะแกว่งสม่ำเสมอ คาดเดาได้ เรียกว่ากระบวนการมีเสถียรภาพ หรือ Stable, หากต้องการลดความแปรปรวนนี้ ต้องแก้ที่การปรับปรุงระบบโดยวิศวกร ไม่ใช่ให้ช่างไปคอยหมุนปรับเครื่องหน้างาน, แบบที่สองคือ Special Cause Variation หรือความแปรปรวนจากสาเหตุพิเศษ, เปรียบเสมือนสัญญาณเตือนภัย เช่น มีดกลึงบิ่น จิ๊กหลวม หรือวัตถุดิบผิดสเปก, กราฟจะกระโดดหรือมีแนวโน้มไหลชัดเจน กระบวนการจะไม่เสถียร หรือ Unstable ต้องรีบสืบหาสาเหตุตาม Out-of-Control Action Plan, และข้อควรระวังสำคัญคือ หลุมพราง Tampering, หากระบบมีเพียง Common Cause แต่เราเข้าใจผิดไปปรับเครื่องหน้างานมั่วๆ อาจทำให้ความแปรปรวนเพิ่มได้ถึง 2 เท่า คือแกว่งกว้างขึ้นราว 1.4 เท่า
- **EN Reference:**  
  On screen, we contrast the two types of variation every engineer must distinguish. First is Common Cause Variation, the background noise inherent to the system from countless minor natural factors in machines and materials. It behaves predictably within stable bounds; reducing it requires fundamental system redesign by engineers, not machine tweaking by operators. Second is Special Cause Variation, an unexpected signal such as a chipped cutting tool, loose fixture, or off-spec material. It causes unpredictable spikes or shifts, making the process unstable and demanding immediate root-cause investigation per reaction plans. Crucially, beware the Tampering trap: making ad-hoc adjustments to a process that only exhibits common cause variation can double total variance, widening dispersion by 1.4 times.
### AUD-M2L1-S04 (35 sec) — Interactive Classifier & Funnel Lab
- **Display Script (TH):**  
  ลองทดสอบแยกสถานการณ์หน้างาน 8 ข้อด้านบนว่าเป็น Common หรือ Special Cause [PAUSE-1] แล้วลองกดปล่อยลูกแก้วใน **Deming Funnel** ด้านล่างเทียบกันระหว่างแบบไม่ปรับมั่ว กับแบบปรับชดเชยทุกครั้งที่ลูกแก้วพลาดเป้า จะเห็นผลของ Tampering ชัดเจนเลย
- **TTS Clean Script (TH):**  
  ลองทดสอบแยกสถานการณ์หน้างาน 8 ข้อด้านบนว่าเป็น คอมม่อน หรือ สเปเชียล คอส, แล้วลองกดปล่อยลูกแก้วใน เดมมิ่ง ฟันเนล ด้านล่างเทียบกันระหว่างแบบไม่ปรับมั่ว กับแบบปรับชดเชยทุกครั้งที่ลูกแก้วพลาดเป้า จะเห็นผลของ แทมเปอริ่ง ชัดเจนเลย
- **EN Reference:**  
  Classify the eight shop-floor scenarios, then run the Deming Funnel simulation to compare leaving a stable process alone versus over-adjusting every sample.

### AUD-M2L1-S05 (20 sec) — Lesson 1 Knowledge Check
- **Display Script (TH):**  
  ทบทวนความเข้าใจบทที่ 1 ด้วยคำถาม 2 ข้อเกี่ยวกับ Common Cause, Special Cause และ Tampering
- **TTS Clean Script (TH):**  
  ทบทวนความเข้าใจบทที่ 1 ด้วยคำถาม 2 ข้อเกี่ยวกับ คอมม่อน คอส สเปเชียล คอส และ แทมเปอริ่ง
- **EN Reference:**  
  Complete these two check questions on common cause, special cause, and tampering.

## LESSON M2-L2: Probability Basics & Sampling

### AUD-M2L2-S01 (45 sec) — Probability Concept & First Pass Yield (FPY)
- **Display Script (TH):**  
  ในงานวิศวกรรม ความน่าจะเป็น หรือ Probability คือตัวเลขตั้งแต่ 0 ถึง 1 ที่บอกโอกาสเกิดเหตุการณ์ที่เราสนใจ [PAUSE-1] [ANIM: probability_bar] เช่น โอกาสที่ชิ้นงานที่ผลิตออกมาจะผ่านเกณฑ์สเปก [PAUSE-1] และตัวชี้วัดสำคัญของโรงงานคือ First Pass Yield หรือ FPY [PAUSE-1] ซึ่งหมายถึง สัดส่วนของชิ้นงานที่ผ่านกระบวนการผลิตตั้งแต่ขั้นตอนแรกจนถึงขั้นตอนสุดท้ายได้อย่างสมบูรณ์ โดยไม่ต้องซ่อม แก้งาน หรือทิ้งเป็นเศษชิ้นงานเลย [PAUSE-1] ตัวอย่างเช่น 3 สถานีที่เป็นอิสระกัน สถานีละ 95% จะได้ FPY รวมเพียง 85.74% [PAUSE-1] ใน Interactive Simulator ด้านขวา จากกำลังการผลิต 10,000 ชิ้น ค่าเริ่มต้นนี้มีชิ้นที่ไม่ผ่านตั้งแต่ครั้งแรกราว 1,426 ชิ้น ลองเลื่อนปรับ Yield เป็น 98% หรือ 99% จะเห็นว่ายังเหลือหลายร้อยชิ้น
- **TTS Clean Script (TH):**  
  ในงานวิศวกรรม ความน่าจะเป็น หรือ Probability คือตัวเลขตั้งแต่ 0 ถึง 1 ที่บอกโอกาสเกิดเหตุการณ์ที่เราสนใจ, เช่น โอกาสที่ชิ้นงานที่ผลิตออกมาจะผ่านเกณฑ์สเปก, และตัวชี้วัดสำคัญของโรงงานคือ First Pass Yield หรือ FPY, ซึ่งหมายถึง สัดส่วนของชิ้นงานที่ผ่านกระบวนการผลิตตั้งแต่ขั้นตอนแรกจนถึงขั้นตอนสุดท้ายได้อย่างสมบูรณ์ โดยไม่ต้องซ่อม แก้งาน หรือทิ้งเป็นเศษชิ้นงานเลย, ตัวอย่างเช่น 3 สถานีที่เป็นอิสระกัน สถานีละ 95 เปอร์เซ็นต์ จะได้ FPY รวมเพียง 85.74 เปอร์เซ็นต์, ใน Interactive Simulator ด้านขวา จากกำลังการผลิต 10,000 ชิ้น ค่าเริ่มต้นนี้มีชิ้นที่ไม่ผ่านตั้งแต่ครั้งแรกราว 1,426 ชิ้น ลองเลื่อนปรับ Yield เป็น 98 เปอร์เซ็นต์ หรือ 99 เปอร์เซ็นต์ จะเห็นว่ายังเหลือหลายร้อยชิ้น
- **EN Reference:**  
  In engineering, probability is a value between 0 and 1 indicating the likelihood of an outcome, such as a manufactured part meeting specifications. A vital factory metric is First Pass Yield (FPY), the proportion of units that pass every sequential process step on the first attempt without rework or scrap. For example, three independent stations each operating at 95% yield result in a line FPY of only 85.74%. In the interactive simulator on the right, across a 10,000-unit lot, this default setting yields approximately 1,426 non-conforming units. Even when adjusting individual station yields to 98% or 99%, several hundred defects inevitably remain.
### AUD-M2L2-S02 (35 sec) — Conditional Probability & Inspection Risk
- **Display Script (TH):**  
  ในโรงงาน หลายเหตุการณ์ไม่เป็นอิสระต่อกัน เช่น โอกาสเกิดของเสียอาจพุ่งสูงขึ้นเฉพาะเมื่อผลิตบนเครื่องจักรเก่า [PAUSE-1] [ANIM: risk_matrix] นอกจากนี้ ความน่าจะเป็นยังทำให้เรารู้จักความเสี่ยง 2 ฝั่งของการตรวจ คือ **False Alarm** หรือเตือนผิดพลาด กับ **Escape Risk** ที่ของเสียหลุดรอดไปหาลูกค้า
- **TTS Clean Script (TH):**  
  ในโรงงาน หลายเหตุการณ์ไม่เป็นอิสระต่อกัน เช่น โอกาสเกิดของเสียอาจพุ่งสูงขึ้นเฉพาะเมื่อผลิตบนเครื่องจักรเก่า, นอกจากนี้ ความน่าจะเป็นยังทำให้เรารู้จักความเสี่ยง 2 ฝั่งของการตรวจ คือ ฟอลส์ อลาร์ม หรือเตือนผิดพลาด กับ เอสเคป ริสก์ ที่ของเสียหลุดรอดไปหาลูกค้า
- **EN Reference:**  
  Conditional probability captures dependencies like machine-specific defect rates and introduces the two inspection risks: false alarms and customer escapes.

### AUD-M2L2-S03 (40 sec) — Why Sampling? (ทำไมไม่ตรวจ 100%)
- **Display Script (TH):**  
  ทำไมโรงงานจึงไม่ตรวจชิ้นงาน 100% ทุกชิ้น? [PAUSE-1] [ANIM: sampling_cards] มี 3 เหตุผลสำคัญ: [PAUSE-1] ข้อแรก Destructive Testing หรือการทดสอบแบบทำลายสภาพ เช่น การทดสอบแรงดึงขาด หรือการตัดผ่าตรวจสอบรอยเชื่อม ถ้าตรวจครบ 100% ก็จะไม่เหลือชิ้นงานไว้ส่งขาย [PAUSE-1] ข้อสอง Speed and Cost หรือความเร็วและต้นทุน ไลน์ผลิตความเร็วสูงระดับ 10,000 ชิ้นต่อชั่วโมง ไม่สามารถหยุดวัด Micrometer ทุกชิ้นได้ทัน [PAUSE-1] และข้อสาม Inspection Fatigue หรือความล้าของสายตามนุษย์ [PAUSE-1] การให้คนตรวจงานซ้ำๆ ตลอดทั้งกะ อาจจับของเสียได้ไม่ครบ ตัวเลขประมาณเพื่อการสอนคือจับได้ราว 80 ถึง 85% [PAUSE-1] การสุ่มตัวอย่างอย่างถูกต้องตามหลักสถิติจึงรวดเร็วและประหยัดกว่า และให้ข้อมูลที่ใช้ตัดสินใจได้ แต่ยังมีความเสี่ยงจากการสุ่ม ชิ้นงานสำคัญมากบางกรณียังต้องตรวจ 100%
- **TTS Clean Script (TH):**  
  ทำไมโรงงานจึงไม่ตรวจชิ้นงาน 100 เปอร์เซ็นต์ ทุกชิ้น, มี 3 เหตุผลสำคัญ, ข้อแรก Destructive Testing หรือการทดสอบแบบทำลายสภาพ เช่น การทดสอบแรงดึงขาด หรือการตัดผ่าตรวจสอบรอยเชื่อม ถ้าตรวจครบ 100 เปอร์เซ็นต์ ก็จะไม่เหลือชิ้นงานไว้ส่งขาย, ข้อสอง Speed and Cost หรือความเร็วและต้นทุน ไลน์ผลิตความเร็วสูงระดับ 10,000 ชิ้นต่อชั่วโมง ไม่สามารถหยุดวัด Micrometer ทุกชิ้นได้ทัน, และข้อสาม Inspection Fatigue หรือความล้าของสายตามนุษย์, การให้คนตรวจงานซ้ำๆ ตลอดทั้งกะ อาจจับของเสียได้ไม่ครบ ตัวเลขประมาณเพื่อการสอนคือจับได้ราว 80 ถึง 85 เปอร์เซ็นต์, การสุ่มตัวอย่างอย่างถูกต้องตามหลักสถิติจึงรวดเร็วและประหยัดกว่า และให้ข้อมูลที่ใช้ตัดสินใจได้ แต่ยังมีความเสี่ยงจากการสุ่ม ชิ้นงานสำคัญมากบางกรณียังต้องตรวจ 100 เปอร์เซ็นต์
- **EN Reference:**  
  Why don't factories inspect 100% of all parts? There are three compelling reasons: First, Destructive Testing, such as pull-tensile tests or cross-section weld inspections; inspecting 100% would leave zero product to sell. Second, Speed and Cost; on high-speed lines producing 10,000 parts per hour, micrometer measurement of every piece is economically impossible. Third, Inspection Fatigue; continuous 100% human visual inspection catches roughly 80 to 85% of defects (an illustrative pedagogical estimate) due to fatigue. Statistical sampling is faster and more cost-effective while providing actionable decision data, but sampling risk remains; highly critical parts may still require 100% inspection.
### AUD-M2L2-S04 (45 sec) — Population vs Sample
- **Display Script (TH):**  
  เมื่อเราสุ่มตัวอย่าง จึงต้องแยกสัญลักษณ์ให้ออก [PAUSE-1] [ANIM: pop_vs_sample] **Population หรือประชากรทั้งหมด** ใช้ตัวอักษรกรีกคือ **มิว ($\mu$)** และ **ซิกม่า ($\sigma$)** [PAUSE-1] ส่วน **Sample หรือกลุ่มตัวอย่าง** ที่เราสุ่มมาวัด ใช้ **เอ็กซ์บาร์ ($\bar{x}$)** และ **เอส ($s$)** [PAUSE-1] จำไว้ว่าความคลาดเคลื่อนจากการสุ่มลดได้ด้วยการเพิ่มขนาดตัวอย่าง แต่ถ้าสุ่มแบบลำเอียง เช่น หยิบแต่ชิ้นบนสุด **เพิ่มตัวอย่างกี่ชิ้นก็ยังเพี้ยนเหมือนเดิม!**
- **TTS Clean Script (TH):**  
  เมื่อเราสุ่มตัวอย่าง จึงต้องแยกสัญลักษณ์ให้ออก, ประชากรทั้งหมด หรือ ป๊อปปูเลชั่น ใช้ตัวอักษรกรีกคือ มิว และ ซิกม่า, ส่วนกลุ่มตัวอย่าง หรือ แซมเปิล ที่เราสุ่มมาวัด ใช้ เอ็กซ์บาร์ และ เอส, จำไว้ว่าความคลาดเคลื่อนจากการสุ่มลดได้ด้วยการเพิ่มขนาดตัวอย่าง แต่ถ้าสุ่มแบบลำเอียง เช่น หยิบแต่ชิ้นบนสุด เพิ่มตัวอย่างกี่ชิ้นก็ยังเพี้ยนเหมือนเดิม
- **EN Reference:**  
  Distinguish population parameters mu and sigma from sample statistics x-bar and s. Increasing sample size reduces random sampling error, whereas biased sampling requires fixing the sampling method.

### AUD-M2L2-S05 (30 sec) — Interactive FPY & Sampling Simulator
- **Display Script (TH):**  
  ลองปรับ Yield ของแต่ละสถานีในตัวคำนวณ FPY ด้านบน จากนั้นลองกดสุ่มตัวอย่างขนาด 5, 20, และ 50 ชิ้นจากประชากร 1,000 ชิ้น แล้วดูว่าค่าเฉลี่ยตัวอย่างเข้าใกล้ค่าจริงแค่ไหน
- **TTS Clean Script (TH):**  
  ลองปรับ ยีลด์ ของแต่ละสถานีในตัวคำนวณ เอฟพีวาย ด้านบน จากนั้นลองกดสุ่มตัวอย่างขนาด 5, 20, และ 50 ชิ้นจากประชากร 1,000 ชิ้น แล้วดูว่าค่าเฉลี่ยตัวอย่างเข้าใกล้ค่าจริงแค่ไหน
- **EN Reference:**  
  Experiment with station yields in the FPY calculator, then draw random samples of 5, 20, and 50 parts to observe sampling error shrink.

### AUD-M2L2-S06 (20 sec) — Lesson 2 Knowledge Check
- **Display Script (TH):**  
  เช็คความเข้าใจเรื่องความน่าจะเป็น FPY และ Population vs Sample ด้วยคำถาม 2 ข้อ
- **TTS Clean Script (TH):**  
  เช็คความเข้าใจเรื่องความน่าจะเป็น เอฟพีวาย และ ป๊อปปูเลชั่น กับ แซมเปิล ด้วยคำถาม 2 ข้อ
- **EN Reference:**  
  Answer these two check questions on FPY and population versus sample concepts.

## LESSON M2-L3: Probability Distributions

### AUD-M2L3-S01 (45 sec) — Continuous vs Discrete Distributions Roadmap
- **Display Script (TH):**  
  ในโรงงาน ข้อมูลแต่ละชนิดมีพฤติกรรมการแจกแจงที่แตกต่างกัน [PAUSE-1] [ANIM: distribution_flow] เราจึงต้องเลือกใช้ Distribution ให้ถูกต้องตาม Roadmap นี้: [PAUSE-1] หนึ่ง Variable Data หรือข้อมูลแบบต่อเนื่อง เช่น ค่าขนาดเส้นผ่านศูนย์กลาง น้ำหนัก หรือแรงบิด มักเริ่มพิจารณา Normal Distribution โดยต้องตรวจ Normality ก่อน ซึ่งจะเชื่อมต่อไปยัง Xbar-R, Xbar-S และ I-MR Chart ใน Module 6 [PAUSE-1] สอง Attribute Data แบบนับชิ้นงานเสีย เช่น จำนวนชิ้นที่เสีย หรือ Defective จากกลุ่มตัวอย่าง n ชิ้น เราใช้ Binomial Distribution ซึ่งจะเชื่อมต่อไปยัง P Chart และ NP Chart [PAUSE-1] และสาม Attribute Data แบบนับจำนวนจุดตำหนิ หรือ Defects เช่น รอยขีดข่วนหรือตามดต่อชิ้นงาน เราใช้ Poisson Distribution ซึ่งจะเชื่อมต่อไปยัง C Chart และ U Chart
- **TTS Clean Script (TH):**  
  ในโรงงาน ข้อมูลแต่ละชนิดมีพฤติกรรมการแจกแจงที่แตกต่างกัน, เราจึงต้องเลือกใช้ Distribution ให้ถูกต้องตาม Roadmap นี้, หนึ่ง Variable Data หรือข้อมูลแบบต่อเนื่อง เช่น ค่าขนาดเส้นผ่านศูนย์กลาง น้ำหนัก หรือแรงบิด มักเริ่มพิจารณา Normal Distribution โดยต้องตรวจ Normality ก่อน ซึ่งจะเชื่อมต่อไปยัง Xbar-R, Xbar-S และ I-MR Chart ใน Module 6, สอง Attribute Data แบบนับชิ้นงานเสีย เช่น จำนวนชิ้นที่เสีย หรือ Defective จากกลุ่มตัวอย่าง เอ็น ชิ้น เราใช้ Binomial Distribution ซึ่งจะเชื่อมต่อไปยัง P Chart และ NP Chart, และสาม Attribute Data แบบนับจำนวนจุดตำหนิ หรือ Defects เช่น รอยขีดข่วนหรือตามดต่อชิ้นงาน เราใช้ Poisson Distribution ซึ่งจะเชื่อมต่อไปยัง C Chart และ U Chart
- **EN Reference:**  
  On the shop floor, different data types exhibit distinct distributional behaviors. We select the appropriate distribution following this roadmap: First, Variable or Continuous Data—such as diameter, weight, or torque—uses the Normal Distribution, connecting directly to Xbar-R, Xbar-S, and I-MR charts in Module 6. Second, Attribute Data counting defective units (Pass/Fail) out of n samples uses the Binomial Distribution, leading to P and NP charts. Third, Attribute Data counting defects or blemishes per unit uses the Poisson Distribution, leading to C and U charts.
### AUD-M2L3-S02 (50 sec) — Normal Distribution (การแจกแจงปกติ)
- **Display Script (TH):**  
  Normal Distribution คือการแจกแจงรูปโค้งระฆังคว่ำที่สมมาตร 2 ข้าง [PAUSE-1] [ANIM: bell_curve_properties] มีจุดกึ่งกลางที่ค่า Mean, Median และ Mode เท่ากันพอดี [PAUSE-1] ถูกกำหนดรูปทรงด้วย 2 ค่าหลัก คือ มิว บอกตำแหน่งศูนย์กลาง และ ซิกม่า บอกความกว้างของการกระจายตัว [PAUSE-1] พื้นที่ใต้โค้งทั้งหมดรวมกันเท่ากับ 1.0 หรือ 100% [PAUSE-1] โดยมีกฎสำคัญคือ: [PAUSE-1] ช่วงบวกลบ 1 ซิกม่า ครอบคลุมพื้นที่ 68.27% [PAUSE-1] ช่วงบวกลบ 2 ซิกม่า ครอบคลุมพื้นที่ 95.45% [PAUSE-1] และช่วงบวกลบ 3 ซิกม่า ครอบคลุม 99.73% ซึ่งเป็นที่มาของพิกัดควบคุม 3 ซิกม่าใน Control Chart [PAUSE-1] และถ้า Spec อยู่ห่างจากค่าเฉลี่ยข้างละ 6 ซิกม่า โดยข้อมูลเป็น Normal และค่าเฉลี่ยอยู่ตรงกลางพอดี พื้นที่ใน Spec จะเป็น 99.9999998% มีโอกาสหลุดรวมเพียง 0.002 PPM หรือข้างละ 1 ppb แต่ถ้าคิดการเลื่อนของค่าเฉลี่ย 1.5 ซิกม่าตามแนว Six Sigma จะเป็นประมาณ 3.4 PPM
- **TTS Clean Script (TH):**  
  Normal Distribution คือการแจกแจงรูปโค้งระฆังคว่ำที่สมมาตร 2 ข้าง, มีจุดกึ่งกลางที่ค่า Mean, Median และ Mode เท่ากันพอดี, ถูกกำหนดรูปทรงด้วย 2 ค่าหลัก คือ มิว บอกตำแหน่งศูนย์กลาง และ ซิกม่า บอกความกว้างของการกระจายตัว, พื้นที่ใต้โค้งทั้งหมดรวมกันเท่ากับ 1.0 หรือ 100 เปอร์เซ็นต์, โดยมีกฎสำคัญคือ, ช่วงบวกลบ 1 ซิกม่า ครอบคลุมพื้นที่ 68.27 เปอร์เซ็นต์, ช่วงบวกลบ 2 ซิกม่า ครอบคลุมพื้นที่ 95.45 เปอร์เซ็นต์, และช่วงบวกลบ 3 ซิกม่า ครอบคลุม 99.73 เปอร์เซ็นต์ ซึ่งเป็นที่มาของพิกัดควบคุม 3 ซิกม่าใน Control Chart, และถ้า Spec อยู่ห่างจากค่าเฉลี่ยข้างละ 6 ซิกม่า โดยข้อมูลเป็น Normal และค่าเฉลี่ยอยู่ตรงกลางพอดี พื้นที่ใน Spec จะเป็น 99.9999998 เปอร์เซ็นต์ มีโอกาสหลุดรวมเพียง 0.002 PPM หรือข้างละ 1 ppb แต่ถ้าคิดการเลื่อนของค่าเฉลี่ย 1.5 ซิกม่าตามแนว Six Sigma จะเป็นประมาณ 3.4 PPM
- **EN Reference:**  
  The Normal Distribution is a symmetric bell-shaped curve where Mean, Median, and Mode coincide at the center. It is defined entirely by two parameters: mu (location) and sigma (dispersion). The total area under the curve equals 1.0 (100%). By the empirical rule, plus or minus 1 sigma encloses 68.27%, plus or minus 2 sigma encloses 95.45%, and plus or minus 3 sigma encloses 99.73%, forming the baseline for SPC 3-sigma control limits. At 6-sigma distance from the mean in a centered normal distribution, within-spec area reaches 99.9999998% with an overall defect probability of just 0.002 PPM (1 ppb per side); factoring in the standard Six Sigma 1.5-sigma shift results in approximately 3.4 PPM.
### AUD-M2L3-S03 (50 sec) — Z-Score & Defect Prediction
- **Display Script (TH):**  
  ถ้าอยากรู้ว่ากระบวนการนี้จะมีของเสียหลุด Spec กี่เปอร์เซ็นต์ เราใช้ **Z-Score** [PAUSE-1] [ANIM: z_tail] สูตรง่ายๆ คือเอา **ขอบ Spec ลบด้วย Mean แล้วหารด้วย Sigma** [PAUSE-1] ตัวอย่างเช่น รูเจาะมี Mean 20.04, Sigma 0.03 เทียบกับ USL 20.10 จะได้ค่า **Z เท่ากับ +2.00** ซึ่งพื้นที่หางกราฟที่เกิน +2.00 คือ **2.28% หรือประมาณ 22,750 ชิ้นในล้านชิ้น** ลองกดคำนวณเองในเครื่องคิดเลข Z-Score ด้านข้างได้เลย
- **TTS Clean Script (TH):**  
  ถ้าอยากรู้ว่ากระบวนการนี้จะมีของเสียหลุด สเปก กี่เปอร์เซ็นต์ เราใช้ แซด สกอร์, สูตรง่ายๆ คือเอา ขอบ สเปก ลบด้วย มีน แล้วหารด้วย ซิกม่า, ตัวอย่างเช่น รูเจาะมี มีน 20.04, ซิกม่า 0.03 เทียบกับ ยูเอสแอล 20.10 จะได้ค่า แซด เท่ากับ บวก 2.00 ซึ่งพื้นที่หางกราฟที่เกิน บวก 2.00 คือ 2.28 เปอร์เซ็นต์ หรือประมาณ 22,750 ชิ้นในล้านชิ้น ลองกดคำนวณเองในเครื่องคิดเลข แซด สกอร์ ด้านข้างได้เลย
- **EN Reference:**  
  The Z-score standardizes distance from the mean in units of sigma, allowing engineers to convert process centering and spread directly into predicted out-of-spec percentage and PPM.

### AUD-M2L3-S04 (50 sec) — Normality Check & Non-Normal Reality
- **Display Script (TH):**  
  ข้อควรระวังสำคัญระดับมืออาชีพ: อย่าเหมารวมว่าข้อมูลวัดในโรงงานทุกตัวจะต้องเป็น Normal เสมอไป [PAUSE-1] [ANIM: non_normal_examples] ค่าหลายอย่างมักมีการแจกแจงแบบเบ้ขวา Skewed เพราะมีขอบเขตจำกัดด้านศูนย์ เช่น ความเรียบ Flatness, การร่วมศูนย์ Concentricity หรือความหยาบผิว Ra [PAUSE-1] ดังนั้น ก่อนนำข้อมูลไปคำนวณ Z-Score, Cp หรือ Cpk ต้องตรวจสอบ Normality เสมอ: [PAUSE-1] หนึ่ง ดู Histogram ควบคู่กับ Probability Plot หรือ Q-Q Plot หากจุดข้อมูลเรียงตัวเกาะแนวเส้นตรง แสดงว่ามีแนวโน้มเป็น Normal [PAUSE-1] และสอง ตรวจสอบทางสถิติด้วย Anderson-Darling Test [PAUSE-1] ถ้า p-value มากกว่าหรือเท่ากับ 0.05 ทางสถิติจะสรุปว่า ยังไม่พบหลักฐานว่าไม่ปกติ จึงสามารถใช้สูตร Z และ Cpk มาตรฐานได้ [PAUSE-1] แต่ถ้า p-value น้อยกว่า 0.05 แสดงว่าข้อมูลไม่ปกติ ห้ามใช้สูตร Z ตรงๆ ต้องสืบหา Special Cause หรือทำ Data Transformation ก่อนเสมอ
- **TTS Clean Script (TH):**  
  ข้อควรระวังสำคัญระดับมืออาชีพ อย่าเหมารวมว่าข้อมูลวัดในโรงงานทุกตัวจะต้องเป็น Normal เสมอไป, ค่าหลายอย่างมักมีการแจกแจงแบบเบ้ขวา Skewed เพราะมีขอบเขตจำกัดด้านศูนย์ เช่น ความเรียบ Flatness, การร่วมศูนย์ Concentricity หรือความหยาบผิว Ra, ดังนั้น ก่อนนำข้อมูลไปคำนวณ Z-Score, Cp หรือ Cpk ต้องตรวจสอบ Normality เสมอ, หนึ่ง ดู Histogram ควบคู่กับ Probability Plot หรือ Q-Q Plot หากจุดข้อมูลเรียงตัวเกาะแนวเส้นตรง แสดงว่ามีแนวโน้มเป็น Normal, และสอง ตรวจสอบทางสถิติด้วย Anderson-Darling Test, ถ้า p-value มากกว่าหรือเท่ากับ 0.05 ทางสถิติจะสรุปว่า ยังไม่พบหลักฐานว่าไม่ปะกะติ จึงสามารถใช้สูตร Z และ Cpk มาตรฐานได้, แต่ถ้า p-value น้อยกว่า 0.05 แสดงว่าข้อมูลไม่ปะกะติ ห้ามใช้สูตร Z ตรงๆ ต้องสืบหา Special Cause หรือทำ Data Transformation ก่อนเสมอ
- **EN Reference:**  
  A critical engineering rule: never assume all manufacturing data is normally distributed. Physical dimensions bounded by zero—such as Flatness, Concentricity, or surface roughness Ra—often naturally skew right. Always verify normality before calculating Z-scores, Cp, or Cpk: First, examine the Histogram and Q-Q Probability Plot; data hugging the linear reference line suggests normality. Second, run the Anderson-Darling test: if p-value is greater than or equal to 0.05, we conclude there is insufficient evidence to reject normality, permitting standard Z and Cpk formulas. If p-value is less than 0.05, the data is non-normal; do not apply standard Z formulas without investigating special causes or applying transformations.
### AUD-M2L3-S05 (55 sec) — Binomial Distribution (การแจกแจงทวินาม)
- **Display Script (TH):**  
  สำหรับการตรวจนับชิ้นงาน Pass หรือ Fail เราใช้ Binomial Distribution [PAUSE-1] [ANIM: binomial_calc] ภายใต้เงื่อนไข 4 ข้อ: มีจำนวนสุ่ม n ชิ้นคงที่, ผลลัพธ์มีเพียง 2 สถานะ, โอกาสเสีย p คงที่ และแต่ละชิ้นเป็นอิสระต่อกัน [PAUSE-1] การแจกแจงทวินามมีค่าเฉลี่ย มิว เท่ากับ n คูณ p และมีค่าส่วนเบี่ยงเบนมาตรฐาน ซิกม่า เท่ากับ รากที่สองของ n คูณ p คูณ 1 ลบ p [PAUSE-1] ตัวอย่างเช่น หากไลน์ผลิตมีอัตราของเสีย p เท่ากับ 0.05 หรือ 5% และสุ่มตรวจ n เท่ากับ 20 ชิ้น [PAUSE-1] เราคาดว่าจะพบของเสียเฉลี่ย มิว เท่ากับ 20 คูณ 0.05 ได้เฉลี่ย 1 ชิ้น ไม่ได้แปลว่าทุกครั้งจะพบ 1 ชิ้น และมีค่า ซิกม่า ประมาณ 0.975 ชิ้น [PAUSE-1] เมื่อแทนค่าในสูตร โอกาสที่จะไม่พบของเสียเลย หรือ P ของ X เท่ากับ 0 จะเท่ากับ 0.95 ยกกำลัง 20 ได้ 35.85% [PAUSE-1] ซึ่งสะท้อนความจริงว่า การสุ่มตรวจ 20 ชิ้นแล้วผ่านหมด ไม่ได้แปลว่าในล็อตนั้นจะไม่มีของเสียปนอยู่เลย [PAUSE-1] ส่วนโอกาสที่จะพบของเสีย 1 ชิ้นพอดี หรือ P ของ X เท่ากับ 1 คำนวณจาก 20 คูณ 0.05 ได้ 1 คูณกับ 0.95 ยกกำลัง 19 ซึ่งเท่ากับ 0.3774 ได้ผลลัพธ์เท่ากับ 37.74%
- **TTS Clean Script (TH):**  
  สำหรับการตรวจนับชิ้นงาน Pass หรือ Fail เราใช้ Binomial Distribution, ภายใต้เงื่อนไข 4 ข้อ มีจำนวนสุ่ม เอ็น ชิ้นคงที่, ผลลัพธ์มีเพียง 2 สถานะ, โอกาสเสีย พี คงที่ และแต่ละชิ้นเป็นอิสระต่อกัน, การแจกแจงทวินามมีค่าเฉลี่ย มิว เท่ากับ เอ็น คูณ พี และมีค่าส่วนเบี่ยงเบนมาตรฐาน ซิกม่า เท่ากับ รากที่สองของ เอ็น คูณ พี คูณ หนึ่ง ลบ พี, ตัวอย่างเช่น หากไลน์ผลิตมีอัตราของเสีย พี เท่ากับ 0.05 หรือ 5 เปอร์เซ็นต์ และสุ่มตรวจ เอ็น เท่ากับ 20 ชิ้น, เราคาดว่าจะพบของเสียเฉลี่ย มิว เท่ากับ 20 คูณ 0.05 ได้เฉลี่ย 1 ชิ้น ไม่ได้แปลว่าทุกครั้งจะพบ 1 ชิ้น และมีค่า ซิกม่า ประมาณ 0.975 ชิ้น, เมื่อแทนค่าในสูตร โอกาสที่จะไม่พบของเสียเลย หรือ P ของ X เท่ากับ 0 จะเท่ากับ 0.95 ยกกำลัง 20 ได้ 35.85 เปอร์เซ็นต์, ซึ่งสะท้อนความจริงว่า การสุ่มตรวจ 20 ชิ้นแล้วผ่านหมด ไม่ได้แปลว่าในล็อตนั้นจะไม่มีของเสียปนอยู่เลย, ส่วนโอกาสที่จะพบของเสีย 1 ชิ้นพอดี หรือ P ของ X เท่ากับ 1 คำนวณจาก 20 คูณ 0.05 ได้ 1 คูณกับ 0.95 ยกกำลัง 19 ซึ่งเท่ากับ 0.3774 ได้ผลลัพธ์เท่ากับ 37.74 เปอร์เซ็นต์
- **EN Reference:**  
  For counting Pass/Fail defective items, we utilize the Binomial Distribution under four criteria: a fixed sample size n, mutually exclusive binary outcomes, constant defect probability p, and independent trials. Its mean is mu = n*p and standard deviation is sigma = sqrt(n*p*(1-p)). For instance, with defect rate p = 0.05 (5%) and sample n = 20, the expected average defects is mu = 20 * 0.05 = 1 part, with sigma approx 0.975 parts. Substituting into the formula reveals that the probability of zero defects, P(X=0) = (0.95)^20, is 35.85%, demonstrating why finding zero defects in 20 samples does not guarantee zero lot defects. Meanwhile, finding exactly one defect, P(X=1), evaluates to 20 * 0.05 * 0.3774 = 37.74%.
### AUD-M2L3-S06 (50 sec) — Poisson Distribution (การแจกแจงปัวส์ซง)
- **Display Script (TH):**  
  แต่หากเราไม่ได้นับจำนวนชิ้นงานเสีย แต่นับจำนวนจุดตำหนิ หรือ Defects ที่พบบนพื้นที่หรือชิ้นงาน 1 หน่วย เช่น รอยขีดข่วนหรือรอยเชื่อมเสียบนแผงวงจร PCB เราจะใช้ Poisson Distribution [PAUSE-1] [ANIM: poisson_calc] ซึ่งกำหนดด้วยค่าเฉลี่ยต่อหน่วย คือ แลมบ์ดา โดยมีค่าเฉลี่ย มิว เท่ากับ แลมบ์ดา และส่วนเบี่ยงเบนมาตรฐาน ซิกม่า เท่ากับ รากที่สองของ แลมบ์ดา [PAUSE-1] ตัวอย่างเช่น แผงวงจรมีจุดตำหนิเฉลี่ย แลมบ์ดา เท่ากับ 0.5 จุดต่อแผง [PAUSE-1] ทำให้มีค่าเฉลี่ย มิว เท่ากับ 0.5 จุด และ ซิกม่า ประมาณ 0.707 จุด [PAUSE-1] โอกาสที่เราจะได้แผงวงจรที่สมบูรณ์แบบไร้จุดตำหนิเลย หรือ P ของ X เท่ากับ 0 เท่ากับ e ยกกำลังลบ 0.5 คิดเป็น 60.65% [PAUSE-1] และโอกาสที่จะพบ 1 จุดตำหนิพอดี หรือ P ของ X เท่ากับ 1 เท่ากับ 30.33% [PAUSE-1] ดังนั้น โอกาสที่จะพบจุดตำหนิตั้งแต่ 2 จุดขึ้นไป จะเหลือเพียง 9.02% ซึ่งคำนวณจาก 1 ลบด้วยผลรวมของ P0 และ P1
- **TTS Clean Script (TH):**  
  แต่หากเราไม่ได้นับจำนวนชิ้นงานเสีย แต่นับจำนวนจุดตำหนิ หรือ Defects ที่พบบนพื้นที่หรือชิ้นงาน 1 หน่วย เช่น รอยขีดข่วนหรือรอยเชื่อมเสียบนแผงวงจร PCB เราจะใช้ Poisson Distribution, ซึ่งกำหนดด้วยค่าเฉลี่ยต่อหน่วย คือ แลมบ์ดา โดยมีค่าเฉลี่ย มิว เท่ากับ แลมบ์ดา และส่วนเบี่ยงเบนมาตรฐาน ซิกม่า เท่ากับ รากที่สองของ แลมบ์ดา, ตัวอย่างเช่น แผงวงจรมีจุดตำหนิเฉลี่ย แลมบ์ดา เท่ากับ 0.5 จุดต่อแผง, ทำให้มีค่าเฉลี่ย มิว เท่ากับ 0.5 จุด และ ซิกม่า ประมาณ 0.707 จุด, โอกาสที่เราจะได้แผงวงจรที่สมบูรณ์แบบไร้จุดตำหนิเลย หรือ P ของ X เท่ากับ 0 เท่ากับ e ยกกำลังลบ 0.5 คิดเป็น 60.65 เปอร์เซ็นต์, และโอกาสที่จะพบ 1 จุดตำหนิพอดี หรือ P ของ X เท่ากับ 1 เท่ากับ 30.33 เปอร์เซ็นต์, ดังนั้น โอกาสที่จะพบจุดตำหนิตั้งแต่ 2 จุดขึ้นไป จะเหลือเพียง 9.02 เปอร์เซ็นต์ ซึ่งคำนวณจาก 1 ลบด้วยผลรวมของ P0 และ P1
- **EN Reference:**  
  When counting defects or blemishes per unit of inspection area—such as scratches or solder bridges on a PCB—we use the Poisson Distribution. It is characterized by the average occurrence rate lambda, where mean mu = lambda and standard deviation sigma = sqrt(lambda). For example, if circuit boards average lambda = 0.5 defects per board, mean mu is 0.5 and sigma is approximately 0.707. The probability of finding zero defects, P(X=0) = e^(-0.5), equals 60.65%, while finding exactly one defect, P(X=1), equals 30.33%. Consequently, the probability of encountering two or more defects is 1 - [P(0) + P(1)] = 9.02%.
### AUD-M2L3-S07 (35 sec) — Interactive Distribution Explorer
- **Display Script (TH):**  
  ลองสลับแท็บทั้ง 3 การแจกแจงในตัวจำลองด้านล่าง สังเกตดูว่าเวลาปรับค่า $n$ ให้ใหญ่ขึ้นใน Binomial รูปกราฟจะค่อยๆ คล้าย Normal Distribution ขึ้นมาเลย
- **TTS Clean Script (TH):**  
  ลองสลับแท็บทั้ง 3 การแจกแจงในตัวจำลองด้านล่าง สังเกตดูว่าเวลาปรับค่า เอ็น ให้ใหญ่ขึ้นใน ไบโนเมียล รูปกราฟจะค่อยๆ คล้าย นอร์มอล ดิสทริบิวชั่น ขึ้นมาเลย
- **EN Reference:**  
  Explore all three distributions below and notice how Binomial begins resembling a Normal curve as sample size n increases.

### AUD-M2L3-S08 (25 sec) — Distribution Selection Matrix
- **Display Script (TH):**  
  ลองจับคู่สถานการณ์จริงจากโรงงาน 6 ข้อด้านล่าง ว่าแต่ละโจทย์ควรใช้การแจกแจงแบบใดจึงจะถูกต้อง
- **TTS Clean Script (TH):**  
  ลองจับคู่สถานการณ์จริงจากโรงงาน 6 ข้อด้านล่าง ว่าแต่ละโจทย์ควรใช้การแจกแจงแบบใดจึงจะถูกต้อง
- **EN Reference:**  
  Match each of the six factory scenarios to its appropriate probability distribution.

### AUD-M2L3-S09 (20 sec) — Lesson 3 Knowledge Check
- **Display Script (TH):**  
  ทดสอบความเข้าใจเรื่อง Normal, Z-Score, Binomial และ Poisson 3 ข้อ ก่อนเข้าสู่หัวใจสำคัญที่สุดในบทที่ 4
- **TTS Clean Script (TH):**  
  ทดสอบความเข้าใจเรื่อง นอร์มอล แซด สกอร์ ไบโนเมียล และ ปัวส์ซง 3 ข้อ ก่อนเข้าสู่หัวใจสำคัญที่สุดในบทที่ 4
- **EN Reference:**  
  Answer three check questions on probability distributions before moving to Lesson 4.

## LESSON M2-L4: Central Limit Theorem & CTQ Workshop

### AUD-M2L4-S01 (45 sec) — Sampling Distribution of the Mean
- **Display Script (TH):**  
  สมมติว่าทุกๆ ชั่วโมง เราสุ่มหยิบชิ้นงานมากลุ่มละ n เท่ากับ 5 ชิ้น [PAUSE-1] [ANIM: subgroup_draw] แล้วนำมาหาค่าเฉลี่ย Xbar เช่น Xbar 1, Xbar 2, Xbar 3 ไปเรื่อยๆ [PAUSE-1] เมื่อนำค่าเฉลี่ย Xbar เหล่านี้มาพล็อตเป็น Histogram ใหม่ [PAUSE-1] กราฟที่เกิดขึ้นนี้ไม่ได้แสดงชิ้นงานเดี่ยว แต่แสดงการกระจายตัวของค่าเฉลี่ยกลุ่มตัวอย่างย่อย เรียกว่า Sampling Distribution of the Mean [PAUSE-1] ในทางทฤษฎี ค่าเฉลี่ยของ Xbar เท่ากับค่าเฉลี่ยของประชากรเดิม ส่วนกราฟจากข้อมูลจริงจะอยู่ใกล้เคียง กราฟค่าเฉลี่ยกระจายแคบกว่าชิ้นงานเดี่ยว และถ้าข้อมูลเดิมเบ้ ก็มักสมมาตรขึ้น
- **TTS Clean Script (TH):**  
  สมมติว่าทุกๆ ชั่วโมง เราสุ่มหยิบชิ้นงานมากลุ่มละ เอ็น เท่ากับ 5 ชิ้น, แล้วนำมาหาค่าเฉลี่ย Xbar เช่น Xbar 1, Xbar 2, Xbar 3 ไปเรื่อยๆ, เมื่อนำค่าเฉลี่ย Xbar เหล่านี้มาพล็อตเป็น Histogram ใหม่, กราฟที่เกิดขึ้นนี้ไม่ได้แสดงชิ้นงานเดี่ยว แต่แสดงการกระจายตัวของค่าเฉลี่ยกลุ่มตัวอย่างย่อย เรียกว่า Sampling Distribution of the Mean, ในทางทฤษฎี ค่าเฉลี่ยของ Xbar เท่ากับค่าเฉลี่ยของประชากรเดิม ส่วนกราฟจากข้อมูลจริงจะอยู่ใกล้เคียง กราฟค่าเฉลี่ยกระจายแคบกว่าชิ้นงานเดี่ยว และถ้าข้อมูลเดิมเบ้ ก็มักสมมาตรขึ้น
- **EN Reference:**  
  Imagine sampling subgroups of n = 5 parts every hour to calculate successive sample means: Xbar 1, Xbar 2, Xbar 3, and so forth. Plotting these subgroup means as a histogram yields the Sampling Distribution of the Mean. Theoretically, the expected value of Xbar equals the true population mean, and empirical sample means track closely; the sampling distribution is substantially narrower than individual observations and becomes notably more symmetric even when raw data is skewed.
### AUD-M2L4-S02 (45 sec) — Central Limit Theorem (CLT)
- **Display Script (TH):**  
  และนี่คือมหัศจรรย์ทางสถิติที่ชื่อว่า Central Limit Theorem หรือ CLT [PAUSE-1] [ANIM: clt_convergence] ทฤษฎีบทนี้บอกเราว่า ไม่ว่าข้อมูลดิบของประชากรเดิมจะมีรูปร่างการแจกแจงแบบใด [PAUSE-1] จะแบนราบแบบ Uniform หรือแม้กระทั่งเบ้ Skewed อย่างมาก [PAUSE-1] เมื่อเราสุ่มตัวอย่างขนาด n ขึ้นมาหาค่าเฉลี่ย Xbar [PAUSE-1] เมื่อ n ใหญ่พอ การแจกแจงของ Xbar จะเข้าใกล้ Normal [PAUSE-1] และสำหรับข้อมูลในโรงงานส่วนใหญ่ ที่ไม่เบ้รุนแรง ขนาดกลุ่มตัวอย่างเพียง n เท่ากับ 4 หรือ 5 ชิ้น ก็เพียงพอที่จะทำให้กราฟค่าเฉลี่ยลู่เข้าใกล้รูปทรงปกติ
- **TTS Clean Script (TH):**  
  และนี่คือมหัศจรรย์ทางสถิติที่ชื่อว่า Central Limit Theorem หรือ CLT, ทฤษฎีบทนี้บอกเราว่า ไม่ว่าข้อมูลดิบของประชากรเดิมจะมีรูปร่างการแจกแจงแบบใด, จะแบนราบแบบ Uniform หรือแม้กระทั่งเบ้ Skewed อย่างมาก, เมื่อเราสุ่มตัวอย่างขนาด เอ็น ขึ้นมาหาค่าเฉลี่ย Xbar, เมื่อ เอ็น ใหญ่พอ การแจกแจงของ Xbar จะเข้าใกล้ Normal, และสำหรับข้อมูลในโรงงานส่วนใหญ่ ที่ไม่เบ้รุนแรง ขนาดกลุ่มตัวอย่างเพียง เอ็น เท่ากับ 4 หรือ 5 ชิ้น ก็เพียงพอที่จะทำให้กราฟค่าเฉลี่ยลู่เข้าใกล้รูปทรงปะกะติ
- **EN Reference:**  
  This brings us to the core statistical miracle: the Central Limit Theorem (CLT). It states that, whatever the population shape, when the sample size n is sufficiently large the distribution of subgroup averages Xbar approaches a Normal distribution. For many manufacturing data sets that are not severely skewed, n = 4 or 5 is often sufficient.
### AUD-M2L4-S03 (85 sec) — Standard Error, Spec Limits & CLT in SPC
- **Display Script (TH):**  
  ไม่เพียงเท่านั้น ความกว้างของกราฟค่าเฉลี่ย หรือ Standard Error จะหดแคบลงตามสูตร ซิกม่า หารด้วย รากที่สองของ n [PAUSE-1] [ANIM: nested_curves] ตัวอย่างเช่น ถ้า n เท่ากับ 4 กราฟ Xbar จะแคบลงครึ่งหนึ่ง และถ้า n เท่ากับ 5 จะแคบลงเหลือราว 45% ของชิ้นงานเดี่ยว [PAUSE-1] จุดนี้สำคัญที่สุด: ห้ามนำเส้น Spec Limits ทั้ง USL และ LSL ของชิ้นงานเดี่ยว มาทาบวัดกับจุดค่าเฉลี่ย Xbar บน Control Chart เด็ดขาด เพราะเป็นคนละสเกลกัน [PAUSE-1] ทีนี้เห็นภาพแล้วใช่ไหมว่า ทำไมโรงงานทั่วโลกจึงนิยมสุ่ม Subgroup ขนาด n เท่ากับ 4 หรือ 5 ชิ้นใน Xbar-R Chart [PAUSE-1] [ANIM: spc_sensitivity] เพราะ CLT ช่วยให้กฎบวกลบ 3 ซิกม่าของ Xbar ทำงานได้แม่นยำ แม้ข้อมูลดิบจะเบ้เล็กน้อย [PAUSE-1] โดยการเลื่อน 1 ซิกม่าของชิ้นเดี่ยว คิดเป็น 2.24 SE บนกราฟ Xbar ที่ n เท่ากับ 5 เทียบกับ 1.00 SE บนกราฟรายชิ้น การเลื่อนเดียวกันจึงเห็นเด่นกว่าบนกราฟ Xbar
- **TTS Clean Script (TH):**  
  ไม่เพียงเท่านั้น ความกว้างของกราฟค่าเฉลี่ย หรือ Standard Error จะหดแคบลงตามสูตร ซิกม่า หารด้วย รากที่สองของ เอ็น, ตัวอย่างเช่น ถ้า เอ็น เท่ากับ 4 กราฟ Xbar จะแคบลงครึ่งหนึ่ง และถ้า เอ็น เท่ากับ 5 จะแคบลงเหลือราว 45 เปอร์เซ็นต์ ของชิ้นงานเดี่ยว, จุดนี้สำคัญที่สุด ห้ามนำเส้น Spec Limits ทั้ง USL และ LSL ของชิ้นงานเดี่ยว มาทาบวัดกับจุดค่าเฉลี่ย Xbar บน Control Chart เด็ดขาด เพราะเป็นคนละสเกลกัน, ทีนี้เห็นภาพแล้วใช่ไหมว่า ทำไมโรงงานทั่วโลกจึงนิยมสุ่ม Subgroup ขนาด เอ็น เท่ากับ 4 หรือ 5 ชิ้นใน Xbar-R Chart, เพราะ CLT ช่วยให้กฎบวกลบ 3 ซิกม่าของ Xbar ทำงานได้แม่นยำ แม้ข้อมูลดิบจะเบ้เล็กน้อย, โดยการเลื่อน 1 ซิกม่าของชิ้นเดี่ยว คิดเป็น 2.24 SE บนกราฟ Xbar ที่ เอ็น เท่ากับ 5 เทียบกับ 1.00 SE บนกราฟรายชิ้น การเลื่อนเดียวกันจึงเห็นเด่นกว่าบนกราฟ Xbar
- **EN Reference:**  
  Furthermore, the dispersion of subgroup averages, known as Standard Error, shrinks according to sigma divided by sqrt(n). At n = 4, the spread halves; at n = 5, it contracts to approximately 45% of individual part dispersion. Crucial rule: never plot individual part specification limits (USL/LSL) directly onto an Xbar control chart—they exist on fundamentally different scales. This explains why global industry standardizes on subgroup sizes of n = 4 or 5 for Xbar-R charts: CLT ensures 3-sigma control limits remain mathematically sound even under slight raw skewness. A 1-sigma shift in individual parts translates into 2.24 SE on an Xbar chart at n = 5, compared to only 1.00 SE on an individuals chart; the same shift is therefore more prominent on an Xbar chart.
### AUD-M2L4-S05 (35 sec) — Live CLT Simulator
- **Display Script (TH):**  
  มาลองพิสูจน์ด้วยตาตัวเองใน **CLT Simulator** กัน ลองเลือกประชากรแบบเบ้ (Skewed) แล้วเปลี่ยนขนาดตัวอย่าง $n$ จาก 1 เป็น 5, 15, และ 30 ดูกราฟด้านขวาหดแคบลงและเรียงตัวเป็นระฆังคว่ำทันทีเลย
- **TTS Clean Script (TH):**  
  มาลองพิสูจน์ด้วยตาตัวเองใน ซีแอลที ซิมูเลเตอร์ กัน ลองเลือกประชากรแบบเบ้ แล้วเปลี่ยนขนาดตัวอย่าง เอ็น จาก 1 เป็น 5, 15, และ 30 ดูกราฟด้านขวาหดแคบลงและเรียงตัวเป็นระฆังคว่ำทันทีเลย
- **EN Reference:**  
  Prove it yourself in the live CLT Simulator: pick a skewed population and watch the sampling distribution narrow and turn Normal as n increases.

### AUD-M2L4-S06 (45 sec) — Workshop: CTQ Parts Analysis
- **Display Script (TH):**  
  ถึงเวลา **Workshop ประจำ Module 2** [PAUSE-1] เรามีข้อมูลขนาดรูเจาะ CTQ จำนวน 50 ชิ้น แบ่งเป็น 10 Subgroups กลุ่มละ 5 ชิ้น [PAUSE-1] ลองคำนวณค่า Z-Score เทียบ Spec 20.00 ± 0.10 มิลลิเมตร หาว่ามี Subgroup ไหนเกิด **Special Cause** และดูความต่างระหว่างความกว้างของชิ้นงานจริงเทียบกับ Standard Error ตามกฎ CLT
- **TTS Clean Script (TH):**  
  ถึงเวลา เวิร์คช็อป ประจำ โมดูล 2, เรามีข้อมูลขนาดรูเจาะ ซีทีคิว จำนวน 50 ชิ้น แบ่งเป็น 10 ซับกรุ๊ป กลุ่มละ 5 ชิ้น, ลองคำนวณค่า แซด สกอร์ เทียบ สเปก 20.00 บวกลบ 0.10 มิลลิเมตร หาว่ามี ซับกรุ๊ป ไหนเกิด สเปเชียล คอส และดูความต่างระหว่างความกว้างของชิ้นงานจริงเทียบกับ สแตนดาร์ด เออร์เรอร์ ตามกฎ ซีแอลที
- **EN Reference:**  
  Analyze the 50-part CTQ bore diameter dataset across 10 subgroups. Compute Z-scores, detect any special-cause subgroup, and verify the CLT standard error reduction.

### AUD-M2L4-S07 (40 sec) — Workshop Solution
- **Display Script (TH):**  
  ดูเฉลยกัน [ANIM: sg09_highlight] ถ้าเหมารวมทั้งหมด 50 ชิ้น จะได้ตัวเลขคาดการณ์ของเสีย 0.68% ซึ่งเป็น **ตัวอย่างว่าใช้ไม่ได้** [PAUSE-1] เพราะเมื่อพล็อตแยกตาม Subgroup จะเห็นชัดว่า **SG-09 เกิด Special Cause พุ่งขึ้นไปถึง 20.094 มิลลิเมตร** ทำให้ชิ้นงานหลุด Spec และข้อมูลรวมไม่ปกติ ให้รายงานเฉพาะช่วงเสถียร 45 ชิ้น ซึ่งมีค่า Z 4.50 คาดการณ์ของเสียประมาณ 5.8 PPM  
- **TTS Clean Script (TH):**  
  ดูเฉลยกัน, ถ้าเหมารวมทั้งหมด 50 ชิ้น จะได้ตัวเลขคาดการณ์ของเสีย 0.68 เปอร์เซ็นต์ ซึ่งเป็นตัวอย่างว่าใช้ไม่ได้, เพราะเมื่อพล็อตแยกตาม ซับกรุ๊ป จะเห็นชัดว่า เอสจี 09 เกิด สเปเชียล คอส พุ่งขึ้นไปถึง 20.094 มิลลิเมตร ทำให้ชิ้นงานหลุด สเปก และข้อมูลรวมไม่ปกติ ให้รายงานเฉพาะช่วงเสถียร 45 ชิ้น ซึ่งมีค่า แซด 4.50 คาดการณ์ของเสียประมาณ 5.8 พีพีเอ็ม
- **EN Reference:**  
  The 0.68% prediction from all 50 parts is an example of what not to use: subgroup 9 is a special cause and the pooled data are not normal. Report only the stable 45 parts: Z equals 4.50 and about 5.8 PPM.

### AUD-M2L4-S08 (25 sec) — Final Assessment Wrap-Up
- **Display Script (TH):**  
  ยอดเยี่ยมมาก ตอนนี้คุณเข้าใจทั้ง Common vs Special Cause, ความน่าจะเป็น, การแจกแจง 3 แบบหลัก, และ Central Limit Theorem แล้ว [PAUSE-1] ทำข้อสอบ 20 ข้อ (เกณฑ์ผ่าน 80%) เพื่อปลดล็อก Module 3 เรื่อง Confidence & Hypothesis Testing กันเลย!
- **TTS Clean Script (TH):**  
  ยอดเยี่ยมมาก ตอนนี้คุณเข้าใจทั้ง คอมม่อน กับ สเปเชียล คอส, ความน่าจะเป็น, การแจกแจง 3 แบบหลัก, และ เซ็นทรัล ลิมิต เธียแรม แล้ว, ทำข้อสอบ 20 ข้อ เกณฑ์ผ่าน 80 เปอร์เซ็นต์ เพื่อปลดล็อก โมดูล 3 เรื่อง Confidence and Hypothesis Testing กันเลย
- **EN Reference:**  
  Congratulations on finishing Module 2. Complete the 20-question final exam (80% pass score) to unlock Module 3: Confidence and Hypothesis Testing.

## Pronunciation Guide (คำอ่านทับศัพท์เพิ่มเติมสำหรับ Module 2)
| คำศัพท์ | คำอ่านที่แนะนำ |
|---|---|
| `Common / Special Cause` | คอม-ม่อน / สเป-เชียล คอส |
| `Tampering` | แทม-เปอ-ริ่ง |
| `First Pass Yield (FPY)` | เฟิร์ส พาส ยีลด์ |
| `μ / σ / λ` | มิว / ซิก-ม่า / แลมบ์-ดา |
| `Binomial / Poisson` | ไบ-โน-เมียล / ปัวส์-ซง |
| `Central Limit Theorem (CLT)` | เซ็น-ทรัล ลิมิต เธีย-แรม |
| `Standard Error` | สแตน-ดาร์ด เออร์-เรอร์ |
