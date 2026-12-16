# Module 7 Voice Over Script Package (Thai Primary + TTS-Ready + EN Reference)

**Module:** Module 7 — SPC for Manufacturing Process (Roadmap, Line Implementation, Reaction/Escalation & LPA)  
**Total Audio Tracks:** 26 Tracks (`AUD-M7L1-S01` .. `AUD-M7L4-S09`)  
**Dual Format Ready:** Display Script (TH) สำหรับนักพากย์/Sync Animation + TTS Clean Script (TH) ปลอดสัญลักษณ์ พร้อมป้อน AI Thai TTS ทันที

---

## LESSON M7-L1: SPC Implementation Roadmap

### AUD-M7L1-S01 (25 sec) — Welcome & Bridging to Shop Floor
- **Display Script (TH):**  
  ยินดีต้อนรับเข้าสู่ Module 7 ! [PAUSE-1] [ANIM: shopfloor_hero] ในโรงงานจริง 80 เปอร์เซ็นต์ของระบบ SPC ที่ล้มเหลวไม่ได้เกิดจากคำนวณสูตรผิด แต่เกิดจากวางระบบหน้าไลน์ไม่ดี วันนี้เราจะเปลี่ยนทฤษฎีจาก Module 1 ถึง 6 ให้ทำงานได้จริงบนสายการผลิต
- **TTS Clean Script (TH):**  
  ยินดีต้อนรับสู่ โมดูล เจ็ด สายผลิตมีสี่กระบวนการ กลึงกัด ประกอบ ฉีดพลาสติก และปั๊มขึ้นรูป หน้าไลน์มี เอสพีซี คอยวัด พล็อต และตอบสนอง ครอบด้วย แอลพีเอ คือการตรวจซ้ำหลายชั้น ระบบจะได้ไม่เสื่อม เพราะหลายครั้งที่ระบบพังไม่ใช่สูตรผิด แต่วางระบบไม่ดี
- **EN Reference:**  
  Welcome to Module Seven! The production line has four processes—Machining, Assembly, Injection Molding, and Stamping—with SPC at the line to measure, plot, and react, backed by LPA, or Layered Process Audits, so the system does not decay, because many times when an SPC system fails, it is not from wrong formulas, but from poor system deployment.

### AUD-M7L1-S02 (40 sec) — 4-Phase SPC Implementation Roadmap
- **Display Script (TH):**  
  การวางระบบ SPC ลงไลน์ใหม่มี 4 ขั้นตอน [ANIM: roadmap_ribbon] **หนึ่ง:** คัดเลือกเฉพาะ CTQ สำคัญจาก PFMEA **สอง:** เช็กความพร้อมเครื่องวัด MSA และเลือกชนิด Control Chart **สาม:** ออกแบบ Rational Subgroup และความถี่สุ่ม **สี่:** ตั้ง Rules, Reaction Plan, Control Plan และตรวจด้วย LPA
- **TTS Clean Script (TH):**  
  การวางระบบ เอสพีซี ลงไลน์ใหม่มี สี่ ขั้นตอน หนึ่ง คัดเลือกเฉพาะ ซีทีคิว สำคัญจาก พีเอฟเอ็มอีเอ สอง เช็กความพร้อมเครื่องวัด เอ็มเอสเอ และเลือกชนิด คอนโทรล ชาร์ท สาม ออกแบบ แรชันนัล ซับกรุ๊ป และความถี่สุ่ม สี่ ตั้ง รูลส์ รีแอคชั่น แพลน คอนโทรล แพลน และตรวจด้วย แอลพีเอ
- **EN Reference:**  
  Deploying an SPC system on a new production line has four steps. First, select only key CTQs from PFMEA. Second, check measurement gage readiness with MSA and choose the Control Chart type. Third, design the Rational Subgroup and sampling frequency. Fourth, set the Rules, Reaction Plan, Control Plan, and audit with LPA.

### AUD-M7L1-S03 (35 sec) — Identifying True CTQs
- **Display Script (TH):**  
  ข้อห้ามแรกคือ **อย่าเปิด SPC 40 จุดในเครื่องเดียว** จนพนักงานไม่มีเวลาทำอย่างอื่น [PAUSE-1] [ANIM: ctq_funnel] ให้คัดเฉพาะจุดที่กระทบ Safety หรือ Fit and Function และจุดความเสี่ยงสูงจาก **PFMEA** เพื่อให้งานวัดคุมได้จริง
