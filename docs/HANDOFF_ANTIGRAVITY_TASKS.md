# HANDOFF: งานแก้ไขที่ส่งต่อให้ Antigravity

> **ที่มา:** ผล review ของ Claude Code (branch `claude/confident-carson-ohv8i6`, เมื่อ 14 ธ.ค. 2026)
> **สถานะ:** รายการทั้งหมดยังไม่ได้แก้ (เอกสารนี้เป็นรายการงาน ไม่ใช่รายงานผลการแก้)
> **อ่านก่อนทำ:** `CLAUDE.md` → `AGENTS.md` → `HANDOFF_AI_AGENTS.md` → เอกสารนี้

## กติกาที่ต้องยึด (สำคัญ)
- **ห้ามใช้บัญชี subscription** (Claude Pro/Max, Google Antigravity) ผ่านเครื่องมือหรือ API ของบุคคลที่สาม ใช้ได้เฉพาะผ่านแอปของเจ้าของค่ายเอง
- งานเสียงใช้ได้เฉพาะ **Gemini TTS เสียง `Achernar` 1.0x** ผ่าน API key แบบจ่ายเงิน (`GEMINI_API_KEY`) ห้าม commit คีย์
- **ห้ามใช้ Edge-TTS, gTTS, F5-TTS/OmniVoice, Higgs v3** เป็นเสียงจริงในหลักสูตร
- เสียงต้องคุม **−16.0 ± 0.5 LUFS**, เติม padding ท้ายไฟล์ `apad=pad_dur=0.5`
- บทพากย์ TTS: ห้ามเว้นวรรคกลางวลีไทย, แปลง `ๆ` เป็นคำซ้ำเต็ม, เลข/อังกฤษเป็นคำอ่านไทย, ห้ามมี `$ * [ ] ± ² ≠ →` และ backtick
- **ห้ามแก้เนื้อหา เสียง หรือตัวจำลองของ M2 และ M3** จนกว่าปะป๊าจะแจ้งผลตรวจ
- ห้าม commit `node_modules/`, `dist/`, `.env`, ไฟล์ชั่วคราว
- ทดสอบก่อนบอกว่าเสร็จ: `cd web && npm run check` (ต้อง 0/0/0) และ `npm run build`
- **Push `main` = เว็บเปลี่ยนทันที** (ถ้าแตะ `web/**`) ห้าม push `main` จนกว่าปะป๊าอนุมัติ ให้ push ที่ branch ทำงานก่อน

## ส่วน A: แก้ได้ทันที (ไม่กระทบเนื้อหาหรือเสียง)

### A1. `astro check` มี 5 hints (ต้องเป็น 0)
ตัวแปรประกาศแล้วไม่ได้ใช้:
- `web/src/components/AudioPlayerBar.tsx:123` — `defaultShowCaptions`
- `web/src/components/interactives/Module4Simulators.tsx:269` — `ppk`
- `web/src/components/scenes/ScenePlayer.tsx:12` — `showCaptions`
- `web/src/components/visuals/Module8Visuals.tsx:163` — `r`
- `web/src/components/visuals/Module9Visuals.tsx:1007` — `v`

วิธีแก้: ลบตัวแปรที่ไม่ใช้ หรือเปลี่ยนเป็น `_name` ห้ามเปลี่ยนพฤติกรรมของโค้ด

### A2. แก้จำนวนหน้าจอให้ตรงกับ JSON (`web/src/data/module-XX.json`)
| ไฟล์ | ที่เขียนไว้ | ควรเป็น |
|---|---|---|
| `modules/module-01/01_storyboard.md` บรรทัด 4 | 29 Screens | **27** |
| `AGENTS.md` บรรทัด 153 (module-03) | 26 Screens | **27** |
| `modules/module-10/00_lesson_content.md` บรรทัด 1 | 26 Screens | **24** |

### A3. แก้จำนวนหน้า build
- `CLAUDE.md` บรรทัด 15: `# 271 หน้า` → **273**
- `HANDOFF_AI_AGENTS.md` บรรทัด 28 และ 45: `271` → **273**

### A4. ตัวเลข PPM ของ Cpk 1.67 ให้ตรงกัน
- `modules/module-04/01_storyboard.md` บรรทัด 193 เขียน `1.67 = 0.6 PPM`
- `modules/module-04/08_cheatsheet_and_glossary.md` บรรทัด 41 เขียน `1.67 ≈ 0.57 PPM`
- ให้ใช้ค่าเดียวกัน (แนะนำ `0.57 PPM` ตามสูตร) และตรวจไฟล์อื่นที่อ้างค่านี้

## ส่วน B: ต้องตรวจก่อนแก้ (ยืนยันข้อเท็จจริง)

