"""Fetch YouTube transcripts for all lessons in lessons.json into transcripts/lesson_{n}.txt."""

from __future__ import annotations

import argparse
import json
import sys
import time
from pathlib import Path
from youtube_transcript_api import YouTubeTranscriptApi


PREFERRED_LANGUAGES = ("hi", "ur", "en", "ar")


def format_timestamp(seconds: float) -> str:
    total = max(0, int(seconds))
    mins, secs = divmod(total, 60)
    return f"{mins:02d}:{secs:02d}"


def fetch_one(api: YouTubeTranscriptApi, video_id: str):
    """Fetch preferred language track, or fall back to first available track."""
    try:
        return api.fetch(video_id, languages=PREFERRED_LANGUAGES)
    except Exception:
        transcript_list = api.list(video_id)
        for track in transcript_list:
            return track.fetch()
        raise


def main() -> int:
    parser = argparse.ArgumentParser(description="Fetch YouTube transcripts for Lisan ul Quran.")
    parser.add_argument("--limit", type=int, default=0, help="Max lessons to fetch (0 = all)")
    parser.add_argument("--delay", type=float, default=1.0, help="Seconds to sleep between requests")
    args = parser.parse_args()

    root = Path(__file__).resolve().parent.parent
    lessons_path = root / "lessons.json"
    out_dir = root / "transcripts"
    out_dir.mkdir(parents=True, exist_ok=True)

    data = json.loads(lessons_path.read_text(encoding="utf-8"))
    lessons = data["lessons"]

    api = YouTubeTranscriptApi()
    results = {"fetched": [], "skipped": [], "failed": []}
    attempted = 0

    for idx, lesson in enumerate(lessons):
        if args.limit and attempted >= args.limit:
            break
        num = lesson["number"]
        video_id = lesson["videoId"]
        out_file = out_dir / f"lesson_{num}.txt"

        if out_file.exists() and out_file.stat().st_size > 0:
            results["skipped"].append(num)
            print(f"[SKIP] Lesson {num:02d} (already exists)", flush=True)
            continue

        attempted += 1

        try:
            transcript = fetch_one(api, video_id)
            lang = getattr(transcript, "language_code", "unknown")
            generated = getattr(transcript, "is_generated", True)
            lines = [
                f"# Lesson {num}: {lesson['topic']}",
                f"# Video: {lesson['url']} | Language: {lang} (auto={generated})",
                "",
            ]
            for snip in transcript:
                text = " ".join(snip.text.split())
                if text:
                    lines.append(f"{format_timestamp(snip.start)} {text}")

            out_file.write_text("\n".join(lines) + "\n", encoding="utf-8")
            results["fetched"].append(num)
            print(f"[OK]   Lesson {num:02d} ({len(lines) - 3} lines, lang={lang})", flush=True)
        except Exception as exc:
            err = f"{type(exc).__name__}: {exc}".splitlines()[0]
            results["failed"].append({"lesson": num, "videoId": video_id, "error": err})
            print(f"[FAIL] Lesson {num:02d} ({video_id}) -> {err}", flush=True)

        if idx < len(lessons) - 1 and (not args.limit or attempted < args.limit):
            time.sleep(args.delay)

    manifest_path = out_dir / "manifest.json"
    manifest_path.write_text(json.dumps(results, indent=2), encoding="utf-8")
    print(
        f"\nSummary: fetched={len(results['fetched'])}, "
        f"skipped={len(results['skipped'])}, failed={len(results['failed'])}",
        flush=True,
    )
    return 0 if not results["failed"] else 1


if __name__ == "__main__":
    sys.exit(main())
