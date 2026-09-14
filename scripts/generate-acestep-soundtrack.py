#!/usr/bin/env python3
"""Donets soundtrack: ACE-Step v1 neural clay + quiet DSP sculpture.

Does not run the model locally. Calls the official Hugging Face Space
ACE-Step/ACE-Step (Apache-2.0). ACE-Step 1.5 XL is the quality preference
on paper; its public Space had no remaining ZeroGPU quota in this session.
"""
from __future__ import annotations

import argparse
import json
import os
import shutil
import subprocess
import sys
import time
import traceback
import wave
from pathlib import Path

import numpy as np

ROOT = Path("/workspace")
ALBUM = json.loads((ROOT / "src/data/acestep-album.json").read_text())
RAW = ROOT / "audio-masters/candidates"
WAV = ROOT / "audio-masters/wav"
QC = ROOT / "audio-masters/qc"
PUB = ROOT / "public/audio"
LOG = ROOT / "audio-masters/generation-log.json"
FFMPEG = "/usr/local/bin/ffmpeg"
SHARED = ALBUM["sharedStyle"]
LYRICS = ALBUM["lyrics"]
TARGET_SEC = 168.0
DNA = np.array([73.416, 65.406, 55.0, 49.0, 36.708])  # D2 C2 A1 G1 D1

for p in (RAW, WAV, QC, PUB):
    p.mkdir(parents=True, exist_ok=True)


def run(cmd, **kw):
    return subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, **kw)


def decode(src: Path) -> tuple[np.ndarray, int]:
    tmp = Path("/tmp") / (src.stem + "-dec.wav")
    run([FFMPEG, "-y", "-i", str(src), "-ac", "2", "-ar", "48000", "-sample_fmt", "s16", str(tmp)])
    with wave.open(str(tmp), "rb") as w:
        sr = w.getframerate()
        ch = w.getnchannels()
        n = w.getnframes()
        x = np.frombuffer(w.readframes(n), dtype=np.int16).astype(np.float32) / 32768.0
    if ch == 2:
        x = x.reshape(-1, 2)
    else:
        x = np.stack([x, x], axis=1)
    return x, sr


def encode_wav(path: Path, x: np.ndarray, sr: int):
    y = np.clip(x, -1, 1)
    pcm = (y * 32767.0).astype(np.int16)
    with wave.open(str(path), "wb") as w:
        w.setnchannels(pcm.shape[1])
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(pcm.tobytes())


def encode_mp3(wav: Path, mp3: Path, br="192k"):
    run([FFMPEG, "-y", "-i", str(wav), "-codec:a", "libmp3lame", "-b:a", br, "-ar", "48000", str(mp3)])


def dna_pad(n, sr, wet=0.11):
    t = np.arange(n, dtype=np.float64) / sr
    cycle = 42.0
    out = np.zeros((n, 2), dtype=np.float32)
    for i, f in enumerate(DNA):
        phase = 2 * np.pi * f * t
        env = 0.35 + 0.65 * 0.5 * (1 + np.cos(2 * np.pi * (t / cycle) - i * 1.256))
        sig = 0.55 * np.sin(phase) + 0.28 * np.sin(2 * phase) * 0.25
        sig += 0.18 * np.sin(2 * np.pi * (f * 1.002) * t)
        pan = 0.5 + 0.35 * np.sin(2 * np.pi * t / (18 + i * 3) + i)
        out[:, 0] += (sig * env * (1 - pan)).astype(np.float32)
        out[:, 1] += (sig * env * pan).astype(np.float32)
    contour = 73.416 * (0.92 + 0.08 * np.sin(2 * np.pi * t / 36))
    fifth = 0.15 * np.sin(2 * np.pi * contour * t) * (0.4 + 0.6 * 0.5 * (1 + np.sin(2 * np.pi * t / 24)))
    out[:, 0] += fifth.astype(np.float32) * 0.7
    out[:, 1] += fifth.astype(np.float32) * 0.7
    # already sub-bass; gentle 1st-order via resample-free EMA on a coarse hop
    peak = np.max(np.abs(out)) + 1e-9
    out *= wet / peak
    return out