- **TTS Clean Script (TH):**  
  ข้อห้ามแรกคือ อย่าเปิด เอสพีซี สี่สิบ จุดในเครื่องเดียว จนพนักงานไม่มีเวลาทำอย่างอื่น, ให้คัดเฉพาะจุดที่กระทบ เซฟตี้ หรือ ฟิต แอนด์ ฟังก์ชั่น และจุดความเสี่ยงสูงจาก พีเอฟเอ็มอีเอ เพื่อให้งานวัดคุมได้จริง
- **EN Reference:**  
  The first rule of what not to do is never open forty SPC points on a single machine until operators have no time to do anything else. Select only points that affect Safety or Fit and Function, along with high-risk points from PFMEA, so that measurement and control remain practical.

### AUD-M7L1-S04 (45 sec) — Rational Subgrouping & Containment Risk
- **Display Script (TH):**  
  วิธีเก็บตัวอย่างต้องหยิบ **5 ชิ้นที่ผลิตต่อเนื่องติดกัน** ในช่วงเวลาเดียวกัน ห้ามเดินหยิบกระจายข้ามชั่วโมง [PAUSE-1] [ANIM: containment_risk] ส่วนความถี่ในการสุ่ม ให้ดูที่ **ปริมาณสินค้าเสี่ยงกักกัน** คือเอา **ความเร็วไลน์ คูณ ช่วงเวลาสุ่ม** เช่น เดิน 600 ชิ้นต่อชั่วโมง สุ่มทุก 2 ชั่วโมง ต้องกักกันถึง `1,200` ชิ้นเลย!
- **TTS Clean Script (TH):**  
  วิธีเก็บตัวอย่างต้องหยิบ ห้า ชิ้นที่ผลิตต่อเนื่องติดกัน ในช่วงเวลาเดียวกัน ห้ามเดินหยิบกระจายข้ามชั่วโมง, ส่วนความถี่ในการสุ่ม ให้ดูที่ ปริมาณสินค้าเสี่ยงกักกัน คือเอา ความเร็วไลน์ คูณ ช่วงเวลาสุ่ม เช่น เดิน หกร้อย ชิ้นต่อชั่วโมง สุ่มทุก สอง ชั่วโมง ต้องกักกันถึง หนึ่งพันสองร้อย ชิ้นเลย
- **EN Reference:**  
  For sampling, you must take five consecutively produced parts at the same point in time—never pick parts spread out across hours. As for sampling frequency, look at the containment volume at risk, which equals line speed multiplied by the sampling interval. For example, running at six hundred parts per hour and sampling every two hours means you must quarantine up to one thousand two hundred parts!

### AUD-M7L1-S05 (30 sec) — Sampling Risk Calculator
- **Display Script (TH):**  
  ลองปรับ Slider ความเร็วไลน์กับความถี่ในการสุ่มด้านล่าง เพื่อเห็นความต่างของปริมาณงานที่ต้องกักกันเมื่อเกิดปัญหาจริง
- **TTS Clean Script (TH):**  
  ลองปรับ สไลเดอร์ ความเร็วไลน์กับความถี่ในการสุ่มด้านล่าง เพื่อเห็นความต่างของปริมาณงานที่ต้องกักกันเมื่อเกิดปัญหาจริง
- **EN Reference:**  
  Try adjusting the line speed and sampling frequency sliders below to see the difference in the volume of parts that must be quarantined when a real problem occurs.

### AUD-M7L1-S06 (20 sec) — Lesson 1 Knowledge Check
- **Display Script (TH):**  
  เช็คความเข้าใจเรื่อง Roadmap, การคัด CTQ และ Rational Subgroup ด้วยคำถาม 2 ข้อ
- **TTS Clean Script (TH):**  
  เช็คความเข้าใจเรื่อง โรดแมป การคัด ซีทีคิว และ แรชันนัล ซับกรุ๊ป ด้วยคำถาม สอง ข้อ
- **EN Reference:**  
  Check your understanding of the Roadmap, CTQ selection, and Rational Subgrouping with two questions.

## LESSON M7-L2: SPC Across 4 Core Manufacturing Processes

