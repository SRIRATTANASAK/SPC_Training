# CLAUDE.md — SPC_Training (สำหรับ Claude Code / Antigravity)

โปรเจกต์: หลักสูตรออนไลน์ **SPC & Manufacturing Statistics** (Astro 5 + React 19 + TypeScript + Tailwind + KaTeX, static, ภาษาไทย)

**อ่านก่อนทำงานทุกครั้ง (ตามลำดับ):**
1. `AGENTS.md` — กฎเหล็กของผู้ช่วย AI
2. `HANDOFF_AI_AGENTS.md` — สถานะงานจริง + กฎ + งานค้าง + มาตรฐานเสียง/สถิติ (แหล่งความจริงล่าสุด **15 ธ.ค. 2026**, HEAD `1fcbcb8`; ตารางใน `HANDOFF.md`/`AGENTS.md` ล้าสมัย)
3. `REPO_MAP.md` — แผนที่ไฟล์ + ไปป์ไลน์ข้อมูล + คำสั่งที่ใช้บ่อย + กับดักที่พลาดแล้วเจ็บ

## คำสั่งที่ใช้บ่อย
```bash
cd web
npm ci
npm run check     # ต้อง 0 errors / 0 warnings (5 hints เป็น baseline)
npm run dev       # http://localhost:4321/SPC_Training/
npm run build     # 273 หน้า
```
- ข้อมูลบทเรียน: `web/src/data/module-XX.json` · ต้นฉบับที่ `modules/module-XX/*.md`
- **⚠️ ห้ามรัน `scripts/build_module_data.py` ทับ JSON ทั้งไฟล์** — สคริปต์ไม่รู้จักฟิลด์ EN (`markdownEn`, `titleEn`, `choicesEn`, `whyEn`, …) และ `voiceover` จะหายหมด ให้แก้ JSON ตรง ๆ
- หน้าจอ: `web/src/components/ScreenStage.tsx`, `interactives/InteractiveRouter.tsx`

## กฎที่พลาดบ่อย (อ่านให้ครบ)
- **Base path:** ต้องใช้ `withBase()` จาก `web/src/lib/base.ts` — ห้าม hardcode `/audio/...`
- **push `main` = ขึ้นเว็บจริงทันที** ถ้าแตะ `web/**` (GitHub Pages). ถ้าไม่อยากให้เว็บเปลี่ยน ให้แยก commit
- **ทดสอบก่อนบอกว่าเสร็จ:** `check` + `build` ผ่าน และเปิดดูหน้าที่แก้จริง
- **M2/M3:** เคยมีคำสั่ง 29 พ.ย. 2026 ให้รอผลตรวจของปะป๊าก่อนแก้ — ต่อมามีการแก้ตามคำสั่งปะป๊าหลายรอบแล้ว แต่นอกเหนือจากงานที่ได้รับมอบหมาย ให้ถามก่อนแตะเนื้อหา/เสียงของ M2–M3
- **เกณฑ์ Cpk:** AIAG ≥ 1.67, JEDEC ≥ 1.50 — เรียกว่า "เกณฑ์โรงงาน" ห้ามอ้างหนังสือ AIAG SPC/JESD557C เป็นแหล่งเกณฑ์
- **บทเสียง:** `ttsCleanTh` ต้องไม่มีอักษรละติน/ตัวเลข (เขียนเป็นคำอ่านไทย) · ห้ามเว้นวรรคกลางวลีไทย · แปลง `ๆ` เป็นคำซ้ำ · เสียงจริงใช้ Gemini 3.8 Flash TTS `Achernar` (ไทย) / `Kore` (อังกฤษ) 1.0x · −16 ±0.5 LUFS · TP ≤ −1.8
- **ห้าม commit** `node_modules/`, `dist/`, `.env`, คีย์ API, ไฟล์ชั่วคราว
- **ห้ามใช้บัญชี subscription (Claude/Google) ผ่านเครื่องมือบุคคลที่สาม** — ใช้เฉพาะ API key แบบจ่ายเงิน
- อักขระต้องห้ามใน `ttsCleanTh`: `$ * [ ] ± ² ≠ →` และ backtick
- **สถานะ 15 ธ.ค. 2026:** 271 หน้าจอ · 602 ข้อสอบ · เสียง 542 ไฟล์ (ไทย 271 + อังกฤษ 271) · ข้อความอังกฤษบนจอครบ 271 หน้า · ตัวจำลองเฟส 2 ครบ 25 หน้า
