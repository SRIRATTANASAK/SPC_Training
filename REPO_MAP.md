# REPO_MAP.md — แผนที่รีโป SPC_Training (สำหรับ AI ผู้ช่วย)

> ตรวจจาก HEAD `1fcbcb8` เมื่อ **15 ธ.ค. 2026** · ดูสถานะงาน/กฎที่ [`HANDOFF_AI_AGENTS.md`](HANDOFF_AI_AGENTS.md)
> จุดประสงค์: บอกว่า "ไฟล์ไหนคืออะไร แก้ที่ไหน แล้วไม่ให้พังอะไร"

## 1. แผนผังโฟลเดอร์

```text
SPC_Training/
├── HANDOFF_AI_AGENTS.md        # ← สถานะงานจริง + กฎ (แหล่งความจริง)
├── REPO_MAP.md                 # ← ไฟล์นี้
├── CLAUDE.md / README.md       # ทางเข้าเร็ว / ภาพรวมหลักสูตร
├── AGENTS.md / HANDOFF.md / TEAM_WORKFLOW.md / CURRICULUM_ROADMAP.md  # เอกสารประวัติ+ออกแบบ
├── modules/module-01 … module-10/
│   ├── 00_lesson_content.md        # เนื้อหาเต็ม
│   ├── 01_storyboard.md            # รายชื่อหน้าจอ (Screen ID = M#L#-S##)
│   ├── 02_voiceover_th_en.md       # บทพากย์ไทย + TTS clean + EN reference
│   ├── 03_screen_wireframe.md      # โครงหน้าจอ
│   ├── 04_interactive_logic.md     # logic ตัวจำลอง
│   ├── 05_asset_spec.md            # สเปกภาพ
│   ├── 06_assessment_bank.md       # ข้อสอบ 60 ข้อ (Q001–Q060)
│   ├── 07_workshop_guide.md        # คู่มือ workshop
│   ├── 08_cheatsheet_and_glossary.md  # ใบสรุป 1 หน้า + คำศัพท์
│   └── data/*.csv                  # ข้อมูลโรงงานจริง
├── archive/                    # ร่างเก่า (อ้างอิงประวัติ)
├── scripts/
│   ├── build_module_data.py    # Markdown → web/src/data/module-XX.json  (⚠️ ดูคำเตือนข้อ 3)
│   ├── verify_content.py       # ตรวจ SSOT ของ Screen ID + ข้อสอบ 60 ข้อ + อักขระต้องห้ามใน TTS
│   ├── check_visual_rules.py   # ตรวจกฎภาพของ lesson JSON
│   └── generate_all_module1_audio.sh
├── .github/workflows/
│   ├── deploy-pages.yml        # push ที่แตะ web/** → build + deploy GitHub Pages
│   └── build-desktop.yml       # build Tauri portable .exe (ยังไม่มี Release)
└── web/
    ├── astro.config.mjs        # base: '/SPC_Training/', integrations react+tailwind
    ├── package.json            # scripts: dev / build / preview / check / tauri
    ├── public/
    │   ├── audio/module-XX/<audioId>.mp3        # เสียงไทย 271 ไฟล์
    │   ├── audio/module-XX/<audioId>.en.mp3     # เสียงอังกฤษ 271 ไฟล์
    │   ├── data/*.csv, *.md                      # CSV workshop + cheatsheet (Thai/EN)
    │   ├── favicon.svg/.ico, robots.txt, sitemap.xml, images/
    ├── src/
    │   ├── pages/
    │   │   ├── index.astro                       # หน้าแรก (ปุ่ม TH|EN, การ์ด 10 โมดูล)
    │   │   ├── 404.astro                         # 404 สองภาษา
    │   │   └── [moduleId]/[screenId].astro       # หน้าจอเรียน (271 หน้า)
    │   ├── layouts/                              # Layout หลัก
    │   ├── components/
    │   │   ├── ScreenStage.tsx, AudioPlayerBar.tsx, SeekBar.tsx
    │   │   ├── MarkdownContent.tsx, Batch2Layouts.tsx
    │   │   ├── interactives/    # 26 ไฟล์: InteractiveRouter + ตัวจำลอง/เกม/ข้อสอบ
    │   │   ├── visuals/         # ภาพ/infographic (15 ไฟล์ + kit/)
    │   │   └── scenes/          # ScenePlayer + registry (ภาพเคลื่อนไหวตามเสียง)
    │   ├── lib/
    │   │   ├── base.ts               # withBase() — ต้องใช้กับทุกพาธ
    │   │   ├── langContext.tsx       # LanguageProvider / useLang()
    │   │   ├── uiI18n.ts             # uiT(th, ...args) + รวมพจนานุกรม
    │   │   ├── uiDictShared.ts + uiDictM01..M10.ts   # ~3,550 บรรทัด
    │   │   ├── audioCues.ts, audioCueTimes.ts        # cue ภาพ/ปุ่มตามเวลาเสียง
    │   │   ├── storage.ts            # localStorage: spc_training_m<X>_progress_v1
    │   │   ├── title.ts, types.ts
    │   ├── data/
    │   │   ├── module-01.json … module-10.json       # ข้อมูลที่เว็บใช้ (271 หน้าจอ / 602 ข้อ)
    │   │   └── audio-cue-times.json
    │   └── styles/
    ├── public/… (ดูด้านบน)
    └── src-tauri/               # Tauri v2 (Rust) สำหรับ .exe
```