### AUD-M7L2-S01 (40 sec) — Machining Processes
- **Display Script (TH):**  
  มาดู 4 กระบวนการหลัก เริ่มที่ **งานกลึงเจียร Machining** [ANIM: machining_spc] ตัวร้ายหลักคือ **มีดกลึงสึกหรอ** ให้เก็บ 5 ชิ้นต่อเนื่องด้วย $\bar{X}$-$R$ และเปิด **Trend Rule** คอยเตือน [PAUSE-1] ถ้าคุมความหยาบผิว **Roughness** อย่าลืมตัด `LCL` ติดลบออก เหลือเฉพาะ `UCL` และทุกครั้งที่เปลี่ยนมีดต้องลง **Event Log** ทันที
- **TTS Clean Script (TH):**  
  มาดู สี่ กระบวนการหลัก เริ่มที่ งานกลึงเจียร แมชชีนนิ่ง ตัวร้ายหลักคือ มีดกลึงสึกหรอ ให้เก็บ ห้า ชิ้นต่อเนื่องด้วย เอ็กซ์บาร์ อาร์ และเปิด เทรนด์ รูล คอยเตือน, ถ้าคุมความหยาบผิว รัฟเนส อย่าลืมตัด แอลซีแอล ติดลบออก เหลือเฉพาะ ยูซีแอล และทุกครั้งที่เปลี่ยนมีดต้องลง อีเวนต์ ล็อก ทันที
- **EN Reference:**  
  Let's look at the four core processes, starting with Machining—turning and grinding. The main culprit is cutting tool wear, so collect five consecutive parts using an X-bar R chart and enable the Trend Rule as an early warning. When controlling surface Roughness, remember to remove any negative LCL and keep only the UCL, and every time you change a cutting tool, record an Event Log immediately.

### AUD-M7L2-S02 (40 sec) — Assembly & Electronics
- **Display Script (TH):**  
  กระบวนการที่ 2 คือ **Assembly และอิเล็กทรอนิกส์** [ANIM: assembly_smt] เช่น ขันสกรูอัตโนมัติ Torque หรือ Press-Fit ที่ PLC อ่านค่าได้ 100 เปอร์เซ็นต์ ใช้ **`I-MR` ผูก Auto Interlock** จับงานเสียทีละชิ้นทันที ส่วนงานแผงวงจร **SMT** วัดหลายจุดต่อแผ่นใช้ `I-MR` ของค่าเฉลี่ยต่อแผ่น พร้อม chart ความแปรปรวนภายในแผ่น และคุมจุดบัดกรีเสียด้วย **`u` Chart**
- **TTS Clean Script (TH):**  
  กระบวนการที่ สอง คือ แอสเซมบลี และอิเล็กทรอนิกส์ เช่น ขันสกรูอัตโนมัติ ทอร์ก หรือ เพรสฟิต ที่ พีแอลซี อ่านค่าได้ หนึ่งร้อย เปอร์เซ็นต์ ใช้ ไอ เอ็มอาร์ ผูก ออโต้ อินเตอร์ล็อก จับงานเสียทีละชิ้นทันที ส่วนงานแผงวงจร เอสเอ็มที วัดหลายจุดต่อแผ่นใช้ ไอ เอ็มอาร์ ของค่าเฉลี่ยต่อแผ่น พร้อม ชาร์ท ความแปรปรวนภายในแผ่น และคุมจุดบัดกรีเสียด้วย ยู ชาร์ท
- **EN Reference:**  
  The second process is Assembly and electronics, such as automated Torque screwdriving or Press-Fit where the PLC reads one hundred percent of parts. Use an I-MR chart linked with Auto Interlock to catch defective parts one by one immediately. For SMT circuit boards measured at multiple sites per board, use an I-MR chart of the per-board mean along with a within-board variation chart, and control solder defects with a u Chart.

### AUD-M7L2-S03 (45 sec) — Injection Molding
- **Display Script (TH):**  
  กระบวนการที่ 3 **งานฉีดพลาสติก Injection Molding** มีกับดักใหญ่คือ **Multi-Cavity** ! [PAUSE-1] [ANIM: injection_cavities] แม่พิมพ์ 4 หรือ 8 Cavities ห้ามหยิบมารวมเป็น 1 Subgroup เด็ดขาด มิฉะนั้นเส้นกราฟจะถ่างจนจับอะไรไม่ได้ ต้อง **แยกกราฟหรือตามทีละ Cavity** เท่านั้น
- **TTS Clean Script (TH):**  
  กระบวนการที่ สาม งานฉีดพลาสติก อินเจกชั่น โมลดิ้ง มีกับดักใหญ่คือ มัลติ คาวิตี้, แม่พิมพ์ สี่ หรือ แปด คาวิตี้ ห้ามหยิบมารวมเป็น หนึ่ง ซับกรุ๊ป เด็ดขาด มิฉะนั้นเส้นกราฟจะถ่างจนจับอะไรไม่ได้ ต้อง แยกกราฟหรือตามทีละ คาวิตี้ เท่านั้น
