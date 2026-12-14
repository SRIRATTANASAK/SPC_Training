# HANDOFF_AI_AGENTS.md — ชุดส่งต่องานให้ AI ผู้ช่วย (Antigravity / Claude Code / อื่น ๆ)

> **สถานะไฟล์นี้:** ตรวจจากไฟล์จริงในรีโปที่ `main` (HEAD `1fcbcb8`) และรัน build จริงเมื่อ **15 ธ.ค. 2026**
> ไฟล์นี้คือ **แหล่งความจริงของ "สถานะงาน"** — ตารางสถานะและ checklist ใน `HANDOFF.md`, `AGENTS.md` และข้อความเก่าใน `README.md` เป็น **ข้อมูลประวัติ** (เขียนไว้ราว 1 ธ.ค. 2026)
> **อ่านตามลำดับ:** ไฟล์นี้ (ภาพรวม + กฎ) → `REPO_MAP.md` (แผนที่ไฟล์/ไปป์ไลน์/คำสั่ง) → `AGENTS.md` (กฎและ persona, เป็นเอกสารประวัติ บางข้อถูกแทนที่แล้ว) → `HANDOFF.md` / `CURRICULUM_ROADMAP.md` (ประวัติการออกแบบ)
> **ภาษา:** เอกสารหลักสูตรและบทเรียนเป็นภาษาไทย · ข้อความบนจอมีสองภาษา (ไทย + อังกฤษ ตามปุ่ม TH|EN) · ศัพท์เทคนิคใช้ภาษาอังกฤษได้

---

## 1. ข้อมูลโปรเจกต์

| รายการ | ค่า |
|---|---|
| Repository | `https://github.com/SRIRATTANASAK/SPC_Training` (public) |
| Branch หลัก | `main` |
| เว็บที่เผยแพร่จริง | `https://srirattanasak.github.io/SPC_Training/` (GitHub Pages) |
| เจ้าของหลักสูตร | SRIRATTANASAK (ปะป๊า) |
| Stack | Astro 5 + React 19 + TypeScript + Tailwind 3 + KaTeX · Tauri v2 (Rust) สำหรับแอปเดสก์ท็อป |
| ไม่มี | Java · Next.js · ฐานข้อมูล/เซิร์ฟเวอร์ (ทั้งหมด static) |
| Node ที่ใช้ล่าสุด | v26.13.1 (CI ใช้ Node 24) · npm 11 |

## 2. เริ่มงานใน 5 นาที

```bash
git clone https://github.com/SRIRATTANASAK/SPC_Training.git
cd SPC_Training/web
npm ci
npm run check     # astro check — 15 ธ.ค. 2026: 0 errors / 0 warnings / 5 hints (hints เป็น baseline เดิม)
npm run dev       # http://localhost:4321/SPC_Training/
npm run build     # 273 page(s) (~7 วินาที) ที่ web/dist
```

- **Base path:** เว็บรันใต้ `/SPC_Training/` — ทุกพาธภายในต้องผ่าน `withBase()` จาก `web/src/lib/base.ts` ห้าม hardcode `/audio/...` หรือ `/module-.../`
- **Push ขึ้น `main` ที่แตะ `web/**` = ขึ้นเว็บทันที** (`deploy-pages.yml`) และ **ยังรัน `build-desktop.yml` ด้วย** — ถ้าไม่อยากให้เว็บเปลี่ยน ให้แก้เฉพาะเอกสาร (`*.md` ที่ราก, `modules/**`) เพราะ workflow กรองที่ `web/**` เท่านั้น
- **Build เป็น `astro build` → static** ไม่มี SSR/API route

## 3. สภาพงานที่ตรวจแล้ว (15 ธ.ค. 2026 · HEAD `1fcbcb8`)

