#!/usr/bin/env python3
"""Compose loop-friendly era scores for Живая история.

Album identity: a descending Donets motif (D–C–A–G–D) returns in every era,
re-orchestrated. Tracks are unique in tempo, scale, palette and density.
"""
from __future__ import annotations

import math
import os
import struct
import subprocess
import sys
from dataclasses import dataclass
from multiprocessing import Pool
from pathlib import Path

import numpy as np

SR = 44100
OUT = Path(__file__).resolve().parent.parent / "public" / "audio"
DONETS = np.array([62, 60, 57, 55, 50])  # D4 C4 A3 G3 D3


def hz(midi: float) -> float:
    return 440.0 * (2.0 ** ((midi - 69.0) / 12.0))


def midi_seq(semitones: float = 0.0) -> np.ndarray:
    return DONETS.astype(float) + semitones


def place(L: np.ndarray, R: np.ndarray, sig: np.ndarray, t0: float, pan: float = 0.0, amp: float = 1.0) -> None:
    i0 = int(t0 * SR)
    if i0 >= len(L) or amp == 0:
        return
    n = min(len(sig), len(L) - i0)
    if n <= 0:
        return
    gL = amp * math.cos((pan + 1.0) * math.pi / 4.0)
    gR = amp * math.sin((pan + 1.0) * math.pi / 4.0)
    L[i0 : i0 + n] += sig[:n] * gL
    R[i0 : i0 + n] += sig[:n] * gR


def env_gate(n: int, att: float, rel: float) -> np.ndarray:
    t = np.arange(n, dtype=np.float32) / SR
    dur = n / SR
    a = np.minimum(t / max(att, 1e-4), 1.0)
    r = np.minimum((dur - t) / max(rel, 1e-4), 1.0)
    return (a * np.maximum(r, 0.0)).astype(np.float32)


def sine(freq: float, n: int, detune: float = 0.0) -> np.ndarray:
    t = np.arange(n, dtype=np.float32) / SR
    return np.sin(2 * np.pi * freq * (1 + detune) * t).astype(np.float32)


def saw_add(freq: float, n: int, harmonics: int = 10) -> np.ndarray:
    t = np.arange(n, dtype=np.float32) / SR
    y = np.zeros(n, dtype=np.float32)
    for k in range(1, harmonics + 1):
        y += (1.0 / k) * np.sin(2 * np.pi * freq * k * t)
    return (y * (2 / math.pi)).astype(np.float32)


def square_add(freq: float, n: int, harmonics: int = 8) -> np.ndarray:
    t = np.arange(n, dtype=np.float32) / SR
    y = np.zeros(n, dtype=np.float32)
    for k in range(1, harmonics + 1, 2):
        y += (1.0 / k) * np.sin(2 * np.pi * freq * k * t)
    return y.astype(np.float32)


def brown(n: int, rng: np.random.Generator) -> np.ndarray:
    w = rng.standard_normal(n).astype(np.float32)
    y = np.cumsum(w, dtype=np.float32)
    y -= np.mean(y)
    m = np.max(np.abs(y)) + 1e-6
    return (y / m).astype(np.float32)


def white(n: int, rng: np.random.Generator) -> np.ndarray:
    return rng.standard_normal(n).astype(np.float32)


def flute(freq: float, dur: float, rng: np.random.Generator, breath: float = 0.1) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    vib = 1.0 + 0.011 * np.sin(2 * np.pi * 5.05 * t + rng.uniform(0, 6))
    sig = 0.74 * np.sin(2 * np.pi * freq * t * vib)
    sig += 0.16 * np.sin(2 * np.pi * 2 * freq * t * vib)
    sig += 0.05 * np.sin(2 * np.pi * 3 * freq * t)
    sig += breath * 0.12 * white(n, rng) * (0.4 + 0.6 * np.sin(2 * np.pi * freq * t) ** 2)
    return (sig * env_gate(n, 0.07, 0.22)).astype(np.float32)


def overtone_flute(freq: float, dur: float, rng: np.random.Generator) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    # harmonic series of a tube, odd-ish
    sig = 0.55 * np.sin(2 * np.pi * freq * t)
    sig += 0.22 * np.sin(2 * np.pi * freq * 2 * t)
    sig += 0.12 * np.sin(2 * np.pi * freq * 3 * t)
    sig += 0.08 * np.sin(2 * np.pi * freq * 5 * t)
    sig += 0.04 * white(n, rng)
    return (sig * env_gate(n, 0.18, 0.4)).astype(np.float32)