- **EN Reference:**  
  The third process, Injection Molding, has a major trap: Multi-Cavity! For a four- or eight-cavity mold, never combine parts into one Subgroup, or the control limits will widen so much that the chart cannot detect anything. You must separate charts or track cavity by cavity only.

### AUD-M7L2-S04 (40 sec) — Stamping & Forming
- **Display Script (TH):**  
  กระบวนการที่ 4 **งานปั๊มโลหะ Stamping** ที่เครื่องวิ่งเร็วมาก [ANIM: stamping_coil] ตัวแปรสำคัญคือ **การเปลี่ยนม้วนเหล็ก Coil ใหม่และการสึกของคมพันช์** ให้เก็บ 5 ชิ้นติดกันตามรอบเวลา **และทุกครั้งที่เปลี่ยน Coil** ส่วนคมตัดที่เกิดครีบ Burr ตรวจ Go/No-Go คงที่ 100 ชิ้นใช้ **`np` Chart**
- **TTS Clean Script (TH):**  
  กระบวนการที่ สี่ งานปั๊มโลหะ แสตมปิ้ง ที่เครื่องวิ่งเร็วมาก ตัวแปรสำคัญคือ การเปลี่ยนม้วนเหล็ก คอยล์ ใหม่และการสึกของคมพันช์ ให้เก็บ ห้า ชิ้นติดกันตามรอบเวลา และทุกครั้งที่เปลี่ยน คอยล์ ส่วนคมตัดที่เกิดครีบ เบอร์ ตรวจ โก โนโก คงที่ หนึ่งร้อย ชิ้นใช้ เอ็นพี ชาร์ท
- **EN Reference:**  
  The fourth process is metal Stamping, where presses run at very high speed. The key variables are changing to a new steel Coil and punch-edge wear. Collect five consecutive parts at scheduled intervals and every time a Coil is changed. For cutting edges that produce Burrs, inspect a fixed one hundred parts with a Go or No-Go check using an np Chart.

### AUD-M7L2-S05 (30 sec) — Line CTQ & Subgroup Planner
- **Display Script (TH):**  
  มาลองตั้งค่า SPC ให้ตรงจุดแข็งของทั้ง 4 สายการผลิตในเครื่องมือจำลองด้านล่าง
- **TTS Clean Script (TH):**  
  มาลองตั้งค่า เอสพีซี ให้ตรงจุดแข็งของทั้ง สี่ สายการผลิตในเครื่องมือจำลองด้านล่าง
- **EN Reference:**  
  Let's try configuring SPC to match the characteristics of all four production lines in the simulator below.

### AUD-M7L2-S06 (20 sec) — Lesson 2 Knowledge Check
- **Display Script (TH):**  
  ทบทวนความเข้าใจการประยุกต์ใช้ SPC ในกระบวนการผลิต 4 สายงาน จำนวน 2 ข้อ
- **TTS Clean Script (TH):**  
  ทบทวนความเข้าใจการประยุกต์ใช้ เอสพีซี ในกระบวนการผลิต สี่ สายงาน จำนวน สอง ข้อ
- **EN Reference:**  
  Review your understanding of applying SPC across the four manufacturing processes with two questions.

## LESSON M7-L3: Process Monitoring, Reaction Plan & Escalation

### AUD-M7L3-S01 (35 sec) — No Wallpaper SPC
- **Display Script (TH):**  
  ระวังโรค **"Wallpaper SPC"** [PAUSE-1] [ANIM: wallpaper_spc] คือการจดตัวเลขใส่กระดาษทั้งวัน แล้วค่อยมาวาดกราฟตอนสี่โมงสี่สิบห้าก่อนเลิกงาน แบบนั้นถ้าเครื่องพังตอนเช้าก็เสียของไปแล้วทั้งวัน วัดปุ๊บ **ต้องพล็อตทันทีภายใน 1 นาที** !
- **TTS Clean Script (TH):**  
  ระวังโรค วอลเปเปอร์ เอสพีซี, คือการจดตัวเลขใส่กระดาษทั้งวัน แล้วค่อยมาวาดกราฟตอนสี่โมงสี่สิบห้าก่อนเลิกงาน แบบนั้นถ้าเครื่องพังตอนเช้าก็เสียของไปแล้วทั้งวัน วัดปุ๊บ ต้องพล็อตทันทีภายใน หนึ่ง นาที
