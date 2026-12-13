#!/usr/bin/env python3
"""Decide what this hourly run should do. Prints one JSON object.

go=false means: stop now, do nothing else (outside window, paused, budget used).
No third-party packages; works on Python 3.9+.
"""
import json
import math
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass


def load_json(path, default):
    try:
        return json.loads(Path(path).read_text(encoding="utf-8"))
    except (FileNotFoundError, json.JSONDecodeError):
        return default


def load_jsonl(path):
    rows = []
    try:
        for line in Path(path).read_text(encoding="utf-8").splitlines():
            line = line.strip()
            if line:
                try:
                    rows.append(json.loads(line))
                except json.JSONDecodeError:
                    pass
    except FileNotFoundError:
        pass
    return rows


def get_tz(name):
    try:
        from zoneinfo import ZoneInfo
        return ZoneInfo(name)
    except Exception:
        # Fallback: Asia/Bangkok has no DST
        return timezone(timedelta(hours=7))


def parse_hm(s):
    h, m = s.split(":")
    return int(h) * 60 + int(m)


def window_state(now_local, start, end):
    """Return (in_window, night_key). night_key = date the window started."""
    mins = now_local.hour * 60 + now_local.minute
    s, e = parse_hm(start), parse_hm(end)
    today = now_local.date()
    if s == e:  # whole day
        return True, today.isoformat()
    # outside the window (e.g. a forced morning run) counts toward the most recent night,
    # so it never eats the budget of the night that has not started yet
    last = today.isoformat() if mins >= s else (today - timedelta(days=1)).isoformat()
    if s < e:
        return s <= mins < e, last
    # window wraps midnight, e.g. 22:00-05:00
    if mins >= s:
        return True, today.isoformat()
    if mins < e:
        return True, (today - timedelta(days=1)).isoformat()
    return False, last


MODEL_COST = {"haiku": 0.4, "sonnet": 1.0, "opus": 2.5}  # rough relative quota cost, used until calibrated


def current_model(config):
    m = config.get("model", "sonnet")
    return m if m in MODEL_COST else "sonnet"


def percent_per_unit(config, log, calib):
    """% of the 5-hour window one topic costs, for the configured model.
    Calibrated from nights the owner entered real usage for (same model only)."""
    model = current_model(config)
    units_by_night, model_by_night = {}, {}
    for r in log:
        if r.get("status") in ("done", "needs-depth"):
            units_by_night[r["night"]] = units_by_night.get(r["night"], 0) + r.get("units", 1)
            model_by_night.setdefault(r["night"], set()).add(r.get("model", "sonnet"))
    samples = []
    for c in calib:
        n = c.get("night")
        u = units_by_night.get(n)
        if u and c.get("actual_percent") is not None and model_by_night.get(n) == {model}:
            samples.append(float(c["actual_percent"]) / u)
    samples = samples[-7:]  # latest week matters most
    if samples:
        return round(sum(samples) / len(samples), 2), len(samples)
    return round(float(config.get("default_percent_per_unit", 5)) * MODEL_COST[model], 2), 0


CLAIM_TTL = timedelta(hours=3)


def claim_is_fresh(t, now_utc):
    try:
        return now_utc - datetime.fromisoformat(t["claimed_at"].replace("Z", "+00:00")) < CLAIM_TTL
    except (KeyError, ValueError, AttributeError):
        return False


def base_status(t, now_utc):
    """in-progress claims older than CLAIM_TTL go back to their previous status."""
    if t.get("status") == "in-progress" and not claim_is_fresh(t, now_utc):
        return t.get("prev_status", "todo")
    return t.get("status")


def pick_topics(config, n, now_utc):
    picks = []
    queues = []
    for track, tcfg in config.get("tracks", {}).items():
        if not tcfg.get("enabled"):
            continue
        bl = load_json(ROOT / "tracks" / track / "backlog.json", None)
        if not bl:
            continue
        cand = [t for t in bl.get("topics", []) if base_status(t, now_utc) in ("todo", "needs-depth")]
        # todo before needs-depth, then priority, then file order
        cand.sort(key=lambda t: (base_status(t, now_utc) != "todo", t.get("priority", 2)))
        for t in cand:
            t["track"] = track
        queues.append((track, max(1, int(tcfg.get("weight", 1))), cand))
    # weighted round robin across tracks
    while len(picks) < n and any(q[2] for q in queues):
        for _track, weight, cand in queues:
            for _ in range(weight):
                if cand and len(picks) < n:
                    picks.append(cand.pop(0))
    return [
        dict({k: t.get(k) for k in ("track", "slug", "title", "category", "hint")}, status=base_status(t, now_utc))
        for t in picks
    ]