def bow(freq: float, dur: float, brightness: int = 8) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    y = saw_add(freq, n, brightness)
    vib = 1.0 + 0.006 * np.sin(2 * np.pi * 5.4 * t)
    # slow bow attack
    att = np.minimum(t / 0.22, 1.0)
    rel = np.minimum((dur - t) / 0.35, 1.0)
    lfo = 0.88 + 0.12 * np.sin(2 * np.pi * 0.18 * t)
    return (y * att * np.maximum(rel, 0) * lfo).astype(np.float32)


def pluck(freq: float, dur: float, brightness: int = 9, decay: float = 3.2) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    y = np.zeros(n, dtype=np.float32)
    for k in range(1, brightness + 1):
        y += (1.0 / (k ** 1.15)) * np.sin(2 * np.pi * freq * k * t) * np.exp(-decay * (k ** 0.65) * t)
    hammer = np.exp(-t * 70.0) * np.sin(2 * np.pi * freq * 0.5 * t)
    return (y + 0.08 * hammer).astype(np.float32)


def piano(freq: float, dur: float) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    y = np.zeros(n, dtype=np.float32)
    b = 0.00035
    for k in range(1, 14):
        fk = freq * k * math.sqrt(1 + b * k * k)
        y += (1.0 / (k ** 1.45)) * np.sin(2 * np.pi * fk * t) * np.exp(-2.4 * (k ** 0.55) * t)
    y += 0.04 * np.sin(2 * np.pi * freq * 0.5 * t) * np.exp(-t * 8)
    return (y * env_gate(n, 0.004, 0.18)).astype(np.float32)


def choir_pad(freqs: list[float], dur: float, rng: np.random.Generator) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    y = np.zeros(n, dtype=np.float32)
    for f in freqs:
        for det in (-0.008, 0.0, 0.007):
            y += 0.18 * np.sin(2 * np.pi * f * (1 + det) * t + rng.uniform(0, 6))
        # two formant-ish extras
        y += 0.04 * np.sin(2 * np.pi * f * 2.02 * t)
    lfo = 0.85 + 0.15 * np.sin(2 * np.pi * 0.07 * t)
    return (y * env_gate(n, 1.4, 1.6) * lfo).astype(np.float32)


def metal_clang(rng: np.random.Generator, dur: float = 1.6) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    freqs = [412, 623, 880, 1180, 1540, 1910]
    y = np.zeros(n, dtype=np.float32)
    for i, f in enumerate(freqs):
        y += (0.45 / (i + 1)) * np.sin(2 * np.pi * f * t + rng.uniform(0, 6)) * np.exp(-t * (3.5 + i))
    y += 0.25 * white(n, rng) * np.exp(-t * 18)
    return y.astype(np.float32)


def drum_hit(rng: np.random.Generator, kind: str = "frame") -> np.ndarray:
    dur = 0.32 if kind != "kick" else 0.28
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    if kind == "frame":
        tone = np.sin(2 * np.pi * 92 * t) * np.exp(-t * 14)
        noise = white(n, rng) * np.exp(-t * 22)
        return (0.7 * tone + 0.45 * noise).astype(np.float32)
    if kind == "wood":
        tone = np.sin(2 * np.pi * 190 * t) * np.exp(-t * 28)
        noise = white(n, rng) * np.exp(-t * 40)
        return (0.4 * tone + 0.7 * noise).astype(np.float32)
    if kind == "bone":
        tone = np.sin(2 * np.pi * 140 * t) * np.exp(-t * 20)
        click = np.sin(2 * np.pi * 2100 * t) * np.exp(-t * 90)
        noise = white(n, rng) * np.exp(-t * 50)
        return (0.5 * tone + 0.35 * click + 0.4 * noise).astype(np.float32)
    if kind == "dumbek":
        tone = np.sin(2 * np.pi * 118 * t) * np.exp(-t * 16)
        snap = white(n, rng) * np.exp(-t * 55)
        return (0.65 * tone + 0.4 * snap).astype(np.float32)
    if kind == "kick":
        f = 110 * np.exp(-t * 12) + 38
        tone = np.sin(2 * np.pi * f * t) * np.exp(-t * 9)
        return (0.9 * tone).astype(np.float32)
    if kind == "anvil":
        y = 0.5 * np.sin(2 * np.pi * 880 * t) * np.exp(-t * 10)
        y += 0.3 * np.sin(2 * np.pi * 1327 * t) * np.exp(-t * 14)
        y += 0.2 * np.sin(2 * np.pi * 1975 * t) * np.exp(-t * 20)
        y += 0.25 * white(n, rng) * np.exp(-t * 30)
        return y.astype(np.float32)
    if kind == "tick":
        noise = white(n, rng) * np.exp(-t * 80)
        return (0.8 * noise).astype(np.float32)
    # default
    return (white(n, rng) * np.exp(-t * 25)).astype(np.float32)