- **EN Reference:**  
  Beware of "Wallpaper SPC"—writing numbers on paper all day and only plotting the chart at four forty-five PM before going home. If you do that and the machine fails in the morning, you will have produced scrap all day. As soon as you measure, you must plot immediately within one minute!

### AUD-M7L3-S02 (40 sec) — Actionable Reaction Plan
- **Display Script (TH):**  
  Reaction Plan ใน Control Plan ที่เขียนสั้นๆ ว่า *"แจ้งหัวหน้างาน"* ใช้ไม่ได้จริง! [ANIM: reaction_morph] ต้องเขียนเป็นคำสั่งปฏิบัติที่ระบุชัดว่า **หยุดจุดไหน วัดซ้ำกี่นาที กักกันย้อนหลังถึงจุดที่ดีล่าสุดเท่าไร และตรวจเช็กชิ้นส่วนใดของเครื่องจักร**
- **TTS Clean Script (TH):**  
  รีแอคชั่น แพลน ใน คอนโทรล แพลน ที่เขียนสั้นสั้น ว่า แจ้งหัวหน้างาน ใช้ไม่ได้จริง ต้องเขียนเป็นคำสั่งปฏิบัติที่ระบุชัดว่า หยุดจุดไหน วัดซ้ำกี่นาที กักกันย้อนหลังถึงจุดที่ดีล่าสุดเท่าไร และตรวจเช็กชิ้นส่วนใดของเครื่องจักร
- **EN Reference:**  
  A Reaction Plan in the Control Plan that simply says "notify supervisor" does not work in practice! It must be written as clear action instructions specifying where to stop, within how many minutes to re-measure, how far back to quarantine to the last good point, and which machine components to inspect.

### AUD-M7L3-S03 (45 sec) — 3-Tier Escalation Matrix & SLA
- **Display Script (TH):**  
  ถ้าแก้เบื้องต้นแล้วจุดยังไม่กลับมาปกติ ต้องส่งต่อตาม **3-Tier Escalation** พร้อมเวลาชัดเจน [PAUSE-1] [ANIM: escalation_ladder] **Tier 1** Operator แก้ภายใน 15 นาที, **Tier 2** หัวหน้าไลน์หรือช่างเทคนิคเข้ามาช่วยภายใน 60 นาที, และถ้าเกิน 60 นาทีหรือ Raw Data หลุด Spec ร้ายแรง ส่ง **Tier 3 วิศวกรสั่ง Hold Lot ตามแนวปฏิบัติและเปิด OCAP** ทันที!
- **TTS Clean Script (TH):**  
  ถ้าแก้เบื้องต้นแล้วจุดยังไม่กลับมาปะกะติ ต้องส่งต่อตาม ทรีเทียร์ เอสคาเลชั่น พร้อมเวลาชัดเจน, เทียร์ หนึ่ง โอเปอเรเตอร์ แก้ภายใน สิบห้า นาที, เทียร์ สอง หัวหน้าไลน์หรือช่างเทคนิคเข้ามาช่วยภายใน หกสิบ นาที, และถ้าเกิน หกสิบ นาทีหรือ รอว์ ดาต้า หลุด สเปก ร้ายแรง ส่ง เทียร์ สาม วิศวกรสั่ง โฮลด์ ล็อต ตามแนวปฏิบัติ และเปิด โอแค็ป ทันที
- **EN Reference:**  
  If initial actions do not bring the point back to normal, escalate through a Three-Tier Escalation with clear timeframes. Tier One: the Operator resolves within fifteen minutes. Tier Two: the line leader or technician steps in within sixty minutes. And if it exceeds sixty minutes or Raw Data severely exceeds Spec, escalate to Tier Three: an engineer issues a Hold Lot per plant practice and opens an OCAP immediately!

### AUD-M7L3-S04 (30 sec) — Escalation Flowchart Simulator
- **Display Script (TH):**  
  ฝึกตัดสินใจเดินขั้นตอนใน Escalation Flowchart กับเหตุการณ์ OOC จำลอง 4 รูปแบบด้านล่าง
- **TTS Clean Script (TH):**  
  ฝึกตัดสินใจเดินขั้นตอนใน เอสคาเลชั่น โฟลว์ชาร์ต กับเหตุการณ์ โอโอซี จำลอง สี่ รูปแบบด้านล่าง