## 2. ไปป์ไลน์ข้อมูล (Markdown → เว็บ)

```
modules/module-XX/*.md ──(scripts/build_module_data.py XX)──▶ web/src/data/module-XX.json ──▶ astro build ──▶ web/dist
```

รูปทรงของ `module-XX.json`:
- `moduleId`, `moduleTitle`, `moduleTitleTh`, `totalScreens`, `lessons[]`, `screens[]`, `questions[]`, `workshops[]`, `resourcesMarkdown`, `resourcesMarkdownEn`
- `screens[]` แต่ละหน้า: `index`, `screenId` (เช่น `M1L1-S01`), `lessonId`, `lessonTitle`/`lessonTitleEn`, `title`/`titleEn`, `markdown`/`markdownEn`, `interactiveIds[]`, `assetIds[]`, `voiceover{…}`, `prevScreenId`, `nextScreenId`
- `voiceover`: `audioFile` (`/audio/module-XX/AUD-…mp3`), `displayScriptTh`, `ttsCleanTh`, `enReference`, ความยาว
- ข้อสอบ: `choices`/`choicesEn`, `answer` (index 0-based), `why`/`whyEn`, `question`/`questionEn`

## 3. ⚠️ คำเตือนที่พลาดแล้วเจ็บ (อ่านก่อนแก้)

