import type { Era, EraSound } from "@/data/types";
import { assetUrl } from "@/lib/assets";

const MUSIC_BUS = 0.7;
const AMB_BUS = 0.4;
export const MUSIC_FADE_SEC = 3.05;

function curve(v: number) {
  const x = Math.max(0, Math.min(1, v));
  return x * x;
}

function makeNoiseBuffer(ctx: AudioContext, seconds = 3) {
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

function chirp(ctx: AudioContext, dest: AudioNode, industrial: number) {
  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = industrial > 0.1 ? "square" : "sine";
  osc.frequency.setValueAtTime((industrial > 0.1 ? 220 : 1800) + Math.random() * 900, t);
  osc.frequency.exponentialRampToValueAtTime(900 + Math.random() * 400, t + 0.18);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(industrial > 0.1 ? 0.018 : 0.028, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
  osc.connect(g);
  g.connect(dest);
  osc.start(t);
  osc.stop(t + 0.24);
}

type Deck = {
  el: HTMLAudioElement;
  src: MediaElementAudioSourceNode | null;
  gain: GainNode;
};

class AudioEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private musicBus: GainNode | null = null;
  private ambBus: GainNode | null = null;
  private decks: Deck[] = [];
  private active = 0;
  private currentUrl: string | null = null;
  private fadeTimer: number | null = null;
  private amb: {
    noise: AudioBufferSourceNode;
    windGain: GainNode;
    wind: BiquadFilterNode;
    riverGain: GainNode;
    river: BiquadFilterNode;
    drone: OscillatorNode;
    droneGain: GainNode;
    chirpDest: GainNode;
  } | null = null;
  private chirpTimer: number | null = null;
  private lastSound: EraSound | null = null;

  unlock() {
    const ctx = this.ensure();
    if (ctx.state === "suspended") void ctx.resume();
    return ctx;
  }

  ensure(): AudioContext {
    if (this.ctx) return this.ctx;
    const ctx = new AudioContext({ latencyHint: "playback" });
    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    const musicBus = ctx.createGain();
    musicBus.gain.value = MUSIC_BUS;
    musicBus.connect(master);

    const ambBus = ctx.createGain();
    ambBus.gain.value = AMB_BUS;
    ambBus.connect(master);

    const decks: Deck[] = [0, 1].map(() => {
      const el = new Audio();
      el.preload = "auto";
      el.loop = true;
      el.crossOrigin = "anonymous";
      el.addEventListener("error", () => {
        /* missing/corrupt file: stay silent, do not throw */
      });
      const gain = ctx.createGain();
      gain.gain.value = 0;
      const src = ctx.createMediaElementSource(el);
      src.connect(gain);
      gain.connect(musicBus);
      return { el, src, gain };
    });

    this.ctx = ctx;
    this.master = master;
    this.musicBus = musicBus;
    this.ambBus = ambBus;
    this.decks = decks;

    const onVis = () => {
      if (document.visibilityState === "visible" && ctx.state === "suspended") {
        void ctx.resume();
      }
    };
    document.addEventListener("visibilitychange", onVis);

    return ctx;
  }

  setMaster(on: boolean, volume: number) {
    const ctx = this.ctx;
    const master = this.master;
    if (!ctx || !master) return;
    const now = ctx.currentTime;
    const target = on ? curve(volume) : 0;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now);
    master.gain.linearRampToValueAtTime(Math.max(target, 0.0001), now + 0.18);
    if (on && ctx.state === "suspended") void ctx.resume();
  }

  setMusicLayer(on: boolean) {
    const ctx = this.ctx;
    const bus = this.musicBus;
    if (!ctx || !bus) return;
    const now = ctx.currentTime;
    bus.gain.cancelScheduledValues(now);
    bus.gain.setValueAtTime(Math.max(bus.gain.value, 0.0001), now);
    bus.gain.linearRampToValueAtTime(on ? MUSIC_BUS : 0.0001, now + 0.2);
  }

  setAmbLayer(on: boolean) {
    const ctx = this.ctx;
    const bus = this.ambBus;
    if (!ctx || !bus) return;
    const now = ctx.currentTime;
    bus.gain.cancelScheduledValues(now);
    bus.gain.setValueAtTime(Math.max(bus.gain.value, 0.0001), now);
    bus.gain.linearRampToValueAtTime(on ? AMB_BUS : 0.0001, now + 0.2);
  }

  pauseMusic() {
    this.decks.forEach((d) => d.el.pause());
  }

  resumeMusic() {
    const d = this.decks[this.active];
    if (!d) return;
    void d.el.play().catch(() => {
      /* autoplay blocked until gesture */
    });
  }

  crossfadeTo(rawUrl: string, playing: boolean) {
    this.ensure();
    const ctx = this.ctx;
    if (!ctx || !rawUrl) return;
    const url = assetUrl(rawUrl);
    if (url === this.currentUrl) {
      const d = this.decks[this.active];
      if (!d || !ctx) return;
      const now = ctx.currentTime;
      d.gain.gain.cancelScheduledValues(now);
      d.gain.gain.setValueAtTime(Math.max(d.gain.gain.value, 0.0001), now);
      d.gain.gain.linearRampToValueAtTime(playing ? 1 : 0.0001, now + 0.45);
      if (playing) this.resumeMusic();
      else this.pauseMusic();
      return;
    }

    const next = 1 - this.active;
    const from = this.decks[this.active];
    const to = this.decks[next];
    if (!from || !to) return;

    to.el.src = url;
    to.el.loop = true;
    to.el.currentTime = 0;
    if (playing) {
      void to.el.play().catch(() => {
        /* wait for unlock */
      });
    }

    const now = ctx.currentTime;
    from.gain.gain.cancelScheduledValues(now);
    from.gain.gain.setValueAtTime(Math.max(from.gain.gain.value, 0.0001), now);
    from.gain.gain.linearRampToValueAtTime(0.0001, now + MUSIC_FADE_SEC);

    to.gain.gain.cancelScheduledValues(now);
    to.gain.gain.setValueAtTime(0.0001, now);
    to.gain.gain.linearRampToValueAtTime(playing ? 1 : 0.0001, now + MUSIC_FADE_SEC);

    this.active = next;
    this.currentUrl = url;

    if (this.fadeTimer) window.clearTimeout(this.fadeTimer);
    this.fadeTimer = window.setTimeout(() => {
      if (this.currentUrl === url) from.el.pause();
    }, MUSIC_FADE_SEC * 1000 + 40);
  }

  updateAmbience(sound: EraSound, enabled: boolean) {
    const ctx = this.ensure();
    if (!this.ambBus) return;

    if (!this.amb) {
      const noise = ctx.createBufferSource();
      noise.buffer = makeNoiseBuffer(ctx, 3);
      noise.loop = true;

      const wind = ctx.createBiquadFilter();
      wind.type = "lowpass";
      wind.frequency.value = 280;
      const windGain = ctx.createGain();
      windGain.gain.value = 0.0001;

      const river = ctx.createBiquadFilter();
      river.type = "bandpass";
      river.frequency.value = 740;
      river.Q.value = 0.7;
      const riverGain = ctx.createGain();
      riverGain.gain.value = 0.0001;

      const lfo = ctx.createOscillator();
      lfo.type = "sine";
      lfo.frequency.value = 0.07;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.05;

      const drone = ctx.createOscillator();
      drone.type = "sine";
      drone.frequency.value = 82;
      const droneGain = ctx.createGain();
      droneGain.gain.value = 0.0001;

      const chirpDest = ctx.createGain();
      chirpDest.gain.value = 1;

      noise.connect(wind);
      wind.connect(windGain);
      windGain.connect(this.ambBus);

      noise.connect(river);
      river.connect(riverGain);
      riverGain.connect(this.ambBus);

      lfo.connect(lfoGain);
      lfoGain.connect(riverGain.gain);

      drone.connect(droneGain);
      droneGain.connect(this.ambBus);
      chirpDest.connect(this.ambBus);

      noise.start();
      lfo.start();
      drone.start();

      this.amb = { noise, windGain, wind, riverGain, river, drone, droneGain, chirpDest };
    }

    const now = ctx.currentTime;
    const ramp = 1.8;
    const mute = enabled ? 1 : 0.0001;
    const a = this.amb;

    a.wind.frequency.setTargetAtTime(240 + sound.wind * 80, now, 0.4);
    a.windGain.gain.setTargetAtTime(sound.wind * mute, now, 0.35);

    a.river.frequency.setTargetAtTime(sound.urban > 0.1 ? 420 : 740, now, 0.4);
    a.riverGain.gain.setTargetAtTime(Math.max(sound.water, sound.urban * 0.4) * mute, now, 0.35);

    a.drone.type = sound.industrial > 0.1 ? "sawtooth" : "sine";
    a.drone.frequency.setTargetAtTime(sound.industrial > 0.1 ? 48 : 82, now, 0.5);
    a.droneGain.gain.setTargetAtTime(
      (0.03 + sound.industrial * 0.04 + sound.fire * 0.02) * mute,
      now,
      0.4,
    );

    if (this.chirpTimer) window.clearInterval(this.chirpTimer);
    this.lastSound = sound;
    if (enabled) {
      this.chirpTimer = window.setInterval(() => {
        if (!this.ctx || !this.amb) return;
        if (Math.random() > 0.55) chirp(this.ctx, this.amb.chirpDest, sound.industrial);
      }, sound.birds > 0.05 ? 7000 : 5000);
    }
    void ramp;
  }
}

let singleton: AudioEngine | null = null;

export function getAudioEngine(): AudioEngine {
  if (typeof window === "undefined") {
    throw new Error("audio engine is browser-only");
  }
  if (!singleton) singleton = new AudioEngine();
  return singleton;
}

/** Must run inside a click/tap handler so iOS resumes the context. */
export function startFromGesture(
  era: Era,
  opts: { volume: number; musicOn: boolean; ambOn: boolean; playing: boolean },
) {
  const eng = getAudioEngine();
  eng.unlock();
  eng.setMaster(true, opts.volume);
  eng.setMusicLayer(opts.musicOn);
  eng.setAmbLayer(opts.ambOn);
  eng.crossfadeTo(era.music.audioUrl, opts.playing);
  eng.updateAmbience(era.sound, opts.ambOn);
}