- **EN Reference:**  
  Practice walking through decisions in the Escalation Flowchart with four simulated OOC events below.

### AUD-M7L3-S05 (20 sec) — Lesson 3 Knowledge Check
- **Display Script (TH):**  
  เช็คความเข้าใจเรื่อง Reaction Plan และระบบ Escalation 3 ระดับ จำนวน 2 ข้อ
- **TTS Clean Script (TH):**  
  เช็คความเข้าใจเรื่อง รีแอคชั่น แพลน และระบบ เอสคาเลชั่น สาม ระดับ จำนวน สอง ข้อ
- **EN Reference:**  
  Check your understanding of the Reaction Plan and the three-tier Escalation system with two questions.

## LESSON M7-L4: Layered Process Audit (LPA) & Control Plan Workshop

### AUD-M7L4-S01 (35 sec) — What Is LPA (`AIAG CQI-8`)?
- **Display Script (TH):**  
  ทำไมระบบ SPC ดีๆ มักเลิกทำกันไปภายใน 6 เดือน? เพราะขาด **Layered Process Audit หรือ LPA** [ANIM: lpa_pyramid] ที่ให้หัวหน้างานตรวจสั้นๆ **ทุกวัน**, ผู้จัดการแผนกตรวจ **ทุกสัปดาห์**, และผู้บริหารโรงงานตรวจ **ทุกเดือน** เพื่อรักษาวินัยหน้างานให้ยั่งยืน
- **TTS Clean Script (TH):**  
  ทำไมระบบ เอสพีซี ดีดี มักเลิกทำกันไปภายใน หก เดือน เพราะขาด เลเยอร์ด โพรเซส ออดิท หรือ แอลพีเอ ที่ให้หัวหน้างานตรวจสั้นสั้น ทุกวัน ผู้จัดการแผนกตรวจ ทุกสัปดาห์ และผู้บริหารโรงงานตรวจ ทุกเดือน เพื่อรักษาวินัยหน้างานให้ยั่งยืน
- **EN Reference:**  
  Why do good SPC systems often get abandoned within six months? Because they lack Layered Process Audits, or LPA, where supervisors conduct quick daily checks, department managers audit weekly, and plant leadership audits monthly to sustain shop-floor discipline.

### AUD-M7L4-S02 (45 sec) — Top 6 SPC Verification Questions for LPA
- **Display Script (TH):**  
  เวลาลงพื้นที่ตรวจ LPA ให้เช็ก **6 ข้อนี้** กับตา [PAUSE-1] [ANIM: lpa_clipboard] จุดล่าสุดพล็อตตามเวลาจริงไหม, หยิบชิ้นงานเรียงติดกันไม่เลือกหยิบเฉพาะชิ้นสวยใช่ไหม, พนักงานเข้าใจ Rule 1 และ Rule เสริมไหม, ลง Event Log ตอนเปลี่ยนมีดหรือยัง, มีการกักกันเมื่อจุดหลุดไหม, และเครื่องวัดสอบเทียบตรงตาม Control Plan หรือไม่
- **TTS Clean Script (TH):**  
  เวลาลงพื้นที่ตรวจ แอลพีเอ ให้เช็ก หก ข้อนี้ กับตา จุดล่าสุดพล็อตตามเวลาจริงไหม หยิบชิ้นงานเรียงติดกันไม่เลือกหยิบเฉพาะชิ้นสวยใช่ไหม พนักงานเข้าใจ รูล หนึ่ง และ รูล เสริมไหม ลง อีเวนต์ ล็อก ตอนเปลี่ยนมีดหรือยัง มีการกักกันเมื่อจุดหลุดไหม และเครื่องวัดสอบเทียบตรงตาม คอนโทรล แพลน หรือไม่
- **EN Reference:**  
  When walking the floor for an LPA, verify these six points with your own eyes: is the latest point plotted in real time, are parts sampled consecutively without picking only good-looking parts, do operators understand Rule One and the optional rules, is the Event Log updated when changing tools, is containment performed when a point goes out of control, and is the measuring gage calibrated per the Control Plan?

### AUD-M7L4-S03 (35 sec) — Closed-Loop Ecosystem
- **Display Script (TH):**  
  เมื่อ **PFMEA**, **Control Plan**, **Live SPC**, และ **LPA** เชื่อมต่อกันครบเป็นวงจรปิด โรงงานจะมีระบบภูมิคุ้มกันที่อัปเกรดตัวเองตลอดเวลา [ANIM: closed_loop_gears]