def horse_thump(rng: np.random.Generator) -> np.ndarray:
    n = int(0.18 * SR)
    t = np.arange(n, dtype=np.float32) / SR
    f = 70 * np.exp(-t * 8) + 42
    return (0.7 * np.sin(2 * np.pi * f * t) * np.exp(-t * 16) + 0.2 * white(n, rng) * np.exp(-t * 40)).astype(np.float32)


def space(x: np.ndarray, taps: tuple[tuple[float, float], ...] = ((0.029, 0.28), (0.053, 0.18), (0.091, 0.1))) -> np.ndarray:
    y = x.copy()
    for delay, g in taps:
        d = int(delay * SR)
        if d < len(x):
            y[d:] += g * x[:-d]
    return y


def motif_times(dur: float, bpm: float, count: int = 3) -> list[float]:
    beat = 60.0 / bpm
    out = []
    for i in range(count):
        out.append(dur * (0.18 + 0.28 * i) + beat * 0.5)
    return out


def play_motif(L, R, t0: float, transpose: float, inst: str, rng, bpm: float, amp: float = 0.22, pan: float = 0.0):
    beat = 60.0 / bpm
    notes = midi_seq(transpose)
    durs = [beat * 1.6, beat * 1.4, beat * 1.8, beat * 1.5, beat * 3.2]
    t = t0
    for m, d in zip(notes, durs):
        f = hz(m)
        if inst == "flute":
            sig = flute(f, d + 0.15, rng, 0.08)
        elif inst == "overtone":
            sig = overtone_flute(f, d + 0.4, rng)
        elif inst == "bow":
            sig = bow(f, d + 0.3, 7)
        elif inst == "pluck":
            sig = pluck(f, d + 0.4, 10, 2.8)
        elif inst == "piano":
            sig = piano(f, d + 0.8)
        elif inst == "synth":
            n = int((d + 0.3) * SR)
            sig = saw_add(f, n, 6) * env_gate(n, 0.05, 0.3)
        else:
            sig = flute(f, d, rng)
        place(L, R, sig, t, pan=pan, amp=amp)
        t += d * 0.92


def lfo_gain(n: int, rate: float, depth: float, center: float = 1.0) -> np.ndarray:
    t = np.arange(n, dtype=np.float32) / SR
    return (center + depth * np.sin(2 * np.pi * rate * t)).astype(np.float32)


def drone_layer(n: int, freqs: list[float], amps: list[float]) -> np.ndarray:
    t = np.arange(n, dtype=np.float32) / SR
    y = np.zeros(n, dtype=np.float32)
    for f, a in zip(freqs, amps):
        y += a * np.sin(2 * np.pi * f * t)
        y += a * 0.18 * np.sin(2 * np.pi * f * 2.003 * t)
    y *= lfo_gain(n, 0.05, 0.12, 0.92)
    y *= env_gate(n, 2.5, 2.5)
    return y.astype(np.float32)


def loop_seam(L: np.ndarray, R: np.ndarray, fade: float = 0.85) -> tuple[np.ndarray, np.ndarray]:
    n = int(fade * SR)
    if n * 2 >= len(L):
        return L, R
    fade_in = np.linspace(0, 1, n, dtype=np.float32)
    fade_out = fade_in[::-1]
    L = L.copy()
    R = R.copy()
    head_L, head_R = L[:n].copy(), R[:n].copy()
    L[:n] = L[:n] * fade_in + L[-n:] * fade_out
    R[:n] = R[:n] * fade_in + R[-n:] * fade_out
    # drop tail (already blended into head)
    return L[:-n], R[:-n]


def normalize(L: np.ndarray, R: np.ndarray, peak: float = 0.86) -> tuple[np.ndarray, np.ndarray]:
    m = max(float(np.max(np.abs(L))), float(np.max(np.abs(R))), 1e-8)
    g = peak / m
    L = np.tanh(L * g * 1.05).astype(np.float32)
    R = np.tanh(R * g * 1.05).astype(np.float32)
    m = max(float(np.max(np.abs(L))), float(np.max(np.abs(R))), 1e-8)
    g = peak / m
    return (L * g).astype(np.float32), (R * g).astype(np.float32)


