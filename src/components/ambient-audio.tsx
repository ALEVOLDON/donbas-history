import { useEffect, useRef } from "react";
import { useEra } from "@/data/use-era";
import { useAppStore } from "@/store/app-store";

function makeNoiseBuffer(ctx: AudioContext, seconds = 2) {
  const buffer = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < data.length; i++) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.02 * white) / 1.02;
    data[i] = last * 3.5;
  }
  return buffer;
}

function chirp(ctx: AudioContext, dest: GainNode, industrial: number) {
  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = industrial > 0.1 ? "square" : "sine";
  osc.frequency.setValueAtTime((industrial > 0.1 ? 220 : 1800) + Math.random() * 900, t);
  osc.frequency.exponentialRampToValueAtTime(900 + Math.random() * 400, t + 0.18);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(industrial > 0.1 ? 0.02 : 0.03, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
  osc.connect(g);
  g.connect(dest);
  osc.start(t);
  osc.stop(t + 0.24);
}

export function AmbientAudio() {
  const soundOn = useAppStore((s) => s.soundOn);
  const era = useEra();
  const engine = useRef<{ ctx: AudioContext; master: GainNode } | null>(null);
  const chirpTimer = useRef<number | null>(null);
  const sound = era.sound;

  useEffect(() => {
    if (!soundOn) {
      if (chirpTimer.current) window.clearInterval(chirpTimer.current);
      chirpTimer.current = null;
      void engine.current?.ctx.close();
      engine.current = null;
      return;
    }

    const ctx = new AudioContext();
    const master = ctx.createGain();
    master.gain.value = 0.0;
    master.connect(ctx.destination);
    master.gain.linearRampToValueAtTime(0.7, ctx.currentTime + 1.4);

    const noise = ctx.createBufferSource();
    noise.buffer = makeNoiseBuffer(ctx, 3);
    noise.loop = true;

    const wind = ctx.createBiquadFilter();
    wind.type = "lowpass";
    wind.frequency.value = 280;
    const windGain = ctx.createGain();
    windGain.gain.value = sound.wind;

    const river = ctx.createBiquadFilter();
    river.type = "bandpass";
    river.frequency.value = sound.urban > 0.1 ? 420 : 740;
    river.Q.value = 0.7;
    const riverGain = ctx.createGain();
    riverGain.gain.value = Math.max(sound.water, sound.urban * 0.4);

    const lfo = ctx.createOscillator();
    lfo.type = "sine";
    lfo.frequency.value = 0.07;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.05;
    lfo.connect(lfoGain);
    lfoGain.connect(riverGain.gain);

    const drone = ctx.createOscillator();
    drone.type = sound.industrial > 0.1 ? "sawtooth" : "sine";
    drone.frequency.value = sound.industrial > 0.1 ? 48 : 82;
    const droneGain = ctx.createGain();
    droneGain.gain.value = 0.03 + sound.industrial * 0.04 + sound.fire * 0.02;

    noise.connect(wind);
    wind.connect(windGain);
    windGain.connect(master);

    noise.connect(river);
    river.connect(riverGain);
    riverGain.connect(master);

    drone.connect(droneGain);
    droneGain.connect(master);

    noise.start();
    lfo.start();
    drone.start();

    engine.current = { ctx, master };

    const schedule = () => {
      if (Math.random() > 0.55) chirp(ctx, master, sound.industrial);
    };
    chirpTimer.current = window.setInterval(schedule, sound.birds > 0.05 ? 7000 : 5000);

    return () => {
      if (chirpTimer.current) window.clearInterval(chirpTimer.current);
      void ctx.close();
      engine.current = null;
    };
  }, [soundOn, sound]);

  return null;
}
