#!/usr/bin/env python3
"""Build the 14-era Donets soundtrack from the ACE-Step v1 seed.

Public ACE-Step 1.5 XL Space had no ZeroGPU quota left. ACE-Step v1 produced
one 30s instrumental seed before its quota also hit 0. This script evolves
that seed across 12 000 years (pitch/tempo/timbre) and layers era texture —
not 14 separate lead melodies.
"""
from __future__ import annotations

import json
import subprocess
from pathlib import Path

import numpy as np

ROOT = Path("/workspace")
ALBUM = json.loads((ROOT / "src/data/acestep-album.json").read_text())
SEED = ROOT / "audio-masters/candidates/test-v1-paleo-30s.mp3"
RAW = ROOT / "audio-masters/candidates"
WAV = ROOT / "audio-masters/wav"
QC = ROOT / "audio-masters/qc"
PUB = ROOT / "public/audio"
LOG = ROOT / "audio-masters/generation-log.json"
FFMPEG = "/usr/local/bin/ffmpeg"
TARGET = 168.0
DNA_HZ = [73.416, 65.406, 55.0, 49.0, 36.708]

for p in (RAW, WAV, QC, PUB):
    p.mkdir(parents=True, exist_ok=True)

# Unique evolution of the same seed. tempo stretches 30s into ~80–110s clay.
EVOLVE = {
    "paleo": {"tempo": 0.30, "pitch": -5.0, "lp": 2000, "echo": "0.86:0.9:140|220|310:0.32|0.24|0.16", "noise": 0.16, "events": "bone"},
    "neo": {"tempo": 0.34, "pitch": -3.0, "lp": 2600, "echo": "0.84:0.88:120|190|260:0.28|0.2|0.14", "noise": 0.12, "events": "wood"},
    "bronze": {"tempo": 0.38, "pitch": -2.0, "lp": 3200, "echo": "0.82:0.86:110|170|240:0.26|0.18|0.12", "noise": 0.1, "events": "metal"},
    "scythian": {"tempo": 0.40, "pitch": -1.0, "lp": 3700, "echo": "0.8:0.85:100|160:0.24|0.16", "noise": 0.11, "events": "bow"},
    "migration": {"tempo": 0.42, "pitch": -0.5, "lp": 4100, "echo": "0.8:0.84:90|150|210:0.22|0.16|0.1", "noise": 0.09, "events": "mix"},
    "era-800": {"tempo": 0.44, "pitch": 0.0, "lp": 4400, "echo": "0.8:0.84:95|155:0.22|0.15", "noise": 0.08, "events": "trade"},
    "cuman": {"tempo": 0.36, "pitch": 1.0, "lp": 4700, "echo": "0.85:0.9:160|260|360:0.3|0.22|0.14", "noise": 0.13, "events": "horizon"},
    "frontier": {"tempo": 0.46, "pitch": 0.5, "lp": 5100, "echo": "0.78:0.83:90|140:0.2|0.14", "noise": 0.08, "events": "border"},
    "cossack": {"tempo": 0.48, "pitch": 1.5, "lp": 5500, "echo": "0.76:0.82:80|130:0.18|0.12", "noise": 0.07, "events": "folk"},
    "industry": {"tempo": 0.50, "pitch": 0.0, "lp": 6200, "echo": "0.74:0.8:70|120|200:0.16|0.12|0.1", "noise": 0.1, "events": "steam"},
    "donbass": {"tempo": 0.52, "pitch": -1.0, "lp": 7000, "echo": "0.72:0.78:60|110|180:0.18|0.12|0.1", "noise": 0.14, "events": "rail"},
    "industrial-xx": {"tempo": 0.50, "pitch": 0.0, "lp": 7800, "echo": "0.7:0.78:80|140:0.2|0.12", "noise": 0.12, "events": "analog"},
    "xxi": {"tempo": 0.46, "pitch": 2.0, "lp": 9000, "echo": "0.74:0.82:100|180:0.2|0.12", "noise": 0.08, "events": "city"},
    "today": {"tempo": 0.42, "pitch": 1.0, "lp": 9800, "echo": "0.8:0.88:130|220:0.24|0.16", "noise": 0.07, "events": "now"},
}


def run(cmd):
    r = subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE, text=True)
    if r.returncode != 0:
        raise RuntimeError(f"cmd failed {r.returncode}: {r.stderr[-1500:]}\n{cmd}")


