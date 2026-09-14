#!/usr/bin/env python3
"""Generate the Donets album with official YuE2-3B.

YuE2 is a lyrics-to-song model (m-a-p/YuE2-3B + YuE2-Vae).
We ask it for instrumental music: style contains "instrumental, no vocals",
lyrics are section tags with no words, and the ABC plan carries the shared
Donets motif on the Ins voice (Vocal rests).

Requirements (official):
  Linux, Python 3.10+, NVIDIA GPU with BF16 and 24 GB VRAM,
  ~24 GB host RAM, one song at a time.
  pip install the wheel from the YuE repository / Hugging Face.
  Weights: CC BY-NC 4.0 — non-commercial use only.

This sandbox has no GPU. Default mode is --scores-only: write ABC + request
JSON so the symbolic album exists. Pass --synthesize on a 24 GB GPU machine.

Outputs:
  audio-masters/<file>.wav          48 kHz stereo master
  audio-masters/scores/<file>.abc   native YuE2 melody plan
  audio-masters/requests/<file>.json
  public/audio/<file>.mp3           128 kbps web
  public/audio/<file>.ogg           vorbis web
"""
from __future__ import annotations

import argparse
import json
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ALBUM = json.loads((ROOT / "src/data/yue2-album.json").read_text(encoding="utf-8"))
MASTERS = ROOT / "audio-masters"
SCORES = MASTERS / "scores"
REQUESTS = MASTERS / "requests"
WEB = ROOT / "public/audio"

SECTIONS = ["intro", "verse", "interlude", "verse", "bridge", "outro"]

# Descending Donets motif: D4 C4 A3 G3 D3 (ABC pitch)
MOTIF = ["D", "C", "A,", "G,", "D,"]


def bars_for_tempo(tempo: int) -> int:
    """Aim ~2.5–3.5 minutes. duration ≈ bars * 4 * 60 / tempo."""
    bars = int(round(tempo * 0.72))
    return max(24, min(64, bars - (bars % 4)))


def motif_bar(density: str, i: int) -> str:
    """One 4/4 bar of Ins melody, L:1/16 (16 units)."""
    cycle = MOTIF[i % 5]
    nxt = MOTIF[(i + 1) % 5]
    if density == "sparse":
        return f"{cycle}16"
    if density == "pulse":
        return f"{cycle}8 {cycle}8"
    if density == "march":
        return f"{cycle}4 {cycle}4 {nxt}4 {cycle}4"
    if density == "horse":
        return f"{cycle}4 {nxt}4 {cycle}8"
    if density == "mix":
        return f"{cycle}8 {nxt}4 {cycle}4"
    if density == "river":
        return f"{cycle}8 {nxt}8"
    if density == "vast":
        return f"{cycle}16"
    if density == "border":
        return f"{cycle}4 {nxt}4 {cycle}8"
    if density == "folk":
        return f"{cycle}4 {nxt}4 {cycle}4 {MOTIF[(i + 2) % 5]}4"
    if density == "threshold":
        return f"{cycle}8 {cycle}8"
    if density == "rail":
        return f"{cycle}4 {cycle}4 {cycle}4 {cycle}4"
    if density == "analog":
        return f"{cycle}8 {nxt}8"
    if density == "city":
        return f"{cycle}8 {nxt}4 {cycle}4"
    # continue
    return f"{cycle}8 {nxt}8"


def build_abc(era: dict) -> str:
    tempo = int(era["tempo"])
    key = era["key"]
    density = era["density"]
    n_bars = bars_for_tempo(tempo)
    per = n_bars // len(SECTIONS)
    leftover = n_bars - per * len(SECTIONS)
    lines = [
        "X:1",
        f"T:{era['title']}",
        "M:4/4",
        "L:1/16",
        f"Q:1/4={tempo}",
        'V: Vocal clef=treble name="Vocal Melody" snm="Vocal"',
        'V: Ins clef=treble name="Ins Melody" snm="Inst."',
        f"K:{key}",
    ]
    idx = 0
    for s, name in enumerate(SECTIONS):
        count = per + (1 if s < leftover else 0)
        lines.append(f"% {name}")
        lines.append("V: Vocal")
        lines.append(f"Z{count}|")
        lines.append("V: Ins")
        chunk = []
        for _ in range(count):
            chunk.append(motif_bar(density, idx))
            idx += 1
        # ABC: one bar per | 
        lines.append("|".join(chunk) + "|")
    return "\n".join(lines) + "\n"


