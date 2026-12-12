#!/usr/bin/env python3
"""Build structured JSON data for the Astro web app from Module Markdown/CSV sources."""

from __future__ import annotations

import argparse
import csv
import json
import re
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent

MODULE_CONFIGS: dict[int, dict[str, Any]] = {
    1: {
        "moduleId": "M1",
        "slug": "module-01",
        "moduleTitle": "Statistics Foundation for Manufacturing",
        "moduleTitleTh": "พื้นฐานสถิติสำหรับงานวิศวกรรมการผลิต",
        "lessonTitles": {
            "M1-L1": "Why Statistics in Manufacturing?",
            "M1-L2": "Types of Data & Measurement Scales",
            "M1-L3": "Descriptive Statistics",
            "M1-L4": "Data Visualization & Final Assessment",
        },
        "workshops": {
            "classification": "workshop_m1_data_classification.csv",
            "dimensionsAndDefects": "workshop_m1_dimensions_and_defects.csv",
        },
    },
    2: {
        "moduleId": "M2",
        "slug": "module-02",
        "moduleTitle": "Probability and Distribution",
        "moduleTitleTh": "",
        "lessonTitles": {
            "M2-L1": "Concept of Variation",
            "M2-L2": "Probability Basics & Sampling",
            "M2-L3": "Probability Distributions",
            "M2-L4": "Central Limit Theorem & CTQ Workshop",
        },
        "workshops": {
            "ctqBore": "workshop_m2_ctq_parts.csv",
        },
    },
    3: {
        "moduleId": "M3",
        "slug": "module-03",
        "moduleTitle": "Confidence and Hypothesis Testing",
        "moduleTitleTh": "ช่วงความเชื่อมั่นและการทดสอบสมมติฐาน",
        "lessonTitles": {
            "M3-L1": "Sampling Strategy",
            "M3-L2": "Confidence Interval",
            "M3-L3": "Hypothesis Testing",
            "M3-L4": "Practical Tests & Machine A vs B Workshop",
        },
        "workshops": {
            "machineAvsB": "workshop_m3_machine_a_vs_b.csv",
        },
    },
    5: {
        "moduleId": "M5",
        "slug": "module-05",
        "moduleTitle": "SPC Concept and Methodology",
        "moduleTitleTh": "หลักการและวิธีการของ SPC",
        "lessonTitles": {
            "M5-L1": "Introduction to SPC",
            "M5-L2": "Control Chart Principle",
            "M5-L3": "Stability Assessment",
            "M5-L4": "Western Electric Rules, Nelson Rules & Workshop",
        },
        "workshops": {
            "controlChartSubgroups": "workshop_m5_control_chart_subgroups.csv",
        },
    },
    6: {
        "moduleId": "M6",
        "slug": "module-06",
        "moduleTitle": "Control Chart Selection",
        "moduleTitleTh": "เลือก Chart ให้ถูกต้อง",
        "lessonTitles": {
            "M6-L1": "Variable Data Control Charts",
            "M6-L2": "Attribute Control Charts",
            "M6-L3": "Control Chart Selection Matrix",
            "M6-L4": "Workshop — 10 Real Factory Scenarios & Calculation",
        },
        "workshops": {
            "attributeInspection": "workshop_m6_attribute_inspection.csv",
            "scenarios10Cases": "workshop_m6_scenarios_10_cases.csv",
        },
    },
    9: {
        "moduleId": "M9",
        "slug": "module-09",
        "moduleTitle": "MSA Connection to SPC",
        "moduleTitleTh": "หัวข้อที่ Engineer ใหม่มักไม่เข้าใจ",
        "lessonTitles": {
            "M9-L1": "Why MSA Before SPC",
            "M9-L2": "Gage R&R (Repeatability, Reproducibility, %GRR, ndc)",
            "M9-L3": "Bias, Linearity & Stability",
            "M9-L4": "Gage R&R Report Workshop & Bridge to Module 10",
        },
        "workshops": {
            "gageRrStudy": "workshop_m9_gage_rr_study.csv",
        },
    },
    4: {
        "moduleId": "M4",
        "slug": "module-04",
        "moduleTitle": "Process Variation and Capability",
        "moduleTitleTh": "จุดเชื่อมก่อนเข้า SPC",
        "lessonTitles": {
            "M4-L1": "Understanding Process Variation — VOP vs VOC",
            "M4-L2": "Specification vs Process",
            "M4-L3": "Process Capability Indices — Cp, Cpk, Pp, Ppk",
            "M4-L4": "AIAG/VDA & JEDEC JESD557C + Capability Workshop",
        },
        "workshops": {
            "capabilitySubgroups": "workshop_m4_capability_subgroups.csv",
        },
    },
    7: {
        "moduleId": "M7",
        "slug": "module-07",
        "moduleTitle": "SPC for Manufacturing Process",
        "moduleTitleTh": "SPC ในโรงงาน",
        "lessonTitles": {
            "M7-L1": "SPC Implementation Roadmap",
            "M7-L2": "SPC in 4 Core Manufacturing Processes",
            "M7-L3": "Process Monitoring, Reaction Plan & Escalation",
            "M7-L4": "Layered Process Audit (LPA) & Control Plan Workshop",
        },
        "workshops": {
            "controlPlanLine": "workshop_m7_control_plan_line.csv",
        },
    },
    8: {
        "moduleId": "M8",
        "slug": "module-08",
        "moduleTitle": "SPC Problem Solving",
        "moduleTitleTh": "กระบวนการแก้ปัญหาด้วยเครื่องมือ SPC",
        "lessonTitles": {
            "M8-L1": "Out of Control Action Plan (OCAP)",
            "M8-L2": "SPC + 7 QC Tools",
            "M8-L3": "Deep Root Cause Analysis (5 Why, Is/Is-Not, FTA & Poka-Yoke)",
            "M8-L4": "PDCA / Kaizen / DMAIC / 8D & Production OOC Workshop",
        },
        "workshops": {
            "defectPareto": "workshop_m8_defect_pareto.csv",
            "oocCaseStudy": "workshop_m8_ooc_case_study.csv",
        },
    },
    10: {
        "moduleId": "M10",
        "slug": "module-10",
        "moduleTitle": "Industrial Case Study (AIAG-Based)",
        "moduleTitleTh": "กรณีศึกษาจริงในโรงงานตามมาตรฐาน AIAG",
        "lessonTitles": {
            "M10-L1": "Case 1 — Machining Process (X̄-R Chart + Cp / Cpk)",
            "M10-L2": "Case 2 — Assembly Process (I-MR Torque Monitoring)",
            "M10-L3": "Case 3 — Defect Monitoring (p Chart & u Chart)",
            "M10-L4": "Case 4 — PPAP Process Release Study & Graduation",
        },
        "workshops": {
            "case1MachiningXbarR": "case1_machining_xbar_r.csv",
            "case2AssemblyImrTorque": "case2_assembly_imr_torque.csv",
            "case3DefectPuChart": "case3_defect_p_u_chart.csv",
            "case4PpapReleasePpk": "case4_ppap_release_ppk.csv",
        },
    },
}