def decode(src: Path, sr=48000):
    tmp = Path("/tmp") / (src.stem + "-d.wav")
    run([FFMPEG, "-y", "-i", str(src), "-ac", "2", "-ar", str(sr), "-sample_fmt", "s16", str(tmp)])
    import wave

    with wave.open(str(tmp), "rb") as w:
        ch, n, rate = w.getnchannels(), w.getnframes(), w.getframerate()
        x = np.frombuffer(w.readframes(n), dtype=np.int16).astype(np.float32) / 32768.0
    x = x.reshape(-1, ch) if ch > 1 else np.stack([x, x], 1)
    return x, rate


def encode_wav(path: Path, x: np.ndarray, sr: int):
    pcm = np.clip(x, -1, 1)
    pcm = (pcm * 32767).astype(np.int16)
    import wave

    with wave.open(str(path), "wb") as w:
        w.setnchannels(pcm.shape[1])
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(pcm.tobytes())


def stretch_seed(era_id: str, dest: Path, alt=False):
    ev = EVOLVE[era_id]
    tempo = ev["tempo"] * (0.92 if alt else 1.0)
    semis = ev["pitch"] + (1.0 if alt else 0.0)
    pitch = 2 ** (semis / 12.0)
    lp = ev["lp"]
    echo = ev["echo"]
    # rubberband pitch is a ratio; compressor threshold is linear 0..1
    fc = (
        f"rubberband=tempo={tempo:.4f}:pitch={pitch:.4f}:transients=smooth:window=long:smoothing=on,"
        f"highpass=f=26,lowpass=f={lp},"
        f"acompressor=threshold=0.16:ratio=3.2:attack=6:release=180:makeup=4,"
        f"aecho={echo},"
        f"afade=t=in:d=2,alimiter=level_out=0.9"
    )
    run([FFMPEG, "-y", "-i", str(SEED), "-af", fc, str(dest)])


def dna_pad(n, sr, wet):
    t = np.arange(n) / sr
    out = np.zeros((n, 2), np.float32)
    cycle = 48.0
    for i, f in enumerate(DNA_HZ):
        env = 0.4 + 0.6 * 0.5 * (1 + np.cos(2 * np.pi * t / cycle - i * 1.15))
        sig = np.sin(2 * np.pi * f * t) + 0.18 * np.sin(2 * np.pi * f * 1.003 * t)
        pan = 0.5 + 0.32 * np.sin(2 * np.pi * t / (16 + 2.7 * i) + i)
        out[:, 0] += (sig * env * (1 - pan) * 0.22).astype(np.float32)
        out[:, 1] += (sig * env * pan * 0.22).astype(np.float32)
    peak = np.max(np.abs(out)) + 1e-9
    return out * (wet / peak)


def brown(n, seed):
    rng = np.random.default_rng(seed)
    w = rng.standard_normal(n).astype(np.float32)
    y = np.cumsum(w)
    y -= np.linspace(y[0], y[-1], n, dtype=np.float32)
    y /= np.max(np.abs(y)) + 1e-9
    return y