def write_scores() -> list[dict]:
    SCORES.mkdir(parents=True, exist_ok=True)
    REQUESTS.mkdir(parents=True, exist_ok=True)
    written = []
    shared = ALBUM["sharedStyle"]
    lyrics = ALBUM["lyrics"]
    cot = ALBUM["cot"]
    for era in ALBUM["eras"]:
        abc = build_abc(era)
        abc_path = SCORES / f"{era['file']}.abc"
        abc_path.write_text(abc, encoding="utf-8")
        req = {
            "id": era["id"],
            "style": f"{shared}. {era['style']}",
            "lyrics": lyrics,
            "abc": abc,
            "cot": cot,
            "seed": era["seed"],
        }
        req_path = REQUESTS / f"{era['file']}.json"
        req_path.write_text(json.dumps(req, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        written.append({"era": era, "abc": abc_path, "request": req_path, "req": req})
        print(f"score  {era['file']:18} {era['tempo']} BPM  {bars_for_tempo(era['tempo'])} bars  seed {era['seed']}")
    return written


def have_cuda() -> bool:
    try:
        import torch

        return bool(torch.cuda.is_available())
    except Exception:
        return False


def encode_web(flac: Path, wav: Path, mp3: Path, ogg: Path) -> None:
    wav.parent.mkdir(parents=True, exist_ok=True)
    mp3.parent.mkdir(parents=True, exist_ok=True)
    ogg.parent.mkdir(parents=True, exist_ok=True)
    probe = subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "default=nw=1:nk=1", str(flac)],
        text=True,
    ).strip()
    dur = float(probe)
    start_out = max(0.0, dur - 1.5)
    af = f"afade=t=in:st=0:d=1.5,afade=t=out:st={start_out:.3f}:d=1.5"
    subprocess.check_call(
        ["ffmpeg", "-y", "-i", str(flac), "-af", af, "-ar", "48000", "-c:a", "pcm_s16le", str(wav)],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    subprocess.check_call(
        ["ffmpeg", "-y", "-i", str(wav), "-codec:a", "libmp3lame", "-b:a", "128k", str(mp3)],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    subprocess.check_call(
        ["ffmpeg", "-y", "-i", str(wav), "-c:a", "libvorbis", "-q:a", "4", str(ogg)],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )


def synthesize(items: list[dict], only: str | None) -> None:
    if not have_cuda():
        print(
            "YuE2-3B needs a BF16 NVIDIA GPU with 24 GB VRAM.\n"
            "This machine has no CUDA device. Scores and requests are written;\n"
            "run again with --synthesize on a 24 GB GPU host.\n"
            "Do not substitute Suno, Udio, or another model.",
            file=sys.stderr,
        )
        sys.exit(2)
    try:
        from yue2 import YuE2Pipeline
    except ImportError:
        print(
            "Install official YuE2 first:\n"
            "  pip install huggingface-hub\n"
            "  hf download m-a-p/YuE2-3B yue2_infer-0.1.6-py3-none-any.whl --local-dir /tmp/yue2\n"
            "  pip install /tmp/yue2/yue2_infer-0.1.6-py3-none-any.whl\n"
            "Weights license: CC BY-NC 4.0.",
            file=sys.stderr,
        )
        sys.exit(2)

    print(f"loading {ALBUM['model']} + {ALBUM['vae']} …")
    with YuE2Pipeline.from_pretrained(ALBUM["model"], vae=ALBUM["vae"], device="cuda") as pipe:
        for item in items:
            era = item["era"]
            if only and era["id"] != only and era["file"] != only:
                continue
            print(f"YuE2  {era['title']}  ({era['file']})")
            song = pipe(
                style=item["req"]["style"],
                lyrics=item["req"]["lyrics"],
                abc=item["req"]["abc"],
                cot=item["req"]["cot"],
                seed=item["req"]["seed"],
            )
            out_dir = MASTERS / era["file"]
            if out_dir.exists():
                shutil.rmtree(out_dir)
            song.save_artifacts(str(out_dir))
            flac = out_dir / "audio.flac"
            if not flac.exists():
                # some versions save as song.flac in cwd
                alt = Path("song.flac")
                if alt.exists():
                    flac = alt
            if not flac.exists():
                print(f"  missing audio.flac in {out_dir}", file=sys.stderr)
                continue
            wav = MASTERS / f"{era['file']}.wav"
            mp3 = WEB / f"{era['file']}.mp3"
            ogg = WEB / f"{era['file']}.ogg"
            encode_web(flac, wav, mp3, ogg)
            print(f"  wav {wav}  mp3 {mp3}")
            if getattr(song, "truncated", None):
                print(f"  truncated={song.truncated}")


def main() -> None:
    p = argparse.ArgumentParser(description="Donets album via official YuE2-3B")
    p.add_argument("--synthesize", action="store_true", help="run YuE2 on GPU")
    p.add_argument("--only", help="era id or file stem")
    args = p.parse_args()
    items = write_scores()
    print(f"wrote {len(items)} ABC scores + requests → {MASTERS}")
    if args.synthesize:
        synthesize(items, args.only)
    else:
        print("scores-only. On a 24 GB GPU: python scripts/generate-yue2-music.py --synthesize")


if __name__ == "__main__":
    main()