def encode_mp3(path: Path, L: np.ndarray, R: np.ndarray) -> None:
    interleaved = np.empty(L.size * 2, dtype=np.float32)
    interleaved[0::2] = L
    interleaved[1::2] = R
    proc = subprocess.run(
        [
            "ffmpeg", "-y", "-loglevel", "error",
            "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "pipe:0",
            "-codec:a", "libmp3lame", "-b:a", "128k", "-joint_stereo", "1",
            str(path),
        ],
        input=interleaved.tobytes(),
        check=True,
    )
    _ = proc


@dataclass
class Spec:
    era_id: str
    filename: str
    bpm: float
    beats: int
    seed: int


SPECS = [
    Spec("paleo", "era-10000-bc.mp3", 48, 112, 10001),
    Spec("neo", "era-5000-bc.mp3", 72, 168, 5002),
    Spec("bronze", "era-2000-bc.mp3", 88, 192, 2003),
    Spec("scythian", "era-800-bc.mp3", 96, 224, 8004),
    Spec("migration", "era-500-ad.mp3", 80, 192, 5005),
    Spec("era-800", "era-800-ad.mp3", 90, 216, 8006),
    Spec("cuman", "era-1200.mp3", 66, 160, 12007),
    Spec("frontier", "era-1500.mp3", 92, 224, 15008),
    Spec("cossack", "era-1700.mp3", 100, 240, 17009),
    Spec("industry", "era-1800.mp3", 108, 256, 18010),
    Spec("donbass", "era-1900.mp3", 116, 272, 19011),
    Spec("industrial-xx", "era-1950-2000.mp3", 120, 280, 19512),
    Spec("xxi", "era-2000-2020.mp3", 76, 176, 20013),
    Spec("today", "era-2020-today.mp3", 64, 160, 20214),
]