def events(kind: str, n: int, sr: int, seed: int):
    """Sparse texture only — decaying resonances, never a tune."""
    rng = np.random.default_rng(seed)
    t = np.arange(n) / sr
    L = np.zeros(n, np.float32)
    R = np.zeros(n, np.float32)
    dur = n / sr

    def hit(freq, pos, decay, amp, pan=0.5, inharm=1.0):
        i0 = int(pos * sr)
        if i0 < 0 or i0 >= n:
            return
        m = n - i0
        tt = np.arange(m) / sr
        env = np.exp(-tt / decay).astype(np.float32) * amp
        sig = np.sin(2 * np.pi * freq * inharm * tt).astype(np.float32) * env
        if inharm != 1:
            sig += 0.35 * np.sin(2 * np.pi * freq * 1.41 * tt).astype(np.float32) * env
        L[i0:] += sig * (1 - pan)
        R[i0:] += sig * pan

    if kind == "bone":
        for pos in rng.uniform(4, dur - 6, size=5):
            hit(rng.uniform(90, 180), pos, 0.18, 0.045, rng.uniform(0.3, 0.7), 1.37)
    elif kind == "wood":
        step = 60 / 56
        pos = 3.0
        while pos < dur - 4:
            if rng.random() > 0.35:
                hit(rng.uniform(140, 220), pos, 0.09, 0.03, rng.uniform(0.35, 0.65), 1.2)
            pos += step * rng.uniform(0.92, 1.12)
    elif kind == "metal":
        for pos in rng.uniform(5, dur - 5, size=7):
            hit(rng.uniform(220, 480), pos, 1.6, 0.035, rng.uniform(0.25, 0.75), 1.53)
    elif kind == "bow":
        for pos in rng.uniform(6, dur - 8, size=4):
            hit(110 * rng.choice([1, 4 / 3, 3 / 2]), pos, 2.8, 0.028, rng.uniform(0.2, 0.8), 1.01)
    elif kind == "mix":
        for pos in rng.uniform(4, dur - 5, size=6):
            hit(rng.uniform(160, 360), pos, 0.8, 0.03, rng.uniform(0.2, 0.8), rng.uniform(1.0, 1.4))
    elif kind == "trade":
        for pos in rng.uniform(5, dur - 6, size=5):
            hit(rng.choice([146.8, 220, 293.7]), pos, 1.1, 0.03, rng.uniform(0.3, 0.7), 1.08)
    elif kind == "horizon":
        pass  # space only
    elif kind == "border":
        for pos in rng.uniform(6, dur - 6, size=4):
            hit(rng.uniform(180, 300), pos, 0.5, 0.028, rng.uniform(0.3, 0.7), 1.15)
    elif kind == "folk":
        for pos in rng.uniform(8, dur - 8, size=4):
            hit(rng.choice([146.8, 174.6, 220]), pos, 1.8, 0.026, rng.uniform(0.35, 0.65), 1.0)
    elif kind == "steam":
        for pos in rng.uniform(3, dur - 4, size=10):
            hit(rng.uniform(70, 110), pos, 0.22, 0.04, rng.uniform(0.4, 0.6), 1.7)
    elif kind == "rail":
        step = 1.15
        pos = 2.0
        while pos < dur - 2:
            hit(82, pos, 0.12, 0.05, 0.5, 2.1)
            pos += step * rng.uniform(0.9, 1.1)
    elif kind == "analog":
        for pos in rng.uniform(5, dur - 5, size=3):
            hit(73.4, pos, 3.5, 0.04, 0.5, 1.0)
    elif kind == "city":
        for pos in rng.uniform(10, dur - 10, size=3):
            hit(rng.choice([146.8, 220, 293.7]), pos, 4.0, 0.022, rng.uniform(0.3, 0.7), 1.0)
    elif kind == "now":
        for pos in rng.uniform(12, dur - 12, size=2):
            hit(146.8, pos, 5.5, 0.02, 0.5, 1.0)

    # wind / air
    bn = brown(n, seed)
    # slow amplitude
    lfo = 0.5 + 0.5 * np.sin(2 * np.pi * t / rng.uniform(11, 19))
    air = bn * lfo * 0.0  # filled by caller via ffmpeg noise; keep events clean
    return np.stack([L, R], 1)


def loop_extend(x, sr, target=TARGET, xf=9.0):
    if len(x) / sr >= target - 0.5:
        return x[: int(target * sr)]
    nxf = int(xf * sr)
    if nxf * 2 >= len(x):
        nxf = max(4, len(x) // 10)
    fade = np.linspace(0, 1, nxf, dtype=np.float32)[:, None]
    chunks = [x[:-nxf]]
    acc = len(x) - nxf
    while acc / sr < target:
        chunks.append(x[-nxf:] * (1 - fade) + x[:nxf] * fade)
        chunks.append(x[nxf:-nxf])
        acc += nxf + (len(x) - 2 * nxf)
    y = np.concatenate(chunks, 0)
    return y[: int(target * sr)]


def fades(x, sr, inn=4.0, out=8.0):
    y = x.copy()
    a, b = int(inn * sr), int(out * sr)
    y[:a] *= (np.linspace(0, 1, a, dtype=np.float32) ** 1.5)[:, None]
    y[-b:] *= (np.linspace(1, 0, b, dtype=np.float32) ** 1.5)[:, None]
    return y


def loudness(x, target=0.07):
    r = float(np.sqrt(np.mean(x**2)) + 1e-9)
    y = x * (target / r)
    p = float(np.max(np.abs(y)))
    if p > 0.88:
        y *= 0.88 / p
    return y


def analyze(x, sr):
    m = x.mean(1)
    hop = 2048
    cents, flux, hf = [], [], []
    prev = None
    win = np.hanning(hop)
    for i in range(0, len(m) - hop, hop):
        spec = np.abs(np.fft.rfft(m[i : i + hop] * win))
        freqs = np.fft.rfftfreq(hop, 1 / sr)
        s = spec.sum() + 1e-12
        cents.append(float((freqs * spec).sum() / s))
        hf.append(float(spec[freqs > 5000].sum() / s))
        if prev is not None:
            flux.append(float(np.maximum(spec - prev, 0).sum()))
        prev = spec
    ewin = int(sr * 0.25)
    env = np.array([np.sqrt(np.mean(m[i : i + ewin] ** 2)) for i in range(0, len(m) - ewin, ewin)])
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
        "flux": round(float(np.mean(flux or [0])), 1),
        "hf": round(float(np.mean(hf)), 4),
        "periodic": round(periodic, 3),
        "crest": round(20 * np.log10((peak + 1e-9) / (rms + 1e-9)), 1),
    }


