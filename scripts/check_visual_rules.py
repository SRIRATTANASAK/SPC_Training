#!/usr/bin/env python3
"""Reusable visual-lesson rule checker for module JSON files."""

import json
import re
import sys
from pathlib import Path


def resolve_input_path(arg: str) -> Path:
    p = Path(arg)
    if p.exists():
        return p
    if re.fullmatch(r"\d+", arg):
        num = int(arg)
        candidate = Path("web/src/data") / f"module-{num:02d}.json"
        if candidate.exists():
            return candidate
    raise FileNotFoundError(f"Cannot find module JSON for argument: {arg}")


def count_words(text: str) -> int:
    if not text or not text.strip():
        return 0
    return len(re.findall(r"\S+", text.strip()))


def has_paragraph(markdown: str) -> bool:
    if not markdown or not markdown.strip():
        return False
    lines = [ln for ln in markdown.strip().splitlines() if ln.strip()]
    bullets = len(re.findall(r"(?:^|\n)\s*[-*]\s+", markdown))
    return len(lines) > 2 or bullets > 1


def check_module(data_path: Path) -> int:
    with data_path.open(encoding="utf-8") as f:
        data = json.load(f)

    screens = data.get("screens", [])
    failures = 0

    print(f"Visual Rules Check: {data_path}")
    print(f"{'Screen':<14} {'Scenes':>6} {'MaxCapWords':>11} {'EmptyCap':>8} {'Paragraph':>9} {'SceneCntOK':>10} {'Status':<6}")
    print("-" * 72)

    total_scenes = 0
    over_20_captions = 0
    empty_captions = 0
    paragraph_screens = 0
    bad_scene_count = 0

    for scr in screens:
        sid = scr.get("screenId", "?")
        scenes = scr.get("scenes") or []
        sc_count = len(scenes)
        total_scenes += sc_count

        cap_words = [count_words(sc.get("caption", "")) for sc in scenes]
        max_cap = max(cap_words) if cap_words else 0
        empty_cap = sum(1 for sc in scenes if not (sc.get("caption") or "").strip())
        over_20 = sum(1 for w in cap_words if w > 20)

        md = scr.get("markdown") or ""
        sc_ok = 2 <= sc_count <= 4
        if sc_count >= 2:
            para = False
            para_label = "n/a"
        else:
            para = has_paragraph(md)
            para_label = "YES" if para else "NO"

        over_20_captions += over_20
        empty_captions += empty_cap
        if para:
            paragraph_screens += 1
        if not sc_ok:
            bad_scene_count += 1

        ok = (over_20 == 0) and (empty_cap == 0) and (not para) and sc_ok
        if not ok:
            failures += 1

        print(
            f"{sid:<14} {sc_count:>6} {max_cap:>11} {empty_cap:>8} "
            f"{para_label:>9} {'YES' if sc_ok else 'NO':>10} {'PASS' if ok else 'FAIL':<6}"
        )

    print("-" * 72)
    print(f"Total screens: {len(screens)} | Total scenes: {total_scenes}")
    print(
        f"Violations -> bad_scene_count(<2 or >4): {bad_scene_count}, "
        f"captions>20_words: {over_20_captions}, empty_captions: {empty_captions}, "
        f"paragraph_screens: {paragraph_screens}"
    )
    print(f"Result: {'PASS' if failures == 0 else f'FAIL ({failures} screens)'}")
    return 0 if failures == 0 else 1


def main() -> int:
    if len(sys.argv) != 2:
        print("Usage: python scripts/check_visual_rules.py <module_number|path_to_json>")
        return 2
    path = resolve_input_path(sys.argv[1])
    return check_module(path)


if __name__ == "__main__":
    sys.exit(main())