def parse_lesson_content(text: str) -> dict[str, dict[str, str]]:
    sections: dict[str, dict[str, str]] = {}
    matches = list(re.finditer(r"^##\s+(M\d+L\d+-S\d{2})\s+—\s+(.+)$", text, re.M))
    for i, m in enumerate(matches):
        sid = m.group(1)
        title = m.group(2).strip()
        start = m.end()
        end = matches[i + 1].start() if i + 1 < len(matches) else len(text)
        body = text[start:end].strip()
        # Strip trailing lesson header or module note if captured
        body = re.sub(r"\n---\s*\n(?:#\s+LESSON\s+M\d+-L\d+|\*\(ใช้ตัวอย่างเพลา).*$", "", body, flags=re.S).strip()
        # Strip trailing horizontal rules
        body = re.sub(r"\n---\s*$", "", body).strip()
        # Strip inline <Asset id="..." /> and <Interactive id="..." /> tags so learners don't see raw tags
        body = re.sub(r"`<(?:Asset|Interactive)\s+id=\"[^\"]+\"\s*/>`", "", body)
        body = re.sub(r"<(?:Asset|Interactive)\s+id=\"[^\"]+\"\s*/>", "", body)
        # Clean up empty lines left by stripped tags
        body = re.sub(r"\n{3,}", "\n\n", body).strip()
        sections[sid] = {"title": title, "markdown": body}
    return sections