def render(spec: Spec) -> tuple[str, float, str]:
    rng = np.random.default_rng(spec.seed)
    beat = 60.0 / spec.bpm
    dur = spec.beats * beat
    extra = 0.9
    n = int((dur + extra) * SR)
    L = np.zeros(n, dtype=np.float32)
    R = np.zeros(n, dtype=np.float32)
    era = spec.era_id
    t_end = dur

    def beats_at(i: float) -> float:
        return i * beat

    if era == "paleo":
        wind = brown(n, rng) * lfo_gain(n, 0.03, 0.25, 0.7)
        place(L, R, wind, 0, pan=-0.3, amp=0.22)
        place(L, R, brown(n, rng), 0, pan=0.35, amp=0.14)
        water = brown(n, rng)
        place(L, R, water, 0, pan=0.15, amp=0.09)
        place(L, R, drone_layer(n, [36.7, 73.4, 110.0], [0.55, 0.22, 0.08]), 0, pan=0, amp=0.34)
        t = 4.0
        while t < t_end - 3:
            place(L, R, drum_hit(rng, "bone"), t, pan=rng.uniform(-0.4, 0.4), amp=0.18)
            t += beat * rng.choice([8, 12, 16, 10])
        t = 6.0
        while t < t_end - 4:
            crack = white(int(0.05 * SR), rng) * np.exp(-np.arange(int(0.05 * SR)) / SR * 40)
            place(L, R, crack.astype(np.float32), t, pan=rng.uniform(-0.6, 0.6), amp=0.07)
            t += rng.uniform(0.7, 2.2)
        for tm in motif_times(dur, spec.bpm, 2):
            play_motif(L, R, tm, 0, "overtone", rng, spec.bpm, amp=0.11, pan=-0.2)

    elif era == "neo":
        place(L, R, drone_layer(n, [49.0, 98.0, 147.0], [0.4, 0.2, 0.1]), 0, pan=0, amp=0.28)
        place(L, R, brown(n, rng), 0, pan=0.2, amp=0.1)
        scale = [55, 57, 60, 62, 64]  # G A C D E
        for i in range(0, spec.beats, 2):
            place(L, R, drum_hit(rng, "wood"), beats_at(i), pan=-0.1, amp=0.22 if i % 4 == 0 else 0.12)
        t = 0.0
        pattern = [62, 64, 62, 57, 55, 57, 62, 60]
        idx = 0
        while t < t_end - 2:
            m = pattern[idx % len(pattern)] + (12 if idx % 16 > 10 else 0)
            d = beat * (1.0 if idx % 5 else 1.5)
            place(L, R, flute(hz(m), d, rng, 0.14), t, pan=-0.25, amp=0.2)
            t += d
            idx += 1
        for tm in motif_times(dur, spec.bpm, 2):
            play_motif(L, R, tm, -7, "flute", rng, spec.bpm, amp=0.16, pan=0.3)

    elif era == "bronze":
        place(L, R, drone_layer(n, [73.4, 146.8, 220.0], [0.4, 0.18, 0.06]), 0, pan=0, amp=0.3)
        place(L, R, brown(n, rng) * lfo_gain(n, 0.04, 0.2, 0.75), 0, pan=-0.4, amp=0.12)
        for i in range(spec.beats):
            if i % 4 == 0:
                place(L, R, drum_hit(rng, "frame"), beats_at(i), pan=0, amp=0.32)
            elif i % 4 == 2:
                place(L, R, drum_hit(rng, "frame"), beats_at(i), pan=0.1, amp=0.16)
            if i % 16 == 8:
                place(L, R, metal_clang(rng), beats_at(i), pan=rng.uniform(-0.4, 0.4), amp=0.2)
        call = [74, 77, 76, 74, 69, 74]  # D F E D A D
        t = beats_at(4)
        k = 0
        while t < t_end - 3:
            m = call[k % len(call)]
            d = beat * (2 if k % 6 == 5 else 1)
            place(L, R, flute(hz(m), d + 0.1, rng, 0.06), t, pan=0.25, amp=0.2)
            t += d
            k += 1
        for tm in motif_times(dur, spec.bpm, 2):
            play_motif(L, R, tm, 0, "flute", rng, spec.bpm, amp=0.14)

    elif era == "scythian":
        place(L, R, drone_layer(n, [55.0, 110.0, 164.8], [0.35, 0.2, 0.08]), 0, pan=0, amp=0.3)
        place(L, R, brown(n, rng), 0, pan=0.5, amp=0.1)
        # 6/8 gallop on eighths: beat is a quarter; use 0.5 beat cells
        eighth = beat * 0.5
        step = 0
        t = 0.0
        while t < t_end - 0.2:
            # X . x X . x
            pos = step % 6
            if pos in (0, 3):
                place(L, R, drum_hit(rng, "frame"), t, pan=-0.05, amp=0.3)
                place(L, R, horse_thump(rng), t, pan=0.2, amp=0.22)
            elif pos in (2, 5):
                place(L, R, drum_hit(rng, "wood"), t, pan=0.15, amp=0.14)
            t += eighth
            step += 1
        # bowed fifths A-E
        bar = beat * 4
        for i in range(0, spec.beats, 8):
            place(L, R, bow(hz(57), bar * 1.6, 7), beats_at(i), pan=-0.35, amp=0.16)
            place(L, R, bow(hz(64), bar * 1.6, 6), beats_at(i) + 0.04, pan=0.35, amp=0.14)
        for tm in motif_times(dur, spec.bpm, 3):
            play_motif(L, R, tm, 7, "bow", rng, spec.bpm, amp=0.2, pan=-0.1)

    elif era == "migration":
        pad = choir_pad([146.8, 220.0, 261.6, 293.7], dur + extra, rng)
        place(L, R, pad, 0, pan=0, amp=0.42)
        place(L, R, drone_layer(n, [73.4, 110.0], [0.3, 0.12]), 0, pan=0, amp=0.22)
        t = 0.0
        i = 0
        while t < t_end - 1:
            if i % 5 != 2:
                place(L, R, drum_hit(rng, "frame"), t, pan=rng.uniform(-0.2, 0.2), amp=0.18 if i % 3 else 0.28)
            t += beat * rng.choice([1, 1, 2, 1.5])
            i += 1
        scale = [62, 64, 65, 67, 69, 67, 65, 62]
        t = beats_at(8)
        k = 0
        while t < t_end - 3:
            place(L, R, flute(hz(scale[k % 8]), beat * 1.4, rng, 0.07), t, pan=0.3, amp=0.16)
            if k % 4 == 0:
                place(L, R, bow(hz(scale[k % 8] - 12), beat * 3, 6), t, pan=-0.35, amp=0.12)
            t += beat * 2
            k += 1
        for tm in motif_times(dur, spec.bpm, 2):
            play_motif(L, R, tm, 0, "bow", rng, spec.bpm, amp=0.15)

    elif era == "era-800":
        # Flagship: river + steppe + caravan
        place(L, R, drone_layer(n, [55.0, 73.4, 110.0, 164.8], [0.28, 0.4, 0.16, 0.07]), 0, pan=0, amp=0.4)
        place(L, R, brown(n, rng) * lfo_gain(n, 0.035, 0.22, 0.8), 0, pan=-0.45, amp=0.12)
        place(L, R, brown(n, rng), 0, pan=0.4, amp=0.08)
        # 3+3+2 dumbek
        pattern = [1, 0, 0, 1, 0, 0, 1, 0]
        for i in range(spec.beats * 2):
            if pattern[i % 8]:
                amp = 0.28 if i % 8 == 0 else 0.16
                place(L, R, drum_hit(rng, "dumbek"), i * beat * 0.5, pan=-0.05, amp=amp)
            if i % 16 == 12:
                place(L, R, horse_thump(rng), i * beat * 0.5, pan=0.3, amp=0.14)
        # bowed modal line + flute answer
        mode = [57, 59, 60, 62, 64, 65, 67, 69]  # A dorian-ish
        t = beats_at(4)
        k = 0
        while t < t_end - 5:
            m = mode[k % len(mode)]
            if k % 7 in (0, 3, 5):
                place(L, R, bow(hz(m), beat * 3.2, 8), t, pan=-0.3, amp=0.2)
            if k % 7 in (1, 4):
                place(L, R, flute(hz(m + 12), beat * 1.8, rng, 0.05), t + beat * 0.5, pan=0.35, amp=0.16)
            t += beat * 2
            k += 1
        for tm in motif_times(dur, spec.bpm, 3):
            play_motif(L, R, tm, 7, "bow", rng, spec.bpm, amp=0.22, pan=-0.15)
            play_motif(L, R, tm + beat * 8, 19, "flute", rng, spec.bpm, amp=0.12, pan=0.4)
        L[:] = space(L, ((0.033, 0.22), (0.061, 0.12), (0.11, 0.07)))
        R[:] = space(R, ((0.037, 0.2), (0.07, 0.11), (0.12, 0.06)))

    elif era == "cuman":
        place(L, R, drone_layer(n, [41.2, 82.4, 123.5], [0.45, 0.22, 0.08]), 0, pan=0, amp=0.38)
        wind = brown(n, rng) * lfo_gain(n, 0.025, 0.3, 0.7)
        place(L, R, wind, 0, pan=0.55, amp=0.2)
        place(L, R, brown(n, rng), 0, pan=-0.5, amp=0.12)
        for i in range(0, spec.beats, 8):
            place(L, R, bow(hz(64), beat * 7.5, 6), beats_at(i), pan=-0.4, amp=0.18)
            place(L, R, bow(hz(71), beat * 7.2, 5), beats_at(i) + 0.08, pan=0.42, amp=0.14)
            if i % 16 == 0:
                place(L, R, drum_hit(rng, "frame"), beats_at(i), pan=0, amp=0.16)
                place(L, R, horse_thump(rng), beats_at(i) + beat * 1.5, pan=0.25, amp=0.12)
        for tm in motif_times(dur, spec.bpm, 3):
            play_motif(L, R, tm, 2, "bow", rng, spec.bpm, amp=0.2)
        L[:] = space(L, ((0.08, 0.35), (0.15, 0.18), (0.27, 0.1)))
        R[:] = space(R, ((0.09, 0.32), (0.17, 0.16), (0.31, 0.09)))

    elif era == "frontier":
        place(L, R, drone_layer(n, [73.4, 98.0, 146.8], [0.3, 0.12, 0.1]), 0, pan=0, amp=0.26)
        for i in range(spec.beats):
            if i % 4 == 0:
                place(L, R, drum_hit(rng, "frame"), beats_at(i), pan=0, amp=0.24)
            elif i % 4 == 2:
                place(L, R, drum_hit(rng, "wood"), beats_at(i), pan=0.1, amp=0.12)
        # two-voice: pluck ostinato + flute
        ost = [50, 57, 53, 57]
        for i in range(spec.beats):
            place(L, R, pluck(hz(ost[i % 4]), beat * 1.2, 8, 3.5), beats_at(i), pan=-0.3, amp=0.16)
        melody = [62, 64, 65, 67, 65, 64, 62, 57, 62, 69, 67, 65]
        t = beats_at(8)
        k = 0
        while t < t_end - 3:
            d = beat * (2 if k % 6 == 5 else 1)
            place(L, R, flute(hz(melody[k % len(melody)]), d + 0.1, rng, 0.05), t, pan=0.32, amp=0.18)
            t += d
            k += 1
        for tm in motif_times(dur, spec.bpm, 2):
            play_motif(L, R, tm, 0, "pluck", rng, spec.bpm, amp=0.17)

    elif era == "cossack":
        place(L, R, drone_layer(n, [73.4, 110.0], [0.28, 0.1]), 0, pan=0, amp=0.22)
        place(L, R, brown(n, rng), 0, pan=0.3, amp=0.08)
        # bandura open strings D3 A3 D4 A3
        ost = [50, 57, 62, 57]
        for i in range(spec.beats * 2):
            place(L, R, pluck(hz(ost[i % 4]), beat * 0.95, 11, 2.6), i * beat * 0.5, pan=-0.15 + 0.1 * (i % 4), amp=0.2)
        for i in range(spec.beats):
            if i % 2 == 0:
                place(L, R, drum_hit(rng, "frame"), beats_at(i), pan=0, amp=0.2)
            else:
                place(L, R, drum_hit(rng, "wood"), beats_at(i), pan=0.12, amp=0.1)
        # svirel
        folk = [62, 65, 67, 69, 67, 65, 62, 57, 62, 65, 64, 62]
        t = beats_at(4)
        k = 0
        while t < t_end - 2:
            d = beat * (1.5 if k % 8 == 7 else 1)
            place(L, R, flute(hz(folk[k % len(folk)]), d, rng, 0.07), t, pan=0.28, amp=0.2)
            t += d
            k += 1
        for tm in motif_times(dur, spec.bpm, 2):
            play_motif(L, R, tm, 0, "pluck", rng, spec.bpm, amp=0.16, pan=-0.25)

    elif era == "industry":
        place(L, R, drone_layer(n, [73.4, 146.8], [0.25, 0.1]), 0, pan=0, amp=0.22)
        # mechanical 8ths grow
        for i in range(spec.beats * 2):
            grow = min(1.0, i / (spec.beats * 1.2))
            place(L, R, drum_hit(rng, "tick"), i * beat * 0.5, pan=0.4, amp=0.05 + 0.14 * grow)
            if i % 4 == 0:
                place(L, R, drum_hit(rng, "wood"), i * beat * 0.5, pan=-0.2, amp=0.12 + 0.08 * grow)
        steam = brown(n, rng) * lfo_gain(n, 0.2, 0.15, 0.5)
        place(L, R, steam, 0, pan=0.5, amp=0.1)
        folk = [62, 64, 65, 62, 57, 60, 62, 57]
        t = 0.0
        k = 0
        while t < t_end - 2:
            place(L, R, pluck(hz(folk[k % 8]), beat * 1.1, 8, 3.0), t, pan=-0.35, amp=0.16)
            if k % 4 == 0:
                place(L, R, flute(hz(folk[k % 8] + 12), beat * 2, rng, 0.04), t, pan=0.25, amp=0.14)
            t += beat
            k += 1
        for tm in motif_times(dur, spec.bpm, 2):
            play_motif(L, R, tm, 0, "pluck", rng, spec.bpm, amp=0.14)

    elif era == "donbass":
        place(L, R, drone_layer(n, [65.4, 98.0, 130.8], [0.35, 0.18, 0.1]), 0, pan=0, amp=0.3)
        hiss = brown(n, rng)
        place(L, R, hiss, 0, pan=0.2, amp=0.1)
        for i in range(spec.beats):
            if i % 2 == 0:
                place(L, R, drum_hit(rng, "anvil"), beats_at(i), pan=0, amp=0.26)
                place(L, R, drum_hit(rng, "kick"), beats_at(i), pan=0, amp=0.22)
            else:
                place(L, R, drum_hit(rng, "tick"), beats_at(i), pan=0.3, amp=0.1)
            # train 16ths
            if i % 1 == 0:
                place(L, R, drum_hit(rng, "tick"), beats_at(i) + beat * 0.25, pan=0.5, amp=0.07)
                place(L, R, drum_hit(rng, "tick"), beats_at(i) + beat * 0.5, pan=0.45, amp=0.05)
        # brass fifths
        for i in range(0, spec.beats, 8):
            sig = saw_add(hz(48), int(beat * 7 * SR), 7) * env_gate(int(beat * 7 * SR), 0.3, 1.2)
            place(L, R, sig, beats_at(i), pan=-0.2, amp=0.12)
            sig2 = saw_add(hz(55), int(beat * 7 * SR), 6) * env_gate(int(beat * 7 * SR), 0.3, 1.2)
            place(L, R, sig2, beats_at(i) + 0.02, pan=0.25, amp=0.1)
        for tm in motif_times(dur, spec.bpm, 2):
            play_motif(L, R, tm, -2, "synth", rng, spec.bpm, amp=0.14)

    elif era == "industrial-xx":
        place(L, R, drone_layer(n, [46.25, 92.5, 185.0], [0.4, 0.16, 0.06]), 0, pan=0, amp=0.32)
        pad_n = n
        t = np.arange(pad_n, dtype=np.float32) / SR
        pad = np.zeros(pad_n, dtype=np.float32)
        for det in (-0.12, -0.04, 0.03, 0.11):
            pad += 0.18 * saw_add(92.5 * (2 ** (det / 12)), pad_n, 5)
        pad *= lfo_gain(pad_n, 0.07, 0.2, 0.75) * env_gate(pad_n, 2, 2)
        place(L, R, pad, 0, pan=0, amp=0.28)
        for i in range(spec.beats):
            place(L, R, drum_hit(rng, "kick"), beats_at(i), pan=0, amp=0.2)
            if i % 2 == 1:
                n_hat = int(0.08 * SR)
                hat = white(n_hat, rng) * np.exp(-np.arange(n_hat) / SR * 70)
                place(L, R, hat.astype(np.float32), beats_at(i), pan=0.4, amp=0.08)
        # synth motif later in the loop
        for tm in motif_times(dur, spec.bpm, 2):
            play_motif(L, R, tm, 6, "synth", rng, spec.bpm, amp=0.16)

    elif era == "xxi":
        place(L, R, drone_layer(n, [55.0, 110.0, 220.0], [0.22, 0.12, 0.05]), 0, pan=0, amp=0.24)
        pad = choir_pad([220.0, 261.6, 329.6], dur + extra, rng)
        place(L, R, pad, 0, pan=0, amp=0.18)
        for i in range(0, spec.beats, 2):
            n_hat = int(0.06 * SR)
            hat = white(n_hat, rng) * np.exp(-np.arange(n_hat) / SR * 55)
            place(L, R, hat.astype(np.float32), beats_at(i), pan=0.35, amp=0.06)
        # piano motif + extra chords
        for tm in motif_times(dur, spec.bpm, 4):
            play_motif(L, R, tm, 0, "piano", rng, spec.bpm, amp=0.32, pan=-0.1)
            # chord under
            for m, p in ((45, -0.4), (52, 0.1), (57, 0.4)):
                place(L, R, piano(hz(m), beat * 8), tm, pan=p, amp=0.08)
        # extra piano notes
        extra_notes = [57, 60, 62, 64, 62, 60]
        t = beats_at(10)
        k = 0
        while t < t_end - 4:
            place(L, R, piano(hz(extra_notes[k % 6]), beat * 2.2), t, pan=0.2, amp=0.14)
            t += beat * 2
            k += 1

    else:  # today
        place(L, R, drone_layer(n, [65.4, 98.0, 130.8, 196.0], [0.2, 0.16, 0.08, 0.05]), 0, pan=0, amp=0.26)
        pad = choir_pad([261.6, 329.6, 392.0, 523.3], dur + extra, rng)
        place(L, R, pad, 0, pan=0, amp=0.22)
        # human/acoustic: piano motif, never a final cadence
        for tm in motif_times(dur, spec.bpm, 4):
            play_motif(L, R, tm, 0, "piano", rng, spec.bpm, amp=0.34, pan=-0.08)
            place(L, R, piano(hz(62), beat * 6), tm + beat * 8, pan=0.15, amp=0.12)
            place(L, R, piano(hz(57), beat * 6), tm + beat * 8, pan=-0.2, amp=0.1)
        # quiet electronic pulse, very slow
        for i in range(0, spec.beats, 4):
            place(L, R, drum_hit(rng, "kick"), beats_at(i), pan=0, amp=0.08)
        L[:] = space(L, ((0.04, 0.18), (0.09, 0.1)))
        R[:] = space(R, ((0.045, 0.16), (0.1, 0.09)))

    L, R = loop_seam(L, R, 0.85)
    L, R = normalize(L, R, 0.84)
    OUT.mkdir(parents=True, exist_ok=True)
    path = OUT / spec.filename
    encode_mp3(path, L, R)
    seconds = len(L) / SR
    return spec.era_id, seconds, spec.filename


def main() -> int:
    OUT.mkdir(parents=True, exist_ok=True)
    only = sys.argv[1:]
    specs = [s for s in SPECS if not only or s.era_id in only or s.filename in only]
    nproc = min(8, os.cpu_count() or 4, len(specs))
    print(f"composing {len(specs)} tracks on {nproc} processes…", flush=True)
    with Pool(nproc) as pool:
        for era_id, seconds, filename in pool.imap_unordered(render, specs):
            print(f"  {filename:22s}  {seconds:6.1f}s  [{era_id}]", flush=True)
    print("done", flush=True)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