### 3.1 เนื้อหา + เว็บ
| ด้าน | ค่าที่ตรวจได้ |
|---|---|
| โมดูล | 10 โมดูล (M1–M10) เปิดเรียนครบ |
| หน้าจอรวม | **271** — M1 27 · M2 26 · M3 27 · M4 27 · M5 28 · M6 28 · M7 26 · M8 28 · M9 30 · M10 24 |
| ข้อสอบ | **602 ข้อ** เก็บใน `questions` ของแต่ละ `web/src/data/module-XX.json` (60 ข้อ/โมดูล ยกเว้น M3 = 62) |
| Knowledge Check / Final Exam | ผูกครบผ่าน `interactiveIds` และ `InteractiveRouter.tsx` (`KC_SCREEN_LESSONS`, `EXAM_SCREEN_IDS`) |
| Interactive | **59 จุดบน 55 หน้าจอ** · คอมโพเนนต์ 26 ไฟล์ใน `web/src/components/interactives/` (รวม `InteractiveRouter`, `KnowledgeCheck`, `FinalExam`) |
| ตัวจำลองเฟส 2 | **ครบ 25 หน้าจอ** (M6 5 · M7 6 · M8 6 · M9 4 · M10 4) — `PHASE2_SIMULATOR_SCREENS` ใน `InteractiveRouter.tsx` = ว่าง (ปิดงาน 15 ธ.ค. 2026) |
| ภาษาอังกฤษบนจอ | **ครบ 271/271 หน้าจอ** — ปุ่ม TH\|EN เปลี่ยนทั้งเนื้อหา คำบรรยายเสียง ป้าย aria และปุ่มต่าง ๆ (`markdownEn`, `titleEn`, `uiDict*`) |
| หน้าระบบ | หน้าแรก · บทเรียน · 404 สองภาษา · favicon `.svg/.ico` · robots.txt · sitemap.xml · canonical · twitter:card · `<html lang>` เปลี่ยนตามภาษา |
| Build / check | `npm run check` = 0 errors · 0 warnings · 5 hints · `npm run build` = **273 หน้า** |
| เว็บจริง | GitHub Pages ตรงกับ `main` — ตรวจหลัง deploy ทุกครั้ง |

### 3.2 เสียงบรรยาย
| รายการ | ค่า |
|---|---|
| ไฟล์เสียงทั้งหมด | **542 ไฟล์** ใต้ `web/public/audio/module-XX/` = ไทย 271 + อังกฤษ 271 (ชื่อ `<audioId>.mp3` และ `<audioId>.en.mp3`) |
| ความครบ | ทุกหน้าจอทั้ง 271 มีทั้งเสียงไทยและอังกฤษ (ตรวจ 15 ธ.ค. 2026) |
| มาตรฐาน | Voice Lock v2 — ดูข้อ 6.2 |
| ป้ายเวลา | ผู้เล่นอ่านความยาวจริงจากไฟล์ (ไม่ใช่ค่าคงที่) — เคยวัดคลาดไม่เกิน ±1 วิ |
| ซิงก์ภาพตามเสียง | `web/src/lib/audioCues.ts` + `web/src/data/audio-cue-times.json` — วัดเวลาขั้นด้วย faster-whisper (ไม่ใช้ API) · ครอบคลุม 94 ของ 96 หน้าจอที่มี step cue (5 หน้าปล่อยภาพเต็ม) |

### 3.3 แอปเดสก์ท็อป / อื่น ๆ
| รายการ | สถานะ |
|---|---|
| Tauri v2 portable `.exe` | มี `web/src-tauri/` และ workflow `build-desktop.yml` · **ยังไม่มี GitHub Release ที่แนบไฟล์ `.exe`** |
| SCORM / xAPI | ยังไม่เริ่ม (เจ้าของกำหนดเป็นงานลำดับต่ำ) |

## 4. สถาปัตยกรรมข้อมูล (สรุป — รายละเอียดใน `REPO_MAP.md`)

```
modules/module-XX/*.md + data/*.csv   ← ต้นฉบับเนื้อหา (Single Source of Truth ของมนุษย์)
        │  scripts/build_module_data.py
        ▼
web/src/data/module-XX.json           ← ข้อมูลที่เว็บใช้ (screens, questions, workshops, markdownEn …)
        ▼
web/src/pages/[moduleId]/[screenId].astro → ScreenStage.tsx → InteractiveRouter / visuals / scenes
```

