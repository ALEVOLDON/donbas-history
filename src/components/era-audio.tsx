import { useEffect } from "react";
import { getEra } from "@/data/eras";
import { useEra } from "@/data/use-era";
import { getAudioEngine } from "@/lib/audio-engine";
import { useAppStore } from "@/store/app-store";

export function EraAudio() {
  const soundOn = useAppStore((s) => s.soundOn);
  const musicOn = useAppStore((s) => s.musicOn);
  const ambienceOn = useAppStore((s) => s.ambienceOn);
  const masterVolume = useAppStore((s) => s.masterVolume);
  const musicPaused = useAppStore((s) => s.musicPaused);
  const toEraId = useAppStore((s) => s.toEraId);
  const era = useEra();
  const live = toEraId ? getEra(toEraId) : era;

  useEffect(() => {
    const unlock = () => {
      try {
        getAudioEngine().unlock();
      } catch {
        /* ignore */
      }
    };
    window.addEventListener("pointerdown", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, []);

  useEffect(() => {
    try {
      const eng = getAudioEngine();
      eng.setMaster(soundOn, masterVolume);
      eng.setMusicLayer(soundOn && musicOn);
      eng.setAmbLayer(soundOn && ambienceOn);
    } catch {
      /* ssr */
    }
  }, [soundOn, musicOn, ambienceOn, masterVolume]);

  useEffect(() => {
    try {
      const eng = getAudioEngine();
      const playing = soundOn && musicOn && !musicPaused;
      eng.crossfadeTo(live.music.audioUrl, playing);
      if (!playing) eng.pauseMusic();
      else eng.resumeMusic();
      eng.updateAmbience(live.sound, soundOn && ambienceOn);
    } catch {
      /* ssr */
    }
  }, [live.id, live.music.audioUrl, live.sound, soundOn, musicOn, musicPaused, ambienceOn]);

  return null;
}
