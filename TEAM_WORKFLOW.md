# TEAM_WORKFLOW.md — แผนแบ่งงานทีม, แนวทางอ้างอิงตำรา และวิธีส่งต่องานข้ามเครื่อง

> **วันที่สรุป:** 1 ธ.ค. 2026 (จากการตรวจ Repo `SRIRATTANASAK/SPC_Training` บน `main` @ `8da82a2`)  
> **เอกสารที่เกี่ยวข้อง:** [`AGENTS.md`](AGENTS.md) · [`CLAUDE.md`](CLAUDE.md) · [`HANDOFF_AI_AGENTS.md`](HANDOFF_AI_AGENTS.md)

---

## 1. ผังงานการทำงานแบบทีม (Team Workflow)

งานที่เหลือในหลักสูตรแบ่งเป็นสายงานขนาน (Parallel) ผ่าน Feature Branch และรวมเข้า `main` ผ่าน Pull Request (PR) เพื่อไม่ให้กระทบเว็บจริงจนกว่าจะผ่าน QA Gate:

```mermaid
flowchart TD
    Owner["ปะป๊า (Project Owner / อนุมัติผลตรวจ)"] --> Lead["Tech Lead / Integrator (คุม main, PR, และจุดเชื่อมกลาง)"]

    Lead --> TrackA["ทีม 1: สายเสียงบรรยาย (Audio/TTS)"]
    Lead --> TrackB["ทีม 2: สายตัวจำลองเฟส 2 (Frontend/React)"]
    Lead --> TrackC["ทีม 3: สายเนื้อหาและข้อสอบ (Content QA)"]
    Lead --> GateM23["รอปะป๊าตรวจ M2-M3 (ห้ามแก้จนกว่าจะได้รับอนุมัติ)"]

    subgraph ParallelWork["ทำงานขนานกันบน Feature Branch แยก"]
        TrackA --> A1["ผลิตเสียง M3-M10 (217 แทร็ก, Gemini Achernar 1.0x)"]
        A1 --> A2["Normalize -16 LUFS + ฟังตรวจคุณภาพ"]

        TrackB --> B1["กลุ่ม M4-M6 (15 หน้าจอ)"]
        TrackB --> B2["กลุ่ม M7-M8 (12 หน้าจอ)"]
        TrackB --> B3["กลุ่ม M9-M10 (8 หน้าจอ)"]

        TrackC --> C1["ตรวจข้อสอบ 8 ข้อที่ค้าง + ตรวจสูตร"]
        TrackC --> C2["รัน scripts/verify_content.py"]
    end

    A2 --> MergeGate["เปิด Pull Request เข้า main"]
    B1 --> RouterMerge["รวมเข้า InteractiveRouter.tsx"]
    B2 --> RouterMerge
    B3 --> RouterMerge
    RouterMerge --> MergeGate
    C2 --> MergeGate
    GateM23 -.->|"เมื่อปะป๊าแจ้งผล"| MergeGate

    MergeGate --> CI["QA Gate ก่อน Merge: npm run check + npm run build + ตรวจ Responsive"]
    CI -->|"ผ่าน 100%"| Main["Merge ลง branch main"]
    Main --> DeployWeb["GitHub Actions: Deploy to GitHub Pages (ขึ้นเว็บจริงอัตโนมัติ)"]
    Main --> BuildExe["GitHub Actions: Build Portable Desktop (.exe)"]
    BuildExe --> Release["สร้าง GitHub Release แนบไฟล์ .exe ให้ดาวน์โหลด"]
```

---

## 2. การแบ่งหน้าที่และกติกาป้องกันงานชนกัน