- **JSX/ข้อความไทยในคอมโพเนนต์** ต้องผ่าน `uiT('ข้อความไทยทั้งประโยค', arg0, arg1)` จาก `web/src/lib/uiI18n.ts` (พจนานุกรมอยู่ที่ `uiDictShared.ts` + `uiDictM01..M10.ts`; คีย์ซ้ำจะ throw ตอน import)
- **⚠️ ห้ามรัน `scripts/build_module_data.py` ทับ `web/src/data/module-XX.json` ทั้งไฟล์** — สคริปต์นั้นไม่รู้จักฟิลด์ภาษาอังกฤษ (`markdownEn`, `titleEn`, `lessonTitleEn`, `choicesEn`, `whyEn`, `questionEn`, `resourcesMarkdownEn`) และ `voiceover` — รันทับเมื่อใด ข้อความอังกฤษทั้งหมดจะหาย ต้องแก้ JSON ตรง ๆ หรือ merge เฉพาะฟิลด์
- **`{0}` คือ placeholder** — ห้ามซ้อน `uiT()` ไว้ในสตริงของ `uiT()` อีกชั้น และห้ามเรียกในinitializer ของ `useMemo`/`useState`
- **ภาษา:** `LanguageProvider` + `useLang()` ใน `lib/langContext.tsx` · `setUiLang()` ถูกตั้งจากหน้าจอ
- **ความคืบหน้า:** `localStorage` คีย์ `spc_training_m<X>_progress_v1` (ดู `lib/storage.ts`)
- **เนื้อหาไทย = ต้นฉบับ** ห้ามแก้ข้อความไทยเมื่อทำงานแปล และตัวเลข/หน่วย/ สัญลักษณ์ ต้องเหมือนต้นฉบับทุกตัว

## 5. กติกาการแก้ไฟล์ (สั้นและบังคับ)

- **Zero Guessing:** ไม่มีข้อมูล = บอกว่าไม่มี ห้ามเดาตัวเลข สูตร พาธ หรือผลทดสอบ
- **ทดสอบก่อนบอกว่าเสร็จ:** รัน `npm run check` + `npm run build` เอง และถ้าแตะหน้าจอ/เสียง ให้เปิดดู/ฟังจริง
- **อย่าเชื่อรายงาน "build ผ่าน" ของ bot:** เคยมี `uiT()` ซ้อนทำให้ build ล้มแต่ไม่มีใครจับได้ → รัน build/transform เองเสมอ
- **ตัวเลขทุกตัวคำนวณซ้ำได้จากข้อมูลจริง** — ห้ามใส่ค่าที่คำนวณไม่ได้โดยไม่ระบุว่าเป็นค่าตั้งสมมติ
- **ห้ามแก้ไฟล์นอกขอบเขตที่ได้รับมอบหมาย** — เห็นจุดอื่นให้รายงานก่อน
- **ห้าม commit:** `node_modules/`, `dist/`, `.env`, คีย์ API, ไฟล์ชั่วคราว, ไฟล์สำรอง
- **Commit message:** `fix(module-04): …` / `feat(landing): …` / `docs(handoff): …` · หนึ่งงานหนึ่งคอมมิต · `git add` ระบุพาธ
- **เอกสาร:** ถ้าอัปเดตสถานะงาน ให้แก้ที่ไฟล์นี้เป็นหลัก; `HANDOFF.md`/`AGENTS.md`/`CURRICULUM_ROADMAP.md` เป็นเอกสารประวัติ

## 6. มาตรฐานเนื้อหาและเสียง (ห้ามเปลี่ยนเอง)