def write_claims(topics, now_utc):
    stamp = now_utc.isoformat(timespec="seconds").replace("+00:00", "Z")
    by_track = {}
    for t in topics:
        by_track.setdefault(t["track"], set()).add(t["slug"])
    for track, slugs in by_track.items():
        path = ROOT / "tracks" / track / "backlog.json"
        bl = load_json(path, None)
        for t in bl.get("topics", []):
            if t.get("slug") in slugs:
                if t.get("status") != "in-progress":
                    t["prev_status"] = t.get("status", "todo")
                t["status"] = "in-progress"
                t["claimed_at"] = stamp
        path.write_text(json.dumps(bl, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def main():
    config = load_json(ROOT / "config.json", {})
    log = load_jsonl(ROOT / "runs" / "log.jsonl")
    calib = load_jsonl(ROOT / "runs" / "calibration.jsonl")

    tz = get_tz(config.get("timezone", "Asia/Bangkok"))
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    claim = "--claim" in sys.argv   # mark picked topics in-progress so parallel runs skip them
    check = "--check" in sys.argv   # before each next topic: may I start another one?
    now_utc = datetime.now(timezone.utc)
    if args:  # test hook: plan_run.py 2026-12-14T01:30
        now_utc = datetime.fromisoformat(args[0]).replace(tzinfo=tz).astimezone(timezone.utc)
    now_local = now_utc.astimezone(tz)

    win = config.get("window", {"start": "01:00", "end": "05:00"})
    in_window, night = window_state(now_local, win["start"], win["end"])

    forced = False
    fu = config.get("force_until")
    if fu:
        try:
            fu_dt = datetime.fromisoformat(fu.replace("Z", "+00:00"))
            forced = now_utc < fu_dt
        except ValueError:
            pass

    ppu, n_samples = percent_per_unit(config, log, calib)
    budget = float(config.get("budget_percent", 0))
    allowed = int(math.floor(budget / ppu)) if ppu > 0 else 0
    if budget > 0:
        allowed = max(1, allowed)
    used = sum(r.get("units", 1) for r in log if r.get("night") == night and r.get("status") != "skipped")

    out = {
        "now_local": now_local.isoformat(timespec="minutes"),
        "model": current_model(config),
        "night": night,
        "in_window": in_window,
        "forced": forced,
        "percent_per_unit": ppu,
        "calibration_samples": n_samples,
        "units_allowed_tonight": allowed,
        "units_used_tonight": used,
    }

    # Hard blackout (owner rule): never run in this daytime range, not even forced runs.
    bo = config.get("blackout", {"start": "08:00", "end": "22:00"})
    bo_s, bo_e = parse_hm(bo["start"]), parse_hm(bo["end"])
    hm = now_local.hour * 60 + now_local.minute
    in_blackout = (bo_s <= hm < bo_e) if bo_s <= bo_e else (hm >= bo_s or hm < bo_e)
    out["in_blackout"] = in_blackout

    # --claim is once per sandbox: a second call returns the first claim instead of grabbing more topics
    marker = ROOT / ".claimed.json"
    if claim and marker.exists():
        print(marker.read_text(encoding="utf-8"))
        return

    if check:
        # a topic takes ~10-15 min, so stop starting new ones 20 min before the blackout
        soon = (bo_s - hm) % 1440 < 20
        ok = not in_blackout and not soon and not config.get("paused") and (in_window or forced)
        print(json.dumps({"now_local": out["now_local"], "start_next_topic": ok}))
        return

    if in_blackout:
        out.update(go=False, reason="blackout %s-%s" % (bo["start"], bo["end"]))
    elif config.get("paused") and not forced:
        out.update(go=False, reason="paused")
    elif not in_window and not forced:
        out.update(go=False, reason="outside window")
    elif used >= allowed and not forced:
        out.update(go=False, reason="tonight's budget used")
    else:
        n = int(config.get("max_units_per_run", 2))
        if not forced:
            n = min(n, allowed - used)
        topics = pick_topics(config, n, now_utc)
        if not topics:
            out.update(go=False, reason="backlog empty")
        else:
            out.update(go=True, reason="forced run" if forced else "in window", units=len(topics), topics=topics)
            if claim:
                write_claims(topics, now_utc)
                out["claimed"] = True
    if claim and out.get("go"):
        marker.write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8")

    print(json.dumps(out, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