def fades(x, sr, inn=4.0, out=7.0):
    n = len(x)
    y = x.copy()
    a = int(inn * sr)
    b = int(out * sr)
    if a > 0:
        y[:a] *= np.linspace(0, 1, a, dtype=np.float32)[:, None] ** 1.4
    if b > 0:
        y[-b:] *= np.linspace(1, 0, b, dtype=np.float32)[:, None] ** 1.4
    return y


def loop_extend(x, sr, target=TARGET_SEC, xf=8.5):
    if len(x) / sr >= target - 1:
        return x
    nxf = int(xf * sr)
    body = x
    if nxf * 2 >= len(body):
        nxf = max(1, len(body) // 8)
    fade = np.linspace(0, 1, nxf, dtype=np.float32)[:, None]
    out = [body[:-nxf]]
    acc = len(body) - nxf
    while acc / sr < target:
        left = body[-nxf:] * (1 - fade) + body[:nxf] * fade
        mid = body[nxf:-nxf]
        out.append(left)
        out.append(mid)
        acc += nxf + len(mid)
    y = np.concatenate(out, axis=0)
    return y[: int(target * sr)]


def loudness(x, rms_target=0.078):
    r = float(np.sqrt(np.mean(x**2)) + 1e-9)
    y = x * (rms_target / r)
    peak = float(np.max(np.abs(y)))
    if peak > 0.89:
        y *= 0.89 / peak
    return y


def analyze(x, sr):
    m = x.mean(axis=1)
    hop = 2048
    cents, flux, hf = [], [], []
    prev = None
    for i in range(0, len(m) - hop, hop):
        spec = np.abs(np.fft.rfft(m[i : i + hop] * np.hanning(hop)))
        freqs = np.fft.rfftfreq(hop, 1 / sr)
        s = spec.sum() + 1e-12
        cents.append(float((freqs * spec).sum() / s))
        hf.append(float(spec[freqs > 5000].sum() / s))
        if prev is not None:
            flux.append(float(np.maximum(spec - prev, 0).sum()))
        prev = spec
    win = int(sr * 0.25)
    env = np.array([np.sqrt(np.mean(m[i : i + win] ** 2)) for i in range(0, len(m) - win, win)])
    env = env - env.mean()
    ac = np.correlate(env, env, "full")[len(env) - 1 :]
    ac = ac / (ac[0] + 1e-12)
    periodic = float(np.max(ac[3 : min(len(ac), 16)])) if len(ac) > 8 else 0
    rms = float(np.sqrt(np.mean(m**2)))
    peak = float(np.max(np.abs(m)))
    return {
        "dur": round(len(m) / sr, 2),
        "rms": round(rms, 4),
        "peak": round(peak, 4),
        "centroid": round(float(np.mean(cents)), 1),
        "flux": round(float(np.mean(flux) if flux else 0), 1),
        "hf": round(float(np.mean(hf)), 4),
        "periodic": round(periodic, 3),
        "crest": round(20 * np.log10((peak + 1e-9) / (rms + 1e-9)), 1),
    }


def qc_score(stats, era):
    """Higher is better. Penalize song-like periodicity, harsh HF, loud beats."""
    target_c = 700 + era["pulse"] * 2800
    s = 100.0
    s -= min(40, abs(stats["centroid"] - target_c) / 40)
    s -= min(25, stats["periodic"] * 50)
    s -= min(20, max(0, stats["hf"] - 0.12) * 120)
    s -= min(15, max(0, stats["flux"] - (80 + era["pulse"] * 400)) / 40)
    if stats["peak"] > 0.99:
        s -= 10
    if stats["dur"] < 20:
        s -= 40
    return round(s, 2)


def spectrogram(src: Path, dest: Path):
    run(
        [
            FFMPEG,
            "-y",
            "-i",
            str(src),
            "-lavfi",
            "showspectrumpic=s=1280x512:mode=combined:color=intensity:scale=log",
            str(dest),
        ]
    )


def sculpt(raw: Path, era: dict) -> tuple[Path, dict]:
    x, sr = decode(raw)
    stats_raw = analyze(x, sr)
    raw_wav = Path("/tmp") / f"raw-{era['file']}.wav"
    encode_wav(raw_wav, x, sr)
    dna_wav = Path("/tmp") / f"dna-{era['file']}.wav"
    encode_wav(dna_wav, dna_pad(len(x), sr, wet=0.08 + 0.04 * (1 - era["pulse"])), sr)
    lp = int(era["lowpass"])
    ratio = 2.2 + (1 - era["pulse"]) * 1.8
    mix = Path("/tmp") / f"mix-{era['file']}.wav"
    fc = (
        f"[0:a]highpass=f=28,lowpass=f={lp},"
        f"acompressor=threshold=-18dB:ratio={ratio:.2f}:attack=5:release=160:makeup=4,"
        f"aecho=0.82:0.86:96|148|210:0.22|0.18|0.12[a];"
        f"[1:a]volume=1[d];"
        f"[a][d]amix=inputs=2:duration=first:dropout_transition=0,alimiter=limit=0.89[out]"
    )
    run([FFMPEG, "-y", "-i", str(raw_wav), "-i", str(dna_wav), "-filter_complex", fc, "-map", "[out]", str(mix)])
    mixed, sr2 = decode(mix)
    mixed = loop_extend(mixed, sr2, TARGET_SEC, xf=8.8)
    mixed = fades(mixed, sr2, inn=3.6, out=7.5)
    mixed = loudness(mixed, rms_target=0.068 + era["pulse"] * 0.03)
    stats = analyze(mixed, sr2)
    wav = WAV / f"{era['file']}.wav"
    encode_wav(wav, mixed, sr2)
    return wav, {
        "raw": stats_raw,
        "final": stats,
        "score_raw": qc_score(stats_raw, era),
        "score": qc_score(stats, era),
    }


def connect():
    from gradio_client import Client

    print("connecting ACE-Step v1 space", flush=True)
    return Client("ACE-Step/ACE-Step", verbose=False)


def generate_one(client, era, seed, ref_path=None, strength=0.42, steps=27, duration=90):
    tags = f"{SHARED}, {era['tags']}"
    from gradio_client import handle_file

    kwargs = dict(
        audio_duration=duration,
        prompt=tags,
        lyrics=LYRICS,
        infer_step=steps,
        guidance_scale=14.0,
        scheduler_type="euler",
        cfg_type="apg",
        omega_scale=10.0,
        manual_seeds=str(seed),
        guidance_interval=0.5,
        guidance_interval_decay=0.0,
        min_guidance_scale=3.0,
        use_erg_tag=True,
        use_erg_lyric=False,
        use_erg_diffusion=True,
        oss_steps=None,
        guidance_scale_text=0.0,
        guidance_scale_lyric=0.0,
        audio2audio_enable=bool(ref_path),
        ref_audio_strength=strength if ref_path else 0.5,
        ref_audio_input=handle_file(str(ref_path)) if ref_path else None,
        lora_name_or_path="none",
        api_name="/__call__",
    )
    t0 = time.time()
    job = client.submit(**kwargs)
    result = job.result(timeout=420)
    elapsed = round(time.time() - t0, 1)
    audio = result[0]
    params = result[1] if len(result) > 1 else {}
    return audio, params, elapsed


def load_log():
    if LOG.exists():
        return json.loads(LOG.read_text())
    return {"attempts": [], "chosen": {}, "rejected": []}


def save_log(log):
    LOG.write_text(json.dumps(log, ensure_ascii=False, indent=2))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", default="", help="comma-separated era ids")
    ap.add_argument("--candidates", type=int, default=2)
    ap.add_argument("--duration", type=int, default=90)
    ap.add_argument("--steps", type=int, default=27)
    ap.add_argument("--skip-generate", action="store_true")
    ap.add_argument("--install", action="store_true", default=True)
    args = ap.parse_args()
    wanted = [e.strip() for e in args.only.split(",") if e.strip()]
    eras = [e for e in ALBUM["eras"] if not wanted or e["id"] in wanted]
    log = load_log()
    client = None
    prev_raw = None
    chosen_raw = log.get("chosen_raw", {})

    if not args.skip_generate:
        client = connect()
        print("connected", flush=True)
        for era in eras:
            best = None
            n = args.candidates
            for i, seed in enumerate(era["seeds"][:n]):
                dest = RAW / f"{era['file']}-s{seed}.mp3"
                meta = RAW / f"{era['file']}-s{seed}.json"
                if dest.exists() and dest.stat().st_size > 80000:
                    print(f"skip existing {dest.name}", flush=True)
                    rec = {"era": era["id"], "seed": seed, "path": str(dest), "reused": True}
                    if meta.exists():
                        rec.update(json.loads(meta.read_text()))
                    best = rec if best is None else best
                    prev_raw = dest
                    continue
                ref = prev_raw if i == 0 and prev_raw and prev_raw.exists() else None
                print(f"GEN {era['id']} seed={seed} dur={args.duration} ref={bool(ref)}", flush=True)
                try:
                    audio, params, elapsed = generate_one(
                        client, era, seed, ref_path=ref, steps=args.steps, duration=args.duration
                    )
                except Exception as e:
                    print(f"FAIL {era['id']} {seed}: {e}", flush=True)
                    traceback.print_exc()
                    log["attempts"].append({"era": era["id"], "seed": seed, "error": str(e)})
                    save_log(log)
                    # retry without reference
                    if ref is not None:
                        try:
                            print("retry without ref", flush=True)
                            audio, params, elapsed = generate_one(
                                client, era, seed, ref_path=None, steps=args.steps, duration=args.duration
                            )
                        except Exception as e2:
                            print(f"FAIL2 {e2}", flush=True)
                            continue
                    else:
                        continue
                if not audio or not os.path.exists(str(audio)):
                    print("no audio path", audio, flush=True)
                    continue
                shutil.copy2(audio, dest)
                x, sr = decode(dest)
                stats = analyze(x, sr)
                score = qc_score(stats, era)
                rec = {
                    "era": era["id"],
                    "seed": seed,
                    "path": str(dest),
                    "elapsed": elapsed,
                    "stats": stats,
                    "score": score,
                    "ref": str(ref) if ref else None,
                    "params": params if isinstance(params, dict) else {"raw": str(params)[:500]},
                }
                meta.write_text(json.dumps(rec, ensure_ascii=False, indent=2))
                spectrogram(dest, QC / f"{era['file']}-s{seed}.jpg")
                print(f"  -> {dest.name} {stats} score={score} in {elapsed}s", flush=True)
                log["attempts"].append({k: rec[k] for k in rec if k != "params"})
                save_log(log)
                if best is None or score > best.get("score", -999):
                    best = rec
            if best:
                chosen_raw[era["id"]] = best["path"]
                prev_raw = Path(best["path"])
                log["chosen_raw"] = chosen_raw
                save_log(log)

    # sculpt + install
    for era in eras:
        cands = list(RAW.glob(f"{era['file']}-s*.mp3"))
        if not cands:
            print("no candidates for", era["id"], flush=True)
            continue
        scored = []
        for c in cands:
            x, sr = decode(c)
            st = analyze(x, sr)
            scored.append((qc_score(st, era), c, st))
        scored.sort(reverse=True)
        winner = scored[0][1]
        for sc, c, st in scored[1:]:
            log.setdefault("rejected", []).append(
                {"era": era["id"], "path": str(c), "score": sc, "stats": st, "reason": "lower QC than winner"}
            )
        print(f"SCULPT {era['id']} from {winner.name} raw_score={scored[0][0]}", flush=True)
        wav, info = sculpt(winner, era)
        mp3 = PUB / f"{era['file']}.mp3"
        encode_mp3(wav, mp3, br="192k")
        spectrogram(mp3, QC / f"{era['file']}-final.jpg")
        log.setdefault("chosen", {})[era["id"]] = {
            "raw": str(winner),
            "wav": str(wav),
            "mp3": str(mp3),
            "bytes": mp3.stat().st_size,
            **info,
        }
        save_log(log)
        print(f"  installed {mp3} {info['final']} score={info['score']}", flush=True)

    print("DONE", json.dumps(log.get("chosen", {}), ensure_ascii=False, indent=2)[:4000], flush=True)


if __name__ == "__main__":
    main()