- **TTS Clean Script (TH):**  
  เมื่อ พีเอฟเอ็มอีเอ คอนโทรล แพลน ไลฟ์ เอสพีซี และ แอลพีเอ เชื่อมต่อกันครบเป็นวงจรปิด โรงงานจะมีระบบภูมิคุ้มกันที่อัปเกรดตัวเองตลอดเวลา
- **EN Reference:**  
  When PFMEA, Control Plan, Live SPC, and LPA are connected into a complete closed loop, the factory gains a quality immune system that continuously upgrades itself.

### AUD-M7L4-S04 (45 sec) — Workshop Part A: Control Plan Builder
- **Display Script (TH):**  
  ถึงเวลา **Workshop Part A** [PAUSE-1] เรามีสายการผลิตจริง 6 สถานี ตั้งแต่ CNC กลึง เจียร ฉีด 4 Cavities ปั๊มความเร็วสูง ขัน Torque ไปจนถึงตรวจแผง SMT ลองออกแบบ **SPC Monitoring Plan** เชื่อมเข้า Control Plan ให้ครบทุกสถานี!
- **TTS Clean Script (TH):**  
  ถึงเวลา เวิร์คช็อป พาร์ท เอ, เรามีสายการผลิตจริง หก สถานี ตั้งแต่ ซีเอ็นซี กลึง เจียร ฉีด สี่ คาวิตี้ ปั๊มความเร็วสูง ขัน ทอร์ก ไปจนถึงตรวจแผง เอสเอ็มที ลองออกแบบ เอสพีซี มอนิเตอริง แพลน เชื่อมเข้า คอนโทรล แพลน ให้ครบทุกสถานี
- **EN Reference:**  
  It is time for Workshop Part A. We have a real six-station production line—from CNC turning, grinding, four-cavity injection molding, high-speed stamping, and Torque fastening, to SMT board inspection. Try designing an SPC Monitoring Plan linked to the Control Plan for every station!

### AUD-M7L4-S05 (45 sec) — Workshop Part A Solution
- **Display Script (TH):**  
  ดูเฉลยทั้ง 6 สถานี [ANIM: control_plan_solution] จุดเด่นที่ต้องเช็กให้แม่นคือ **เจียรผิว Roughness (`STN-20`)** ใช้ **`UCL` ด้านเดียว** เพราะ `LCL` ติดลบไม่ Valid, ส่วน **ฉีด 4 Cavities (`STN-30`)** ต้อง **แยกกราฟตาม Cavity** ห้ามผสมกัน!
- **TTS Clean Script (TH):**  
  ดูเฉลยทั้ง หก สถานี จุดเด่นที่ต้องเช็กให้แม่นคือ เจียรผิว รัฟเนส เอสทีเอ็น ยี่สิบ ใช้ ยูซีแอล ด้านเดียว เพราะ แอลซีแอล ติดลบไม่แวลิด, ส่วน ฉีด สี่ คาวิตี้ เอสทีเอ็น สามสิบ ต้อง แยกกราฟตาม คาวิตี้ ห้ามผสมกัน
- **EN Reference:**  
  Let's review the solution for all six stations. Key highlights to check carefully: surface Roughness grinding (STN twenty) uses a one-sided UCL because a negative LCL is not valid, while four-cavity injection molding (STN thirty) must separate charts by Cavity—never mix them!

### AUD-M7L4-S06 (40 sec) — Workshop Part B: Containment & Reaction Fix
- **Display Script (TH):**  
  ต่อด้วย **Workshop Part B** ลองคำนวณวิธีลดความเสี่ยงกักกันที่เครื่องปั๊ม `STN-40` จาก **`1,200 ชิ้น`** ให้เหลือไม่เกิน **`300 ชิ้น`** พร้อมเขียนแก้ Reaction Plan ที่ห่วยและจับผิดจุดบกพร่องจาก LPA
- **TTS Clean Script (TH):**  
  ต่อด้วย เวิร์คช็อป พาร์ท บี ลองคำนวณวิธีลดความเสี่ยงกักกันที่เครื่องปั๊ม เอสทีเอ็น สี่สิบ จาก หนึ่งพันสองร้อย ชิ้น ให้เหลือไม่เกิน สามร้อย ชิ้น พร้อมเขียนแก้ รีแอคชั่น แพลน ที่ห่วยและจับผิดจุดบกพร่องจาก แอลพีเอ
