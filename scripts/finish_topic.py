#!/usr/bin/env python3
"""Record one finished topic: backlog status, run log, lessons index.

Usage:
  python3 scripts/finish_topic.py --night 2026-12-14 --track uxui --slug fitts-law \
      --lesson lessons/2026-12-14-fitts-law.html --summary "สรุปหนึ่งประโยค" \
      [--status done|needs-depth] [--units 1] [--sources 7] [--model sonnet]
"""
import argparse
import json
import sys
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass


def write_json(path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--night", required=True)
    p.add_argument("--track", required=True)
    p.add_argument("--slug", required=True)
    p.add_argument("--lesson", required=True)
    p.add_argument("--summary", required=True)
    p.add_argument("--status", default="done", choices=["done", "needs-depth"])
    p.add_argument("--units", type=int, default=1)
    p.add_argument("--sources", type=int, default=0)
    p.add_argument("--model", default="sonnet", choices=["haiku", "sonnet", "opus"])
    a = p.parse_args()

    lesson_path = ROOT / a.lesson
    if not lesson_path.is_file():
        sys.exit(f"lesson file not found: {a.lesson}")
    ref = ROOT / "tracks" / a.track / "skill" / "references" / f"{a.slug}.md"
    if not ref.is_file():
        sys.exit(f"reference note not found: {ref.relative_to(ROOT)}")

    bl_path = ROOT / "tracks" / a.track / "backlog.json"
    bl = json.loads(bl_path.read_text(encoding="utf-8"))
    topic = next((t for t in bl["topics"] if t["slug"] == a.slug), None)
    if topic is None:
        sys.exit(f"slug not in backlog: {a.slug}")
    topic["status"] = a.status
    topic.pop("claimed_at", None)
    topic.pop("prev_status", None)
    topic["last_studied"] = a.night
    topic.setdefault("lessons", [])
    if a.lesson not in topic["lessons"]:
        topic["lessons"].append(a.lesson)
    write_json(bl_path, bl)

    now = datetime.now(timezone.utc).isoformat(timespec="seconds")
    entry = {
        "ts": now, "night": a.night, "track": a.track, "slug": a.slug,
        "units": a.units, "status": a.status, "lesson": a.lesson, "sources": a.sources, "model": a.model,
    }
    log_path = ROOT / "runs" / "log.jsonl"
    with log_path.open("a", encoding="utf-8") as f:
        f.write(json.dumps(entry, ensure_ascii=False) + "\n")

    idx_path = ROOT / "lessons" / "index.json"
    try:
        idx = json.loads(idx_path.read_text(encoding="utf-8"))
    except (FileNotFoundError, json.JSONDecodeError):
        idx = []
    idx = [e for e in idx if e.get("file") != a.lesson]
    idx.insert(0, {
        "file": a.lesson, "track": a.track, "slug": a.slug, "title": topic["title"],
        "category": topic.get("category"), "night": a.night, "summary": a.summary,
    })
    write_json(idx_path, idx)
    print(f"recorded {a.track}/{a.slug} ({a.status})")


if __name__ == "__main__":
    main()