1. **`build_module_data.py` ไม่รู้จักฟิลด์ภาษาอังกฤษและ voiceover** — รันทับ JSON ทั้งไฟล์เมื่อใด `markdownEn`, `titleEn`, `lessonTitleEn`, `choicesEn`, `whyEn`, `questionEn`, `resourcesMarkdownEn`, ข้อมูลเสียง จะหายทั้งหมด → **ให้แก้ `module-XX.json` ตรง ๆ** (หรือเขียน merge) เว้นแต่ตั้งใจสร้างใหม่ทั้งไฟล์และมีสำรอง
2. **ห้าม hardcode พาธ** — ทุกพาธในเว็บต้องผ่าน `withBase()` (`lib/base.ts`) เพราะเว็บอยู่ใต้ `/SPC_Training/`
3. **`uiT()`** ใช้กับข้อความไทยทั้งประโยค และมี `{0}`, `{1}` เป็น placeholder — ห้ามซ้อน `uiT()` ในสตริง của `uiT()` อีกชั้น (เคยทำให้ build ล้ม), ห้ามเรียกใน initializer ของ `useMemo`/`useState`, และเพิ่มคีย์ซ้ำไม่ได้ (จะ throw ตอน import)
4. **ข้อความไทยคือต้นฉบับ** — งานแปลให้เพิ่ม/แก้ฝั่ง EN เท่านั้น ไทยต้อง byte-identical
5. **อักษรต้องห้ามใน `ttsCleanTh`:** `$ * [ ] ± ² ≠ →` และ backtick · ต้องไม่มีอักษรละติน/ตัวเลข (เขียนเป็นคำอ่านไทย)
6. **หน้าจอเปลี่ยน ต้องแก้หลายที่ให้ตรงกัน** — `interactiveIds` ใน JSON, `InteractiveRouter.tsx` (`KC_SCREEN_LESSONS`, `EXAM_SCREEN_IDS`, ชุด SIM), `audioCues.ts`/`audio-cue-times.json` ถ้ามี cue
7. **`npm run build` ต้องได้ 273 หน้า** และ **`npm run check` ต้อง 0 errors 0 warnings** (5 hints เป็น baseline) — ถ้าจำนวนหน้าลด แปลว่ามี route หลุด
8. **push `main` ที่แตะ `web/**` → ขึ้นเว็บจริงทันที** (deploy-pages) — งานเอกสารล้วน (`*.md` ราก, `modules/**`) ไม่ trigger workflow เว็บ
9. **เสียงที่แก้แล้วต้องวัด LUFS/TP ใหม่** ตาม VOICE_LOCK v2 (ดู `HANDOFF_AI_AGENTS.md` ข้อ 6.2)
10. **localStorage:** ความคืบหน้าผู้เรียนผูกกับคีย์ `spc_training_m<X>_progress_v1` (ดู `lib/storage.ts`) — เปลี่ยนชื่อคีย์ = ผู้เรียนเก่าเสียความคืบหน้า

## 4. สิ่งที่อยู่ "นอก" รีโป (บนเครื่องเจ้าของ)

| ของ | ที่อยู่ | หมายเหตุ |
|---|---|---|
| สคริปต์เรนเดอร์เสียง | `D:\OpenBot\_Team\tasks\65b3b71b-d1bd-449f-99cf-493af9ef1628\` (`render_tts.py`, `render_tts_en.py`, `tts_clean_en.py`) | ต้องมี `GEMINI_API_KEY` ชั่วคราว |
| รายงานตรวจ/ปิดงาน | `D:\OpenBot\001_Deliverable\SPC_Training\` | ทะเบียนงานค้างรวม: `001_Deliverable\Team\PENDING_WORK_REGISTER.md` |
| เอกสาร VOICE_LOCK v2 | `D:\OpenBot\001_Deliverable\…\VOICE_LOCK_v2_2026-11-28\` | มาตรฐานเสียง |
| ใบงาน/สเปกแต่ละรอบ | `D:\OpenBot\_Team\tasks\<task_id>\` | สเปกที่ใช้สร้างฟีเจอร์ (spec 29–41) |

## 5. คำสั่งที่ใช้บ่อย

| ทำอะไร | คำสั่ง |
|---|---|
| ตรวจชนิด/ไวยากรณ์ | `cd web && npm run check` |
| build | `cd web && npm run build` (273 หน้า) |
| dev server | `cd web && npm run dev` → `http://localhost:4321/SPC_Training/` |
| ตรวจ SSOT เนื้อหา | `python scripts/verify_content.py` (จากรากรีโป) |
| ตรวจกฎภาพของโมดูล | `python scripts/check_visual_rules.py <module_number>` |
| exhaust ข้อมูลจาก Markdown | `python scripts/build_module_data.py <module_number>` ⚠️ ข้อ 3.1 |
| ดูสถานะ git เร็ว ๆ | `git status -sb` · `git log --oneline -10` |

## 6. หน้าสำคัญบนเว็บจริง

| หน้า | URL |
|---|---|
| หน้าแรก | `https://srirattanasak.github.io/SPC_Training/` |
| บทเรียน (ตัวอย่าง) | `https://srirattanasak.github.io/SPC_Training/module-01/M1L1-S01/` |
| เสียง (ตัวอย่าง) | `https://srirattanasak.github.io/SPC_Training/audio/module-01/AUD-M1L1-S01.mp3` (และ `.en.mp3`) |
| sitemap | `https://srirattanasak.github.io/SPC_Training/sitemap.xml` |
