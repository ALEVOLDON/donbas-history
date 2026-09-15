import { useEffect, useRef } from "react";
import { Music, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useEra } from "@/data/use-era";
import { startFromGesture } from "@/lib/audio-engine";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/app-store";
import { useRouterState } from "@tanstack/react-router";
import { useT } from "@/i18n";

export function MusicPlayer() {
  const era = useEra();
  const t = useT();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const open = useAppStore((s) => s.playerOpen);
  const setOpen = useAppStore((s) => s.setPlayerOpen);
  const soundOn = useAppStore((s) => s.soundOn);
  const musicOn = useAppStore((s) => s.musicOn);
  const ambienceOn = useAppStore((s) => s.ambienceOn);
  const volume = useAppStore((s) => s.masterVolume);
  const paused = useAppStore((s) => s.musicPaused);
  const toggleSound = useAppStore((s) => s.toggleSound);
  const togglePause = useAppStore((s) => s.togglePause);
  const setVolume = useAppStore((s) => s.setMasterVolume);
  const setSound = useAppStore((s) => s.setSound);
  const panelRef = useRef<HTMLDivElement>(null);
  const home = pathname === "/";
  const playing = soundOn && musicOn && !paused;

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!panelRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open, setOpen]);

  function arm() {
    try {
      startFromGesture(era, {
        volume,
        musicOn,
        ambOn: ambienceOn,
        playing: true,
      });
    } catch {
      /* ignore */
    }
  }

  return (
    <div
      ref={panelRef}
      className={cn(
        "fixed z-40 left-4 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] md:bottom-8",
        home && "lg:bottom-28",
      )}
    >
      {open && (
        <div className="absolute bottom-14 left-0 w-[min(15.5rem,calc(100vw-2rem))] bg-card/92 p-3 backdrop-blur-md hairline">
          <p className="display text-lg leading-tight text-parchment">{era.music.title}</p>
          <p className="mt-1 text-[0.68rem] leading-relaxed text-subtle">{t.musicNote}</p>
          <div className="mt-3 flex items-center gap-1">
            <button
              type="button"
              onClick={() => {
                if (!playing) arm();
                togglePause();
              }}
              className="size-11 inline-flex items-center justify-center text-parchment hover:bg-raised"
              aria-label={playing ? t.pause : t.play}
            >
              {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              onChange={(e) => {
                arm();
                if (!soundOn) setSound(true);
                setVolume(Number(e.target.value));
              }}
              className="era-slider flex-1"
              aria-label={t.volume}
            />
            <button
              type="button"
              onClick={() => {
                if (!soundOn) arm();
                toggleSound();
              }}
              className="size-11 inline-flex items-center justify-center text-muted hover:text-parchment"
              aria-pressed={!soundOn}
              aria-label={soundOn ? t.soundOn : t.soundOff}
            >
              {soundOn ? <Volume2 className="size-4" /> : <VolumeX className="size-4" />}
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={cn(
          "size-11 rounded-full inline-flex items-center justify-center",
          playing
            ? "bg-parchment text-accent-foreground"
            : "bg-card/80 text-parchment border border-border",
        )}
        aria-expanded={open}
        aria-label={open ? t.closeMusic : t.eraMusic}
      >
        <Music className="size-3.5" />
      </button>
    </div>
  );
}