def parse_storyboard(text: str, lesson_titles: dict[str, str]) -> list[dict[str, Any]]:
    screens: list[dict[str, Any]] = []
    matches = list(re.finditer(r"^##\s+Screen\s+(M\d+L\d+-S\d{2})\s+—\s+(.+)$", text, re.M))
    for i, m in enumerate(matches):
        sid = m.group(1)
        title = m.group(2).strip()
        start = m.end()
        end = matches[i + 1].start() if i + 1 < len(matches) else len(text)
        block = text[start:end]
        mod_prefix, rest = sid.split("L", 1)
        lesson_num = rest.split("-")[0]
        lesson_id = f"{mod_prefix}-L{lesson_num}"
        interactive_ids = list(dict.fromkeys(re.findall(r"\bINT-M\d+-L\d+-\d{2}\b", block)))
        asset_ids = list(dict.fromkeys(re.findall(r"\bAST-M\d+-\d{3}\b", block)))
        screens.append(
            {
                "screenId": sid,
                "lessonId": lesson_id,
                "lessonTitle": lesson_titles.get(lesson_id, lesson_id),
                "storyboardTitle": title,
                "interactiveIds": interactive_ids,
                "assetIds": asset_ids,
            }
        )
    return screens


def clean_display_caption(raw: str) -> str:
    # Remove [PAUSE-1], [PAUSE-2], [ANIM: ...] and ** markdown bold markers for clean learner captions
    text = re.sub(r"\[(?:PAUSE-\d+|ANIM:[^\]]+)\]", "", raw)
    text = text.replace("**", "")
    return " ".join(text.split())


def parse_voiceover(text: str, module_slug: str) -> dict[str, dict[str, str]]:
    tracks: dict[str, dict[str, str]] = {}
    matches = list(
        re.finditer(
            r"^###\s+AUD-(M\d+L\d+-S\d{2})\s+\(([^)]+)\)\s+—\s+(.+)$", text, re.M
        )
    )
    for i, m in enumerate(matches):
        sid = m.group(1)
        duration = m.group(2).strip()
        start = m.end()
        end = matches[i + 1].start() if i + 1 < len(matches) else len(text)
        block = text[start:end]

        def extract_field(label: str) -> str:
            fm = re.search(
                rf"\*\*{re.escape(label)}:\*\*\s*\n(.*?)(?=\n-\s+\*\*|\n---[ \t]*(?:\n|\Z)|\n###|\n##|\Z)",
                block,
                re.S,
            )
            return " ".join(fm.group(1).strip().split()) if fm else ""

        tracks[sid] = {
            "audioId": f"AUD-{sid}",
            "audioFile": f"/audio/{module_slug}/AUD-{sid}.mp3",
            "duration": duration,
            "displayScriptTh": clean_display_caption(extract_field("Display Script (TH)")),
            "ttsCleanTh": extract_field("TTS Clean Script (TH)"),
            "enReference": extract_field("EN Reference"),
        }
    return tracks


def parse_questions(text: str) -> list[dict[str, Any]]:
    questions: list[dict[str, Any]] = []
    for line in text.splitlines():
        if not re.match(r"^\|\s*M\d+-Q\d{3}\s*\|", line):
            continue
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if len(cells) != 12:
            continue
        questions.append(
            {
                "id": cells[0],
                "lo": cells[1],
                "bloom": cells[2],
                "difficulty": cells[3],
                "type": cells[4],
                "question": cells[5],
                "choices": {
                    "A": cells[6],
                    "B": cells[7],
                    "C": cells[8],
                    "D": cells[9],
                },
                "correct": cells[10],
                "explanation": cells[11],
            }
        )
    return questions


def load_csv(path: Path) -> list[dict[str, str]]:
    with path.open(encoding="utf-8", newline="") as fh:
        return list(csv.DictReader(fh))