- **EN Reference:**  
  Next is Workshop Part B. Try calculating how to reduce containment risk at the STN forty stamping press from one thousand two hundred parts down to no more than three hundred parts, while rewriting a weak Reaction Plan and catching defects from an LPA.

### AUD-M7L4-S07 (40 sec) — Closed-Loop Dashboard Solution
- **Display Script (TH):**  
  ยอดเยี่ยม! เมื่อปรับการสุ่มเครื่องปั๊มจากทุก 2 ชั่วโมง เป็น **ทุก 30 นาที** ปริมาณงานเสี่ยงก็ลดลงถึง **75 เปอร์เซ็นต์** เหลือแค่ `300 ชิ้น` และพร้อมใช้งานเข้า Control Plan จริงทั้ง 6 สถานีแล้ว [ANIM: approved_dashboard]
- **TTS Clean Script (TH):**  
  ยอดเยี่ยม เมื่อปรับการสุ่มเครื่องปั๊มจากทุก สอง ชั่วโมง เป็น ทุก สามสิบ นาที ปริมาณงานเสี่ยงก็ลดลงถึง เจ็ดสิบห้า เปอร์เซ็นต์ เหลือแค่ สามร้อย ชิ้น และพร้อมใช้งานเข้า คอนโทรล แพลน จริงทั้ง หก สถานีแล้ว
- **EN Reference:**  
  Excellent! When we adjust stamping sampling from every two hours to every thirty minutes, the volume of parts at risk drops by seventy-five percent down to just three hundred parts, and it is ready for real Control Plan deployment across all six stations.

### AUD-M7L4-S08 (25 sec) — Bridge to Module 8
- **Display Script (TH):**  
  เมื่อระบบ SPC บนสายการผลิตจับสัญญาณผิดปกติได้แล้ว ขั้นต่อไปใน **Module 8** คือการลงมือแก้ปัญหาให้จบขาด ด้วย **OCAP, 7 QC Tools, 5 Why, Fishbone และ PDCA/DMAIC** !
- **TTS Clean Script (TH):**  
  เมื่อระบบ เอสพีซี บนสายการผลิตจับสัญญาณผิดปะกะติได้แล้ว ขั้นต่อไปใน โมดูล แปด คือการลงมือแก้ปัญหาให้จบขาด ด้วย โอแค็ป เซเว่น คิวซี ทูลส์ ไฟว์ วาย ฟิชโบน และ พีดีซีเอ ดีเอ็มเอไอซี
- **EN Reference:**  
  Once your shop-floor SPC system catches an abnormal signal, the next step in Module Eight is to solve problems completely using OCAP, the Seven QC Tools, Five Why, Fishbone, and PDCA and DMAIC!

### AUD-M7L4-S09 (20 sec) — Module 7 Final Exam
- **Display Script (TH):**  
  ทำแบบทดสอบประมวลผล Module 7 จำนวน 20 ข้อให้ผ่าน 80 เปอร์เซ็นต์ เพื่อก้าวสู่ Module 8 ได้เลย!
- **TTS Clean Script (TH):**  
  ทำแบบทดสอบประมวลผล โมดูล เจ็ด จำนวน ยี่สิบ ข้อให้ผ่าน แปดสิบ เปอร์เซ็นต์ เพื่อก้าวสู่ โมดูล แปด ได้เลย
- **EN Reference:**  
  Pass the twenty-question Module Seven exam with eighty percent or better to unlock Module Eight.

## Pronunciation Guide (คำอ่านทับศัพท์เพิ่มเติมสำหรับ Module 7)
| คำศัพท์ | คำอ่านที่แนะนำ |
|---|---|
| `Control Plan / PFMEA` | คอน-โทรล แพลน / พี-เอฟ-เอ็ม-อี-เอ |
| `Pencil-Whipping / Wallpaper SPC` | เพน-ซิล วิป-ปิ้ง / วอล-เป-เปอร์ เอส-พี-ซี |
| `Containment` | คอน-เทน-เมนต์ |
| `Multi-Cavity / Stratified` | มัล-ติ คา-วิ-ตี้ / สแตร-ทิ-ไฟด์ |
| `Reaction Plan / Escalation SLA` | รี-แอค-ชั่น แพลน / เอส-คา-เล-ชั่น เอส-แอล-เอ |
| `Layered Process Audit (LPA)` | เล-เยอร์ด โพร-เซส ออ-ดิท (แอล-พี-เอ) |
| `Gemba` | เกม-บะ |