### 6.1 เกณฑ์ Cpk ของหลักสูตร (ปะป๊ายืนยัน 30 พ.ย. 2026)
- **ยานยนต์ / งานทั่วไป (AIAG):** Cpk ≥ **1.67**
- **เซมิคอนดักเตอร์ / อิเล็กทรอนิกส์ (JEDEC):** Cpk ≥ **1.50** (σ รวม ตาม `JESD557C` หน้า 8)
- เรียกว่า **"เกณฑ์โรงงาน"** เสมอ — ห้ามอ้างว่าเกณฑ์นี้มาจากหนังสือ AIAG SPC หรือ JESD557C โดยตรง
- ปัดทศนิยม 2 ตำแหน่งก่อนเทียบ · ไม่มีเกณฑ์ Ppk 1.67 / โซนเหลือง / Cpk 1.33 แบบเดิมอีกแล้ว
- ข้อสอบ/ตัวเลขที่เกี่ยวกับ Cp/Cpk/Pp/Ppk ต้องแสดงที่มาได้ (ดู `001_Deliverable/SPC_Training/` ของเจ้าของ)

### 6.2 เสียงบรรยาย (Voice Lock v2)
- **Gemini 3.8 Flash TTS เสียง `Achernar` (ไทย) และ `Kore` (อังกฤษ) ความเร็ว 1.0x**
- สายประมวลผล: `volume → limiter @192k −3.5 dB → loudnorm 2-pass linear, TP −1.8` เป้า **−16.0 ± 0.5 LUFS** · ตัดท้ายที่ `min(จบคำพูด + 0.10, เริ่มคลิปถัดไป − 0.02)` แล้ว fade 40 ms ให้เงียบ 0.30–0.40 วิ · mp3 128k mono 44.1 kHz
- **บทพูด (`ttsCleanTh`) ต้องเป็นภาษาพูดล้วน:** ไม่มีอักษรละติน/ตัวเลข/สัญลักษณ์ · ตัวเลข/อังกฤษ/สูตร เขียนเป็นคำอ่านไทย (`Cpk` → ซีพีเค) · ไม้ยมก `ๆ` เขียนเป็นคำซ้ำเต็ม · ห้ามเว้นวรรคกลางวลีไทย
- `displayScriptTh` (คำบรรยายบนจอ) เก็บรูปที่อ่านได้ตามปกติ — `ttsCleanTh` คือรูปพูด อัตโนมัติจาก `narration_thai_speech`-style rule ของ DOE/HT; **SPC ไม่มี narration builder ในรีโป** ข้อความ `ttsCleanTh`/`displayScriptTh` อยู่ใน `voiceover` ของ `module-XX.json`
- **สคริปต์เรนเดอร์เสียงไม่ได้อยู่ในรีโปนี้:** อยู่ที่ `D:\OpenBot\_Team\tasks\65b3b71b-d1bd-449f-99cf-493af9ef1628\` (`render_tts.py` ไทย, `render_tts_en.py` อังกฤษ) บนเครื่องเจ้าของ · ต้องมี `GEMINI_API_KEY` ชั่วคราวและลบทันทีหลังเสร็จ
- **ห้าม commit คีย์** และห้ามใช้บัญชี subscription ผ่านเครื่องมือบุคคลที่สาม
- F5-TTS/OmniVoice ในเครื่องใช้ได้เฉพาะร่าง/ตรวจคำ — คุณภาพยังไม่ถึงเกณฑ์ลงหลักสูตร

### 6.3 ตัวเลขและความสอดคล้อง
- ตัวเลขในเนื้อหา/ข้อสอบต้องไม่ขัดกันข้ามโมดูล — เคยมีเคสตัวเลข Ppk/Cpk ในสไลด์ที่ตัดสินให้คงไว้เพราะคำนวณได้จริง (ดู `M8_CAPABILITY_NUMBERS_DECISION_2026-12-15.md`)

## 7. Definition of Done (ต่อประเภทงาน)

| ประเภทงาน | ถือว่าเสร็จเมื่อ |
|---|---|
| แก้เนื้อหา/ข้อสอบ | JSON อัปเดต · ตัวเลขคำนวณซ้ำได้ · `npm run check` + `build` ผ่าน · เปิดหน้าเว็บดูจริง |
| แก้หน้าจอ/คอมโพเนนต์ | build ผ่าน · ไม่มี console error · เปิดดูจริงที่ 1520×731 · ข้อความไทยคงเดิมเมื่อไม่ได้สั่งแก้ไทย |
| เพิ่ม/แก้เสียง | ไฟล์ครบทุก Screen ID ของช่วงที่ทำ · วัด −16 ±0.5 LUFS, TP ≤ −1.8 · ฟังจริง · ไฟล์อยู่ใน `web/public/audio/module-XX/` · อัปเดตความยาวถ้าใช้แสดงผล |
| งานแปลอังกฤษ | อักษรไทยในโหมด EN = 0 ตัว (ตรวจด้วย regex `[\u0E01-\u0E3E\u0E40-\u0E7F]` ตัด `฿` ออก) · อ่าน `textContent` + กดทุกแท็บ/ทุกปุ่มก่อน خوان · ไทยต้องไม่เปลี่ยน |
| ปล่อยเว็บ | push `main` · workflow Deploy Pages เขียว · เปิด URL จริงเห็นเนื้อหาใหม่ |
| แอป .exe | workflow Build Portable Desktop เขียว · มีไฟล์ `.exe` ให้ดาวน์โหลด (ยังไม่เคยทำ) |

## 8. งานที่ยังค้าง / ยังยืนยันไม่ได้

**ค้าง (ไม่ใช่ของเสีย):**
1. **แอป `.exe` portable** — ยังไม่มี GitHub Release แนบไฟล์ (workflow มีอยู่)
2. **SCORM / xAPI** — ยังไม่เริ่ม (เจ้าของกำหนดลำดับต่ำ)
3. **ตรวจข้อสอบ 602 ข้อแบบอิสระ** — เคยตรวจเฉพาะกลุ่ม 8 ข้อที่ที่เคยถูกตั้งคำถาม (M4-Q017, M4-Q055, M7-Q030, M8-Q008, M10-Q012, M10-Q015, M10-Q046, M10-Q050) ใน `D:\OpenBot\001_Deliverable\SPC_Training\exam_fix8_2026-11-29\`; ไม่มีบันทึกว่าตรวจครบทั้งชุด
4. **ซิงก์ภาพ 5 หน้าจอที่ไม่มี cue** — ปล่อยภาพเต็มตามเดิม (ตั้งใจ ไม่ใช่บั๊ก)
5. **เอกสารประวัติ** (`HANDOFF.md`, `AGENTS.md`, `CURRICULUM_ROADMAP.md`) ยังมีตาราง outdated — ใช้ไฟล์นี้แทน

**ยืนยันไม่ได้จากรีโป (ห้ามถือว่าจริง):**
- ผลตรวจ M2/M3 ด้วยตาเจ้าของ (ไม่พบบันทึกในรีโป)
- ว่า workflow `build-desktop.yml` รอบล่าสุดสร้าง `.exe` สำเร็จหรือไม่ (ไม่มี Release ให้ตรวจ)
- ความยาว/คุณภาพไฟล์เสียงนอกจากที่วัดไว้ 15 ธ.ค. 2026 (542 ไฟล์ มีอยู่ครบตามชื่อ)

## 9. เอกสารอื่นในรีโป

| ไฟล์ | ใช้ทำอะไร |
|---|---|
| `REPO_MAP.md` | แผนที่ไฟล์ทั้งรีโป + ไปป์ไลน์ข้อมูล + คำสั่งที่ใช้บ่อย + กฎที่พลาดบ่อย |
| `CLAUDE.md` | ทางเข้าสั้น ๆ สำหรับ Claude Code / Antigravity |
| `README.md` | ภาพรวมหลักสูตรสำหรับคนอ่านทั่วไป |
| `AGENTS.md`, `HANDOFF.md`, `CURRICULUM_ROADMAP.md`, `TEAM_WORKFLOW.md` | เอกสารประวัติ/การออกแบบ (มีรายละเอียด persona, มาตรฐานวิศวกรรม, แผนสอน) |
| `modules/module-XX/` | ต้นฉบับเนื้อหา 9 ไฟล์มาตรฐาน + `data/*.csv` |
| `web/` | เว็บ Astro (ดู `REPO_MAP.md`) |
| `scripts/` | `build_module_data.py` (Markdown → JSON), `verify_content.py`, `check_visual_rules.py` |