def build_module(mod_num: int) -> None:
    cfg = MODULE_CONFIGS[mod_num]
    slug = cfg["slug"]
    mod_dir = ROOT / "modules" / slug
    out_json = ROOT / "web" / "src" / "data" / f"{slug}.json"
    lesson_titles: dict[str, str] = cfg["lessonTitles"]

    content_map = parse_lesson_content((mod_dir / "00_lesson_content.md").read_text(encoding="utf-8"))
    storyboard = parse_storyboard((mod_dir / "01_storyboard.md").read_text(encoding="utf-8"), lesson_titles)
    voice_map = parse_voiceover((mod_dir / "02_voiceover_th_en.md").read_text(encoding="utf-8"), slug)
    questions = parse_questions((mod_dir / "06_assessment_bank.md").read_text(encoding="utf-8"))
    cheatsheet_md = (mod_dir / "08_cheatsheet_and_glossary.md").read_text(encoding="utf-8")

    scenes_by_screen: dict[str, list[dict]] = {}
    data_dir = mod_dir / "data"
    if data_dir.exists():
        for scenes_file in sorted(data_dir.glob("scenes_*.json")):
            scenes_payload = json.loads(scenes_file.read_text(encoding="utf-8"))
            for sc_screen in scenes_payload.get("screens", []):
                sc_list = sc_screen.get("scenes") or []
                if sc_list:
                    scenes_by_screen[sc_screen["screenId"]] = sc_list

    screens = []
    for idx, sb in enumerate(storyboard):
        sid = sb["screenId"]
        lc = content_map.get(sid, {"title": sb["storyboardTitle"], "markdown": ""})
        vo = voice_map.get(sid, {})
        screen_obj: dict = {
            "index": idx + 1,
            "screenId": sid,
            "lessonId": sb["lessonId"],
            "lessonTitle": sb["lessonTitle"],
            "title": lc["title"],
            "markdown": lc["markdown"],
            "interactiveIds": sb["interactiveIds"],
            "assetIds": sb["assetIds"],
            "voiceover": vo,
            "prevScreenId": storyboard[idx - 1]["screenId"] if idx > 0 else None,
            "nextScreenId": storyboard[idx + 1]["screenId"] if idx + 1 < len(storyboard) else None,
        }
        if sid in scenes_by_screen:
            screen_obj["scenes"] = scenes_by_screen[sid]
        screens.append(screen_obj)

    workshops: dict[str, list[dict[str, str]]] = {}
    for ws_key, csv_filename in cfg["workshops"].items():
        workshops[ws_key] = load_csv(mod_dir / "data" / csv_filename)

    payload = {
        "moduleId": cfg["moduleId"],
        "moduleTitle": cfg["moduleTitle"],
        "moduleTitleTh": cfg["moduleTitleTh"],
        "totalScreens": len(screens),
        "lessons": [
            {"id": lid, "title": title, "screens": [s["screenId"] for s in screens if s["lessonId"] == lid]}
            for lid, title in lesson_titles.items()
        ],
        "screens": screens,
        "questions": questions,
        "workshops": workshops,
        "resourcesMarkdown": cheatsheet_md,
    }

    out_json.parent.mkdir(parents=True, exist_ok=True)
    out_json.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8", newline="\n")
    ws_summary = ", ".join(f"{len(rows)} {k} rows" for k, rows in workshops.items())
    print(
        f"Built {out_json.relative_to(ROOT)}: "
        f"{len(screens)} screens, {len(questions)} questions, {ws_summary}."
    )


def main() -> None:
    available = sorted(MODULE_CONFIGS.keys())
    parser = argparse.ArgumentParser(description="Build structured JSON data for SPC_Training modules.")
    parser.add_argument(
        "modules",
        nargs="*",
        type=int,
        help=f"Module number(s) to build. Available: {available}",
    )
    parser.add_argument(
        "--module",
        type=int,
        nargs="+",
        choices=available,
        help="Module number(s) to build.",
    )
    args = parser.parse_args()

    targets = sorted(set((args.modules or []) + (args.module or [])))
    if not targets:
        parser.print_help()
        return

    for mod_num in targets:
        build_module(mod_num)


if __name__ == "__main__":
    main()