### B1. เสียง EN พูดไม่จบ 11 หน้าจอ (Module 1)
รายละเอียดเต็มอยู่ที่ `docs/QA_audio_en_truncation.md`
- หน้า: M1L4-S01 ถึง S05, M1L2-S02, S03, S06, M1L3-S01, S02, S06
- ขั้นตอน:
  1. ถอดเสียง (ASR) ไฟล์ `web/public/audio/module-01/AUD-<ID>.en.mp3` ทั้ง 11 ไฟล์
  2. เทียบกับ EN Reference ใน `modules/module-01/02_voiceover_th_en.md`
  3. ยืนยันว่าประโยคสุดท้ายหายจริงหรือไม่
  4. ถ้าหายจริง รายงานผลก่อนผลิตใหม่ (ยังไม่ต้องแก้ไฟล์)
- **ข้อควรระวัง:** `scripts/generate_tts.py` ไม่มีใน repo ต้องถามปะป๊าว่าไฟล์ EN ผลิตด้วยเครื่องมืออะไร

### B2. ตรวจ EN ของ Module 2–10 ด้วยวิธีเดียวกับ B1
ยังไม่ได้ตรวจ

### B3. บทไทยที่อาจผิดกฎ Voice Lock v2
- `modules/module-01/02_voiceover_th_en.md` บรรทัด 22 มี `เล็กๆ น้อยๆ` (มีช่องว่างกลางวลี ยังใช้ `ๆ`)
- ตรวจทั้งไฟล์ทุกโมดูลว่า **บล็อก TTS Clean Script** มี `ๆ` หรือช่องว่างกลางวลีหรือไม่
- ตรวจด้วยเครื่องมือแยกบล็อก TTS ก่อนสรุป (การนับของ Claude Code ยังหยาบ)
- **ห้ามแก้บทเสียงใน M2/M3 ก่อนปะป๊าอนุมัติ**

### B4. ข้อสอบ M3 มี 62 ข้อ (กฎ: 60 ข้อต่อโมดูล)
- `modules/module-03/06_assessment_bank.md` มี `M3-Q001` ถึง `M3-Q062`
- **ห้ามตัดหรือแก้ข้อสอบ M3** จนกว่าปะป๊าจะตัดสินใจ รายงานเท่านั้น

## ส่วน C: รอการตัดสินใจจากปะป๊า (ห้ามทำเอง)

| # | เรื่อง | ไฟล์ | คำถาม |
|---|---|---|---|
| C1 | Edge-TTS | `AGENTS.md` บรรทัด 131 vs บรรทัด 64 และ `HANDOFF_AI_AGENTS.md` ข้อ 6.2 | บรรทัด 131 อนุญาต Edge-TTS Premwadee แต่บรรทัด 64 และ HANDOFF ห้าม ให้ยึดแบบไหน (ข้อเสนอของ Claude Code: ห้าม) |
| C2 | เกณฑ์ PPAP | `CURRICULUM_ROADMAP.md` บรรทัด 50 | ระบุ "PPAP 1.67 vs Ongoing 1.33" ขัดกับกฎ "ไม่มีเกณฑ์ 1.33 แบบเดิม" จะแก้เป็นอย่างไร |
| C3 | JESD557C | `HANDOFF_AI_AGENTS.md` บรรทัด 77 | ข้อความ "σ รวม ตาม JESD557C" ควรระบุชัดว่าใช้เฉพาะวิธีคำนวณ หรือไม่ |
| C4 | นโยบาย push | `AGENTS.md` ข้อ 7 vs คำสั่งเซสชัน | ให้ push `main` ทุกครั้ง หรือใช้ branch ทำงานก่อนแล้วให้ปะป๊าอนุมัติ |
| C5 | เสียง M3–M10 | `HANDOFF_AI_AGENTS.md` ข้อ 3.2 และ 4.1, `README.md` บรรทัด 7, `TEAM_WORKFLOW.md` บรรทัด 22, 54 | มีไฟล์ `.mp3` 542 ไฟล์แล้ว ต้องยืนยันว่าได้มาตรฐานหรือไม่ก่อนถือว่าเสร็จ และให้แก้เอกสารให้ตรงกับความจริง |

## ส่วน D: งานที่ยังไม่มีใครทำ
- ตรวจเนื้อหาสูตรและความหมายบทเรียนทีละบรรทัด
- เปิดหน้าเว็บใน dev server และทดสอบ responsive ที่ 1280 และ 390 px
- ฟังเสียงและวัด LUFS ทุกไฟล์
- ตรวจว่า `Cpk ≥ 1.67` (AIAG) และ `≥ 1.50` (JEDEC) ปรากฏถูกต้องทุกหน้า โดยไม่อ้างว่ามาจากหนังสือ

## ลำดับที่แนะนำ
1. ส่วน A ทั้งหมด → `npm run check` (0/0/0) และ `npm run build` → commit → push ที่ branch ทำงาน
2. ส่วน B1 → รายงานผล ASR ก่อนแก้เสียงใดทั้งสิ้น
3. ส่วน B3 → รายงาน ยังไม่แก้
4. รอปะป๊าตัดสินใจส่วน C ก่อนแก้ไฟล์ใด ๆ ที่เกี่ยวข้อง

## Commit message ที่แนะนำ
- `fix(astro): remove unused variables to clear check hints`
- `docs(handoff): correct module screen and build counts`
- `docs(qa): record EN audio findings` (ใช้ได้เมื่อมีผล ASR)