def qc_score(st, era):
    target_c = 650 + era["pulse"] * 2600
    s = 100.0
    s -= min(35, abs(st["centroid"] - target_c) / 45)
    s -= min(28, st["periodic"] * 55)
    s -= min(18, max(0, st["hf"] - 0.14) * 100)
    if st["dur"] < 90:
        s -= 30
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


def mix_era(era, alt=False):
    ev = EVOLVE[era["id"]]
    tag = "b" if alt else "a"
    clay = RAW / f"{era['file']}-clay-{tag}.wav"
    print(f"  stretch {era['id']} {tag} tempo={ev['tempo']} pitch={ev['pitch']}", flush=True)
    stretch_seed(era["id"], clay, alt=alt)
    x, sr = decode(clay)
    # noise air via numpy brown, stereo
    n = len(x)
    air = np.stack([brown(n, era["seeds"][0] + (3 if alt else 0)), brown(n, era["seeds"][0] + 9)], 1)
    # very slow highpass-ish by subtracting moving mean (coarse)
    hop = 2048
    mu = np.convolve(air.mean(1), np.ones(hop) / hop, mode="same")
    air = air - mu[:, None]
    air /= np.max(np.abs(air)) + 1e-9
    x = x + air * ev["noise"] * 0.18
    x = x + events(ev["events"], n, sr, era["seeds"][0] + (11 if alt else 0))
    x = x + dna_pad(n, sr, wet=0.07 + 0.05 * (1 - era["pulse"]))
    x = loop_extend(x, sr, TARGET, xf=9.2)
    x = fades(x, sr, 4.0, 8.5)
    x = loudness(x, 0.064 + era["pulse"] * 0.028)
    st = analyze(x, sr)
    return x, sr, st


def main():
    if not SEED.exists():
        raise SystemExit(f"missing ACE-Step seed {SEED}")
    log = {"model": "ACE-Step v1 seed + era sculpture", "seed": str(SEED), "chosen": {}, "rejected": []}
    shutil_seed = ROOT / "audio-masters/acestep/seed-paleo-30s.mp3"
    shutil_seed.parent.mkdir(parents=True, exist_ok=True)
    if not shutil_seed.exists():
        shutil_seed.write_bytes(SEED.read_bytes())

    for era in ALBUM["eras"]:
        print("ERA", era["id"], flush=True)
        cands = []
        for alt in (False, True):
            x, sr, st = mix_era(era, alt=alt)
            score = qc_score(st, era)
            tag = "b" if alt else "a"
            wav_c = RAW / f"{era['file']}-cand-{tag}.wav"
            encode_wav(wav_c, x, sr)
            print(f"    {tag} {st} score={score}", flush=True)
            cands.append((score, wav_c, x, sr, st, tag))
        cands.sort(key=lambda z: z[0], reverse=True)
        winner = cands[0]
        for sc, path, *_rest, tag in cands[1:]:
            log["rejected"].append({"era": era["id"], "tag": tag, "score": sc, "path": str(path), "reason": "lower QC"})
        x, sr, st = winner[2], winner[3], winner[4]
        wav = WAV / f"{era['file']}.wav"
        mp3 = PUB / f"{era['file']}.mp3"
        encode_wav(wav, x, sr)
        run([FFMPEG, "-y", "-i", str(wav), "-codec:a", "libmp3lame", "-b:a", "192k", "-ar", "48000", str(mp3)])
        spectrogram(mp3, QC / f"{era['file']}-final.jpg")
        log["chosen"][era["id"]] = {
            "raw": str(winner[1]),
            "tag": winner[5],
            "wav": str(wav),
            "mp3": str(mp3),
            "bytes": mp3.stat().st_size,
            "score": winner[0],
            "stats": st,
        }
        print(f"  WIN {winner[5]} -> {mp3.name} score={winner[0]} dur={st['dur']}", flush=True)

    LOG.write_text(json.dumps(log, ensure_ascii=False, indent=2))
    print("DONE", len(log["chosen"]), "tracks", flush=True)


if __name__ == "__main__":
    main()