| สายงาน | ขอบเขตงาน | Branch แนะนำ | ข้อควรระวัง |
|---|---|---|---|
| **ทีม 1: Audio / TTS** | ผลิตเสียง `.mp3` ของ M3–M10 (217 แทร็ก) ลง `web/public/audio/module-03..10/` | `feat/audio-m3-m6`, `feat/audio-m7-m10` | ใช้ Gemini TTS `Achernar` 1.0x + API key แบบจ่ายเงินเท่านั้น และคุม −16.0 ± 0.5 LUFS |
| **ทีม 2: Interactive (เฟส 2)** | สร้างคอมโพเนนต์ตัวจำลอง 35 หน้าจอ (M4–M10, ตัด M3 ออก) ใน `web/src/components/interactives/` | `feat/sim-m4-m6`, `feat/sim-m7-m8`, `feat/sim-m9-m10` | จุดเชื่อมกลางคือ `InteractiveRouter.tsx` ให้ Lead คุมการต่อสายตอนรวม PR |
| **ทีม 3: Content & Exam QA** | ปิดประเด็นข้อสอบ 8 ข้อ, ตรวจ M2–M3 ตามคำสั่งปะป๊า, รัน `scripts/verify_content.py` | `fix/exam-qa` | ห้ามแก้ M2–M3 ก่อนปะป๊าแจ้งผล; แก้ `.md` แล้วต้อง rebuild `web/src/data/module-XX.json` |
| **Tech Lead / Release** | Review PR, รัน `npm run check` & `npm run build`, Merge เข้า `main`, ออก GitHub Release `.exe` | `main` (รับผ่าน PR) | Push เข้า `main` ที่แตะ `web/**` จะขึ้นเว็บจริงทันที |

---

## 3. แนวทางอ้างอิงเอกสารและตำรา (กรณีตำราต้นฉบับไม่ได้อยู่บน GitHub)

เนื่องจากตำราอ้างอิงตัวเต็ม (AIAG SPC, AIAG MSA, AIAG CQI-8, JEDEC JESD557C, ISQC) ติดลิขสิทธิ์และอยู่ในเครื่องของปะป๊าเท่านั้น ทีมจึงต้องยึดกติกาต่อไปนี้:

1. **งานผลิตเสียงและตัวจำลองเฟส 2:** ใช้ข้อมูลที่ถอดความแล้วใน Repo (`modules/module-XX/00_lesson_content.md`, `02_voiceover_th_en.md`, `04_interactive_logic.md`, `07_workshop_guide.md`, `08_cheatsheet_and_glossary.md` และ `data/*.csv`) เป็นแหล่งความจริง โดย**ห้ามคิดสูตรหรือเปลี่ยนเกณฑ์มาตรฐานเอง**
2. **เกณฑ์กลางที่บังคับใช้:** ยึดตาม `HANDOFF_AI_AGENTS.md` ข้อ 6 (เช่น เกณฑ์โรงงาน Cpk ≥ 1.67 สำหรับ AIAG และ ≥ 1.50 สำหรับ JEDEC โดยห้ามอ้างว่าตัวเลขนี้มาจากหนังสือ AIAG/JESD557C โดยตรง)
3. **กรณีต้องเทียบกับตำราจริง (Human-in-the-Loop):** หากทีมพบจุดที่ต้องยืนยันจากตำราต้นฉบับ (เช่น ข้อสอบ 8 ข้อที่ค้าง หรือข้อสงสัยใน M2–M3) ให้ **Flag / เปิด GitHub Issue** รอปะป๊าตรวจสอบหรืออัปโหลดเฉพาะหน้า/หัวข้อนั้นมาให้เทียบ

---

## 4. กิจวัตรการทำงานข้ามเครื่อง (โรงงาน ↔ บ้าน)

เพื่อให้ข้อตกลงและสถานะงานตามติดตัวข้ามเครื่องโดยไม่หายไปกับหน้าต่างแชท:

1. **ก่อนเลิกงาน (ที่โรงงานหรือที่บ้าน):** สรุปสิ่งที่ตกลง/แก้ไขลงไฟล์ใน Repo หรือ GitHub Issues แล้ว `git commit` + `git push origin main`
2. **เมื่อเปิดเครื่องใหม่:**
   - รัน `git pull origin main`
   - สั่ง AI ผู้ช่วยให้อ่าน `CLAUDE.md`, `AGENTS.md`, `HANDOFF_AI_AGENTS.md`, `TEAM_WORKFLOW.md` และเช็ก GitHub Issues ล่าสุดก่อนเริ่มงาน
